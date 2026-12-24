# Szpieg

Gra towarzyska na telefony, 3–16 osób. Wszyscy widzą to samo miejsce lub rzecz, a jedna osoba tylko napis „Szpieg”.

**Graj:** https://fifsok-star.github.io/Szpieg/

[Film z przykładową rozgrywką (1 min)](https://fifsok-star.github.io/Szpieg/wideo/prezentacja.mp4)

## Instalacja na telefonie

**iPhone, iPad (Safari)**

1. Otwórz stronę gry w Safari.
2. Stuknij Udostępnij (jeśli nie widać ikony, najpierw trzy kropki).
3. Wybierz „Do ekranu początkowego”, potem „Dodaj”.

**Android (Chrome)**

1. Otwórz stronę gry w Chrome.
2. Stuknij trzy kropki w prawym górnym rogu.
3. Wybierz „Dodaj do ekranu głównego” albo „Zainstaluj aplikację” i potwierdź.

W Messengerze lub WhatsAppie najpierw otwórz link w przeglądarce. Te same kroki są w grze pod „Zainstaluj grę”.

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
