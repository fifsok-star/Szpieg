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
Dworzec kolejowy|miasto|🚉 🧳 🕰️
Molo|woda|🌊 🎣 🌅
Prom|woda|⛴️ 🚗 🌊
Jacht|woda|⛵ 🥂 🧭
Rafa koralowa|woda|🪸 🤿 🐠
Wrak statku|woda|🐙 🚢 🪙
Kuter rybacki|woda|🐟 🦞 ⚓
Spływ kajakowy|woda|🛶 🦺 🌊
Gorące źródła|woda|♨️ 🧖 🪨
Delfinarium|woda|🐬 👏 🎟️
Zapora wodna|woda|⚡ 🌊 🏞️
Zamarznięte jezioro|woda|🧊 ⛸️ 🎣
Tratwa na oceanie|woda|🪵 🦈 🌊
Jacuzzi|woda|🫧 🥂 🛁
Platforma wiertnicza|woda|🛢️ 👷 🌊
Hawaje|woda|🌺 🏄 🍍
Bagno|natura|🐊 🐸 🌿
Lodowiec|natura|🧊 🏔️ 🥶
Wielki Kanion|natura|🦅 🏜️ 🪨
Pole kukurydzy|natura|🌽 🚜 🐦
Pole słoneczników|natura|🌻 ☀️ 🐝
Pole lawendy|natura|🪻 👒 🐝
Plantacja herbaty|natura|🍵 🌿 👒
Szklarnia|natura|🍅 🌱 ☀️
Grzybobranie|natura|🍄 🧺 🌲
Bacówka|natura|🐑 🧀 🏔️
Kurnik|natura|🐔 🥚 🐣
Obora|natura|🐄 🥛 🪣
Mrowisko|natura|🐜 👑 🌲
Bocianie gniazdo|natura|🪺 🐸 ☁️
Rezerwat pand|natura|🐼 🎋 🎍
Terrarium|natura|🦎 🐍 🐢
Motylarnia|natura|🦋 🌺 🌿
Papugarnia|natura|🦜 🥜 🌴
Oaza|natura|🌴 🐪 💧
Laponia|natura|🦌 ❄️ 🎅
Antarktyda|natura|🐧 🧊 📡
Park linowy|rozrywka|🪢 🌲 ⛑️
Park trampolin|rozrywka|🤸 🧦 🎈
Pole do paintballa|rozrywka|🔫 🎨 🥽
Tor gokartowy|rozrywka|🏁 🏎️ ⛑️
Filharmonia|rozrywka|🎼 🎻 👏
Galeria sztuki|rozrywka|🖼️ 🎨 🧐
Muzeum figur woskowych|rozrywka|🕯️ 👑 📸
Gabinet krzywych luster|rozrywka|🪞 😵‍💫 🎪
Planetarium|rozrywka|🪐 🌌 🔭
Wyścigi konne|rozrywka|🏇 🏆 👒
Klub bilardowy|rozrywka|🎱 🍺 🎵
Turniej szachowy|rozrywka|♟️ ⏱️ 🤔
Kort tenisowy|rozrywka|🎾 👟 🏆
Boisko szkolne|rozrywka|⚽ 🥅 👟
Sala gimnastyczna|rozrywka|🏀 🤸 👟
Szkoła tańca|rozrywka|🩰 💃 🕺
Klub jazzowy|rozrywka|🎷 🍸 🎹
Kabaret|rozrywka|🤣 🎤 🎭
Pokaz mody|rozrywka|👠 👗 📸
Pokaz magii|rozrywka|🎩 🐇 🪄
Maraton|rozrywka|🏃 🏅 💧
Igrzyska olimpijskie|rozrywka|🏅 🔥 🏟️
Strzelnica|rozrywka|🎯 🥽 🎧
Sala zabaw|rozrywka|🛝 🎈 🧦
Kawiarnia z planszówkami|rozrywka|🎲 ☕ ♟️
Studio nagrań|rozrywka|🎙️ 🎧 🎚️
Konwent fantastyki|rozrywka|🧙 👾 📚
Ścianka wspinaczkowa|rozrywka|🧗 🪢 👟
Park dinozaurów|rozrywka|🦖 🦕 🌴
Strefa kibica|rozrywka|📺 ⚽ 🍺
Kino samochodowe|rozrywka|🚗 🍿 🎬
Kurs gotowania|rozrywka|👩‍🍳 🥘 📝
Pracownia ceramiki|rozrywka|🏺 🤲 🎨
Rodeo|rozrywka|🐂 🤠 👏
Teleturniej|rozrywka|❓ 💰 🎤
Casting do talent show|rozrywka|⭐ 🎤 😬
Helikopter|transport|🚁 ☁️ 🎧
Statek kosmiczny|transport|🚀 👩‍🚀 🌌
Baza na Marsie|transport|👨‍🚀 🤖 🪐
Karetka|transport|🚑 🩺 🚨
Kamper|transport|🚐 🗺️ 🏕️
Autokar wycieczkowy|transport|🚌 🧳 🎤
Kolejka linowa|transport|🚠 🏔️ 🎿
Tuk-tuk|transport|🛺 🌴 🌶️
Wagon sypialny|transport|🚂 🛏️ 🌙
Kokpit samolotu|transport|👨‍✈️ ☁️ 🎛️
Wieża kontroli lotów|transport|🎧 🛫 🗼
Korek uliczny|transport|🚦 🚗 😤
Przejście dla pieszych|transport|🚸 🚶 🚦
Ścieżka rowerowa|transport|🚲 🔔 🌳
Przejście graniczne|transport|🛂 🚗 🧳
Latający spodek|transport|🛸 👽 🌌
Nauka jazdy|transport|🚗 📝 😰
Cukiernia|uslugi|🧁 🍰 🎂
Sushi bar|uslugi|🍣 🥢 🍵
Budka z kebabem|uslugi|🥙 🔥 🌶️
Fast food|uslugi|🍔 🍟 🥤
Chińska restauracja|uslugi|🥡 🥢 🥠
Pub|uslugi|🍺 🎯 ⚽
Bar z drinkami|uslugi|🍸 🍹 🧊
Sklep mięsny|uslugi|🥩 🥓 🔪
Targ rybny|uslugi|🐟 🦐 🧊
Sklep obuwniczy|uslugi|👟 👠 📦
Księgarnia|uslugi|📚 🔖 ☕
Jubiler|uslugi|💍 💎 ⌚
Optyk|uslugi|👓 👁️ 🔍
Sklep muzyczny|uslugi|🎸 🎹 🎻
Market budowlany|uslugi|🔨 🪜 🧱
Sklep meblowy|uslugi|🛋️ 🪑 🛏️
Lumpeks|uslugi|👕 🧥 👖
Salon sukien ślubnych|uslugi|👰 👗 🪞
Salon kosmetyczny|uslugi|💅 💄 🧖
Salon masażu|uslugi|💆 🕯️ 🪨
Solarium|uslugi|🕶️ ☀️ 🧴
Studio fotograficzne|uslugi|📸 💡 🖼️
Szewc|uslugi|👞 🔨 🧵
Pracownia krawiecka|uslugi|🧵 🪡 👔
Zegarmistrz|uslugi|🕰️ ⌚ 🔧
Lombard|uslugi|📺 💍 💵
Kantor|uslugi|💶 💵 💱
Kiosk|uslugi|📰 🎫 🍬
Paczkomat|uslugi|📦 📱 🔢
Biuro podróży|uslugi|🗺️ ✈️ 🏝️
Hostel|uslugi|🛏️ 🎒 🔑
Salon dla psów|uslugi|🐩 ✂️ 🫧
Schronisko dla zwierząt|uslugi|🐕 🐈 🦴
Kocia kawiarnia|uslugi|🐈 ☕ 🧶
Gabinet wróżki|uslugi|🔮 🕯️ 🐈‍⬛
Gabinet psychologa|uslugi|🧠 🛋️ 📝
Poczekalnia u lekarza|uslugi|🤧 🩺 📰
Sanatorium|uslugi|👵 ♨️ 🚶
Toaleta publiczna|uslugi|🚽 🧻 🪙
Salon samochodowy|uslugi|🚘 🔑 🤝
Złomowisko|uslugi|🔩 🚗 🧲
Porodówka|praca|👶 🏥 🍼
Punkt krwiodawstwa|praca|🩸 💉 🍫
Serwerownia|praca|🖥️ 🔌 🥶
Drukarnia|praca|🖨️ 📰 🎨
Redakcja gazety|praca|📰 ⌨️ ☕
Huta szkła|praca|🔥 🏺 🧤
Kuźnia|praca|🔨 🔥 ⚔️
Tartak|praca|🪵 🪚 🌲
Młyn|praca|🌾 ⚙️ 🍞
Elektrownia jądrowa|praca|☢️ 🏭 ⚡
Fabryka samochodów|praca|🦾 🚗 🏭
Mennica|praca|🪙 💵 🔒
Skarbiec banku|praca|🔐 💰 💎
Call center|praca|🎧 📞 💻
Rozmowa o pracę|praca|🤝 👔 📝
Matura|praca|📝 ⏰ 😰
Pokój nauczycielski|praca|🍎 ☕ 📚
Stołówka szkolna|praca|🍲 🥄 🧒
Akademik|praca|🍜 🎓 🍻
Wykopaliska|praca|🦴 ⛏️ 🏺
Stacja meteorologiczna|praca|🌦️ 🌡️ 📡
Siedziba tajnych służb|praca|🕶️ 🗂️ 💼
Kuchnia restauracji|praca|👨‍🍳 🔥 🔪
Lokal wyborczy|praca|🗳️ 📝 🤫
Salon|dom|🛋️ 📺 🪴
Pokój nastolatka|dom|🎮 🎧 🧦
Spiżarnia|dom|🫙 🥔 🧄
Przedpokój|dom|👟 🔑 🧥
Wnętrze lodówki|dom|🥛 🧀 🧊
Pod łóżkiem|dom|👹 🛏️ 🧦
Wnętrze szafy|dom|👔 🚪 🧦
Dom seniora|dom|👴 👵 ♟️
Piaskownica|dom|🪣 🏰 🧒
Wyspa Wielkanocna|historia|🗿 🌴 🌊
Skansen|historia|🛖 🐔 🌾
Warsztat Świętego Mikołaja|historia|🎅 🧸 🎁
Turniej rycerski|historia|🛡️ ⚔️ 🐎
Lochy|historia|⛓️ 🐀 🕯️
Smocza jama|historia|🐉 💎 🔥
Chatka Baby Jagi|historia|🧙‍♀️ 🍭 🌲
Obóz jaskiniowców|historia|🦣 🔥 🦴
Kryjówka superzłoczyńcy|historia|🦹 🌋 🚀
Atlantyda|historia|🧜‍♀️ 🏛️ 🌊
Arena gladiatorów|historia|⚔️ 🦁 🏛️
Kopalnia soli|historia|🧂 ⛏️ 🕯️
Klasztor|historia|📿 🕯️ 🤫
Bunkier|historia|🥫 🔦 ☢️
Blokowisko|miasto|🏢 🅿️ 🌳
Ciemna uliczka|miasto|🌃 🐈‍⬛ 🗑️
Kanały pod miastem|miasto|🐀 🔦 💧
Wieża widokowa|miasto|🔭 🗼 📸
Nowy Jork|miasto|🗽 🚕 🌆
Tokio|miasto|🍜 🗼 🌸
Paryż|miasto|🥐 🎨 🍷
Wenecja|miasto|🎭 🛶 🍕
Krupówki w Zakopanem|miasto|🧀 🏔️ 🛷
Nadmorski deptak|miasto|🍦 🧇 🐚
Karnawał w Rio|impreza|🪶 💃 🥁
Obiad u teściowej|impreza|🍲 👵 🥔
Kulig|impreza|🛷 🐎 ❄️
Zlot motocyklowy|impreza|🏍️ 🎸 🍖
Zlot food trucków|impreza|🌮 🚚 🍔
Dożynki|impreza|🌾 🍞 👒
Odpust|impreza|🍭 ⛪ 🎈
Wieczór kawalerski|impreza|🤵 🍻 🎉
Wieczór panieński|impreza|💅 👰 🥂
Chrzciny|impreza|👶 ⛪ 🕊️
Osiemnastka|impreza|🥳 🎂 🍾
Impreza halloweenowa|impreza|🎃 👻 🍬
Bal przebierańców|impreza|🦸 👑 🎭
Kolonie letnie|impreza|🎒 🏕️ 🎶
Piknik|impreza|🧺 🥪 🌳
Domówka|impreza|🍕 🥤 🎶
Parada uliczna|impreza|🎺 🥁 🎉
Oktoberfest|impreza|🍺 🥨 🪗
Wigilia firmowa|impreza|🎄 💼 🥂
Zjazd rodzinny|impreza|👵 📸 🍖`;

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
// miejsca podziału długich słów na wąskiej liście (miękki łącznik widać tylko przy złamaniu)
const PODZIAL = Object.fromEntries(`bożo-narodze-niowy przeciw-słoneczne meteoro-logiczna super-złoczyńcy samo-obsługowa oczysz-czalnia obserwa-torium astrono-miczne fotogra-ficzne fotogra-ficzny nauczy-cielski przebie-rańców gospo-darstwo labora-torium słonecz-ników grzybo-branie gimnas-tyczna planszów-kami wspinacz-kowa krwio-dawstwa jaski-niowców hallo-weenowa ortope-dyczne sygnali-zacja wyciecz-kowy telewi-zyjne super-market restau-racja restau-racji samo-chodowy samo-chodowa samo-chodowe samo-chodów kwia-ciarnia zoolo-giczny przed-szkole uniwer-sytet delfi-narium zamar-znięte filhar-monia plane-tarium olim-pijskie tele-turniej kosme-tyczny zegar-mistrz pocze-kalnia serwe-rownia elek-trownia wyko-paliska piaskow-nica wielka-nocna gladia-torów moto-cyklowy osiem-nastka oktober-fest portmo-netka szczo-teczka przepy-chacz narzę-dziami trekkin-gowe pierścio-nek dysko-tekowa dystry-butor kąpie-lisko bota-niczny schro-nisko mia-steczko kręgiel-nia narciar-ski cięża-rówki auto-strada lodziar-nia wetery-narz biblio-teka komisa-riat nawie-dzony stud-niówka harcer-skie przy-stanek auto-busowy wiert-nicza moty-larnia papu-garnia antark-tyda paint-balla strzel-nica fantas-tyki dino-zaurów heli-kopter księgar-nia psycho-loga sanato-rium złomo-wisko nasto-latka przed-pokój bloko-wisko kawaler-ski korek-cyjne miesz-kania donicz-kowa niemow-laka ręka-wiczki desko-rolka inwa-lidzki spado-chron bokser-skie fajer-werki matriosz-ka strzy-kawka`.split(' ').map(w => [w.replaceAll('-', ''), w]));
export const podziel = nazwa => nazwa.replace(/\p{L}{10,}/gu, w => {
  let i = 0;
  return [...(PODZIAL[w.toLocaleLowerCase('pl')] || w)].map(z => z === '-' ? '\u00AD' : w[i++]).join('');
});
export const AWATARY = ['🦊','🐸','🐼','🐯','🐨','🦁','🐷','🐵','🐙','🦉','🐧','🦄','🐲','🐰','🐻','🤖','👽','👻','🐱','🐶'];
export const IKONY = ['🕵️','🏆','🤫','🎉','🔗','🎯','💨','👀','📱','🔇','🔊','👑','🥇','🥈','🥉','🙈'];
export const plik = e => 'img/' + [...e].map(c => c.codePointAt(0).toString(16).padStart(4,'0')).join('-') + '.webp';
