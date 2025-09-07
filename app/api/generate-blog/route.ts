import { NextRequest, NextResponse } from "next/server";

interface BlogRequest {
  topic: string;
  tone?: string;
  length?: string;
  apiKey: string;
}

export async function POST(request: NextRequest) {
  try {
    const {
      topic,
      tone = "professional",
      length = "medium",
      apiKey,
    }: BlogRequest = await request.json();

    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is required" },
        { status: 400 }
      );
    }

    // Use default API key if user selected default option
    const effectiveApiKey =
      apiKey === "default-key"
        ? process.env.GOOGLE_AI_API_KEY || apiKey
        : apiKey;

    const lengthWords =
      length === "short"
        ? "300-500"
        : length === "long"
        ? "800-1200"
        : "500-800";

    const prompt = `Write a comprehensive blog post about "${topic}" with a ${tone} tone. 
    The blog post should be ${lengthWords} words long.
    
    Please provide the response in this exact JSON format:
    {
      "title": "Engaging Blog Post Title",
      "content": "Full blog post content with proper paragraphs and formatting",
      "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
      "word_count": 500
    }
    
    Make sure the content is engaging, well-structured, and informative. Include an introduction, main body with several sections, and a conclusion.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${effectiveApiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Google AI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const generatedText = data.candidates[0]?.content?.parts[0]?.text;

    if (!generatedText) {
      throw new Error("No content generated");
    }

    // Extract JSON from the response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not extract JSON from response");
    }

    const blogData = JSON.parse(jsonMatch[0]);

    return NextResponse.json(blogData);
  } catch (error) {
    console.error("Error generating blog content:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate blog content",
      },
      { status: 500 }
    );
  }
}
