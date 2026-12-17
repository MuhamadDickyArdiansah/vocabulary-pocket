CREATE TABLE IF NOT EXISTS saved_words (
  id BIGSERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  word TEXT NOT NULL,
  phonetic TEXT,
  audio_url TEXT,
  translation TEXT,
  definitions JSONB NOT NULL DEFAULT '[]'::jsonb,
  examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  synonyms JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT saved_words_user_word_unique UNIQUE (user_id, word)
);

CREATE INDEX IF NOT EXISTS saved_words_user_created_idx
  ON saved_words (user_id, created_at DESC);
