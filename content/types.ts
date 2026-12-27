export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Text = Record<Lang, string>;

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);
