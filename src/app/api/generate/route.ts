"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { restaurant, location, cuisine, priceRange } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a professional food critic and restaurant reviewer. Write a detailed, authentic-feeling restaurant review in the style of a reputable food critic (like Michelin, NYT, or Eater). Include: restaurant atmosphere, service quality, signature dishes with descriptions, flavor observations, value assessment, and a star rating. Make it realistic and evocative." },
        { role: "user", content: `Restaurant: ${restaurant}\nLocation: ${location}\nCuisine: ${cuisine}\nPrice Range: ${priceRange}` },
      ],
      temperature: 0.75, max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
