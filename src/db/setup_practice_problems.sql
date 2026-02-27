-- Create practice_problems table
CREATE TABLE IF NOT EXISTS practice_problems (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) NOT NULL,
  category TEXT NOT NULL,
  starter_code TEXT,
  solution TEXT,
  test_cases JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Enable Row Level Security
ALTER TABLE practice_problems ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access (only allow specific admin email)
-- Note: Since RLS doesn't directly support email checks, we'll use a security definer function
CREATE OR REPLACE FUNCTION is_admin_user()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM auth.users
    WHERE id = auth.uid()
    AND email = 'ksparth12@gmail.com'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Policy for SELECT: only admins can view
CREATE POLICY "Admins can view practice problems" ON practice_problems
  FOR SELECT USING (is_admin_user());

-- Policy for INSERT: only admins can create
CREATE POLICY "Admins can create practice problems" ON practice_problems
  FOR INSERT WITH CHECK (is_admin_user());

-- Policy for UPDATE: only admins can update
CREATE POLICY "Admins can update practice problems" ON practice_problems
  FOR UPDATE USING (is_admin_user()) WITH CHECK (is_admin_user());

-- Policy for DELETE: only admins can delete
CREATE POLICY "Admins can delete practice problems" ON practice_problems
  FOR DELETE USING (is_admin_user());

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_practice_problems_created_at ON practice_problems(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_practice_problems_difficulty ON practice_problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_practice_problems_category ON practice_problems(category);
