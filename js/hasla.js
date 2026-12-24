// Hasła: nazwa | grupa (podobne trafiają razem na listę szpiega) | obrazki
const MIEJSCA_TXT = `
Plaża|woda|🏖️ 🐚 🩴
Bezludna wyspa|woda|🏝️ 🥥 🦀
Aquapark|woda|🛝 🌊 🩱
Basen|woda|🏊 🥽 🩳
Sauna|woda|🧖 🪵 💧
Port|woda|⚓ 🚢 🐟
Statek wycieczkowy|woda|🛳️ 🍹 🌅
Łódź podwodna|woda|🌊 🐙 🧭
Latarnia morska|woda|🔦 🌊 ⛵
Akwarium|woda|🐠 🦈 🪸
Staw rybny|woda|🎣 🐟 🪱
Wodospad|woda|🏞️ 💦 🌈
Kąpielisko nad jeziorem|woda|🛶 🦆 🌾
Las|natura|🌲 🍄 🦔
Dżungla|natura|🌴 🐒 🦜
Pustynia|natura|🏜️ 🐪 🌵
Jaskinia|natura|🦇 🪨 🔦
Wulkan|natura|🌋 🔥 🪨
Szczyt góry|natura|🏔️ 🧗 🥾
Biegun północny|natura|🧊 🐻‍❄️ ❄️
Pole namiotowe|natura|🏕️ 🔥 🎒
Park miejski|natura|🌳 🐿️ 🚲
Ogród botaniczny|natura|🌺 🪴 🦋
Sad|natura|🍎 🌳 🧺
Winnica|natura|🍇 🍷 🌄
Łąka|natura|🌼 🐝 🐞
Safari|natura|🦁 🦒 🚙
Schronisko górskie|natura|🏔️ 🍲 🥾
Gospodarstwo rolne|natura|🚜 🐄 🐔
Pasieka|natura|🐝 🍯 🌻
Stadnina koni|natura|🐎 🐴 🌾
Zoo|rozrywka|🦓 🐘 🦒
Cyrk|rozrywka|🎪 🤡 🤹
Wesołe miasteczko|rozrywka|🎡 🎢 🍭
Kino|rozrywka|🎬 🍿 🎟️
Teatr|rozrywka|🎭 👏 🎟️
Opera|rozrywka|🎻 🎭 👗
Muzeum|rozrywka|🏛️ 🖼️ 🏺
Koncert rockowy|rozrywka|🎸 🎤 🤘
Dyskoteka|rozrywka|🪩 💃 🎧
Kasyno|rozrywka|🎰 🎲 🃏
Kręgielnia|rozrywka|🎳 👟 🍕
Salon gier|rozrywka|🕹️ 👾 🎮
Stadion|rozrywka|🏟️ ⚽ 📣
Skatepark|rozrywka|🛹 🛼 🧢
Lodowisko|rozrywka|⛸️ ❄️ 🧤
Stok narciarski|rozrywka|⛷️ 🚠 🏔️
Siłownia|rozrywka|🏋️ 💪 🧴
Tor wyścigowy|rozrywka|🏎️ 🏁 🛞
Karaoke bar|rozrywka|🎤 🎶 🍻
Escape room|rozrywka|🗝️ 🧩 🔒
Studio telewizyjne|rozrywka|📺 🎥 🎙️
Plan filmowy|rozrywka|🎬 🎥 💄
Festiwal muzyczny|rozrywka|🎪 🎶 ⛺
Pole golfowe|rozrywka|⛳ 🏌️ 🌳
Ring bokserski|rozrywka|🥊 🔔 🩹
Samolot|transport|✈️ 🧳 ☁️
Lotnisko|transport|🛫 🛂 🧳
Pociąg|transport|🚆 🎫 🥪
Metro|transport|🚇 🎧 🎫
Autobus miejski|transport|🚌 🎫 🚏
Balon na ogrzane powietrze|transport|🎈 ☁️ 🔥
Stacja kosmiczna|transport|🛰️ 👩‍🚀 🌍
Księżyc|transport|🌕 👨‍🚀 🚀
Stacja benzynowa|transport|⛽ 🚗 🌭
Parking podziemny|transport|🅿️ 🚗 🎫
Tramwaj|transport|🚊 🎫 🚏
Taksówka|transport|🚕 📍 💵
Kabina ciężarówki|transport|🚛 🛣️ ☕
Autostrada|transport|🛣️ 🚙 🚧
Kolejka górska|rozrywka|🎢 😱 🎫
Supermarket|uslugi|🛒 🥦 🧾
Targ warzywny|uslugi|🥕 🧺 🍅
Galeria handlowa|uslugi|🛍️ 👗 🍦
Piekarnia|uslugi|🥐 🥖 🥨
Restauracja|uslugi|🍽️ 🍷 👨‍🍳
Bar mleczny|uslugi|🥟 🥛 🍲
Pizzeria|uslugi|🍕 🔥 🧀
Kawiarnia|uslugi|☕ 🍰 📖
Lodziarnia|uslugi|🍦 🍨 🍓
Fryzjer|uslugi|💇 ✂️ 💈
Salon tatuażu|uslugi|🐉 🖋️ 💪
Bank|uslugi|🏦 💰 💳
Poczta|uslugi|🏤 📦 ✉️
Urząd|uslugi|🗂️ 📝 🕰️
Hotel|uslugi|🏨 🛎️ 🛏️
Pralnia samoobsługowa|uslugi|🧺 🧦 🫧
Warsztat samochodowy|uslugi|🔧 🚗 🛞
Myjnia samochodowa|uslugi|🫧 🚗 🧽
Kwiaciarnia|uslugi|💐 🌷 🎀
Sklep z zabawkami|uslugi|🧸 🪀 🚂
Sklep zoologiczny|uslugi|🐹 🐠 🦴
Pchli targ|uslugi|🪆 🕰️ 📻
Weterynarz|uslugi|🐕 🩺 🐈
Dentysta|uslugi|🦷 🪥 😬
Apteka|uslugi|💊 🧴 🌡️
Szpital|praca|🏥 🩺 🚑
Szkoła|praca|🏫 📚 ✏️
Przedszkole|praca|🧸 🖍️ 🧩
Uniwersytet|praca|🎓 📚 🏛️
Biblioteka|praca|📚 🤫 👓
Laboratorium|praca|🧪 🔬 🥼
Biuro|praca|💼 💻 ☕
Magazyn|praca|📦 🏗️ 🦺
Fabryka czekolady|praca|🍫 🏭 🍬
Budowa|praca|🏗️ 🧱 👷
Kopalnia|praca|⛏️ 🪨 🔦
Remiza strażacka|praca|🚒 🧯 👨‍🚒
Komisariat policji|praca|🚓 👮 📋
Więzienie|praca|⛓️ 🔒 🗝️
Sala sądowa|praca|⚖️ 📜 👩‍⚖️
Baza wojskowa|praca|🪖 🎖️ ⛺
Browar|praca|🍺 🍻 🌾
Oczyszczalnia ścieków|praca|🚰 🪠 🏭
Wysypisko śmieci|praca|🗑️ ♻️ 🐀
Kuchnia|dom|🍳 🍲 🔪
Łazienka|dom|🛁 🧼 🪥
Sypialnia|dom|🛏️ 🌙 🧸
Strych|dom|🕸️ 📦 🪜
Piwnica|dom|🫙 🕸️ 🚲
Garaż|dom|🚗 🔧 🪜
Balkon|dom|🪴 ☀️ 🪑
Ogródek działkowy|dom|🥕 🌻 🍖
Winda|dom|🛗 🪞 🔢
Klatka schodowa|dom|🚪 📬 🪜
Plac zabaw|dom|🛝 🪣 🧒
Domek na drzewie|dom|🌳 🪜 🔭
Kościół|historia|⛪ 🕯️ 🔔
Cmentarz|historia|🪦 🕯️ 💐
Zamek|historia|🏰 👑 🐉
Piramida|historia|🐫 🏺 ☀️
Statek piracki|historia|🏴‍☠️ 🦜 🪙
Dziki Zachód|historia|🤠 🐎 🌵
Nawiedzony dom|historia|🏚️ 👻 🕸️
Igloo|historia|🧊 🐧 🐟
Ruiny świątyni|historia|🏛️ 🌿 🪨
Obserwatorium astronomiczne|historia|🔭 🌌 🪐
Wesele|impreza|💒 👰 🎂
Urodziny dziecka|impreza|🎂 🎈 🎁
Wigilia u babci|impreza|🎄 🥟 👵
Sylwester na rynku|impreza|🎆 🍾 🕛
Grill u znajomych|impreza|🍖 🔥 🍺
Jarmark bożonarodzeniowy|impreza|🎄 🍷 🎅
Studniówka|impreza|💃 🕺 📸
Ognisko harcerskie|impreza|🔥 🎶 ⛺
Most|miasto|🌉 🚶 🌊
Rynek starego miasta|miasto|⛲ 🕊️ 🏘️
Dach wieżowca|miasto|🏙️ 🚁 🌇
Tunel|miasto|🚇 💡 🚗
Przystanek autobusowy|miasto|🚏 ☔ ⌚
Dworzec kolejowy|miasto|🚉 🧳 🕰️`;

