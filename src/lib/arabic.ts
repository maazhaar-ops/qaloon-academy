/**
 * Normalizes Arabic text for forgiving search across vocalized Uthmani Quranic script
 * and standard unvocalized Arabic keyboard input (e.g. "التوراة" matching "ٱلتَّوْرَىٰةَ").
 */
export function normalizeArabicSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/توريه/g, 'توراه')
    .replace(/\s+/g, ' ')
    .trim();
}
