# kpopfestival.eu

Web K-POP Festivala Croatia (Arena Pula, 7. 8. 2027.).

Statična stranica bez builda: `index.html`, `pravno.html` (impresum, privatnost, kolačići, uvjeti), `consent.js` (privola za kolačiće), `img/`, `fonts/` (fontovi na vlastitom poslužitelju).

## Objava
Push na `main` pokreće `.github/workflows/deploy.yml`: cPanel povuče repozitorij i kopira datoteke prema `.cpanel.yml`.

## Analitika i oglasi
Ne dodavati skripte izravno u HTML. Učitavati ih samo uz privolu:

```js
kpfConsent.when('analytics', () => { /* npr. Google Analytics */ });
kpfConsent.when('marketing', () => { /* npr. Meta Pixel */ });
```
Nakon dodavanja dopuniti tablicu kolačića u `pravno.html`.
