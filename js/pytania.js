// Pytania są podchwytliwe celowo: pasują do wielu haseł naraz.
// Formy bez rodzaju (zabierzesz, znajdziesz), żeby pasowały do każdego nicku.
const MIEJSCE = `
Zabierzesz tam dziecko na cały dzień?
Trzeba tam mówić szeptem?
Czy przyda się tam kurtka w lipcu?
Zdejmiesz tam buty?
Pójdziesz tam w piżamie?
Czy ktoś może Cię stamtąd wyprosić?
Da się tam zasnąć?
Ile godzin wytrzymasz tam bez telefonu?
Czy pies będzie tam zadowolony?
Zaprosisz tam kogoś na pierwszą randkę?
Czy pachnie tam ładnie?
Trzeba tam czekać na swoją kolej?
Zostaniesz tam na noc za tysiąc złotych?
Czy babcia pochwali Cię, że tam idziesz?
Jest tam gdzie usiąść?
Co się tam stanie, jeśli zgaśnie światło?
Czy słychać tam muzykę?
Spotkasz tam kogoś w mundurze?
Czy wypada się tam głośno śmiać?
Zjesz tam coś ciepłego?
Czy byłby to dobry prezent: godzina w tym miejscu?
Pobrudzisz się tam?
Czy trzeba tam uważać na głowę?
Wyślesz stamtąd zdjęcie rodzicom?
Czy lepiej iść tam samemu czy w grupie?
Jest tam więcej ludzi rano czy wieczorem?
Czy da się tam zgubić?
Potrzebujesz biletu albo zaproszenia?
Czy zimą jest tam lepiej niż latem?
Co najczęściej ludzie tam gubią?
Zapłacisz tam gotówką?
Czy echo ma tam szansę?
Można tam przyjść bez umawiania się?
Czy ktoś tam pracuje na nocną zmianę?
Jest tam bezpiecznie dla trzylatka?
Czy masz takie miejsce bliżej niż godzinę drogi stąd?
Da się tam jeździć na rowerze?
Czy spotkasz tam znajomych przypadkiem?
Wracasz stamtąd ze zmęczeniem czy z energią?
Czy telefon ma tam zasięg?
Co zabierzesz tam ze sobą na pewno?
Czy w filmie akcji byłby tam pościg?
Zatańczysz tam?
Czy można się tam nudzić?
Jaki kolor kojarzy Ci się z tym miejscem?
Czy deszcz psuje tam zabawę?
Słychać tam raczej ludzi czy maszyny?
Czy ktoś tam sprząta codziennie?
Zmieści się tam słoń?
Czy da się stamtąd szybko wyjść?
Płacą tam za to, że się jest, czy to Ty płacisz?
Czy ubierzesz się tam elegancko?
Są tam okna?
Czy można tam spotkać zwierzęta?
Wrócisz stamtąd z pamiątką?
Czy to miejsce istniało sto lat temu?
A tysiąc lat temu, było takie miejsce?
Czy obcokrajowiec odnajdzie się tam bez polskiego?
Boisz się tam czegoś?
Czy wypada tam robić selfie?
Ile minut wystarczy, żeby zobaczyć tam wszystko?
Czy zegar jest tam ważny?
Umyjesz ręce zaraz po wyjściu?
Czy da się tam uprawiać sport?
Ktoś tam na Ciebie nakrzyczy?
Czy można tam biegać?
Usłyszysz tam „proszę” i „dziękuję”?
Czy jest tam jaśniej niż w tym pokoju?
Lepiej mieć tam wygodne buty czy ładne buty?
Czy pójdziesz tam z szefem?
A z teściową?
Czy przeczytasz tam książkę w spokoju?
Da się tam schować?
Czy to dobre miejsce na zabawę w chowanego?
Trzeba tam za coś trzymać, żeby się nie przewrócić?
Czy jest tam miękko?
Zauważysz tam kamerę?
Czy polecisz to miejsce sąsiadowi?
Bywasz tam częściej niż raz w roku?
Czy ktoś kiedyś się tam oświadczył?
Znajdziesz tam toaletę?
Czy da się tam kupić coś do picia?
Zabrudzisz białą koszulkę?
Czy w tym miejscu czas płynie szybko czy wolno?
Jest tam raczej ciasno czy przestronnie?
Czy wejdziesz tam z lodami w ręku?
Ptak może tam wlecieć?
Czy dzieci same proszą, żeby tam iść?
Uśmiechasz się na myśl o tym miejscu?
Czy trzeba tam przestrzegać regulaminu?
Zdarza się tam bałagan?
Czy można się tam przeziębić?
Co usłyszysz tam jako pierwsze?
Czy ludzie wstydzą się mówić, że tam byli?
Chcesz tam mieć okno z widokiem?
Czy przydadzą się tam rękawiczki?
Zbudujesz coś takiego w ogródku?
Czy da się tam zarobić duże pieniądze?
Widzisz tam zwykle uśmiechnięte twarze?
Czy to miejsce jest częściej w mieście czy poza nim?
Da się tam grać w karty?
Czy trzeba tam pokazać dokument?
Włosy będą po tym do poprawki?
Czy ktoś poda Ci tam rękę?
Jest tam zapach, którego nie pomylisz z niczym innym?
Czy da się tam prowadzić rozmowę przez telefon?
Ucieszysz się, jeśli utkniesz tam na trzy godziny?
Czy jest tam coś, czego nie wolno dotykać?
Zobaczysz tam gwiazdy?
Czy to dobre miejsce na urodziny pięćdziesięciolatka?
Ktoś tam nosi fartuch?
Czy trudno tam zaparkować?
Jest tam pod nogami coś innego niż podłoga?
Czy można tam przyjść w kasku i nikogo to nie zdziwi?
Zdarza się tam płacz?
Czy potrzebujesz tam latarki?
Twój głos brzmi tam inaczej?
Czy wszyscy patrzą tam w jedną stronę?
Zostawisz tam rower bez zapięcia?
Czy to miejsce nadaje się na horror?
A na komedię romantyczną?
Czy zmieścisz tam sto osób?
Da się tam wejść w szpilkach?
Czy możesz tam wejść z własnym jedzeniem?
Spotkasz tam kogoś sławnego?
Czy bywa tam ślisko?
Lubi to miejsce raczej introwertyk czy ekstrawertyk?
Czy da się to miejsce odwiedzić w niedzielę?
Czekasz na wyjście stamtąd czy żal wychodzić?
Czy jest tam coś okrągłego?
Musisz tam patrzeć pod nogi?
Czy przyda się tam ręcznik?
Znajdziesz tam coś starszego od siebie?
Czy ktoś mógłby tam mieszkać na stałe?
Zadzwonisz stamtąd do mamy?
Czy w tym miejscu zmienia się pogoda?
Zostaniesz tam bez opieki mając dziesięć lat?
Czy jest tam coś na prąd?
Trzeba tam zachować równowagę?
Czy dostaniesz tam paragon?
Ktoś tam patrzy na zegarek?
Czy trudno się tam skupić?
Zjesz tam kanapkę bez wyrzutów sumienia?
Czy to miejsce ma swój sezon?
Przebierzesz się po powrocie do domu?
Czy zabierzesz tam gościa z zagranicy?
Zdarza Ci się o tym miejscu śnić?
Czy w Polsce jest ich więcej niż tysiąc?
Czy trzeba się tam wspinać albo schodzić?
Potrzebujesz tam mapy?
Czy jest tam coś ostrego?
Wchodzisz tam przez drzwi?
Czy kot by tam uciekł?
Da się tam wejść po ciemku?
Czy znajdziesz tam kosz na śmieci?
Ludzie robią tam coś razem czy każdy osobno?
Czy zatkasz tam kiedyś uszy?
Zatkasz tam kiedyś nos?
Czy ktoś Cię tam obsłuży?
Trzeba tam mieć jakieś umiejętności?
Czy dałoby się tam zrobić koncert?
Znudzi Ci się tam po tygodniu?
Czy byłoby tam przyjemnie w samo południe?
Wejdziesz tam z dużym plecakiem?
Czy to miejsce wygląda lepiej na zdjęciach niż w rzeczywistości?
Chodzą tam raczej młodsi czy starsi?
Czy jest tam coś, co się rusza samo?
Zostawiasz tam napiwek?
Czy można tam być boso?
Wypijesz tam kawę?
Czy znajdziesz tam lustro?
Zamkniesz tam oczy z przyjemności?
Czy Święty Mikołaj ma tam co robić?
Usłyszysz tam brawa?
Czy da się tam złamać nogę?
Wrócisz stamtąd z pełnym brzuchem?
Czy ktoś tam mówi przez mikrofon?
Jest tam coś, co świeci?
Czy to miejsce może się przemieszczać?
Spędzisz tam wakacje?
Czy obejdziesz to miejsce dookoła w minutę?
Znasz kogoś, kto tam pracuje?
Czy nauczysz się tam czegoś?
Da się tam grać w piłkę?
Czy ktoś mógłby tam znaleźć skarb?
Ściszasz tam telefon?
Czy to miejsce jest romantyczne?
Trzeba tam pracować rękami?
Czy da się tam robić pranie?
Masz tam sąsiadów?
Czy superbohater miałby tam co robić?
Przydaje się tam cierpliwość?
Czy da się tam przyjechać samochodem pod same drzwi?
Wchodzi tam światło słoneczne?
Czy lepiej tam przyjść na głodnego czy najedzonego?
Zdarza się, że ktoś tam mdleje?
Czy jest tam dużo drewna?
A dużo metalu?
Czy byłoby Ci żal, gdyby takie miejsca zniknęły?
Znajdziesz tam coś za darmo?
Czy w tym miejscu trzeba komuś zaufać?
Dałoby się tam obejrzeć mecz?
Czy ludzie wchodzą tam z uśmiechem, a wychodzą bez?
A odwrotnie: wchodzą bez uśmiechu, wychodzą z uśmiechem?
Czy to dobre miejsce, żeby się pokłócić?
Dobre miejsce, żeby się pogodzić?
Czy potrzebna tam rezerwacja?
Powiesz o tym miejscu „przytulne”?
Czy zmoczysz się tam?
Które zmysły pracują tam najmocniej?
Czy da się tam żyć bez pieniędzy?
Wejdzie tam ktoś na wózku?
Czy znajdziesz tam coś słodkiego?
Śpiewa tam ktoś czasem?
Czy byłoby tam dobrze w czasie burzy?
Zobaczysz tam coś, czego nie masz w domu?
Czy ktoś tam nosi czapkę?
Uczysz się tam zasad dopiero na miejscu?
Czy w tym miejscu coś rośnie?
Kto rządzi w tym miejscu?
Czy da się to miejsce narysować trzema kreskami?
Budzi to miejsce raczej szacunek czy śmiech?
Czy zmieści się to miejsce w Twoim mieszkaniu?
Jest tam coś wyżej niż Twoja głowa?
Czy ktoś tam odlicza czas?
Zapamiętasz pierwszą wizytę w tym miejscu na lata?
Czy trzeba tam mieć szczęście?
Wybierzesz się tam z gorączką?
Czy robot mógłby tam zastąpić ludzi?
Znajdziesz tam coś niebieskiego?
Czy wypada tam jeść chipsy?
Dorośli zachowują się tam jak dzieci?
Czy to miejsce ma zapach z dzieciństwa?
Sprawdzisz przed wyjściem prognozę pogody?
Czy bywa tam kolejka do toalety?
Ktoś tam nosi coś ciężkiego?
Czy da się tam zrobić dobrą imprezę?
Lepiej mieć tam krótkie czy długie spodnie?
Czy ktoś mógłby tam napisać wiersz?
Przyda się tam nóż?
Czy można tam coś zepsuć?
Zjedziesz tam po poręczy?
Czy rozmawia się tam z nieznajomymi?
Zagrasz tam w szpiega?
Czy opowiesz o tej wizycie na imprezie?
Jesteś tam raczej widzem czy uczestnikiem?
Czy na koniec dnia ktoś to miejsce zamyka na klucz?
Podasz trzy przedmioty, które tam pasują, ale bez zdradzania?
Jakim jednym słowem opiszesz tam atmosferę?
Jaką piosenkę puścisz w tym miejscu?
Kogo z tego pokoju widzisz tam najmniej?
Kto z graczy czułby się tam najlepiej?`;

