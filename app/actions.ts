"use server"

export async function getWordInfo(word: string): Promise<unknown> {
    const apiKey = process.env.MERRIAM_WEBSTER_API_KEY;
    if (!apiKey) {
        console.error("MERRIAM_WEBSTER_API_KEY is not configured");
        return null;
    }

    const res = await fetch(
        `https://dictionaryapi.com/api/v3/references/collegiate/json/${encodeURIComponent(word)}?key=${apiKey}`
    );
    if (!res.ok) {
        return null;
    }
    return res.json();
}
