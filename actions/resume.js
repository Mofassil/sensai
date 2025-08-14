"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { revalidatePath } from "next/cache";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export async function saveResume(content) {
    const { userId } = await auth();
      if (!userId) throw new Error("Unauthorized");
    
      const user = await db.user.findUnique({
        where: {
          clerkUserId: userId,
        },
      });
    
      if (!user) throw new Error("User not found");

      try {
        const resume = await db.resume.upsert({
            where: {
                userId: user.id,
            },
            update: {
                content,
            },
            create: {
                userId: user.id,
                content,
            },
        });

        revalidatePath("/resume");
        return resume;
      } catch (error) {
        console.error("Error saving resume:", error.message);
        throw new Error("Failed to save resume. Please try again later.");
      }
}

export async function getResume() {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
    });

    if (!user) throw new Error("User not found");

    return await db.resume.findUnique({
        where: {
            userId: user.id,
        },
    });
}

export async function improveWithAI({ current, type }) {
    const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) throw new Error("User not found");

  const prompt = `
  You are a professional resume writer with expertise in crafting high-impact, industry-aligned resumes. 
  Enhance the following ${type} entry for a ${user.industry} professional by rewriting it to be more compelling, results-driven, and tailored to industry expectations.

  Original Entry: "${current}"

  Guidelines:
  1. Begin with strong action verbs.
  2. Incorporate measurable outcomes (e.g., percentages, dollar amounts, time saved).
  3. Emphasize technical proficiencies and relevant tools.
  4. Maintain a concise yet comprehensive structure.
  5. Prioritize accomplishments and value delivered over routine tasks.
  6. Integrate relevant industry keywords for ATS optimization.

  Deliver the revised content as a single, polished paragraph—no headings, bullet points, or explanations.
`;

 try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const improvedContent = response.text().trim();

    return improvedContent;
 } catch (error) {
    console.error("Error generating AI content:", error.message);
    throw new Error("Failed to generate AI content. Please try again later.");
 }

}