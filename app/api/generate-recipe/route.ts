import { NextRequest, NextResponse } from "next/server";

interface RecipeRequest {
  ingredients: string[];
  preferences?: string;
  apiKey: string;
}

export async function POST(request: NextRequest) {
  try {
    const {
      ingredients,
      preferences = "",
      apiKey,
    }: RecipeRequest = await request.json();

    if (!ingredients || ingredients.length === 0) {
      return NextResponse.json(
        { error: "Ingredients are required" },
        { status: 400 }
      );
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

    const prompt = `Create a detailed recipe using these ingredients: ${ingredients.join(
      ", "
    )}. 
    Additional preferences: ${preferences}
    
    Please provide the response in this exact JSON format:
    {
      "title": "Recipe Title",
      "ingredients": ["ingredient 1", "ingredient 2", "ingredient 3"],
      "instructions": "Step-by-step cooking instructions",
      "prep_time": 30,
      "servings": 4,
      "difficulty": "Easy|Medium|Hard",
      "cuisine_type": "Italian|Mexican|Asian|American|etc"
    }
    
    Make sure the instructions are detailed and easy to follow.`;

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
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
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

    const recipeData = JSON.parse(jsonMatch[0]);

    return NextResponse.json(recipeData);
  } catch (error) {
    console.error("Error generating recipe:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to generate recipe",
      },
      { status: 500 }
    );
  }
}
