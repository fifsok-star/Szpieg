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
Rolki|sport|🛼
Okno|dom|🪟
Saksofon|muzyka|🎷
Torebka damska|ubrania|👜
Sztylet|inne|🗡️
Klawiatura|elektronika|⌨️
Myszka komputerowa|elektronika|🖱️
Skrzynka na listy|dom|📫
Stoper|sport|⏱️
Koło ratunkowe|sport|🛟
Wachlarz|codzienne|🪭
Kłębek wełny|zabawa|🧶
Płyta CD|elektronika|💿
Bumerang|zabawa|🪃
Pułapka na myszy|dom|🪤
Dyskietka|elektronika|💾
Strój kąpielowy|ubrania|🩱
Karton|codzienne|📦
Kozaki|ubrania|👢
Piłka do kosza|sport|🏀
Hak|narzedzia|🪝
Kamizelka odblaskowa|ubrania|🦺
Dowód osobisty|codzienne|🪪
Pistolet na wodę|zabawa|🔫
Grzyb|natura|🍄
Marakasy|muzyka|🪇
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
Dystrybutor paliwa|inne|⛽
Płaszcz|ubrania|🧥
Flet|muzyka|🪈
Telefon stacjonarny|elektronika|☎️
Probówka|nauka|🧪
Lampion|dom|🏮
Kokarda|codzienne|🎀
Kij hokejowy|sport|🏒
Rakietka do ping-ponga|sport|🏓
Frisbee|zabawa|🥏
Skuter|pojazdy|🛵
Zegar na kominek|dom|🕰️
Kula bilardowa|zabawa|🎱
Tarcza rycerska|inne|🛡️
Hełm wojskowy|ubrania|🪖
Projektor filmowy|elektronika|📽️
Kaseta wideo|elektronika|📼
Kamera|elektronika|🎥
Faks|biuro|📠
Antena satelitarna|elektronika|📡
Worek pieniędzy|inne|💰
Kosz na pranie|lazienka|🧺
Prysznic|lazienka|🚿
Gogle ochronne|nauka|🥽
Kimono|ubrania|🥋
Korale|ubrania|📿
Urna wyborcza|biuro|🗳️
Jednoręki bandyta|zabawa|🎰
Dżojstik|elektronika|🕹️
Tarcza do rzutek|zabawa|🎯
Kilof|narzedzia|⛏️
Szpulka nici|codzienne|🧵
Klaps filmowy|biuro|🎬
Maska teatralna|zabawa|🎭
Bukiet kwiatów|natura|💐
Koszulka|ubrania|👕
Krótkie spodenki|ubrania|🩳
Biret|ubrania|🎓
Piniata|zabawa|🪅
Magiczna różdżka|zabawa|🪄`;
const PANSTWA_TXT = `
Albania|europa|🇦🇱 🦅 🏖️
Andora|europa|🇦🇩 ⛷️ 🛍️
Austria|europa|🇦🇹 🎻 ⛷️
Belgia|europa|🇧🇪 🧇 🍟
Białoruś|europa|🇧🇾 🚜 🥔
Bośnia i Hercegowina|europa|🇧🇦 🌉 ☕
Bułgaria|europa|🇧🇬 🌹 🏖️
Chorwacja|europa|🇭🇷 ⛵ 🏖️
Cypr|europa|🇨🇾 🐈 🏖️
Czarnogóra|europa|🇲🇪 ⛰️ 🏖️
Czechy|europa|🇨🇿 🍺 🏰
Dania|europa|🇩🇰 🧜‍♀️ 🚲
Estonia|europa|🇪🇪 💻 🌲
Finlandia|europa|🇫🇮 🧖 🦌
Francja|europa|🇫🇷 🥐 🧀
Grecja|europa|🇬🇷 🏛️ 🫒
Gruzja|europa|🇬🇪 🥟 🍷
Hiszpania|europa|🇪🇸 💃 🥘
Holandia|europa|🇳🇱 🌷 🚲
Irlandia|europa|🇮🇪 ☘️ 🍺
Islandia|europa|🇮🇸 🌋 🐳
Liechtenstein|europa|🇱🇮 🏰 🏔️
Litwa|europa|🇱🇹 🏀 🥔
Luksemburg|europa|🇱🇺 🏦 🏰
Łotwa|europa|🇱🇻 🏒 🌲
Macedonia Północna|europa|🇲🇰 ☀️ 🍇
Malta|europa|🇲🇹 ⛵ ⛪
Mołdawia|europa|🇲🇩 🍇 🍷
Monako|europa|🇲🇨 🏎️ 🎰
Niemcy|europa|🇩🇪 🥨 🍺
Norwegia|europa|🇳🇴 🐟 ⛷️
Polska|europa|🇵🇱 🥟 🦬
Portugalia|europa|🇵🇹 🐟 🏄
Rosja|europa|🇷🇺 🪆 🐻
Rumunia|europa|🇷🇴 🧛 🏰
San Marino|europa|🇸🇲 🏰 ⛰️
Serbia|europa|🇷🇸 🎾 🍖
Słowacja|europa|🇸🇰 🏔️ 🐑
Słowenia|europa|🇸🇮 🐝 ⛷️
Szwajcaria|europa|🇨🇭 🧀 ⌚
Szwecja|europa|🇸🇪 🫎 🛋️
Turcja|europa|🇹🇷 🥙 🕌
Ukraina|europa|🇺🇦 🌻 🌾
Watykan|europa|🇻🇦 ⛪ 🔑
Węgry|europa|🇭🇺 🌶️ ♨️
Wielka Brytania|europa|🇬🇧 ☕ 💂
Włochy|europa|🇮🇹 🍕 🛵
Arabia Saudyjska|azja|🇸🇦 🛢️ 🐪
Armenia|azja|🇦🇲 ⛰️ 🍑
Azerbejdżan|azja|🇦🇿 🔥 🛢️
Bangladesz|azja|🇧🇩 🐅 👕
Chiny|azja|🇨🇳 🐼 🥡
Filipiny|azja|🇵🇭 🏝️ 🥭
Indie|azja|🇮🇳 🛕 🍛
Indonezja|azja|🇮🇩 🌋 🦎
Irak|azja|🇮🇶 🏺 🛢️
Iran|azja|🇮🇷 🐈 🕌
Izrael|azja|🇮🇱 🧆 🏖️
Japonia|azja|🇯🇵 🍣 🗻
Jordania|azja|🇯🇴 🏜️ 🐪
Kambodża|azja|🇰🇭 🛕 🐘
Katar|azja|🇶🇦 ⚽ 🛢️
Kazachstan|azja|🇰🇿 🐎 🚀
Korea Południowa|azja|🇰🇷 🎤 📱
Korea Północna|azja|🇰🇵 🚀 🎖️
Laos|azja|🇱🇦 🐘 🌾
Liban|azja|🇱🇧 🌲 🧆
Malediwy|azja|🇲🇻 🏝️ 🤿
Malezja|azja|🇲🇾 🏙️ 🌴
Mongolia|azja|🇲🇳 🐎 🛖
Nepal|azja|🇳🇵 🏔️ 🧗
Oman|azja|🇴🇲 🐪 🕌
Pakistan|azja|🇵🇰 🏏 🏔️
Singapur|azja|🇸🇬 🦁 🏙️
Sri Lanka|azja|🇱🇰 🍵 🐘
Tajlandia|azja|🇹🇭 🐘 🥥
Uzbekistan|azja|🇺🇿 🕌 🍈
Wietnam|azja|🇻🇳 🍜 🛵
Zjednoczone Emiraty Arabskie|azja|🇦🇪 🏙️ 🐪
Algieria|afryka|🇩🇿 🏜️ 🐪
Botswana|afryka|🇧🇼 🐘 💎
Egipt|afryka|🇪🇬 🐪 🏺
Etiopia|afryka|🇪🇹 ☕ 🏃
Ghana|afryka|🇬🇭 🍫 ⚽
Kamerun|afryka|🇨🇲 🦁 ⚽
Kenia|afryka|🇰🇪 🦒 🏃
Madagaskar|afryka|🇲🇬 🐒 🦎
Maroko|afryka|🇲🇦 🍵 🐪
Mauritius|afryka|🇲🇺 🦤 🏝️
Namibia|afryka|🇳🇦 🏜️ 🐆
Nigeria|afryka|🇳🇬 🎬 🛢️
RPA|afryka|🇿🇦 🦁 💎
Senegal|afryka|🇸🇳 🥁 🐟
Seszele|afryka|🇸🇨 🐢 🏝️
Tanzania|afryka|🇹🇿 🗻 🦓
Tunezja|afryka|🇹🇳 🌴 🏖️
Uganda|afryka|🇺🇬 🦍 🍌
Wybrzeże Kości Słoniowej|afryka|🇨🇮 🐘 🍫
Wyspy Zielonego Przylądka|afryka|🇨🇻 🏝️ 🪁
Zambia|afryka|🇿🇲 🦛 🌊
Argentyna|ameryka|🇦🇷 ⚽ 🥩
Bahamy|ameryka|🇧🇸 🐖 🏝️
Barbados|ameryka|🇧🇧 🏝️ 🎤
Boliwia|ameryka|🇧🇴 🦙 🧂
Brazylia|ameryka|🇧🇷 ⚽ 🦜
Chile|ameryka|🇨🇱 🗿 🍷
Dominikana|ameryka|🇩🇴 🌴 ⚾
Ekwador|ameryka|🇪🇨 🍌 🐢
Gwatemala|ameryka|🇬🇹 🌋 ☕
Jamajka|ameryka|🇯🇲 🎶 🏃
Kanada|ameryka|🇨🇦 🍁 🏒
Kolumbia|ameryka|🇨🇴 ☕ 🦜
Kostaryka|ameryka|🇨🇷 🦥 🌴
Kuba|ameryka|🇨🇺 🚗 🎺
Meksyk|ameryka|🇲🇽 🌮 🌵
Panama|ameryka|🇵🇦 🚢 👒
Paragwaj|ameryka|🇵🇾 🧉 🐄
Peru|ameryka|🇵🇪 🦙 ⛰️
Stany Zjednoczone|ameryka|🇺🇸 🍔 🗽
Urugwaj|ameryka|🇺🇾 ⚽ 🐄
Wenezuela|ameryka|🇻🇪 🛢️ 👸
Australia|oceania|🇦🇺 🦘 🏄
Fidżi|oceania|🇫🇯 🏉 🏝️
Nowa Zelandia|oceania|🇳🇿 🥝 🐑`;
const ZAWODY_TXT = `
Strażak|sluzby|👨‍🚒 🚒 🔥
Policjant|sluzby|👮 🚓 🚨
Żołnierz|sluzby|🪖 🎖️ 🥾
Ratownik medyczny|sluzby|🚑 🩺 ⛑️
Ratownik wodny|sluzby|🛟 🏊 🏖️
Strażnik więzienny|sluzby|🗝️ ⛓️ 👮
Celnik|sluzby|🛂 🧳 👮
Ochroniarz|sluzby|🕶️ 🚪 💪
Detektyw|sluzby|🔍 👣 🎩
Nurek|sluzby|🤿 🐠 ⚓
Lekarz|zdrowie|👨‍⚕️ 🩺 💊
Pielęgniarka|zdrowie|👩‍⚕️ 💉 🩹
Chirurg|zdrowie|😷 🫀 🧤
Dentysta|zdrowie|🦷 🪥 👨‍⚕️
Okulista|zdrowie|👁️ 👓 👩‍⚕️
Weterynarz|zdrowie|🐕 🩺 🐈
Farmaceuta|zdrowie|💊 👩‍🔬 🧪
Położna|zdrowie|👶 🍼 👩‍⚕️
Psycholog|zdrowie|🛋️ 💭 🧠
Fizjoterapeuta|zdrowie|🦴 💪 👨‍⚕️
Masażysta|zdrowie|💆 🧴 🕯️
Dietetyk|zdrowie|🥗 🍎 📋
Kucharz|gastronomia|👨‍🍳 🍳 🔪
Kelner|gastronomia|🤵 🍽️ 🥂
Barman|gastronomia|🍸 🍹 🤵
Barista|gastronomia|☕ 🥛 👩‍🍳
Cukiernik|gastronomia|👩‍🍳 🧁 🎂
Piekarz|gastronomia|🥖 👨‍🍳 🥐
Rzeźnik|gastronomia|🥩 🔪 🐖
Sommelier|gastronomia|🍷 🍇 👃
Lodziarz|gastronomia|🍦 🛵 ☀️
Krytyk kulinarny|gastronomia|⭐ 🍽️ 📝
Rolnik|natura|👨‍🌾 🚜 🌽
Ogrodnik|natura|👩‍🌾 🌷 🪴
Leśniczy|natura|🌲 🦌 🥾
Drwal|natura|🪓 🌲 🪵
Rybak|natura|🎣 🐟 🚤
Pszczelarz|natura|🐝 🍯 🌼
Pasterz|natura|🐑 🐕 🏔️
Treser psów|natura|🐶 🦴 🎾
Opiekun zwierząt w zoo|natura|🦁 🐒 🪣
Florysta|natura|💐 🎀 ✂️
Nauczyciel|nauka|👨‍🏫 📚 🍎
Przedszkolanka|nauka|👩‍🏫 🧸 🖍️
Bibliotekarz|nauka|📚 🤫 👓
Naukowiec|nauka|👨‍🔬 🔬 🧪
Archeolog|nauka|🏺 🦴 ⛏️
Astronom|nauka|🔭 🪐 🌌
Astronauta|nauka|👨‍🚀 🚀 🌍
Tłumacz|nauka|🗣️ 📖 🌍
Instruktor jazdy|nauka|🚗 🛑 📋
Instruktor tańca|nauka|🕺 💃 🎶
Trener personalny|nauka|🏋️ 💪 ⏱️
Kierowca autobusu|transport|🚌 🚏 🎫
Kierowca ciężarówki|transport|🚛 🛣️ ☕
Taksówkarz|transport|🚕 🗺️ 💺
Maszynista|transport|🚂 🛤️ 🚉
Motorniczy|transport|🚋 🚏 🛤️
Pilot|transport|👨‍✈️ ✈️ ☁️
Stewardesa|transport|👩‍✈️ 🛫 🧳
Kontroler lotów|transport|📡 ✈️ 🎧
Kapitan statku|transport|🚢 ⚓ 👨‍✈️
Marynarz|transport|⛵ ⚓ 🧭
Kurier|transport|📦 🚚 🚪
Listonosz|transport|📬 ✉️ 🚲
Dostawca pizzy|transport|🍕 🛵 🚪
Kontroler biletów|transport|🎫 🚋 🧐
Gondolier|transport|🛶 🎶 🌉
Operator dźwigu|rzemioslo|🏗️ 👷 🧱
Mechanik samochodowy|rzemioslo|👨‍🔧 🚗 🔧
Hydraulik|rzemioslo|🚰 🔧 🪠
Elektryk|rzemioslo|💡 🔌 ⚡
Stolarz|rzemioslo|🪚 🪑 🪵
Spawacz|rzemioslo|👨‍🏭 🔥 🔩
Ślusarz|rzemioslo|🔑 🔒 🔧
Kowal|rzemioslo|🔨 🔥 🐴
Krawiec|rzemioslo|🧵 🪡 👔
Szewc|rzemioslo|👞 🔨 🥾
Zegarmistrz|rzemioslo|⌚ 🕰️ 🔍
Jubiler|rzemioslo|💍 💎 🔍
Kominiarz|rzemioslo|🎩 🧹 🏠
Budowlaniec|rzemioslo|👷 🧱 🏗️
Malarz pokojowy|rzemioslo|🖌️ 🪜 🪣
Dekarz|rzemioslo|🏠 🔨 🪜
Architekt|rzemioslo|📐 🏠 ✏️
Górnik|rzemioslo|⛏️ 👷 🪨
Lutnik|rzemioslo|🎻 🪚 🪵
Garncarz|rzemioslo|🏺 🫖 🔥
Fryzjer|uslugi|💇 ✂️ 💈
Kosmetyczka|uslugi|💅 💄 🧴
Tatuażysta|uslugi|🐉 🖋️ 💪
Sprzedawca|uslugi|🛍️ 💵 👔
Kasjer|uslugi|🛒 💳 🧾
Recepcjonista|uslugi|🛎️ 🏨 🔑
Pokojówka|uslugi|🛏️ 🧺 🧹
Sprzątacz|uslugi|🧹 🧽 🪣
Śmieciarz|uslugi|🗑️ ♻️ 🚛
Opiekunka do dzieci|uslugi|🧑‍🍼 👶 🧸
Przewodnik wycieczek|uslugi|🗺️ 🚩 📷
Przewodnik górski|uslugi|🏔️ 🧗 🧭
Grabarz|uslugi|⚰️ 🪦 🌹
Dozorca|uslugi|🔦 🗝️ 🧹
Wróżka|uslugi|🔮 🃏 🌙
Organizator wesel|uslugi|💒 💐 📋
Telemarketer|uslugi|📞 🎧 💬
Parkingowy|uslugi|🅿️ 🚗 🎫
Szatniarz|uslugi|🧥 🎫 🧣
Adwokat|biuro|⚖️ 💼 👨‍💼
Sędzia|biuro|👨‍⚖️ ⚖️ 📜
Notariusz|biuro|📜 🖋️ 💼
Komornik|biuro|💸 🏠 📦
Księgowy|biuro|🧮 🧾 📊
Bankier|biuro|🏦 💰 👨‍💼
Makler giełdowy|biuro|📈 💹 📞
Sekretarka|biuro|👩‍💼 📞 🗂️
Dyrektor|biuro|👨‍💼 📈 ☕
Rekruter|biuro|🤝 📄 👔
Agent nieruchomości|biuro|🏡 🔑 🤝
Urzędnik|biuro|🗄️ 📑 ☕
Polityk|biuro|🏛️ 🎙️ 👔
Dyplomata|biuro|🥂 🌍 🤝
Programista|technika|👨‍💻 ⌨️ ☕
Grafik komputerowy|technika|🖥️ 🎨 🖱️
Haker|technika|💻 👾 🔓
Tester gier|technika|🎮 🪲 👾
Konstruktor robotów|technika|🤖 ⚙️ 🔩
Dziennikarz|media|📰 🎤 ✍️
Prezenter telewizyjny|media|📺 🎤 👔
Pogodynka|media|🌦️ 👩‍💼 ☂️
Fotograf|media|📸 🖼️ 💡
Aktor|media|🎭 🎬 ⭐
Reżyser|media|🎬 📣 🎥
Kaskader|media|🏍️ 💥 🎬
Influencer|media|🤳 ❤️ 📱
Youtuber|media|📹 🎮 👍
Komik|media|😂 🎤 🎭
Modelka|media|👠 👗 📸
Projektant mody|media|👗 ✏️ 🧵
Piosenkarz|sztuka|👨‍🎤 🎤 🎶
DJ|sztuka|🎧 💿 🔊
Dyrygent|sztuka|🎼 🎻 🤵
Skrzypek|sztuka|🎻 🎶 🤵
Pianista|sztuka|🎹 🎼 🤵
Perkusista|sztuka|🥁 🎸 🔊
Baletnica|sztuka|🩰 🦢 🎶
Artysta malarz|sztuka|👨‍🎨 🎨 🖼️
Rzeźbiarz|sztuka|🗿 🔨 👨‍🎨
Pisarz|sztuka|✍️ 📖 ☕
Autor komiksów|sztuka|💬 ✏️ 🦸
Klaun|rozrywka|🤡 🎪 🎈
Magik|rozrywka|🪄 🎩 🐇
Żongler|rozrywka|🤹 🎪 🔥
Akrobata|rozrywka|🤸 🎪 ⭐
Krupier|rozrywka|🎰 🎲 🃏
Animator dla dzieci|rozrywka|🎈 🎨 🤹
Piłkarz|sport|⚽ 👟 🥅
Bokser|sport|🥊 🏆 🩹
Skoczek narciarski|sport|⛷️ 🏔️ ❄️
Kierowca rajdowy|sport|🏎️ 🏁 🏆
Kolarz|sport|🚴 🚲 🏔️
Tenisista|sport|🎾 🏆 👟
Koszykarz|sport|⛹️ 🏀 👟
Dżokej|sport|🏇 🐎 🏆
Sędzia piłkarski|sport|🟨 🟥 ⚽
Szachista|sport|♟️ 🧠 ⏱️
Prezydent|inne|🎖️ 🏛️ ✍️
Król|inne|🤴 👑 🏰
Ksiądz|inne|⛪ 📖 🕯️
Święty Mikołaj|inne|🎅 🎁 🦌
Pirat|inne|🏴‍☠️ 🦜 🗡️
Kowboj|inne|🤠 🐎 🌵
Rycerz|inne|🛡️ ⚔️ 🐎
Ninja|inne|🥷 🌙 ⭐
Superbohater|inne|🦸 🌃 💥`;
const JEDZENIE_TXT = `
Pizza|dania|🍕 🧀 🍅
Pierogi|dania|🥟 🧅 🍽️
Hot dog|dania|🌭 🍟 🥤
Hamburger|dania|🍔 🥤 🍟
Frytki|dania|🍟 🥔 🧂
Kebab|dania|🥙 🔥 🧅
Burrito|dania|🌯 🫘 🌶️
Tacos|dania|🌮 🌶️ 🥑
Sushi|dania|🍣 🥢 🐟
Spaghetti|dania|🍝 🍅 🧀
Lasagne|dania|🧀 🍅 🍝
Ramen|dania|🍜 🥢 🥚
Kotlet schabowy|dania|🍖 🥔 🥬
Kurczak z rożna|dania|🍗 🔥 🐔
Stek|dania|🥩 🔥 🔪
Żeberka|dania|🍖 🔥 🍯
Bigos|dania|🍲 🥬 🍄
Gołąbki|dania|🥬 🍚 🍅
Placki ziemniaczane|dania|🥔 🥞 🍳
Naleśniki|dania|🥞 🍓 🍯
Racuchy|dania|🥞 🍎 🥛
Zapiekanka|dania|🥖 🧀 🍄
Leczo|dania|🫑 🍅 🍲
Gulasz|dania|🍲 🥩 🌶️
Risotto|dania|🍚 🍄 🧀
Paella|dania|🥘 🦐 🍋
Ryba z frytkami|dania|🐟 🍟 🍋
Śledź|dania|🐟 🧅 🥛
Karp|dania|🐟 🎄 🛁
Łosoś|dania|🐟 🍋 🐻
Krewetki|dania|🦐 🍤 🍋
Ośmiornica|dania|🐙 🍋 🫒
Kalmary|dania|🦑 🍤 🍋
Małże|dania|🦪 🍋 🌊
Homar|dania|🦞 🧈 🍷
Krab|dania|🦀 🍋 🏖️
Ślimaki|dania|🐌 🧄 🍷
Żabie udka|dania|🐸 🧄 🍷
Curry|dania|🍛 🌶️ 🍚
Falafel|dania|🧆 🥙 🥒
Hummus|dania|🫓 🫘 🫒
Fondue|dania|🫕 🧀 🥖
Sajgonki|dania|🥢 🥬 🦐
Zupka chińska|dania|🍜 ⏱️ 🌶️
Jajecznica|dania|🍳 🥚 🥓
Jajko sadzone|dania|🍳 🥔 🥛
Jajko na miękko|dania|🥚 🥄 ⏱️
Golonka|dania|🍖 🍺 🥬
Tatar|dania|🥩 🥚 🧅
Boczek|dania|🥓 🔥 🐖
Kiełbasa z ogniska|dania|🔥 🌭 🌲
Szaszłyk|dania|🍢 🔥 🫑
Rosół|zupy|🍲 🐔 🥕
Zupa pomidorowa|zupy|🍅 🥣 🍚
Żurek|zupy|🥣 🥚 🌭
Barszcz czerwony|zupy|🥣 🥟 🎄
Zupa ogórkowa|zupy|🥒 🥣 🥔
Zupa grzybowa|zupy|🍄 🥣 🌲
Grochówka|zupy|🫛 🥣 🪖
Zupa dyniowa|zupy|🎃 🥣 🍂
Zupa cebulowa|zupy|🧅 🥣 🧀
Kapuśniak|zupy|🥬 🥣 🥓
Chłodnik|zupy|🥣 🧊 🥒
Chleb|pieczywo|🍞 🧈 🌾
Bagietka|pieczywo|🥖 🧀 🍷
Rogalik|pieczywo|🥐 🍓 ☕
Precel|pieczywo|🥨 🧂 🍺
Obwarzanek|pieczywo|🥯 🐉 🧂
Kanapka|pieczywo|🥪 🎒 🧈
Tost|pieczywo|🍞 🧀 🔥
Ser|nabial|🧀 🐄 🐭
Oscypek|nabial|🧀 🐑 🏔️
Masło|nabial|🧈 🍞 🐄
Jogurt|nabial|🥛 🍓 🥄
Jajko|nabial|🥚 🐔 🧺
Gofry|slodycze|🧇 🍓 🏖️
Tort|slodycze|🎂 🎈 🎁
Sernik|slodycze|🍰 🧀 ☕
Szarlotka|slodycze|🥧 🍎 🍨
Piernik|slodycze|🍪 🍯 🎄
Ciastko|slodycze|🍪 🥛 🍫
Babeczka|slodycze|🧁 🍒 🎈
Pączek|slodycze|🍩 🌹 ☕
Czekolada|slodycze|🍫 🌰 ❤️
Lody|slodycze|🍦 🍨 ☀️
Sorbet|slodycze|🍧 🍋 ☀️
Lizak|slodycze|🍭 🌈 👅
Cukierek|slodycze|🍬 🎁 🦷
Żelki|slodycze|🐻 🍬 🌈
Wata cukrowa|slodycze|☁️ 🍭 🎡
Guma do żucia|slodycze|🫧 🍬 👄
Budyń|slodycze|🍮 🥄 🥛
Galaretka|slodycze|🍮 🍓 🌈
Tiramisu|slodycze|☕ 🍰 🍫
Jajko z niespodzianką|slodycze|🥚 🎁 🍫
Krówki|slodycze|🐄 🍬 🥛
Miód|slodycze|🍯 🐝 🌼
Dżem|slodycze|🫙 🍓 🍞
Krem czekoladowy|slodycze|🫙 🍫 🍞
Masło orzechowe|slodycze|🥜 🫙 🍞
Syrop klonowy|slodycze|🍁 🥞 🍯
Ciasteczko z wróżbą|slodycze|🥠 🔮 🥡
Popcorn|przekaski|🍿 🎬 🌽
Chipsy|przekaski|🥔 📺 🧂
Orzeszki|przekaski|🥜 🧂 🍺
Kasztany|przekaski|🌰 🔥 🍂
Oliwki|przekaski|🫒 🍸 ☀️
Płatki z mlekiem|przekaski|🥣 🥛 🌅
Owsianka|przekaski|🥣 🌾 🍌
Sałatka|przekaski|🥗 🥒 🍅
Sałatka jarzynowa|przekaski|🥗 🥕 🥚
Sałatka owocowa|przekaski|🍇 🍓 🥝
Jabłko|owoce|🍎 🐛 🌳
Gruszka|owoce|🍐 🌳
Banan|owoce|🍌 🐒 🌴
Pomarańcza|owoce|🍊 ☀️ 🎄
Cytryna|owoce|🍋 🍵 😖
Arbuz|owoce|🍉 ☀️ 🔪
Melon|owoce|🍈 🍖 ☀️
Winogrona|owoce|🍇 🍷 🌿
Truskawka|owoce|🍓 🍦 🧺
Czereśnie|owoce|🍒 🌳 🐦
Borówki|owoce|🫐 🌲 🥞
Brzoskwinia|owoce|🍑 🌳 ☀️
Mango|owoce|🥭 🌴 🍧
Ananas|owoce|🍍 🌴 🍹
Kokos|owoce|🥥 🌴 🏝️
Kiwi|owoce|🥝 🐤 🌿
Awokado|owoce|🥑 🍞 🌮
Pomidor|warzywa|🍅 🌿 🧂
Ogórek|warzywa|🥒 🌿 🥗
Ogórek kiszony|warzywa|🥒 🫙 🧂
Ziemniak|warzywa|🥔 🚜 🍟
Marchewka|warzywa|🥕 🐇 ⛄
Cebula|warzywa|🧅 😭 🔪
Czosnek|warzywa|🧄 🧛 🤧
Papryka|warzywa|🫑 🍕 🌿
Papryczka chili|warzywa|🌶️ 🔥 🥵
Kukurydza|warzywa|🌽 🚜 🍿
Brokuł|warzywa|🥦 🌳 👶
Sałata|warzywa|🥬 🐌 🥗
Kapusta kiszona|warzywa|🫙 🥬 🧂
Bakłażan|warzywa|🍆 🌿 🔥
Groszek|warzywa|🫛 🌿 👸
Fasola|warzywa|🫘 🌿 💨
Dynia|warzywa|🎃 🍂 🕯️
Batat|warzywa|🍠 🍟 🔥
Imbir|warzywa|🫚 🍵 🤧
Grzyby|warzywa|🍄 🌲 🧺
Ryż|dodatki|🍚 🥢 🌾
Ketchup|dodatki|🥫 🍟 🌭
Majonez|dodatki|🫙 🥚 🍋
Musztarda|dodatki|🫙 🌭 🍺
Sól|dodatki|🧂 🥨 🌊
Konserwa|dodatki|🥫 ⛺ 🐟
Karma dla psa|dodatki|🐕 🦴 🥫`;

const parse = (txt, kat) => txt.trim().split('\n').map((l, i) => {
  const [nazwa, grupa, e] = l.split('|');
  return { id: kat + i, kat, nazwa, grupa, img: e.trim().split(' ') };
});
export const HASLA = { miejsce: parse(MIEJSCA_TXT, 'miejsce'), rzecz: parse(RZECZY_TXT, 'rzecz'), 'państwo': parse(PANSTWA_TXT, 'państwo'), 'zawód': parse(ZAWODY_TXT, 'zawód'), jedzenie: parse(JEDZENIE_TXT, 'jedzenie') };
// klucz pasuje do zdań „co to za…” i „reszta widzi…”
export const KATEGORIE = { miejsce: ['Miejsca', '🏝️'], rzecz: ['Rzeczy', '🎁'], 'zawód': ['Zawody', '👨‍🚒'], jedzenie: ['Jedzenie', '🍕'], 'państwo': ['Państwa', '🌍', 'dla zaawansowanych'] };
export const BAZOWE = ['miejsce', 'rzecz', 'zawód', 'jedzenie']; // włączone na start
export const AWATARY_GRUPY = {
  'Zwierzęta': ['🦊','🐸','🐼','🐯','🐨','🦁','🐷','🐵','🐙','🦉','🐧','🦄','🐲','🐰','🐻','🐱','🐶','🐻‍❄️','🐺','🦝','🐮','🐭','🐹','🐴','🐗','🐔','🐥','🦆','🦜','🦩','🦚','🦇','🐝','🦋','🐞','🐌','🐢','🐍','🐊','🦖','🦕','🦀','🦑','🐡','🐠','🐬','🐳','🦈','🐘','🦒','🦓','🦔','🦥','🦦','🦙','🦘','🐑','🦍','🐿️','🫎'],
  Postacie: ['🤖','👽','👻','💀','🎃','🤡','😈','👹','👺','👾','🧛','🧟','🧙‍♂️','🧙‍♀️','🧚','🧜‍♀️','🧞','🧝','🥷','🦸‍♂️','🦸‍♀️','🦹','🤴','👸','🧑‍🚀','💂','🎅','⛄','🧌','🧸'],
  Inne: ['😎','🤓','🥸','🤠','🥳','🤩','😜','🤪','😴','🤯','🥶','🤑','😇','🙃','🫠','🍕','🍩','🍔','🍄','🌵','🌻','🍉','🍍','🥑','🍓','🌶️','🔥','⭐','🌈','🚀']
};
export const AWATARY = Object.values(AWATARY_GRUPY).flat();
export const losowyAwatar = zajete => { const W = AWATARY_GRUPY['Zwierzęta'].filter(a => !zajete.includes(a)); return W[Math.floor(Math.random() * W.length)]; };
export const IKONY = ['👈','🕵️','🏆','🤫','🎉','🔗','🎯','💨','👀','📱','🔇','🔊','👑','🥇','🥈','🥉','🙈'];
export const plik = e => 'img/' + [...e].map(c => c.codePointAt(0).toString(16).padStart(4,'0')).join('-') + '.webp';
