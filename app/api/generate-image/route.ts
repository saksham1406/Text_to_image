import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const client = new OpenAI({
      baseURL: "https://api.tokenfactory.nebius.com/v1/",
      apiKey: process.env.NEBIUS_API_KEY,
    });

    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    if (!process.env.NEBIUS_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured" },
        { status: 500 },
      );
    }

    const response = await client.images.generate({
      model: "black-forest-labs/flux-dev",
      response_format: "url",
      // n: 1,
      // size: "1024x1024",
      quality: "standard",
      extra_body: {
        response_extension: 'webp',
        width: 1024,
        height: 1024,
        num_inference_steps: 28,
        negative_prompt: '',
        seed: -1,
      },
      prompt: prompt,
    });

  
    const imageUrl = response.data?.[0]?.url;
    console.log('Image Generated', response);

    if (!imageUrl) {
      return NextResponse.json(
        { error: "Failed to generate image" },
        { status: 500 },
      );
    }

    return NextResponse.json({ imageUrl });
  } catch (error: any) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate image" },
      { status: 500 },
    );
  }
}
