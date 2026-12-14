# Secondo Taner

## Provarlo sul PC (serve Node 22.12 o più recente)
    npm install
    npm run dev        # http://localhost:4321

## Caricare una tanerata (dopo aver messo il sito su GitHub)
1. Vai su https://app.pagescms.org ed entra con GitHub.
2. Apri il repository del sito, poi "Tanerate" e crea una nuova voce.
3. Carica la copertina, compila le caselle e salva: il sito online si aggiorna da solo.

Il modulo è descritto nel file `.pages.yml`.
Usa solo immagini che hai il diritto di pubblicare.

## Mettere online (una volta sola)
1. Crea un repository su GitHub e caricaci questa cartella.
2. Su Cloudflare crea un progetto Pages collegato al repository, con nome `secondotaner`.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Se il nome è libero avrai `secondotaner.pages.dev`: mettilo nella bio di Instagram.

Prima di pubblicare: cancella i quattro film di esempio e sistema il testo di `src/pages/chi-sono.astro`.
