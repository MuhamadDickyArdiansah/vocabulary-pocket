const DICTIONARY_URL = "https://api.dictionaryapi.dev/api/v2/entries/en";
const TRANSLATION_URL = "https://api.mymemory.translated.net/get";

type DictionaryApiEntry = {
  word: string;
  phonetic?: string;
  phonetics?: Array<{ text?: string; audio?: string }>;
  meanings?: Array<{
    partOfSpeech?: string;
    synonyms?: string[];
    definitions?: Array<{
      definition?: string;
      example?: string;
      synonyms?: string[];
    }>;
  }>;
};

type TranslationApiResponse = {
  responseStatus?: number;
  responseData?: { translatedText?: string };
};

export type DictionaryDefinition = {
  definition: string;
  partOfSpeech: string;
};

export type DictionaryExample = {
  example: string;
  partOfSpeech: string;
};

export type DictionaryResult = {
  word: string;
  phonetic: string | null;
  audio: string | null;
  translation: string | null;
  definitions: DictionaryDefinition[];
  examples: DictionaryExample[];
  synonyms: string[];
};

async function getTranslation(word: string, signal?: AbortSignal): Promise<string | null> {
  const params = new URLSearchParams({ q: word, langpair: "en|id" });
  try {
    const response = await fetch(`${TRANSLATION_URL}?${params}`, { signal });
    if (!response.ok) return null;

    const payload = (await response.json()) as TranslationApiResponse;
    if (payload.responseStatus !== 200) return null;
    const translation = payload.responseData?.translatedText?.trim();
    return translation || null;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    // Dictionary definitions are still useful when the translation service is down.
    return null;
  }
}

export async function getDictionary(
  word: string,
  signal?: AbortSignal,
): Promise<DictionaryResult> {
  const query = word.trim();
  if (!query) throw new Error("Enter a word to look up.");

  const response = await fetch(`${DICTIONARY_URL}/${encodeURIComponent(query)}`, { signal });
  if (response.status === 404) throw new Error("Word not found. Check the spelling and try again.");
  if (!response.ok) throw new Error("The dictionary service is unavailable. Try again shortly.");

  const entries = (await response.json()) as DictionaryApiEntry[];
  const entry = entries.find((item) => item.word) ?? entries[0];
  if (!entry) throw new Error("No dictionary entry was returned for this word.");

  const meanings = entry.meanings ?? [];
  const definitions = meanings.flatMap((meaning) =>
    (meaning.definitions ?? [])
      .filter((item): item is typeof item & { definition: string } => Boolean(item.definition))
      .map((item) => ({
        definition: item.definition,
        partOfSpeech: meaning.partOfSpeech ?? "",
      })),
  );
  const examples = meanings.flatMap((meaning) =>
    (meaning.definitions ?? [])
      .filter((item): item is typeof item & { example: string } => Boolean(item.example))
      .map((item) => ({ example: item.example, partOfSpeech: meaning.partOfSpeech ?? "" })),
  );
  const synonyms = [...new Set([
    ...meanings.flatMap((meaning) => meaning.synonyms ?? []),
    ...meanings.flatMap((meaning) =>
      (meaning.definitions ?? []).flatMap((item) => item.synonyms ?? []),
    ),
  ])];

  const translation = await getTranslation(entry.word, signal);
  const audioUrl = entry.phonetics?.find((item) => item.audio)?.audio;
  return {
    word: entry.word,
    phonetic: entry.phonetic ?? entry.phonetics?.find((item) => item.text)?.text ?? null,
    // Some dictionary entries return protocol-relative or path-relative media URLs.
    audio: audioUrl ? new URL(audioUrl, "https://api.dictionaryapi.dev").toString() : null,
    translation,
    definitions,
    examples,
    synonyms,
  };
}

