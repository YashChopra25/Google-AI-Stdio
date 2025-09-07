import Link from 'next/link'
import { ChefHat, PenTool, Sparkles, Users, Star, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-32">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <ChefHat className="h-16 w-16 text-emerald-600" />
            <h1 className="text-6xl font-bold text-gray-800">AI Kitchen</h1>
          </div>
          <p className="text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your cooking and writing with the power of AI. Generate personalized recipes from your ingredients and create compelling blog content effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="/recipes"
              className="group bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                <ChefHat className="h-6 w-6" />
                <span>Start Cooking</span>
              </div>
            </Link>
            <Link
              href="/blog"
              className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                <PenTool className="h-6 w-6" />
                <span>Start Writing</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Powerful AI-Driven Features</h2>
          <p className="text-xl text-gray-600">Everything you need to create amazing recipes and compelling content</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Recipe Finder */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="bg-emerald-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <ChefHat className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">AI Recipe Finder</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Turn your available ingredients into delicious recipes. Get personalized cooking suggestions with detailed instructions, prep times, and dietary considerations.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <span>Smart ingredient matching</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4 text-emerald-500" />
                <span>Dietary preference support</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Star className="h-4 w-4 text-emerald-500" />
                <span>Save and organize recipes</span>
              </div>
            </div>
          </div>

          {/* Blog Generator */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <PenTool className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Blog Content Generator</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Create engaging blog posts on any topic. Choose your tone, length, and style to generate professional content that resonates with your audience.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Sparkles className="h-4 w-4 text-blue-500" />
                <span>Multiple writing tones</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <TrendingUp className="h-4 w-4 text-blue-500" />
                <span>SEO-optimized content</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Star className="h-4 w-4 text-blue-500" />
                <span>Auto-generated tags</span>
              </div>
            </div>
          </div>

          {/* Google AI Integration */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 md:col-span-2 lg:col-span-1">
            <div className="bg-purple-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Google AI Powered</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Leveraging Google&apos;s advanced AI technology to provide intelligent, contextual, and creative suggestions for both cooking and content creation.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Sparkles className="h-4 w-4 text-purple-500" />
                <span>Advanced AI models</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <TrendingUp className="h-4 w-4 text-purple-500" />
                <span>Continuously improving</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Star className="h-4 w-4 text-purple-500" />
                <span>High-quality outputs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of users who are already creating amazing recipes and compelling content with AI Kitchen.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="/recipes"
              className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
            >
              Explore Recipes
            </Link>
            <Link
              href="/blog"
              className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-200 transform hover:scale-105"
            >
              Generate Content
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}