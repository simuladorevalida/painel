/*
  # Create Revalida Quiz System Schema

  1. New Tables
    - `exam_editions`
      - `id` (uuid, primary key)
      - `year` (integer)
      - `edition` (text, e.g., "1ª Aplicação", "2ª Aplicação")
      - `total_questions` (integer)
      - `duration_minutes` (integer)
      - `passing_score` (numeric)
      - `avg_score` (numeric)
      - `candidates_count` (integer)
      - `approval_rate` (numeric)
      - `created_at` (timestamptz)

    - `questions`
      - `id` (uuid, primary key)
      - `exam_edition_id` (uuid, foreign key)
      - `question_number` (integer)
      - `question_text` (text)
      - `option_a` (text)
      - `option_b` (text)
      - `option_c` (text)
      - `option_d` (text)
      - `option_e` (text)
      - `correct_answer` (text)
      - `explanation` (text)
      - `topic` (text)
      - `difficulty` (text)
      - `created_at` (timestamptz)

    - `user_quizzes`
      - `id` (uuid, primary key)
      - `user_id` (uuid)
      - `exam_edition_id` (uuid, foreign key)
      - `started_at` (timestamptz)
      - `completed_at` (timestamptz)
      - `score` (numeric)
      - `total_questions` (integer)
      - `correct_answers` (integer)
      - `status` (text)
      - `created_at` (timestamptz)

    - `user_answers`
      - `id` (uuid, primary key)
      - `quiz_id` (uuid, foreign key)
      - `question_id` (uuid, foreign key)
      - `user_answer` (text)
      - `is_correct` (boolean)
      - `answered_at` (timestamptz)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own quizzes and answers
    - Add policies to read exam editions and questions
*/

-- Create exam_editions table
CREATE TABLE IF NOT EXISTS exam_editions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  year integer NOT NULL,
  edition text NOT NULL,
  total_questions integer DEFAULT 0,
  duration_minutes integer DEFAULT 240,
  passing_score numeric DEFAULT 60.0,
  avg_score numeric,
  candidates_count integer,
  approval_rate numeric,
  created_at timestamptz DEFAULT now()
);

-- Create questions table
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_edition_id uuid REFERENCES exam_editions(id) ON DELETE CASCADE,
  question_number integer NOT NULL,
  question_text text NOT NULL,
  option_a text NOT NULL,
  option_b text NOT NULL,
  option_c text NOT NULL,
  option_d text NOT NULL,
  option_e text,
  correct_answer text NOT NULL,
  explanation text,
  topic text,
  difficulty text DEFAULT 'medium',
  created_at timestamptz DEFAULT now()
);

-- Create user_quizzes table
CREATE TABLE IF NOT EXISTS user_quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  exam_edition_id uuid REFERENCES exam_editions(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  score numeric DEFAULT 0,
  total_questions integer DEFAULT 0,
  correct_answers integer DEFAULT 0,
  status text DEFAULT 'in_progress',
  created_at timestamptz DEFAULT now()
);

-- Create user_answers table
CREATE TABLE IF NOT EXISTS user_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id uuid REFERENCES user_quizzes(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  user_answer text,
  is_correct boolean DEFAULT false,
  answered_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE exam_editions ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_answers ENABLE ROW LEVEL SECURITY;

-- Policies for exam_editions (public read)
CREATE POLICY "Anyone can view exam editions"
  ON exam_editions
  FOR SELECT
  TO authenticated
  USING (true);

-- Policies for questions (public read)
CREATE POLICY "Anyone can view questions"
  ON questions
  FOR SELECT
  TO authenticated
  USING (true);

-- Policies for user_quizzes
CREATE POLICY "Users can view own quizzes"
  ON user_quizzes
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own quizzes"
  ON user_quizzes
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own quizzes"
  ON user_quizzes
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Policies for user_answers
CREATE POLICY "Users can view own answers"
  ON user_answers
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_quizzes
      WHERE user_quizzes.id = user_answers.quiz_id
      AND user_quizzes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own answers"
  ON user_answers
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_quizzes
      WHERE user_quizzes.id = user_answers.quiz_id
      AND user_quizzes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own answers"
  ON user_answers
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_quizzes
      WHERE user_quizzes.id = user_answers.quiz_id
      AND user_quizzes.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_quizzes
      WHERE user_quizzes.id = user_answers.quiz_id
      AND user_quizzes.user_id = auth.uid()
    )
  );

-- Insert sample exam editions
INSERT INTO exam_editions (year, edition, total_questions, duration_minutes, passing_score, avg_score, candidates_count, approval_rate)
VALUES 
  (2024, '1ª Aplicação', 120, 240, 60.0, 58.3, 8542, 45.2),
  (2023, '2ª Aplicação', 120, 240, 60.0, 61.7, 7892, 52.8),
  (2023, '1ª Aplicação', 120, 240, 60.0, 55.9, 9234, 42.5),
  (2022, '2ª Aplicação', 120, 240, 60.0, 63.2, 7123, 56.3),
  (2022, '1ª Aplicação', 120, 240, 60.0, 57.4, 8765, 47.1),
  (2021, '2ª Aplicação', 120, 240, 60.0, 59.8, 6543, 49.6),
  (2021, '1ª Aplicação', 120, 240, 60.0, 54.2, 7891, 39.8)
ON CONFLICT DO NOTHING;
