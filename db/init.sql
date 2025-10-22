CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  parent_id INT REFERENCES skills(id)
);

CREATE TABLE IF NOT EXISTS lessons (
  id SERIAL PRIMARY KEY,
  skill_id INT REFERENCES skills(id),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  est_minutes INT DEFAULT 8,
  content_md TEXT NOT NULL,
  embedding vector(768)
);

CREATE TABLE IF NOT EXISTS exercises (
  id SERIAL PRIMARY KEY,
  lesson_id INT REFERENCES lessons(id),
  type TEXT CHECK (type IN ('mcq','code')) NOT NULL,
  prompt TEXT NOT NULL,
  starter_code TEXT,
  tests_yaml TEXT
);

CREATE TABLE IF NOT EXISTS submissions (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  exercise_id INT REFERENCES exercises(id),
  code TEXT,
  score INT,
  feedback TEXT,
  runtime_ms INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  lesson_id INT REFERENCES lessons(id),
  due_at TIMESTAMPTZ,
  ef REAL DEFAULT 2.3,
  interval_days INT DEFAULT 1
);
