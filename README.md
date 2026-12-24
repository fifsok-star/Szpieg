# Szpieg

Gra towarzyska na telefony, 3–8 osób. Wszyscy widzą to samo miejsce lub rzecz, a jedna osoba tylko napis „Szpieg”.

**Graj:** https://fifsok-star.github.io/Szpieg/

## Włączenie strony

Settings → Pages → Source: *Deploy from a branch* → `main`, folder `/ (root)` → Save.

## Pliki

- `js/hasla.js` – miejsca i rzeczy (`nazwa|grupa|obrazki`)
- `js/pytania.js` – pytania, jedno w linii
- `js/silnik.js` – zasady i punkty
- `js/siec.js`, `js/pokoj.js` – pokoje online (publiczne serwery MQTT i równolegle PeerJS, wiadomości szyfrowane)
- `js/karta.js` – uchylanie karty
- `sw.js` – działanie jako aplikacja (PWA)

Bez budowania i bez zależności: po zmianie pliku wystarczy wypchnąć go na `main`.

## Licencje

Obrazki: Fluent Emoji (Microsoft, MIT). Czcionki: Shrikhand i Rubik (OFL). Kody QR: qrcode-generator (Kazuhiko Arase, MIT). Połączenia: PeerJS (MIT).
