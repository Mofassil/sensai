"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export const generateAIInsights = async (industry) => {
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

  const result = await model.generateContent(prompt)
  const response = result.response;

  const text = response.text();

  const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
  const parsed = JSON.parse(cleanedText);

// Normalize enums (must match the enum exactly as in schema)
parsed.demandLevel = parsed.demandLevel.toUpperCase(); // Optional: you can force type checking here
parsed.marketOutlook = parsed.marketOutlook.toUpperCase();

return parsed;

  
};

export async function getIndustryInsights() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    include: {
      industryInsight: true,
    },
  });

  if (!user) throw new Error("User not found");

  if (!user.industryInsight) {
    const insights = await generateAIInsights(user.industry);

    const industryInsight = await db.industryInsight.create({
      data: {
        industry: user.industry,
        ...insights,
        nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), //1 week from now
      },
    });

    return industryInsight;
  }

  return user.industryInsight;
}
