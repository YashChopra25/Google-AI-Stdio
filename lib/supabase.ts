import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Recipe = {
  id: string
  title: string
  ingredients: string[]
  instructions: string
  prep_time: number
  servings: number
  difficulty: string
  cuisine_type: string
  created_at: string
  user_id: string
}

export type BlogPost = {
  id: string
  title: string
  content: string
  topic: string
  tags: string[]
  word_count: number
  created_at: string
  user_id: string
}