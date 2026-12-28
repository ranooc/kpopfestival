# kpopfestival.eu

Web K-POP Festivala Croatia (Arena Pula, 7. 8. 2027.). Organizator: Art Hill.

Statična stranica: `index.html` i mapa `img/`. Bez builda.

## Objava
Svaki push na granu `main` automatski prenosi datoteke na cPanel preko FTP-a
(`.github/workflows/deploy.yml`). Potrebne tajne u GitHubu
(Settings → Secrets and variables → Actions):

- `FTP_SERVER` – npr. `ftp.kpopfestival.eu` ili adresa poslužitelja s cPanela
- `FTP_USERNAME` – FTP račun ograničen na mapu domene
- `FTP_PASSWORD`

Ručno pokretanje: Actions → Objava na cPanel → Run workflow.
