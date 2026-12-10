/** Kanoniczny adres produkcyjny. Jedno źródło prawdy dla metadanych, robots i sitemapy. */
export const SITE_URL = 'https://vlcode.pl';

export const PHONE = { display: '664 962 979', href: 'tel:+48664962979' };

/**
 * Messenger strony VL Code na Facebooku (facebook.com/VLCode). Celowo messenger.com/t/…, a nie m.me:
 * na iPhonie m.me otwierało stronę Facebooka zamiast aplikacji, a ten link otwiera aplikację (test 2026-12-10).
 * Na telefonie otwieramy go w tej samej karcie (tak był testowany), na komputerze w nowej.
 */
export const MESSENGER = { href: 'https://www.messenger.com/t/1423234660883491' };

/** Wersja EN wyłączona do czasu ostatecznych tekstów PL — przełącznik ukryty, zapisany wybór ignorowany. */
export const EN_ENABLED = false;
