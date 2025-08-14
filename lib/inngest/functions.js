import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "@/lib/prisma";
import { inngest } from "./client";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export const generateIndustryInsights = inngest.createFunction(
  { name: "Generate Industry Insights" },
  { cron: "0 0 * * 0" }, // Every Sunday at midnight
  async ({ event, step }) => {
    const industries = await step.run("Fetch Industries", async () => {
      return await db.industryInsight.findMany({
        select: { industry: true },
      });
    });

    for (const { industry } of industries) {
      const prompt = `
    Analyze the current landscape of the ${industry} sector and return insights strictly in the following JSON format — no extra text, explanations, or markdown:

    {
    "salaryRanges": [
    { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
    ],
    "growthRate": number,
    "demandLevel": "High" | "Medium" | "Low",
    "topSkills": ["skill1", "skill2", "skill3", "skill4",  "skill5"],
    "marketOutlook": "Positive" | "Neutral" | "Negative",
    "keyTrends": ["trend1", "trend2", "trend3", "trend4", "trend5"],
    "recommendedSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"]
    }
    
    Requirements:

    Include at least 5 roles with salary data (min, max, median, location).

    growthRate must be expressed as a percentage (e.g., 7.2).

    Provide exactly 5 skills in both topSkills and recommendedSkills.

    Provide exactly 5 trends in keyTrends.

    Response must contain only valid JSON — no headings, comments, or formatting.
  `;

      const res = await step.ai.wrap(
        "gemini",
        async (p) => {
          return await model.generateContent(p);
        },
        prompt
      );

      const text = res.response.candidates[0].content.parts[0].text || "";
      const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
      const insights = JSON.parse(cleanedText);

      const transformedInsights = {
        ...insights,
        demandLevel: insights.demandLevel.toUpperCase(),
        marketOutlook: insights.marketOutlook.toUpperCase(),
      };

      await step.run(`Update ${industry} insights`, async () => {
        await db.industryInsight.update({
          where: { industry },
          data: {
            ...transformedInsights,
            lastUpdated: new Date(),
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days later
          },
        });
      });
    }
  }
);
