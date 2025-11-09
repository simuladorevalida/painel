import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type ExamEdition = {
  id: string
  year: number
  edition: string
  total_questions: number
  duration_minutes: number
  passing_score: number
  avg_score: number | null
  candidates_count: number | null
  approval_rate: number | null
  created_at: string
}

export type Question = {
  id: string
  exam_edition_id: string
  question_number: number
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  option_e: string | null
  correct_answer: string
  explanation: string | null
  topic: string | null
  difficulty: string
  created_at: string
}

export type UserQuiz = {
  id: string
  user_id: string
  exam_edition_id: string
  started_at: string
  completed_at: string | null
  score: number
  total_questions: number
  correct_answers: number
  status: string
  created_at: string
}

export type UserAnswer = {
  id: string
  quiz_id: string
  question_id: string
  user_answer: string | null
  is_correct: boolean
  answered_at: string
  created_at: string
}
