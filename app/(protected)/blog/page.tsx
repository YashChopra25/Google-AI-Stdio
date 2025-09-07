"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { BlogPost } from "@/lib/supabase";
import { ApiKeyManager } from "@/components/ApiKeyManager";
import { PenTool, Save, Trash2, FileText, Clock } from "lucide-react";
import { toast } from "sonner";

interface BlogType {
  title: string;
  content: string;
  tags: string[];
  word_count: string;
}
export default function BlogPage() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("medium");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [blogPost, setBlogPost] = useState<BlogType | null>(null);
  const [savedPosts, setSavedPosts] = useState<BlogPost[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSavedPosts();
  }, []);

  const fetchSavedPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching blog posts:", error);
    } else {
      setSavedPosts(data || []);
    }
  };

  const generateBlogPost = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic");
      return;
    }

    if (!apiKey.trim()) {
      setError("Please configure your API key");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-blog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          tone,
          length,
          apiKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate blog content");
      }

      setBlogPost(data);
      toast.success(
        "Blog generated successfully, please scroll down and check."
      );
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to Save the receipe"
      );
    } finally {
      setLoading(false);
    }
  };

  const saveBlogPost = async () => {
    if (!blogPost) return;
    const id = toast.loading("Saving....");
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Please sign in to save blog posts");
        return;
      }

      const { error } = await supabase.from("blog_posts").insert({
        title: blogPost.title,
        content: blogPost.content,
        topic,
        tags: blogPost.tags,
        word_count: blogPost.word_count,
        user_id: user.id,
      });

      if (error) throw error;

      fetchSavedPosts();
      // alert("Blog post saved successfully!");
      toast.success("Blog post saved successfully!");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to Save the receipe"
      );
      toast.error("Unable to safe the blog");
    } finally {
      toast.dismiss(id);
    }
  };

  const deleteBlogPost = async (id: string) => {
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      fetchSavedPosts();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          AI Blog Content Generator
        </h1>
        <p className="text-xl text-gray-600">
          Create engaging blog posts on any topic with AI assistance!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Blog Generator */}
        <div className="space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Generate New Blog Post
            </h2>

            {/* API Key Manager */}
            <ApiKeyManager
              apiKey={apiKey}
              setApiKey={setApiKey}
              service="blog"
            />

            {/* Topic */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The Future of Artificial Intelligence"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Tone */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Writing Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="professional">Professional</option>
                <option value="casual">Casual</option>
                <option value="friendly">Friendly</option>
                <option value="formal">Formal</option>
                <option value="humorous">Humorous</option>
              </select>
            </div>

            {/* Length */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content Length
              </label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="short">Short (300-500 words)</option>
                <option value="medium">Medium (500-800 words)</option>
                <option value="long">Long (800-1200 words)</option>
              </select>
            </div>

            <button
              onClick={generateBlogPost}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Content...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2 ">
                  <PenTool className="h-5 w-5" />
                  <span>Generate Blog Post</span>
                </div>
              )}
            </button>

            {error && (
              <div className="mt-4 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Generated Blog Post */}
          {blogPost && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {blogPost.title}
                </h2>
                <button
                  onClick={saveBlogPost}
                  className="cursor-pointer flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </div>

              <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  {blogPost.word_count} words
                </span>
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full capitalize">
                  {tone} tone
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {blogPost.tags.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Content
                </h3>
                <div className="prose prose-blue max-w-none">
                  {blogPost.content.split("\n\n").map(
                    (paragraph: string, index: number) =>
                      paragraph.trim() && (
                        <p
                          key={index}
                          className="mb-4 text-gray-700 leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Saved Blog Posts */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Your Saved Blog Posts
          </h2>

          {savedPosts.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">
                No saved blog posts yet. Generate and save your first post!
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-scroll">
              {savedPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                      {post.title}
                    </h3>
                    <button
                      onClick={() => deleteBlogPost(post.id)}
                      className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-all duration-200 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {post.word_count} words
                    </span>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>
                        {new Date(post.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                    {post.content.substring(0, 150)}...
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                    {post.tags.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{post.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
