"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Recipe } from "@/lib/supabase";
import { ApiKeyManager } from "@/components/ApiKeyManager";
import {
  Plus,
  X,
  ChefHat,
  Clock,
  Users,
  Star,
  Save,
  Trash2,
} from "lucide-react";
interface RecipeType {
  title: string;
  ingredients: string[];
  instructions: string;
  prep_time: string;
  servings: string;
  difficulty: string;
  cuisine_type: string;
}
export default function RecipesPage() {
  const [ingredients, setIngredients] = useState<string[]>([""]);
  const [preferences, setPreferences] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<RecipeType | null>(null);
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSavedRecipes();
  }, []);

  const fetchSavedRecipes = async () => {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching recipes:", error);
    } else {
      setSavedRecipes(data || []);
    }
  };

  const addIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (index: number, value: string) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const generateRecipe = async () => {
    const validIngredients = ingredients.filter((i) => i.trim());

    if (validIngredients.length === 0) {
      setError("Please add at least one ingredient");
      return;
    }

    if (!apiKey.trim()) {
      setError("Please configure your API key");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-recipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ingredients: validIngredients,
          preferences,
          apiKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate recipe");
      }

      setRecipe(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to generate the receipe"
      );
    } finally {
      setLoading(false);
    }
  };

  const saveRecipe = async () => {
    if (!recipe) return;

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Please sign in to save recipes");
        return;
      }

      const { error } = await supabase.from("recipes").insert({
        title: recipe.title,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        prep_time: recipe.prep_time,
        servings: recipe.servings,
        difficulty: recipe.difficulty,
        cuisine_type: recipe.cuisine_type,
        user_id: user.id,
      });

      if (error) throw error;

      fetchSavedRecipes();
      alert("Recipe saved successfully!");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to Save the receipe"
      );
    }
  };

  const deleteRecipe = async (id: string) => {
    const { error } = await supabase.from("recipes").delete().eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      fetchSavedRecipes();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          AI Recipe Finder
        </h1>
        <p className="text-xl text-gray-600">
          Tell us what ingredients you have, and we&apos;ll create amazing
          recipes!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Recipe Generator */}
        <div className="space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Generate New Recipe
            </h2>

            {/* API Key Manager */}
            <ApiKeyManager
              apiKey={apiKey}
              setApiKey={setApiKey}
              service="recipe"
            />

            {/* Ingredients */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Available Ingredients
              </label>
              <div className="space-y-3">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={ingredient}
                      onChange={(e) => updateIngredient(index, e.target.value)}
                      placeholder="Enter an ingredient"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                    />
                    {ingredients.length > 1 && (
                      <button
                        onClick={() => removeIngredient(index)}
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={addIngredient}
                className="mt-3 flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200 cursor-pointer"
              >
                <Plus className="h-5 w-5" />
                <span>Add Ingredient</span>
              </button>
            </div>

            {/* Preferences */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dietary Preferences (Optional)
              </label>
              <textarea
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., vegetarian, gluten-free, low-carb, etc."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                rows={3}
              />
            </div>

            <button
              onClick={generateRecipe}
              disabled={loading}
              className="cursor-pointer w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Recipe...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <ChefHat className="h-5 w-5" />
                  <span>Generate Recipe</span>
                </div>
              )}
            </button>

            {error && (
              <div className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Generated Recipe */}
          {recipe && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {recipe.title}
                </h2>
                <button
                  onClick={saveRecipe}
                  className="cursor-pointer flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </div>

              <div className="flex items-center space-x-6 mb-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{recipe.prep_time} mins</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{recipe.servings} servings</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4" />
                  <span>{recipe.difficulty}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Ingredients
                </h3>
                <ul className="space-y-2">
                  {Array.isArray(recipe.ingredients) &&
                    recipe?.ingredients?.map(
                      (ingredient: string, index: number) => (
                        <li key={index} className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                          <span>{ingredient}</span>
                        </li>
                      )
                    )}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Instructions
                </h3>
                <div className="prose prose-emerald max-w-none">
                  {recipe.instructions.split("\n").map(
                    (step: string, index: number) =>
                      step.trim() && (
                        <p key={index} className="mb-3 text-gray-700">
                          {step}
                        </p>
                      )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Saved Recipes */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Your Saved Recipes
          </h2>

          {savedRecipes.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 text-center">
              <ChefHat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">
                No saved recipes yet. Generate and save your first recipe!
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-scroll">
              {savedRecipes.map((savedRecipe) => (
                <div
                  key={savedRecipe.id}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {savedRecipe.title}
                    </h3>
                    <button
                      onClick={() => deleteRecipe(savedRecipe.id)}
                      className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-all duration-200 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{savedRecipe.prep_time} mins</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{savedRecipe.servings} servings</span>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs">
                      {savedRecipe.difficulty}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm line-clamp-2">
                    {savedRecipe.ingredients.slice(0, 3).join(", ")}
                    {savedRecipe.ingredients.length > 3 && "..."}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
