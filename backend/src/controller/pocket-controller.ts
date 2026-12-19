import type { Response } from "express";
import { z } from "zod";
import { pool } from "../application/database.js";
import type { AuthenticatedRequest } from "../middleware/auth-middleware.js";

const savedWordSchema = z.object({
  word: z.string().trim().min(1).max(200),
  phonetic: z.string().max(200).nullable().optional(),
  audio: z.string().url().nullable().optional(),
  translation: z.string().max(5000).nullable().optional(),
  definitions: z.array(z.object({
    definition: z.string().max(5000),
    partOfSpeech: z.string().max(100),
  })).max(100),
  examples: z.array(z.object({
    example: z.string().max(5000),
    partOfSpeech: z.string().max(100),
  })).max(100),
  synonyms: z.array(z.string().max(200)).max(100),
});

const savedWordColumns = `
  id, word, phonetic, audio_url AS audio, translation,
  definitions, examples, synonyms, created_at AS "createdAt"
`;

export class PocketController {
  static async list(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { rows } = await pool.query(
        `SELECT ${savedWordColumns} FROM saved_words WHERE user_id = $1 ORDER BY created_at DESC`,
        [req.userId],
      );
      res.status(200).json({ data: rows });
    } catch (error) {
      console.error("Failed to fetch pocket words:", error);
      res.status(500).json({ error: "Could not load saved words" });
    }
  }

  static async save(req: AuthenticatedRequest, res: Response): Promise<void> {
    const parsed = savedWordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid saved word", details: parsed.error.flatten() });
      return;
    }

    const word = { ...parsed.data, word: parsed.data.word.toLowerCase() };
    try {
      const { rows } = await pool.query(
        `INSERT INTO saved_words
          (user_id, word, phonetic, audio_url, translation, definitions, examples, synonyms)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (user_id, word) DO UPDATE SET
          phonetic = EXCLUDED.phonetic,
          audio_url = EXCLUDED.audio_url,
          translation = EXCLUDED.translation,
          definitions = EXCLUDED.definitions,
          examples = EXCLUDED.examples,
          synonyms = EXCLUDED.synonyms
         RETURNING ${savedWordColumns}`,
        [req.userId, word.word, word.phonetic ?? null, word.audio ?? null,
          word.translation ?? null, JSON.stringify(word.definitions),
          JSON.stringify(word.examples), JSON.stringify(word.synonyms)],
      );
      res.status(201).json({ data: rows[0] });
    } catch (error) {
      console.error("Failed to save pocket word:", error);
      res.status(500).json({ error: "Could not save this word" });
    }
  }

  static async remove(req: AuthenticatedRequest, res: Response): Promise<void> {
    const id = req.params.id;
    if (!id || !/^\d+$/.test(id)) {
      res.status(400).json({ error: "Invalid saved word ID" });
      return;
    }

    try {
      const result = await pool.query(
        "DELETE FROM saved_words WHERE id = $1 AND user_id = $2 RETURNING id",
        [id, req.userId],
      );
      if (result.rowCount === 0) {
        res.status(404).json({ error: "Saved word not found" });
        return;
      }
      res.status(204).send();
    } catch (error) {
      console.error("Failed to remove pocket word:", error);
      res.status(500).json({ error: "Could not remove this word" });
    }
  }

  static async count(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const result = await pool.query(
        "SELECT COUNT(*) AS count FROM saved_words WHERE user_id = $1",
        [req.userId],
      );
      const count = parseInt(result.rows[0].count, 10);
      res.status(200).json({ data: count });
    } catch (error) {
      console.error("Failed to count pocket words:", error);
      res.status(500).json({ error: "Could not count saved words" });
    }
  } 
}
