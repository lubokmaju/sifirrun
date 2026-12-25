# Lari Sifir

Game larian matematik untuk budak 7 hingga 12 tahun, dalam dunia berhantu: sifir, tambah, tolak dan bahagi.

**Main di sini:** https://lubokmaju.github.io/sifirrun/

## Cara main
- Pelari lari sendiri. Tekan jawapan yang betul sebelum sampai ke pintu (atau kekunci 1, 2, 3).
- Salah atau lambat di pintu: hilang satu nyawa. Ada 3 nyawa.
- Soalan 5, 10 dan 15 ialah simpang. Salah atau lambat di situ, jatuh dan ulang level.
- 15 soalan setiap level, dan level mesti dimain ikut turutan.

| Level | × Sifir | + Tambah | − Tolak | ÷ Bahagi |
|---|---|---|---|---|
| 1 | Sifir 2–5 | Hasil hingga 20 | Dalam 20 | Bahagi 2–5 |
| 2 | Sifir 6–9 | 2 digit + 1 digit | 2 digit − 1 digit | Bahagi 6–9 |
| 3 | Sifir 10–12 | 2 digit + 2 digit | 2 digit − 2 digit | Bahagi 10–12 |
| 4 | 11–99 × 1 digit | 3 digit | 3 digit | 2–3 digit ÷ 1 digit |

Latar belakang dipilih rawak setiap kali mula: 16 dunia (4 kuil, 4 hutan, 4 laut, 4 sekolah). Semua keluar dahulu sebelum berulang. Raja hantu muncul di Level 4.

## Install
- **Android:** buka link dalam Chrome, tekan **Install ke skrin utama** di menu game.
- **iPhone/iPad:** buka dalam Safari, tekan Share, kemudian **Add to Home Screen**.

Selepas dibuka sekali dengan internet, game boleh dimain offline.

## Ubah suai
HTML, CSS dan JavaScript biasa, tiada proses build.

- `game.js`: tetapan level di bahagian atas (`DARAB`, `TAMBAH`, `TOLAK`, `BAHAGI`: soalan, masa menjawab, kelajuan; `TEMA`: warna)
- `lukis.js`: avatar dan hantu
- `audio.js`: semua bunyi, dijana terus dalam browser
- `sw.js`: main offline. Tukar nombor versi `V` setiap kali kemas kini.

Font Creepster dan Baloo 2 di bawah lesen SIL Open Font License.