const RZECZY_TXT = `
Parasol|codzienne|☂️
Zegarek|codzienne|⌚
Budzik|codzienne|⏰
Okulary przeciwsłoneczne|codzienne|🕶️
Okulary korekcyjne|codzienne|👓
Portmonetka|codzienne|👛
Klucz do mieszkania|codzienne|🔑
Plecak|codzienne|🎒
Walizka|codzienne|🧳
Szczoteczka do zębów|lazienka|🪥
Mydło|lazienka|🧼
Lustro|lazienka|🪞
Grzebień|lazienka|🪮
Maszynka do golenia|lazienka|🪒
Papier toaletowy|lazienka|🧻
Szminka|lazienka|💄
Lakier do paznokci|lazienka|💅
Krem do opalania|lazienka|🧴
Gąbka|lazienka|🧽
Wanna|lazienka|🛁
Sedes|lazienka|🚽
Przepychacz do zlewu|lazienka|🪠
Miotła|dom|🧹
Wiadro|dom|🪣
Kosz na śmieci|dom|🗑️
Kanapa|dom|🛋️
Łóżko|dom|🛏️
Krzesło|dom|🪑
Drzwi|dom|🚪
Świeca|dom|🕯️
Żarówka|dom|💡
Latarka|dom|🔦
Wazon|dom|🏺
Roślina doniczkowa|dom|🪴
Obraz na ścianie|dom|🖼️
Drabina|narzedzia|🪜
Młotek|narzedzia|🔨
Śrubokręt|narzedzia|🪛
Piła|narzedzia|🪚
Klucz francuski|narzedzia|🔧
Siekiera|narzedzia|🪓
Skrzynka z narzędziami|narzedzia|🧰
Śruba|narzedzia|🔩
Magnes|narzedzia|🧲
Łańcuch|narzedzia|⛓️
Kłódka|narzedzia|🔒
Gaśnica|narzedzia|🧯
Cegła|narzedzia|🧱
Igła z nitką|narzedzia|🪡
Agrafka|narzedzia|🧷
Nożyczki|biuro|✂️
Spinacz|biuro|📎
Ołówek|biuro|✏️
Długopis|biuro|🖊️
Linijka|biuro|📏
Pinezka|biuro|📌
Książka|biuro|📖
Gazeta|biuro|📰
Koperta|biuro|✉️
Kalendarz|biuro|📅
Pędzel|biuro|🖌️
Kredki|biuro|🖍️
Globus|biuro|🌍
Mapa|biuro|🗺️
Telefon|elektronika|📱
Laptop|elektronika|💻
Telewizor|elektronika|📺
Radio|elektronika|📻
Słuchawki|elektronika|🎧
Aparat fotograficzny|elektronika|📷
Pad do konsoli|elektronika|🎮
Bateria|elektronika|🔋
Wtyczka|elektronika|🔌
Drukarka|elektronika|🖨️
Mikrofon|elektronika|🎤
Robot|elektronika|🤖
Liczydło|elektronika|🧮
Patelnia|kuchnia|🍳
Nóż kuchenny|kuchnia|🔪
Sztućce|kuchnia|🍴
Łyżka|kuchnia|🥄
Kubek|kuchnia|☕
Czajnik|kuchnia|🫖
Pałeczki|kuchnia|🥢
Słoik|kuchnia|🫙
Solniczka|kuchnia|🧂
Kieliszek|kuchnia|🍷
Butelka dla niemowlaka|kuchnia|🍼
Pizza|jedzenie|🍕
Kanapka|jedzenie|🥪
Hot dog|jedzenie|🌭
Pierogi|jedzenie|🥟
Sushi|jedzenie|🍣
Jajko|jedzenie|🥚
Ser|jedzenie|🧀
Chleb|jedzenie|🍞
Miód|jedzenie|🍯
Lody|jedzenie|🍦
Tort|jedzenie|🎂
Pączek|jedzenie|🍩
Czekolada|jedzenie|🍫
Lizak|jedzenie|🍭
Popcorn|jedzenie|🍿
Banan|jedzenie|🍌
Arbuz|jedzenie|🍉
Cytryna|jedzenie|🍋
Truskawka|jedzenie|🍓
Ananas|jedzenie|🍍
Czosnek|jedzenie|🧄
Cebula|jedzenie|🧅
Papryczka chili|jedzenie|🌶️
Marchewka|jedzenie|🥕
Grzyb|jedzenie|🍄
Kokos|jedzenie|🥥
Czapka z daszkiem|ubrania|🧢
Kapelusz|ubrania|🎩
Szalik|ubrania|🧣
Rękawiczki|ubrania|🧤
Skarpetki|ubrania|🧦
Koszula z krawatem|ubrania|👔
Suknia|ubrania|👗
Dżinsy|ubrania|👖
Majtki|ubrania|🩲
Szpilki|ubrania|👠
Trampki|ubrania|👟
Klapki|ubrania|🩴
Buty trekkingowe|ubrania|🥾
Kask ratownika|ubrania|⛑️
Pierścionek|ubrania|💍
Korona|ubrania|👑
Rower|pojazdy|🚲
Hulajnoga|pojazdy|🛴
Deskorolka|pojazdy|🛹
Motocykl|pojazdy|🏍️
Traktor|pojazdy|🚜
Karetka|pojazdy|🚑
Rakieta kosmiczna|pojazdy|🚀
Helikopter|pojazdy|🚁
Żaglówka|pojazdy|⛵
Kajak|pojazdy|🛶
Wózek sklepowy|pojazdy|🛒
Wózek inwalidzki|pojazdy|🦽
Spadochron|pojazdy|🪂
Opona|pojazdy|🛞
Sanki|sport|🛷
Narty|sport|🎿
Łyżwy|sport|⛸️
Piłka nożna|sport|⚽
Piłka tenisowa|sport|🎾
Rękawice bokserskie|sport|🥊
Łuk|sport|🏹
Kula do kręgli|sport|🎳
Wędka|sport|🎣
Medal|sport|🏅
Puchar|sport|🏆
Namiot|sport|⛺
Kompas|sport|🧭
Pluszowy miś|zabawa|🧸
Latawiec|zabawa|🪁
Jo-jo|zabawa|🪀
Balon|zabawa|🎈
Puzzle|zabawa|🧩
Kostka do gry|zabawa|🎲
Karty do gry|zabawa|🃏
Bańki mydlane|zabawa|🫧
Fajerwerki|zabawa|🎆
Prezent|zabawa|🎁
Choinka|zabawa|🎄
Matrioszka|zabawa|🪆
Kula dyskotekowa|zabawa|🪩
Szklana kula|zabawa|🔮
Gitara|muzyka|🎸
Pianino|muzyka|🎹
Skrzypce|muzyka|🎻
Trąbka|muzyka|🎺
Bęben|muzyka|🥁
Akordeon|muzyka|🪗
Dzwonek|muzyka|🔔
Megafon|muzyka|📣
Termometr|nauka|🌡️
Strzykawka|nauka|💉
Plaster|nauka|🩹
Stetoskop|nauka|🩺
Tabletka|nauka|💊
Mikroskop|nauka|🔬
Teleskop|nauka|🔭
Lupa|nauka|🔍
Kule ortopedyczne|nauka|🩼
Ząb|nauka|🦷
Kwiat|natura|🌹
Kaktus|natura|🌵
Kamień|natura|🪨
Muszla|natura|🐚
Pióro|natura|🪶
Drewno na opał|natura|🪵
Kostka lodu|natura|🧊
Diament|natura|💎
Kość|natura|🦴
Pajęczyna|natura|🕸️
Banknot|inne|💵
Moneta|inne|🪙
Karta płatnicza|inne|💳
Bilet|inne|🎟️
Klepsydra|inne|⏳
Flaga|inne|🚩
Kotwica|inne|⚓
Trumna|inne|⚰️
Znak stopu|inne|🛑
Sygnalizacja świetlna|inne|🚦
Dystrybutor paliwa|inne|⛽`;

const parse = (txt, kat) => txt.trim().split('\n').map((l, i) => {
  const [nazwa, grupa, e] = l.split('|');
  return { id: kat + i, kat, nazwa, grupa, img: e.trim().split(' ') };
});
export const HASLA = { miejsce: parse(MIEJSCA_TXT, 'miejsce'), rzecz: parse(RZECZY_TXT, 'rzecz') };
export const AWATARY = ['🦊','🐸','🐼','🐯','🐨','🦁','🐷','🐵','🐙','🦉','🐧','🦄','🐲','🐰','🐻','🤖','👽','👻','🐱','🐶'];
export const IKONY = ['🕵️','🏆','🤫','🎉','🔗','🎯','💨','👀','📱','🔇','🔊','👑','🥇','🥈','🥉','🙈'];
export const plik = e => 'img/' + [...e].map(c => c.codePointAt(0).toString(16).padStart(4,'0')).join('-') + '.webp';