const RZECZ = `
Weźmiesz to na bezludną wyspę?
Da się to komuś dać na urodziny?
Zmieści się to w kieszeni?
Czy utonie w wannie?
Masz to teraz w domu?
Używasz tego codziennie?
Czy dziecko może się tym bawić samo?
Zepsuje się, jeśli spadnie ze stołu?
Czy to coś wydaje dźwięk?
Można tym zrobić komuś krzywdę?
Czy pies by to pogryzł?
Pożyczysz to sąsiadowi?
Czy kupisz to za mniej niż dwadzieścia złotych?
Potrzebujesz do tego dwóch rąk?
Czy ma to coś wspólnego z wodą?
Rozpozna to kosmita?
Czy przejdzie to przez kontrolę na lotnisku?
Świeci to?
Czy Twoja babcia miała to w młodości?
Da się tego używać po ciemku?
Czy to jest cięższe od kota?
Położysz to na stole przy obiedzie?
Czy można to złożyć na pół?
Wstydzisz się pokazać to gościom?
Czy kupuje się to raz na wiele lat?
Przyda się to na biwaku?
Czy można to wyprać?
Rzucisz tym do kolegi?
Czy to jest raczej dla dzieci czy dla dorosłych?
Zmieści się to w lodówce?
Czy ma to jakiś zapach?
Da się na tym usiąść?
Czy pokroisz to nożem?
Trzeba się nauczyć, jak tego używać?
Czy pająk zrobi na tym sieć?
Masz tego w domu więcej niż jedną sztukę?
Czy zauważysz od razu, że to zginęło?
Jest w tym coś metalowego?
Czy spali się to w ognisku?
Leży to raczej w szufladzie czy na wierzchu?
Czy to się toczy?
Dostaniesz to w Żabce?
Czy złodziej by to zabrał?
Używasz tego raczej zimą czy latem?
Czy potrzebuje to prądu?
Da się to zrobić własnoręcznie w domu?
Czy Robinson Crusoe by się z tego ucieszył?
Zabierzesz to do szkoły?
Czy da się to powiesić na ścianie?
Weźmiesz to do ust?
Czy to jest starsze niż telewizja?
Wyrzucisz to po jednym użyciu?
Czy w filmie szpiegowskim byłby to gadżet?
Ma to jakieś guziki?
Czy to ma więcej niż jeden kolor?
Oddasz to na cele charytatywne?
Czy trzeba to czyścić?
Skaleczysz się tym?
Czy wolno to mieć w samolocie przy sobie?
Zmieni się to, jeśli zostawisz to na słońcu?
Czy da się to przetoczyć po podłodze?
Zobaczysz to w muzeum za sto lat?
Czy ktoś zbiera takie rzeczy jako kolekcję?
Postawisz to na głowie dla żartu?
Czy to się kiedyś kończy albo zużywa?
Jest to twardsze od jabłka?
Czy ktoś mógłby dostać to w spadku?
Potrzebujesz do tego drugiej osoby?
Czy w pracy ktoś się zdziwi, że to masz?
Znajdziesz to na plaży?
Czy to hałasuje?
Da się to pomalować?
Czy piratowi by się to przydało?
Kot by się tym zainteresował?
Czy da się tym otworzyć butelkę?
Zapakujesz to łatwo w papier prezentowy?
Czy zmieści się tego sto sztuk w bagażniku?
Trzymasz to zwykle w kuchni?
Czy to jest przyjemne w dotyku?
Ma to jakąś dziurę?
Czy da się przez to patrzeć?
Pamiętasz, gdzie to ostatnio leżało?
Czy warto za to dopłacić, żeby było lepszej jakości?
Kupisz to używane?
Czy to ma dwie takie same połowy?
Można się w to ubrać?
Czy to pasuje na prezent dla nauczyciela?
Obejdziesz się bez tego przez miesiąc?
Czy da się tym coś zmierzyć?
Zostawia to ślady?
Czy po tym trzeba umyć ręce?
Przyda się to na wojnie z komarem?
Czy podłożysz to pod drzwi, żeby się nie zamykały?
Dostaniesz za to mandat?
Czy to ma instrukcję obsługi?
Widać to z drugiej strony ulicy?
Czy można to połamać gołymi rękami?
Przydaje się to w nocy?
Czy strażak używa tego w pracy?
Kucharz używa tego w pracy?
Czy ktoś zrobił o tym piosenkę?
Da się to nadmuchać?
Czy bywa mokre?
Wejdzie to pod łóżko?
Czy to się obraca?
Wolisz to duże czy małe?
Czy dałoby się tym zapłacić za obiad?
Dasz to potrzymać niemowlakowi?
Czy ma to ostre krawędzie?
Używają tego sportowcy?
Czy zabierzesz to na wesele?
Robi się to z drewna?
Czy ktoś mógłby to pomylić z czymś innym?
Trzymasz to w jednej ręce?
Czy kiedyś wyglądało to zupełnie inaczej?
Zniknie to za pięćdziesiąt lat?
Czy to jest modne?
Da się to postawić pionowo?
Czy można tego użyć jako broni w kreskówce?
Zapłacisz za to więcej niż sto złotych?
Czy to się otwiera?
Zdarza Ci się tego szukać po całym domu?
Czy przyda Ci się to w lesie?
Wolno to wnieść na stadion?
Czy to coś ma imię albo markę, którą wszyscy znają?
Zrobisz tym porządek?
Czy to może się poplątać?
Jest to raczej ciepłe czy zimne?
Czy zostawisz to na noc na balkonie?
Podzielisz się tym z obcym?
Czy da się to zjeść w ostateczności?
Znajdziesz to w torebce?
Czy lubisz to dostawać?
Nosi się to blisko ciała?
Czy to jest głównie do ozdoby?
Ktoś się kiedyś przez to obraził?
Czy mrówka by to udźwignęła?
Lepiej mieć tego za dużo czy za mało?
Czy da się tym podeprzeć stół?
Zrobisz z tego instrument muzyczny?
Czy ma to coś wspólnego ze świętami?
Zabierzesz to pod prysznic?
Czy to się może rozładować?
Trzeba tego używać ostrożnie?
Czy to jest bardziej okrągłe czy kanciaste?
Umiesz to narysować w pięć sekund?
Czy dziesięciolatek sam to kupi?
Czy to coś ma rączkę albo uchwyt?
Da się tego używać leżąc?
Czy w kosmosie by to działało?
Kojarzy Ci się to z wakacjami?
Czy to się ślizga?
Zrobi to wrażenie na randce?
Czy leży to na biurku?
Pożyczasz to i nie oddajesz?
Czy da się to naprawić taśmą klejącą?
Może to pęknąć?
Czy rozpoznasz to dotykiem z zamkniętymi oczami?
Rozpoznasz to po samym dźwięku?
Czy w domu bez dzieci też to znajdziesz?
Wyślesz to paczką bez obaw?
Czy to jest elastyczne?
Ma to jakiś płyn w środku?
Czy ktoś się tego boi?
Wolisz to nowe czy używane?
Czy można to nosić przy pasku?
Trzeba to czasem wymieniać?
Czy zrobisz z tym śmieszne zdjęcie?
Sprzedają to w aptece?
Czy to jest potrzebne na egzaminie?
Weźmiesz to na rower?
Czy to coś może Cię obudzić?
Ma to swoją stronę lewą i prawą?
Czy to może wybuchnąć, choćby w kreskówce?
Zobaczysz to w każdym hotelu?
Czy w średniowieczu ludzie to znali?
Potrzebny jest do tego kask?
Czy to się składa z wielu części?
Dotykasz tego kilka razy dziennie?
Czy przydaje się to w podróży?
Wrzucisz to do pralki przez pomyłkę?
Czy to się błyszczy?
Może tym władać superbohater?
Czy da się to zrobić z papieru?
Kłócisz się o to z rodzeństwem?
Czy to jest rzecz raczej poważna czy śmieszna?
Trzeba to nosić, ciągnąć czy samo jedzie?
Czy kupisz to w internecie bez oglądania na żywo?
Da się pod tym schować przed deszczem?
Czy to lubi ciemność?
Wytrzyma to upadek z trzeciego piętra?
Czy podeptanie tego boli?
Ma to coś wspólnego z ogniem?
Czy to jest zwykle w pudełku?
Zostaje po tym bałagan?
Czy można to policzyć na sztuki, czy raczej na kilogramy?
Kojarzy Ci się to z konkretną osobą?
Czy byłoby Ci smutno, gdyby ktoś to zniszczył?
Jest to cichsze od komara?
Czy to coś może się zestarzeć?
Da się tym drapać po plecach?
Czy bez tego świat byłby gorszy?
Potrzebujesz tego w tym momencie?
Czy to pływa?
Wejdzie to do koperty?
Czy można to przykleić do lodówki?
Zmieści się na tym Twój podpis?
Czy myjesz to pod kranem?
Robi się przy tym zmęczenie?
Czy da się tym żonglować?
Weźmiesz to na rozmowę o pracę?
Czy to ma datę ważności?
Zdarza się to podrabiać?
Czy ktoś ma do tego specjalne szkolenie?
Kojarzy Ci się to z hałasem czy z ciszą?
Czy można to dostać gratis?
Wygląda to lepiej w kolorze czarnym?
Czy trzymasz to z dala od dzieci?
Trzeba tym celować?
Czy to może służyć za poduszkę?
Zabierzesz to na dach?
Czy zimą przyda się bardziej?
Rozśmieszysz tym niemowlaka?
Czy to ma oczka, dziurki albo zęby?
Schowasz za tym twarz?
Czy ktoś mógłby to ukraść z hotelu?
Obroni Cię to przed niedźwiedziem?
Czy da się tym coś napisać na piasku?
Masz do tego pokrowiec?
Czy byłoby to śmieszne w rozmiarze samochodu?
Byłoby to śmieszne w rozmiarze mrówki?
Czy dziadek użyje tego lepiej niż Ty?
Sprząta się tym czy po tym?
Czy ktoś wręcza to na scenie?
Potrafisz bez tego przeżyć wakacje?
Czy da się to usłyszeć zza ściany?
Czy stoi to raczej na podłodze czy wyżej?
Jakim jednym słowem opiszesz, jakie to jest w dotyku?
Z jakim zawodem Ci się to kojarzy?
Z jakim kolorem Ci się to kojarzy?
Gdzie to najlepiej schować przed rodziną?
Kto z tego pokoju używa tego najczęściej?
Komu z graczy dasz to w prezencie?
Kiedy ostatnio to było w Twoich rękach?
Co się stanie, jak zostawisz to na deszczu?
Czym można to zastąpić w awaryjnej sytuacji?`;

const lista = t => t.trim().split('\n').map(s => s.trim());
export const PYTANIA = { miejsce: lista(MIEJSCE), rzecz: lista(RZECZ) };
