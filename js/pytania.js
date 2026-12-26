// Pytania są podchwytliwe celowo: pasują do wielu haseł naraz.
// Każde musi mieć sens samo, bo gra losuje je w dowolnej kolejności.
// Formy bez rodzaju (zabierzesz, znajdziesz), żeby pasowały do każdego nicku.
const MIEJSCE = `
Zabierzesz tam dziecko na cały dzień?
Czy trzeba tam mówić szeptem?
Czy przyda się tam kurtka w lipcu?
Zdejmiesz tam buty?
Pójdziesz tam w piżamie?
Czy ktoś może Cię stamtąd wyprosić?
Da się tam zasnąć?
Ile godzin wytrzymasz tam bez telefonu?
Czy pies będzie tam zadowolony?
Zaprosisz tam kogoś na pierwszą randkę?
Czy ładnie tam pachnie?
Czy trzeba tam czekać na swoją kolej?
Zostaniesz tam na noc za tysiąc złotych?
Czy babcia pochwali Cię za to, że tam idziesz?
Czy jest tam gdzie usiąść?
Co się tam stanie, jeśli zgaśnie światło?
Czy słychać tam muzykę?
Spotkasz tam kogoś w mundurze?
Czy wypada się tam głośno śmiać?
Zjesz tam coś ciepłego?
Czy godzina w tym miejscu to dobry prezent na urodziny?
Czy łatwo się tam pobrudzić?
Czy trzeba tam uważać na głowę?
Wyślesz stamtąd zdjęcie rodzicom?
Lepiej iść tam samemu czy w grupie?
Kiedy jest tam więcej ludzi: rano czy wieczorem?
Czy łatwo się tam zgubić?
Czy potrzebujesz tam biletu albo zaproszenia?
Czy zimą jest tam lepiej niż latem?
Co ludzie najczęściej tam gubią?
Zapłacisz tam gotówką?
Czy usłyszysz tam echo?
Można tam przyjść bez zapowiedzi?
Czy ktoś tam pracuje na nocną zmianę?
Czy trzylatek będzie tam bezpieczny?
Czy jest takie miejsce bliżej niż godzinę drogi stąd?
Da się tam jeździć na rowerze?
Czy możesz tam przypadkiem spotkać znajomych?
Wracasz stamtąd bez sił czy z nową energią?
Czy telefon ma tam zasięg?
Co na pewno tam ze sobą zabierzesz?
Czy to dobre miejsce na pościg w filmie akcji?
Zatańczysz tam?
Czy można się tam nudzić?
Jaki kolor kojarzy Ci się z tym miejscem?
Czy deszcz psuje tam zabawę?
Słychać tam raczej ludzi czy maszyny?
Czy ktoś tam codziennie sprząta?
Zmieści się tam słoń?
Czy da się stamtąd szybko wyjść?
Płacisz za to, że tam jesteś, czy to Tobie płacą?
Czy trzeba się tam elegancko ubrać?
Czy są tam okna?
Czy można tam spotkać zwierzęta?
Wrócisz stamtąd z pamiątką?
Czy takie miejsca istniały sto lat temu?
Czy takie miejsca istniały tysiąc lat temu?
Czy obcokrajowiec poradzi sobie tam bez polskiego?
Czy jest tam coś, czego się boisz?
Czy wypada tam robić selfie?
Ile minut wystarczy, żeby zobaczyć tam wszystko?
Czy często patrzysz tam na zegarek?
Umyjesz ręce zaraz po wyjściu stamtąd?
Czy da się tam uprawiać sport?
Czy ktoś może tam na Ciebie nakrzyczeć?
Czy można tam biegać?
Usłyszysz tam „proszę” i „dziękuję”?
Czy jest tam jaśniej niż tu, gdzie teraz jesteś?
Lepiej włożyć tam buty wygodne czy ładne?
Czy pójdziesz tam z szefem?
Zabierzesz tam teściową?
Czy da się tam w spokoju poczytać książkę?
Czy znajdziesz tam chwilę tylko dla siebie?
Czy to dobre miejsce na zabawę w chowanego?
Czy trzeba się tam czegoś trzymać, żeby nie upaść?
Czy jest tam coś miękkiego?
Czy są tam kamery?
Czy polecisz to miejsce sąsiadowi?
Bywasz tam częściej niż raz w roku?
Czy ktoś mógłby się tam oświadczyć?
Znajdziesz tam toaletę?
Czy da się tam kupić coś do picia?
Czy biała koszulka to tam dobry pomysł?
Czas płynie tam szybko czy wolno?
Jest tam raczej ciasno czy przestronnie?
Czy wpuszczą Cię tam z lodami w ręku?
Czy może tam wlecieć ptak?
Czy dzieci same proszą, żeby tam pójść?
Uśmiechasz się na myśl o tym miejscu?
Czy obowiązuje tam jakiś regulamin?
Czy bywa tam bałagan?
Czy można się tam przeziębić?
Co usłyszysz tam jako pierwsze?
Czy ludzie wstydzą się mówić, że tam byli?
Chcesz mieć widok na to miejsce z okna?
Czy przydadzą się tam rękawiczki?
Czy dałoby się zbudować coś takiego w ogródku?
Czy da się tam zarobić duże pieniądze?
Ludzie są tam raczej uśmiechnięci czy poważni?
Takich miejsc jest więcej w mieście czy poza miastem?
Da się tam grać w karty?
Czy poproszą Cię tam o dokument?
Czy po wyjściu stamtąd trzeba poprawić fryzurę?
Czy ktoś poda Ci tam rękę na powitanie?
Czy jest tam zapach, którego nie pomylisz z niczym innym?
Czy da się tam spokojnie porozmawiać przez telefon?
Ucieszysz się, jeśli utkniesz tam na trzy godziny?
Czy jest tam coś, czego nie wolno dotykać?
Czy zobaczysz stamtąd gwiazdy?
Czy to dobre miejsce na pięćdziesiąte urodziny?
Czy ktoś tam nosi fartuch?
Czy trudno tam zaparkować?
Chodzi się tam po podłodze czy po czymś innym?
Czy kogoś zdziwi, że przychodzisz tam w kasku?
Czy ludzie czasem tam płaczą?
Czy przyda się tam latarka?
Czy Twój głos brzmi tam inaczej niż zwykle?
Czy wszyscy patrzą tam w jedną stronę?
Zostawisz tam rower bez zapięcia?
Czy to miejsce nadaje się na horror?
Czy to miejsce pasuje do komedii romantycznej?
Czy zmieści się tam sto osób?
Da się tam chodzić w szpilkach?
Czy możesz tam wejść z własnym jedzeniem?
Czy możesz tam spotkać kogoś sławnego?
Czy bywa tam ślisko?
Kto poczuje się tam lepiej: introwertyk czy ekstrawertyk?
Czy można tam pójść w niedzielę?
Nie możesz się doczekać wyjścia czy żal Ci stamtąd wychodzić?
Czy jest tam coś okrągłego?
Czy musisz tam patrzeć pod nogi?
Czy przyda się tam ręcznik?
Czy jest tam coś starszego od Ciebie?
Czy ktoś mógłby tam mieszkać na stałe?
Zadzwonisz stamtąd do mamy?
Czy pogoda ma tam jakieś znaczenie?
Czy dziesięciolatek może tam być bez opieki?
Czy jest tam coś na prąd?
Czy łatwo tam stracić równowagę?
Czy dostaniesz tam paragon?
Czy można się tam spóźnić?
Czy trudno się tam skupić?
Czy wypada zjeść tam kanapkę?
Czy to miejsce ma swój sezon?
Przebierzesz się po powrocie stamtąd?
Czy zabierzesz tam gościa z zagranicy?
Czy to miejsce mogłoby Ci się przyśnić?
Czy w Polsce jest więcej niż tysiąc takich miejsc?
Czy trzeba tam wchodzić po schodach albo się wspinać?
Czy przyda się tam mapa?
Czy jest tam coś ostrego?
Czy wchodzi się tam przez drzwi?
Czy kot chciałby stamtąd uciec?
Poradzisz sobie tam po ciemku?
Czy znajdziesz tam kosz na śmieci?
Ludzie robią tam coś razem czy każdy osobno?
Czy bywa tam tak głośno, że chcesz zatkać uszy?
Czy zdarza się tam zatykać nos?
Czy ktoś Cię tam obsłuży?
Czy trzeba tam mieć jakieś szczególne umiejętności?
Czy dałoby się tam zagrać koncert?
Znudzi Ci się tam po tygodniu?
Czy w samo południe jest tam przyjemnie?
Wejdziesz tam z dużym plecakiem?
Czy to miejsce wygląda lepiej na zdjęciach niż w rzeczywistości?
Chodzą tam raczej młodsi czy starsi?
Czy coś się tam samo rusza?
Zostawiasz tam napiwek?
Czy można tam chodzić boso?
Wypijesz tam kawę?
Czy znajdziesz tam lustro?
Czy przymkniesz tam oczy z przyjemności?
Czy Święty Mikołaj ma tam co robić?
Usłyszysz tam brawa?
Czy łatwo tam złamać nogę?
Wrócisz stamtąd z pełnym brzuchem?
Czy ktoś tam mówi przez mikrofon?
Czy jest tam coś, co świeci?
Czy to miejsce może się przemieszczać?
Spędzisz tam wakacje?
Czy obejdziesz to miejsce dookoła w minutę?
Znasz kogoś, kto tam pracuje?
Czy nauczysz się tam czegoś?
Da się tam grać w piłkę?
Czy ktoś mógłby tam znaleźć skarb?
Wyciszasz tam telefon?
Czy to miejsce jest romantyczne?
Czy pracuje się tam głównie rękami?
Czy dałoby się tam zrobić pranie?
Czy zamieszkasz tuż obok takiego miejsca?
Czy superbohater miałby tam co robić?
Czy przydaje się tam cierpliwość?
Czy podjedziesz tam samochodem pod samo wejście?
Czy dociera tam światło słoneczne?
Lepiej iść tam na głodniaka czy z pełnym brzuchem?
Czy komuś może się tam zrobić słabo?
Czy jest tam dużo drewna?
Czy jest tam dużo metalu?
Czy będzie Ci żal, jeśli takie miejsca znikną?
Dostaniesz tam coś za darmo?
Czy trzeba tam komuś zaufać?
Czy dałoby się tam obejrzeć mecz?
Czy ludzie wychodzą stamtąd w lepszym humorze, niż przyszli?
Czy ktoś może tam na Ciebie czekać?
Czy to dobre miejsce, żeby się pokłócić?
Czy to dobre miejsce, żeby się z kimś pogodzić?
Czy trzeba tam zrobić rezerwację?
Czy nazwiesz to miejsce przytulnym?
Czy można tam zmoknąć?
Co działa tam najmocniej: wzrok, słuch czy węch?
Czy bez pieniędzy masz tam czego szukać?
Czy łatwo tam wjechać wózkiem?
Czy znajdziesz tam coś słodkiego?
Czy ktoś tam czasem śpiewa?
Czy to dobre miejsce, żeby przeczekać burzę?
Zobaczysz tam coś, czego nie masz w domu?
Czy ktoś tam nosi czapkę?
Czy obowiązują tam jakieś niepisane zasady?
Czy rosną tam jakieś rośliny?
Kto tam rządzi?
Czy da się narysować to miejsce trzema kreskami?
To miejsce budzi raczej szacunek czy śmiech?
Czy coś takiego zmieści się w Twoim mieszkaniu?
Czy warto tam spojrzeć w górę?
Czy ktoś tam odlicza czas?
Zapamiętasz pierwszą wizytę w tym miejscu na lata?
Czy trzeba tam mieć szczęście?
Wybierzesz się tam z gorączką?
Czy robot mógłby tam zastąpić ludzi?
Czy znajdziesz tam coś niebieskiego?
Czy wypada tam jeść chipsy?
Czy dorośli zachowują się tam jak dzieci?
Czy to miejsce kojarzy Ci się z dzieciństwem?
Sprawdzisz prognozę pogody, zanim tam pójdziesz?
Czy bywa tam kolejka do toalety?
Czy ktoś tam dźwiga ciężkie rzeczy?
Czy da się tam zrobić dobrą imprezę?
Lepiej włożyć tam krótkie czy długie spodnie?
Czy to miejsce zasługuje na wiersz?
Czy przyda się tam nóż?
Czy łatwo tam coś zepsuć?
Zjedziesz tam po poręczy?
Czy rozmawia się tam z nieznajomymi?
Czy da się tam zagrać w Szpiega?
Pochwalisz się znajomym wizytą w tym miejscu?
Jesteś tam raczej widzem czy uczestnikiem?
Czy ktoś zamyka to miejsce na klucz?
Jaki przedmiot tam pasuje, ale nie zdradza hasła?
Jakim jednym słowem opiszesz atmosferę w tym miejscu?
Jaką piosenkę puścisz w tym miejscu?
Kto z graczy najmniej tam pasuje?
Kto z graczy poczuje się tam najlepiej?
Zabierzesz tam swoich rodziców?
Czy to dobre miejsce na spotkanie klasowe po latach?
Urządzisz tam wieczór kawalerski?
Czy łatwo tam kogoś poznać?
Czy jest tam więcej turystów niż miejscowych?
Czy ludzie mówią tam sobie „dzień dobry”?
Czy wszyscy są tam podobnie ubrani?
Czy ktoś tam pilnuje porządku?
Czy ktoś tam wydaje polecenia?
Czy mówi się tam do siebie na „pan” i „pani”?
Czy ktoś może tam na Ciebie krzywo spojrzeć?
Wolisz iść tam z przyjaciółmi czy z rodziną?
Czy ludzie robią tam sobie żarty?
Czy ktoś tam śpi w środku dnia?
Rozmawia się tam dużo czy raczej mało?
Zdziwisz się, jeśli spotkasz tam nauczyciela z podstawówki?
Czy widuje się tam zakochane pary?
Czy ludzie chodzą tam z własnej woli?
Czy dzieci się tam nudzą?
Czy nastolatek pójdzie tam bez marudzenia?
Czy Twoi dziadkowie będą się tam dobrze bawić?
Czy ktoś obcy może tam do Ciebie zagadać?
Czy ktoś może tam podsłuchać Twoją rozmowę?
Czy w weekendy bywa tam tłoczno?
Czy ludzie ustępują tam sobie miejsca?
Czy ktoś tam chodzi bez koszulki?
Pocałujesz tam kogoś?
Czy wrócisz stamtąd z nowym znajomym?
Czy ktoś zajrzy Ci tam do torby?
Czy ktoś może Cię tam poprosić o pomoc?
Czy wypada tam wejść i od razu wyjść?
Czy trafisz tam na kogoś, kto się mądrzy?
Czy plotkuje się tam o innych?
Spotykasz tam ciągle tych samych ludzi?
Czy to miejsce działa w nocy?
O jakiej porze dnia najlepiej tam iść?
Zostajesz tam raczej na kwadrans czy na cały dzień?
Czy ktoś bywa tam codziennie?
Czy w Boże Narodzenie jest tam pusto?
Czy za sto lat takie miejsca nadal będą istnieć?
Czy w poniedziałek rano jest tam dużo ludzi?
Czy to miejsce wygląda zimą inaczej niż latem?
Czy o trzeciej w nocy coś się tam dzieje?
Jak dawno temu zdarzyło Ci się tam być?
Czy da się tam wpaść tylko na pięć minut?
Czy warto być tam przed czasem?
Wolisz tam być w dzień czy w nocy?
Czy trzeba wcześnie wstać, żeby tam zdążyć?
Czy takie miejsca działały w PRL-u?
Czy jest tam zimniej niż na dworze?
Czy można się tam spocić?
Czy bywa tam duszno?
Czy wieje tam wiatr?
Czy jest tam wilgotno?
Czy bywa tam zupełnie ciemno?
Czy jest tam coś lepkiego?
Czy coś tam szumi?
Czy coś tam dzwoni?
Czy coś tam skrzypi?
Czy słychać tam czyjeś kroki?
Jest tam kolorowo czy raczej szaro?
Czy zobaczysz tam coś czerwonego?
Czy widać stamtąd ulicę?
Czy unosi się tam para albo dym?
Czy poczujesz tam zapach jedzenia?
Czy czuć tam środki czystości?
Czy coś tam kapie?
Czy to miejsce jest większe niż boisko do piłki nożnej?
Czy jest tam wyżej niż na trzecim piętrze?
Szepcze się tam, mówi normalnie czy krzyczy?
Czy to miejsce widać z daleka?
Czy to miejsce widać z samolotu?
Czy masz tam dach nad głową?
Jaki zapach kojarzy Ci się z tym miejscem?
Czy znajdziesz tam długopis?
Czy stoi tam jakiś stół?
Czy jest tam coś do czytania?
Czy jest tam dużo szkła?
Czy wiszą tam obrazy albo plakaty?
Czy wisi tam zegar?
Czy jest tam gniazdko, żeby naładować telefon?
Czy stoi tam telewizor?
Czy jest tam coś, co łatwo stłuc?
Czy jest tam coś, co skusi złodzieja?
Czy znajdziesz tam coś puszystego?
Czy powiewa tam jakaś flaga?
Czy jest tam dużo plastiku?
Czy są tam tabliczki z napisami?
Czy znajdziesz tam coś złotego?
Czy są tam liny albo sznury?
Czy pasuje tam dywan?
Czy pasuje tam choinka?
Czy jest tam lodówka?
Czy jest tam coś zamykanego na kłódkę?
Czy jest tam coś, co jeździ?
Czy jest tam coś, co lata?
Czy jest tam więcej niż jedno wejście?
Czy jest tam wyjście ewakuacyjne?
Czy działa tam Wi-Fi?
Czy coś się tam ciągle psuje?
Czy przyda się tam parasol?
Posmarujesz się tam kremem z filtrem?
Czy przydadzą się tam okulary przeciwsłoneczne?
Czy sąsiedzi narzekają na takie miejsce?
Czy przyda się tam lornetka?
Czy przyda się tam taśma klejąca?
Weźmiesz tam termos z herbatą?
Czy przyda się tam kalkulator?
Zabierzesz tam koc?
Zabierzesz tam szczoteczkę do zębów?
Czy warto mieć tam przy sobie drobne?
Czy przyda się tam miotła?
Czy kalosze to tam dobry pomysł?
Czy krawat to tam dobry pomysł?
Czy szalik to tam dobry pomysł?
Założysz tam nowe białe buty?
Czy wpuszczą Cię tam z psem?
Czy wpuszczą Cię tam w stroju kąpielowym?
Czy wpuszczą Cię tam w dresie?
Czy wpuszczą Cię tam z walizką?
Czy wjedziesz tam na hulajnodze?
Czy ktoś się zdziwi, gdy przyjdziesz tam w stroju klauna?
Czy każdy może tam wejść?
Czy wypada tam najpierw zapukać?
Czy wypada wyjść stamtąd bez pożegnania?
Czy wypada tam przyjść z pustymi rękami?
Czy wypada tam ziewać?
Czy wypada tam przeklinać?
Czy wypada tam rozmawiać o pieniądzach?
Czy wypada tam przyjść w kapciach?
Czy wypada tam żuć gumę?
Czy wypada tam przyjść z własnym ciastem?
Czy wolno tam palić papierosy?
Czy wolno tam głośno słuchać muzyki?
Usiądziesz tam po turecku?
Czy da się tam poćwiczyć jogę?
Czy da się tam pograć na gitarze?
Czy da się tam ugotować obiad?
Czy umiejętność pływania może się tam przydać?
Czy da się tam pobawić w berka?
Czy da się tam zrobić fikołka?
Czy da się tam rozpalić ognisko?
Czy da się tam rozłożyć namiot?
Czy da się tam puszczać latawca?
Czy da się tam pojeździć na rolkach?
Czy da się tam obejrzeć film?
Czy da się tam popracować na laptopie?
Czy da się tam odrobić lekcje?
Czy wjedzie tam traktor?
Czy wyląduje tam helikopter?
Czy dojedziesz tam autobusem?
Czy dojdziesz tam stąd na piechotę?
Czy można tam coś wygrać?
Czy coś się tam podpisuje?
Czy możesz tam coś zamówić?
Czy można się tam targować?
Czy można tam coś wypożyczyć?
Czy można tam coś sprzedać?
Czy wypełnia się tam formularze?
Czy trzeba się do takiej wizyty przygotować?
Czy trzeba tam założyć coś na głowę?
Czy trzeba tam mieć dobrą kondycję?
Czy trzeba się tam przebrać?
Czy trzeba tam siedzieć prosto?
Czy trzeba tam czasem wstrzymać oddech?
Czy trzeba tam czegoś pilnować?
Częściej się tam stoi, siedzi czy leży?
Czy chodzi się tam w kółko?
Trafisz stamtąd do domu bez nawigacji?
Czy ludzie zostawiają tam swoje podpisy?
Czy każą Ci tam schować telefon?
Zdejmiesz tam kurtkę?
Czy poczujesz tam adrenalinę?
Czy da się tam odpocząć?
Stresujesz się, zanim tam wejdziesz?
Czy zatęsknisz tam za domem?
Czy to miejsce może wzruszyć?
Czy można się tam wystraszyć?
Czy poczujesz się tam jak VIP?
Czy człowiek czuje się tam malutki?
Czy można się tam poczuć samotnie?
Czy po takiej wizycie dobrze się śpi?
Masz stamtąd miłe wspomnienia?
Czy ktoś będzie Ci zazdrościć, że tam jesteś?
Czy można tam wejść za darmo?
Zapłacisz tam BLIK-iem?
Czy pięćdziesiąt złotych Ci tam wystarczy?
Czy spotkasz tam milionera?
Czy takie miejsce da się kupić?
Czy dobrze się tam zarabia?
Wolisz tam pracować czy być gościem?
Dasz radę przepracować tam cały rok?
Czy wrócisz stamtąd z lżejszym portfelem?
Czy mógłby tam straszyć duch?
Czy kosmici wybraliby to miejsce na lądowanie?
Czy to dobra kryjówka przed zombie?
Czy to dobra kryjówka przed szefem?
Czy tajny agent mógłby się tam umówić na spotkanie?
Czy pirat poczuje się tam dobrze?
Czy wampir poczuje się tam dobrze?
Czy król mógłby tam wpaść z wizytą?
Czy to dobre miejsce na teledysk?
Czy to dobre miejsce na sesję zdjęciową?
Czy mogłaby się tam dziać bajka dla dzieci?
Ustawisz zdjęcie tego miejsca na tapetę w telefonie?
Czy sprzedają pocztówki z takim miejscem?
Znasz piosenkę o takim miejscu?
Znasz film, który się tam dzieje?
Czy da się zbudować to miejsce z klocków?
Czy takie miejsce ma swoją stronę internetową?
Ile gwiazdek wystawisz temu miejscu?
Czy nawigacja Cię tam doprowadzi?
Czy taksówkarz trafi tam bez pytania o drogę?
Czy za granicą takie miejsca wyglądają inaczej niż w Polsce?
Czy coś takiego mogłoby być na statku?
Czy przychodzi tam listonosz?
Czy dowiozą Ci tam pizzę?
Czy to miejsce miałoby sens bez wody?
Czy to miejsce miałoby sens bez ludzi?
Spędzisz tam emeryturę?
Zjesz tam śniadanie?
Czy można się tam napić piwa?
Dostaniesz tam frytki?
Czy czasem wzywa się tam karetkę?
Czy można stamtąd spaść?
Czy łatwo się tam potknąć?
Czy można się tam oparzyć?
Czy coś może Cię tam ugryźć?
Czy coś może Ci tam spaść na głowę?
Wykupisz ubezpieczenie, zanim tam pójdziesz?
Powiesz komuś, dokąd idziesz, zanim tam wyruszysz?
Czy dziecko może tam coś nabroić?
Zostawisz tam plecak bez opieki?
Czy można się tam czymś zarazić?
Czy można tam uratować komuś życie?
Czy łatwo wezwać stamtąd pomoc?
Czy wrócisz stamtąd z siniakiem?
Czy wrócisz stamtąd z opalenizną?
Czy wrócisz stamtąd z zakwasami?
Czy wrócisz stamtąd z bólem głowy?
Czy wrócisz stamtąd z piaskiem w butach?
Czy mucha będzie tam szczęśliwa?
Czy dokuczają tam komary?
Czy gołębie lubią to miejsce?
Czy pingwin poczuje się tam jak w domu?
Czy papuga nauczy się tam brzydkich słów?
Czy bałwan by tam przetrwał?
Czy lody szybko się tam roztopią?
Czy świeczka będzie się tam spokojnie palić?
Czy balon z helem stamtąd ucieknie?
Czy papierowy samolot daleko tam poleci?
Czy piłka może tam coś zbić?
Czy zgubiony kolczyk da się tam znaleźć?
Czy okulary mogą Ci tam zaparować?
Czy telefon może Ci tam wpaść do wody?
Czy wiatr może Ci tam zwiać czapkę?
Czy makijaż tam przetrwa?
Kupisz tam prezent dla mamy?
Wyślesz tam dziecko na wakacje?
Spędzisz tam sylwestra?
Czy da się tam urządzić wesele?
Pójdziesz tam na wagary?
Schowasz się tam przed upałem?
Czy szkoła zorganizuje tam wycieczkę?
Pojedziesz tam na weekend?
Pójdziesz tam w swoje urodziny?
Pójdziesz tam po nieprzespanej nocy?
Wrzucisz stamtąd zdjęcie do internetu?
Powiesz szefowi, że tam jesteś?
Przyznasz się mamie, że tam idziesz?
Co jest tam najfajniejsze?
Co najbardziej Cię tam denerwuje?
Co zrobisz tam najpierw?
Czego najbardziej tam brakuje?
Jakie zwierzę najlepiej tam pasuje?
Jaka pogoda najlepiej tam pasuje?
Jaki mebel tam pasuje?
Jakie jedzenie kojarzy Ci się z tym miejscem?
Co najgorszego może się tam wydarzyć?
Co najlepszego może się tam wydarzyć?
Jakie słowo na pewno tam usłyszysz?
O co zapytasz pierwszą osobę, którą tam spotkasz?
Jak bardzo lubisz to miejsce w skali od 1 do 10?
Jak głośno tam jest w skali od 1 do 10?
Jak czysto tam jest w skali od 1 do 10?
Jak drogo tam jest w skali od 1 do 10?
Jak niebezpiecznie tam jest w skali od 1 do 10?
Kogo z graczy wyślesz tam na tydzień?
Kto z graczy zgubi się tam pierwszy?
Kto z graczy będzie tam najgłośniejszy?
Kto z graczy pierwszy stamtąd ucieknie?
Kto z graczy bywa tam najczęściej?
Kto z graczy mógłby tam pracować?`;

const RZECZ = `
Weźmiesz to na bezludną wyspę?
Czy nadaje się to na prezent urodzinowy?
Zmieści się to w kieszeni?
Czy to zatonie w wannie?
Masz to teraz w domu?
Używasz tego codziennie?
Czy dziecko może się tym bawić samo?
Zepsuje się to, jeśli spadnie ze stołu?
Czy to wydaje jakiś dźwięk?
Czy można tym zrobić komuś krzywdę?
Czy pies by to pogryzł?
Pożyczysz to sąsiadowi?
Czy kupisz to za mniej niż dwadzieścia złotych?
Potrzebujesz do tego dwóch rąk?
Czy ma to coś wspólnego z wodą?
Czy kosmita domyśli się, do czego to służy?
Czy przejdzie to przez kontrolę na lotnisku?
Czy to świeci?
Czy Twoja babcia miała to w młodości?
Da się tego używać po ciemku?
Czy to jest cięższe od kota?
Położysz to na stole przy obiedzie?
Czy można to złożyć na pół?
Czy schowasz to, gdy przyjdą goście?
Czy kupuje się to raz na wiele lat?
Przyda się to na biwaku?
Czy można to wyprać?
Rzucisz to koledze, żeby złapał?
To coś raczej dla dzieci czy dla dorosłych?
Zmieści się to w lodówce?
Czy ma to jakiś zapach?
Da się na tym usiąść?
Czy da się to pokroić nożem?
Czy trzeba się nauczyć, jak tego używać?
Czy zbiera się na tym kurz?
Masz tego w domu więcej niż jedną sztukę?
Czy od razu zauważysz, że to zginęło?
Czy jest w tym coś metalowego?
Czy to spłonie w ognisku?
Trzymasz to w szufladzie czy na wierzchu?
Czy to się toczy?
Kupisz to w Żabce?
Czy złodziej by to zabrał?
Przydaje się to bardziej zimą czy latem?
Czy to działa na prąd?
Da się to zrobić samemu w domu?
Czy Robinson Crusoe by się z tego ucieszył?
Zabierzesz to do szkoły?
Czy da się to powiesić na ścianie?
Czy wkłada się to do ust?
Czy ludzie mieli to, zanim wynaleziono telewizję?
Wyrzucisz to po jednym użyciu?
Czy w filmie szpiegowskim mógłby to być tajny gadżet?
Czy ma to guziki albo przyciski?
Czy to ma więcej niż jeden kolor?
Oddasz to na cele charytatywne?
Czy trzeba to czyścić?
Czy można się tym skaleczyć?
Czy trzeba to trzymać w lodówce?
Czy ostre słońce może to zniszczyć?
Czy kopniesz to bez bólu?
Czy za sto lat trafi to do muzeum?
Czy ludzie to kolekcjonują?
Czy dla żartu położysz to sobie na głowie?
Czy to się z czasem zużywa?
Czy to jest twardsze od jabłka?
Czy ktoś mógłby dostać to w spadku?
Czy potrzebujesz do tego drugiej osoby?
Czy ktoś się zdziwi, jeśli przyniesiesz to do pracy?
Czy możesz to znaleźć na plaży?
Czy to hałasuje?
Da się to pomalować?
Czy przydałoby się to piratowi?
Czy kot się tym zainteresuje?
Czy da się tym otworzyć butelkę?
Czy łatwo zapakować to w ozdobny papier?
Czy sto takich sztuk zmieści się w bagażniku?
Trzymasz to w kuchni?
Czy to jest przyjemne w dotyku?
Czy jest w tym jakaś dziura?
Czy da się przez to patrzeć?
Pamiętasz, gdzie to ostatnio leżało?
Czy warto dopłacić za lepszą wersję?
Kupisz to z drugiej ręki?
Czy po przecięciu na pół obie części będą takie same?
Czy da się to założyć na siebie?
Czy wypada dać to nauczycielowi?
Obejdziesz się bez tego przez miesiąc?
Czy da się tym coś zmierzyć?
Czy to zostawia ślady?
Czy trzeba potem umyć ręce?
Czy pomoże to w walce z komarem?
Czy da się tym podeprzeć drzwi, żeby się nie zamykały?
Czy można przez to dostać mandat?
Czy to ma instrukcję obsługi?
Czy zobaczysz to z drugiej strony ulicy?
Czy można to połamać gołymi rękami?
Czy przydaje się to w nocy?
Czy strażak może tego potrzebować w pracy?
Czy kucharz używa tego w pracy?
Czy da się o tym napisać piosenkę?
Da się to nadmuchać?
Czy to często jest mokre?
Czy zmieści się to pod łóżkiem?
Czy to się kręci?
Wolisz, żeby to było duże czy małe?
Czy dałoby się tym zapłacić za obiad?
Dasz to potrzymać niemowlakowi?
Czy ma to ostre krawędzie?
Czy używają tego sportowcy?
Czy zabierzesz to na wesele?
Czy robi się to z drewna?
Czy łatwo pomylić to z czymś innym?
Podniesiesz to jednym palcem?
Czy sto lat temu wyglądało to inaczej?
Czy za pięćdziesiąt lat ludzie nadal będą tego używać?
Czy to jest modne?
Czy da się to postawić tak, żeby się nie przewróciło?
Czy bohater kreskówki mógłby tym walczyć?
Zapłacisz za to więcej niż sto złotych?
Czy to się otwiera?
Zdarza Ci się szukać tego po całym domu?
Czy przyda Ci się to w lesie?
Czy wpuszczą Cię z tym na stadion?
Czy znasz jakąś markę, która to robi?
Czy posprzątasz tym pokój?
Czy to może się poplątać?
W dotyku jest to raczej ciepłe czy zimne?
Zostawisz to na noc na balkonie?
Podzielisz się tym z nieznajomym?
Czy w ostateczności da się to zjeść?
Czy nosi się to w torebce?
Ucieszysz się, jeśli to dostaniesz?
Czy da się to powiesić na szyi?
Czy służy to głównie do ozdoby?
Czy ktoś może się obrazić za taki prezent?
Czy mrówka by to udźwignęła?
Lepiej mieć tego za dużo czy za mało?
Czy podłożysz to pod kiwający się stół?
Czy da się na tym wystukać rytm?
Czy ma to coś wspólnego ze świętami?
Zabierzesz to pod prysznic?
Czy to się może rozładować?
Czy trzeba się z tym ostrożnie obchodzić?
To jest bardziej okrągłe czy kanciaste?
Narysujesz to w pięć sekund?
Czy sprzedadzą to dziesięciolatkowi?
Czy ma to rączkę albo uchwyt?
Da się tego używać na leżąco?
Czy przyda się to w kosmosie?
Czy kojarzy Ci się to z wakacjami?
Czy to jest śliskie?
Czy zrobisz tym wrażenie na randce?
Czy pasuje to na biurko?
Czy ludzie pożyczają to i zapominają oddać?
Czy da się to naprawić taśmą klejącą?
Czy to może pęknąć?
Rozpoznasz to dotykiem, z zamkniętymi oczami?
Rozpoznasz to po samym dźwięku?
Czy znajdziesz to w domu, w którym nie ma dzieci?
Wyślesz to pocztą bez obaw?
Czy to się wygina?
Czy jest w środku jakiś płyn?
Czy ktoś może się tego bać?
Lepiej to kupić czy pożyczyć?
Czy da się to przypiąć do paska?
Czy trzeba to co jakiś czas wymieniać?
Czy zrobisz z tym śmieszne zdjęcie?
Kupisz to w aptece?
Czy przyda się to na egzaminie?
Weźmiesz to ze sobą na rower?
Czy może Cię to obudzić w nocy?
Czy ma to lewą i prawą stronę?
Czy to może wybuchnąć?
Czy znajdziesz to w pokoju hotelowym?
Czy ludzie znali to w średniowieczu?
Czy przyda się do tego kask?
Czy to się składa z wielu części?
Dotykasz tego kilka razy dziennie?
Czy przydaje się to w podróży?
Czy może to przypadkiem trafić do pralki?
Czy to się błyszczy?
Czy superbohater mógłby tego używać?
Czy da się to zrobić z papieru?
Czy rodzeństwo może się o to pokłócić?
To rzecz raczej poważna czy śmieszna?
Dasz radę przenieść to do drugiego pokoju?
Kupisz to przez internet, bez oglądania na żywo?
Da się pod tym schować przed deszczem?
Czy trzeba to trzymać w suchym miejscu?
Czy wytrzyma to upadek z trzeciego piętra?
Czy boli, gdy nadepniesz na to bosą stopą?
Czy ma to coś wspólnego z ogniem?
Czy sprzedaje się to w pudełku?
Czy zostaje po tym bałagan?
Kupuje się to na sztuki czy na kilogramy?
Czy kojarzy Ci się to z konkretną osobą?
Będzie Ci smutno, jeśli ktoś to zniszczy?
Czy to jest cichsze od komara?
Z wiekiem staje się to lepsze czy gorsze?
Podrapiesz się tym po plecach?
Czy bez tego świat byłby gorszy?
Czy przydałoby Ci się to teraz?
Czy odkurzacz to wciągnie?
Czy zmieści się to w kopercie?
Czy da się to przyczepić do lodówki?
Czy zmieścisz na tym swój podpis?
Czy można to umyć pod kranem?
Czy można się przy tym zmęczyć?
Czy da się tym żonglować?
Weźmiesz to na rozmowę o pracę?
Czy to ma datę ważności?
Czy ktoś robi tego podróbki?
Czy potrzeba do tego szkolenia?
Kojarzy Ci się to z hałasem czy z ciszą?
Czy można to dostać za darmo?
Czy czarna wersja wyglądałaby lepiej?
Czy trzeba to trzymać z dala od dzieci?
Czy trzeba przy tym celować?
Czy da się tego użyć zamiast poduszki?
Czy wiatr może to porwać?
Czy mróz może to zniszczyć?
Rozśmieszysz tym niemowlaka?
Czy ma to jakieś ząbki albo kolce?
Czy zasłonisz tym twarz?
Czy goście podkradają to z hoteli?
Obronisz się tym przed niedźwiedziem?
Czy napiszesz tym coś na piasku?
Czy trzyma się to w pokrowcu albo futerale?
Czy byłoby to śmieszne w rozmiarze samochodu?
Czy coś takiego w rozmiarze mrówki miałoby sens?
Czy Twój dziadek poradzi sobie z tym lepiej niż Ty?
Sprząta się tym czy raczej po tym?
Czy można to uroczyście wręczyć na scenie?
Zabierzesz to, uciekając przed pożarem?
Czy sąsiad usłyszy to przez ścianę?
Stoi to raczej na podłodze czy wyżej?
Jakie to jest w dotyku?
Z jakim zawodem Ci się to kojarzy?
Z jakim kolorem Ci się to kojarzy?
Gdzie najlepiej schować to przed rodziną?
Kto z graczy używa tego najczęściej?
Komu z graczy dasz to w prezencie?
Kiedy ostatnio zdarzyło Ci się to trzymać?
Co się stanie, jeśli zostawisz to na deszczu?
Czym można to zastąpić w awaryjnej sytuacji?
Masz to teraz przy sobie?
Włożysz to do plecaka?
Postawisz to na półce?
Czy trzeba to karmić, podlewać albo ładować?
Czy da się to wyhodować w ogródku?
Czy zmieścisz to w dłoni?
Czy to jest większe od krzesła?
Czy to jest większe od Ciebie?
Czy to jest dłuższe niż Twoja ręka?
Czy waży to więcej niż worek ziemniaków?
Czy to jest cieńsze niż książka?
Czy ma to nogi, kółka albo skrzydła?
Czy ma to sznurek albo kabel?
Czy ma to pokrywkę albo zakrętkę?
Czy to jest puste w środku?
Czy da się do tego coś nalać?
Czy da się w tym coś schować?
Czy to się klei?
Czy mogą z tego spaść okruszki?
Czy to się może stopić?
Czy łatwo to pobrudzić?
Czy to się gniecie?
Czy to może zardzewieć?
Czy to może spleśnieć?
Czy łatwo to porysować?
Czy to skrzypi?
Czy to szeleści?
Czy coś w tym brzęczy, gdy tym potrząśniesz?
Czy to może drapać?
Czy to jest miękkie?
To jest gładkie czy chropowate?
Czy robi się to z plastiku?
Czy robi się to ze szkła?
Czy robi się to z tkaniny?
Stworzyła to natura czy człowiek?
Czy na spodzie może być napis „Made in China”?
Czy da się to wydrukować na drukarce 3D?
Czy da się to ulepić z plasteliny?
Czy da się to zbudować z klocków?
Czy da się to uszyć?
Czy da się to wypożyczyć?
Czy rozbijesz tym szybę?
Czy rozłupiesz tym orzecha?
Czy wbijesz tym gwóźdź?
Czy pokroisz tym chleb?
Czy zamieszasz tym herbatę?
Czy odkręcisz tym śrubkę?
Czy włamywacz miałby z tego pożytek?
Czy podlejesz tym kwiaty?
Czy da się tym grać w ping-ponga?
Czy zatkasz tym dziurę?
Czy da się tym coś związać?
Połaskoczesz tym kogoś?
Przestraszysz tym kogoś?
Czy da się tym kogoś pocieszyć?
Czy da się tym kogoś przekupić?
Czy ogrzejesz się tym zimą?
Czy ochłodzisz się tym w upał?
Czy da się to zwinąć w rulon?
Czy da się to podrzeć?
Czy da się to ugotować?
Czy da się to zamrozić?
Włożysz to do mikrofalówki?
Włożysz to do zmywarki?
Czy da się to wyprasować?
Czy zjedziesz na tym z górki?
Czy da się na tym coś postawić?
Czy zagrasz na tym kolędę?
Czy da się na tym zarobić?
Czy da się tym poczęstować?
Pochwalisz się tym w internecie?
Czy można się od tego uzależnić?
Czy małe dziecko może to połknąć?
Czy można się tym oparzyć?
Czy można się o to potknąć?
Czy łatwo zgubić to w trawie?
Czy łatwo zostawić to w autobusie?
Czy zmieści się to w słoiku?
Czy spuścisz to w toalecie?
Do którego kosza to wyrzucisz?
Kupisz to na targu?
Kupisz to w kiosku?
Czy zmieści się to w worku Świętego Mikołaja?
Czy znajdziesz to na strychu u babci?
Czy znajdziesz to w kieszeni starej kurtki?
Czy znajdziesz to w garażu?
Czy znajdziesz to w biurze?
Czy znajdziesz to w samochodzie?
Czy znajdziesz to w szpitalu?
Czy znajdziesz to w kościele?
Czy możesz to znaleźć na dnie jeziora?
Czy król miał coś takiego w zamku?
Czy jaskiniowiec wiedziałby, co z tym zrobić?
Czy kowboj miałby to przy siodle?
Czy lekarz używa tego w pracy?
Czy policjant używa tego w pracy?
Czy nauczyciel używa tego w pracy?
Czy rolnik używa tego w pracy?
Czy klaun miałby z tego pożytek?
Czy magik mógłby to wyciągnąć z kapelusza?
Czy detektyw uznałby to za dowód?
Czy da się w tym ukryć kamerę?
Czy sroka by to ukradła?
Czy mysz by się na to skusiła?
Czy mole mogą to zjeść?
Czy wytrzyma to ciężar słonia?
Czy ptak mógłby to unieść?
Czy dziecko będzie o to płakać w sklepie?
Czy ciekawskie dziecko rozbierze to na części?
Czy nastolatek się z tego ucieszy?
Czy teściowa się z tego ucieszy?
Czy mama każe Ci to odłożyć na miejsce?
Czy Twój tata potrafiłby to naprawić?
Czy sąsiad będzie Ci tego zazdrościć?
Czy podasz to gościom?
Pożyczysz to od obcej osoby?
Czy wolno tego używać w bibliotece?
Czy wolno z tym wejść do kina?
Czy wypada dać to komuś na pierwszej randce?
Kupisz to na zapas?
Wydasz na to całą wypłatę?
Czy ktoś bierze na to kredyt?
Czy sprzedasz to w internecie?
Czy warto to ubezpieczyć?
Czy trzeba mieć na to pozwolenie?
Czy trzeba mieć osiemnaście lat, żeby to kupić?
Czy trzeba to złożyć przed użyciem?
Czy kupuje się to w różnych rozmiarach?
Czy trzeba przy tym być cicho?
Używasz tego na stojąco czy na siedząco?
Czy używasz przy tym nóg?
Czy trzeba przy tym pomyśleć?
Używasz tego tylko raz w roku?
Używasz tego częściej rano czy wieczorem?
Używasz tego, gdy nikt nie patrzy?
Zawsze używasz tego zgodnie z przeznaczeniem?
Czy zużyjesz to w jeden dzień?
Czy jedna sztuka wystarczy Ci na całe życie?
Czy jedna sztuka wystarczy na całą rodzinę?
Czy każdy domownik powinien mieć swoje?
Łączy to ludzi czy raczej dzieli?
Czy poprawia Ci to humor?
Czy kojarzy Ci się to z dzieciństwem?
Czy kojarzy Ci się to ze szkołą?
Czy kojarzy Ci się to z pracą?
Czy kojarzy Ci się to z luksusem?
Czy kojarzy Ci się to z nudą?
Czy kojarzy Ci się to z bólem?
Czy kojarzy Ci się to z miłością?
Czy coś takiego może Ci się przyśnić w koszmarze?
Zauważasz to dopiero wtedy, gdy tego brakuje?
Wyrzucisz to bez żalu?
Czy trzyma się coś takiego z sentymentu?
Znasz kogoś, kto ma na tym punkcie bzika?
Znasz film, w którym odgrywa to ważną rolę?
Znasz jakieś powiedzenie, w którym to występuje?
Czy da się tym zrobić żart na prima aprilis?
Czy nadaje się to na rekwizyt w teatrze?
Czy nadaje się to na pamiątkę z wakacji?
Czy nadaje się to na maskotkę drużyny?
Czy nadaje się to na logo firmy?
Czy nadaje się to na tatuaż?
Czy nadaje się to na breloczek?
Czy nadaje się to na nagrodę w konkursie?
Czy da się za to przebrać na bal?
Czy to ładnie wygląda na zdjęciach?
Czy pasuje to na środek salonu?
Czy pasuje to do garnituru?
Da się z tym wyglądać poważnie?
Wyglądasz z tym elegancko?
Wyglądasz z tym groźnie?
Czy ktoś się obejrzy, gdy pójdziesz z tym ulicą?
Dasz radę biec, trzymając to w rękach?
Wejdziesz z tym na drabinę?
Weźmiesz to w góry?
Weźmiesz to do łóżka?
Weźmiesz to do szpitala?
Weźmiesz to na koncert?
Czy przyda się to podczas awarii prądu?
Czy przyda się to podczas przeprowadzki?
Czy przyda się to podczas remontu?
Czy przyda się to podczas apokalipsy zombie?
Czy przyda się to na pustyni?
Czy przyda się to na biegunie północnym?
Czy przyda się to na siłowni?
Czy przyda się to w ogrodzie?
Czy przyda się to w przedszkolu?
Co z tym zrobisz, gdy się zepsuje?
Do czego jeszcze można tego użyć?
Ile za to zapłacisz?
Ile lat może to przetrwać?
Ile czasu zajmie Ci znalezienie tego w domu?
Jaki dźwięk wyda to, gdy spadnie na podłogę?
Jaki kształt ma to, gdy patrzysz z góry?
Jakie zwierzę ucieszy się z czegoś takiego?
Jaki przymiotnik do tego pasuje, ale nie zdradza hasła?
Jak bardzo to lubisz w skali od 1 do 10?
Jak bardzo jest to przydatne w skali od 1 do 10?
Jak niebezpieczne jest to w skali od 1 do 10?
Jak ładne jest to w skali od 1 do 10?
Jak głośne jest to w skali od 1 do 10?
Kto z graczy na pewno ma to w domu?
Kto z graczy pierwszy to zepsuje?
Kto z graczy będzie z tym wyglądać najśmieszniej?
Kto z graczy wyda na to najwięcej?
Kto z graczy poradzi sobie z tym najgorzej?
Komu z graczy oddasz to na przechowanie?
Czy ktoś to kiedyś wynalazł?
Czy w innych krajach wygląda to inaczej?
Wiesz, jak to się nazywa po angielsku?
Czy trzylatek wie, jak to się nazywa?
Czy z roku na rok jest to coraz droższe?
Czy reklamują to w telewizji?
Czy powiesisz to na choince?
Czy zaniesiesz to na cmentarz?
Czy postawisz to na parapecie?
Trzymasz to w łazience?
Trzymasz to w sypialni?
Trzymasz to w przedpokoju?
Nosisz to w portfelu?
Trzymasz to pod kluczem?
Czy trzeba to zawiązać albo zapiąć?
Czy to kiedyś żyło albo rosło?
Czy trzeba to najpierw rozpakować albo obrać?
Czy jest to legalne w każdym kraju?
Dasz to młodej parze na ślub?
Dasz to dziecku na komunię?
Dasz to szefowi na imieniny?
Dasz to komuś na przeprosiny?
Zostawisz to kelnerowi jako napiwek?
Czy da się z tego zrobić doniczkę?
Czy ugotujesz na tym zupę?
Czy wytrzesz tym stół?
Czy wytrzesz w to nos?
Czy przykryjesz się tym w nocy?
Staniesz na tym, żeby sięgnąć wyżej?
Czy da się przez to przejść?
Czy zobaczysz w tym swoje odbicie?
Rozpoznasz to po samym cieniu?
Rozpoznasz to po zapachu?
Pokażesz to w kalamburach w trzy sekundy?
Umiesz wytłumaczyć, jak to działa?
Pasuje to bardziej do miasta czy na wieś?
To rzecz na co dzień czy od święta?
To bardziej zabawka czy narzędzie?
Pamiętasz, skąd to masz?
Przyznasz się, że masz to w domu?
Wymienisz to na tabliczkę czekolady?
Czy magnes to przyciągnie?
Czy przetrwa to przejechanie samochodem?
Czy za tydzień nadal będzie się to do czegoś nadawać?
Czy da się tego używać w rękawiczkach?
Czy da się tego używać pod wodą?
Czy schowasz to pod kurtką?
Czy da się to przewieźć autobusem?
Czy łatwo opisać to komuś przez telefon?
Czy łatwo się tego pozbyć?
Czy łatwo się przy tym pomylić?
Kupuje się to pojedynczo czy po kilka sztuk?
Czy coś się wyleje, jeśli to przewrócisz?
Boisz się, że kiedyś to zgubisz?
Czy sprzedają to w różowym kolorze?
Czy robi się to w wersji dla dzieci?`;

const PANSTWO = `
Czy polecisz tam na weekend?
Czy jedno popołudnie wystarczy na zwiedzanie?
Czy przyda się tam parasol?
Czy w styczniu chodzi się tam w krótkim rękawku?
Czy babcia wie, gdzie leży to państwo?
Czy pokażesz to państwo na mapie bez zastanowienia?
Czy dogadasz się tam po angielsku?
Czy znasz choć jedno słowo w tamtejszym języku?
Czy ktoś z Twojej rodziny tam mieszka?
Czy przyjmiesz tam ofertę pracy?
Czy wytrzymasz tam rok?
Czy dojedziesz tam samochodem?
Czy za obiad w restauracji zapłacisz tam dużo?
Czy tamtejsza kuchnia jest ostra?
Czy w Twoim mieście zjesz coś z tamtejszej kuchni?
Czy na tamtejszym targu zjesz coś podejrzanego?
Czy przywieziesz stamtąd magnes na lodówkę?
Co przywieziesz stamtąd teściowej?
Czy boisz się tam jakiegoś zwierzęcia?
Czy zobaczysz tam małpę na wolności?
Czy to dobry kierunek na podróż poślubną?
Czy wyślesz tam dziecko na wymianę szkolną?
Czy tamtejsza reprezentacja dobrze gra w piłkę?
Czy to państwo zdobywa medale na zimowych igrzyskach?
Czy znasz sportowca z tego państwa?
Czy wymienisz trzy miasta z tego państwa?
Czy stolicę tego państwa zna każdy uczeń?
Czy znasz jakiś most, wieżę albo zamek z tego państwa?
Czy na historii często mówi się o tym państwie?
Czy to państwo było kiedyś potęgą?
Czy rządzi tam król lub królowa?
Czy wymienisz jakiegoś polityka stamtąd?
Czy kręci się tam znane filmy?
Czy nucisz czasem piosenkę z tego państwa?
Czy znasz jakiś zespół z tego państwa?
Czy to państwo często pojawia się w wiadomościach?
Czy kupujesz rzeczy, które tam powstały?
Czy masz w kuchni coś z tego państwa?
Czy masz w szafie coś uszytego w tym państwie?
Czy jeździ się tam lewą stroną drogi?
Czy trzeba tam pilnować portfela?
Czy nocny spacer jest tam bezpieczny?
Czy ludzie są tam głośni?
Czy ludzie są tam punktualni?
Czy ludzie uśmiechają się tam do obcych?
Czy na powitanie dostaniesz tam całusa?
Czy wypada tam zostawić napiwek?
Czy w południe wszystko się tam zamyka?
Czy pije się tam dużo kawy?
Czy pije się tam dużo herbaty?
Czy to państwo słynie z jakiegoś alkoholu?
Czy je się tam pałeczkami?
Czy ryż jest tam ważniejszy od ziemniaków?
Czy zerwiesz tam owoc prosto z drzewa?
Czy da się tam jeździć na nartach?
Czy są tam wysokie góry?
Czy znajdziesz tam piaszczystą plażę?
Czy wejdziesz tam do wody bez krzyku?
Czy grozi tam trzęsienie ziemi?
Czy dzieci lepią tam bałwany?
Czy latem wytrzymasz tam bez klimatyzacji?
Czy znajdziesz tam pustynię?
Czy rośnie tam dżungla?
Czy mieszka tam mniej ludzi niż w Warszawie?
Czy jest tam więcej owiec niż ludzi?
Czy to państwo leży na wyspie?
Czy to państwo ma wielu sąsiadów?
Czy to państwo leży na południowej półkuli?
Czy zmiana czasu rozwali Ci tam sen?
Czy lot tam trwa dłużej niż film w kinie?
Czy potrzebujesz tam wizy?
Czy zapłacisz tam w euro?
Czy tamtejsze banknoty mają dużo zer?
Czy zwykły człowiek dobrze tam zarabia?
Czy za sto złotych dobrze się tam najesz?
Czy emeryt ma tam dobre życie?
Czy młodzi ludzie stamtąd wyjeżdżają?
Czy wiele osób jeździ tam do pracy?
Czy na tamtejszym deptaku usłyszysz polski?
Czy pamiętasz, jak wygląda tamtejsza flaga?
Czy na tamtejszej fladze jest jakiś rysunek?
Czy dziecko umie narysować flagę tego państwa?
Czy łatwo pomylić flagę tego państwa z inną?
Czy stereotypy o mieszkańcach są miłe?
Czy krążą dowcipy o mieszkańcach tego państwa?
Czy mieszkańcy tańczą lepiej od Ciebie?
Czy mieszkańcy tego państwa słyną z urody?
Czy jest tam coś, co trafia na każdą pocztówkę?
Czy stoi tam budowla, którą zna cały świat?
Czy widać tam drapacze chmur?
Czy korki w miastach są tam zmorą?
Czy rower to tam dobry pomysł?
Czy pociągi jeżdżą tam na czas?
Czy przejedziesz się tam metrem?
Czy internet działa tam wszędzie?
Czy religia jest tam ważna?
Czy święta wyglądają tam zupełnie inaczej?
Czy Wigilię można tam spędzić na plaży?
Czy odbywa się tam słynny karnawał albo festiwal?
Czy to dobre państwo na sylwestra?
Czy życie zaczyna się tam dopiero wieczorem?
Czy kolację je się tam bardzo późno?
Czy je się tam dużo mięsa?
Czy wegetarianin naje się tam do syta?
Czy na obiad możesz tam dostać owady?
Czy je się tam dużo ryb?
Czy to państwo słynie ze słodyczy?
Czy znasz narodową potrawę tego państwa?
Czy umiesz ugotować coś z tamtejszej kuchni?
Czy zamawiasz tamtejsze jedzenie na wynos?
Czy śniadanie je się tam na słodko?
Czy wypijesz tam wodę z kranu?
Czy apteczka jest tam konieczna?
Czy komary dadzą Ci tam popalić?
Czy łatwo się tam spalić na słońcu?
Czy zmarzniesz tam w sierpniu?
Czy zobaczysz tam zorzę polarną?
Czy zimą długo jest tam ciemno?
Czy da się tam surfować?
Czy kierowcy są tam spokojni?
Czy produkują tam samochody?
Czy to państwo słynie z dobrej elektroniki?
Czy to państwo słynie z mody?
Czy używasz czegoś, co tam wymyślono?
Czy pochodzi stamtąd jakaś znana bajka?
Czy pochodzi stamtąd znany pisarz?
Czy mieszka tam ktoś bardzo bogaty?
Czy tamtejszy język ładnie brzmi?
Czy zwykła rozmowa brzmi tam jak kłótnia?
Czy przeczytasz tamtejszy alfabet?
Czy nauczysz się tamtejszego języka w rok?
Czy tamtejszy język przyda Ci się w pracy?
Czy ludzie mylą to państwo z innym?
Czy to państwo istnieje od wieków?
Czy sto lat temu to państwo nazywało się tak samo?
Czy przejedziesz to państwo w jeden dzień?
Czy przejdziesz to państwo pieszo w tydzień?
Czy większość ludzi mieszka tam w miastach?
Czy są tam wielkie lasy?
Czy jest tam dużo jezior?
Czy płynie tam słynna rzeka?
Czy możesz tam wejść na wulkan?
Czy łatwo się tam zgubić?
Czy autostopem daleko tam zajedziesz?
Czy nocleg pod namiotem to tam dobry pomysł?
Czy pojedziesz tam z małymi dziećmi?
Czy pojedziesz tam z teściami?
Czy pojedziesz tam w pojedynkę?
Czy to dobry kierunek na wieczór kawalerski?
Czy gwiazdy kupują tam wille?
Czy to raj dla milionerów?
Czy to raj dla podróżników z plecakiem?
Czy to raj dla łakomczuchów?
Czy uciekniesz tam, gdy wszystko Cię zdenerwuje?
Czy bandyta z filmu schowa się właśnie tam?
Czy filmowy agent miałby tam ciekawą misję?
Czy pasuje tam akcja horroru?
Czy pasuje tam akcja komedii romantycznej?
Czy dzieje się tam akcja wielu filmów wojennych?
Czy dzieje się tam akcja jakiejś kreskówki?
Czy ma tam siedzibę jakaś wielka firma?
Czy gra się tam w hokeja?
Czy to państwo ma świetnych biegaczy?
Czy to państwo ma świetnych tenisistów?
Czy odbyły się tam kiedyś igrzyska?
Czy odbył się tam kiedyś mundial?
Czy to państwo startuje w Eurowizji?
Czy mówi się tam bardzo szybko?
Czy podczas rozmowy macha się tam rękami?
Czy ludzie ubierają się tam kolorowo?
Czy tamtejszy strój ludowy robi wrażenie?
Czy spakujesz tam ciepłą czapkę?
Czy przydadzą się tam buty trekkingowe?
Czy spakujesz tam strój kąpielowy?
Czy klapki wystarczą Ci tam na cały wyjazd?
Czy skarpetki do sandałów przejdą tam bez echa?
Czy targujesz się tam na bazarze?
Czy zapłacisz tam kartą za wszystko?
Czy spotkasz tam tłumy turystów?
Czy mieszkańcy mają już dość turystów?
Czy sprawa w urzędzie ciągnie się tam wiekami?
Czy przestrzega się tam przepisów?
Czy mandat zaboli tam Twój portfel?
Czy na ulicach jest tam czysto?
Czy po ulicach chodzą tam dziwne zwierzęta?
Czy w godle tego państwa jest zwierzę?
Czy to państwo kojarzy Ci się z jakimś zwierzęciem?
Czy to państwo kojarzy Ci się z jakimś kolorem?
Czy to państwo kojarzy Ci się z jakimś zapachem?
Jaki dźwięk kojarzy Ci się z tym państwem?
Jakie jedzenie kojarzy Ci się z tym państwem?
Który miesiąc jest najlepszy na wyjazd tam?
Ile dni chcesz tam spędzić?
Ile pieniędzy weźmiesz tam na tydzień?
Co spakujesz tam jako pierwsze?
Z kim najchętniej tam pojedziesz?
Co Cię tam najbardziej zaskoczy?
Czego na pewno tam nie zjesz?
Co powiesz o pogodzie w tym państwie?
Czym najlepiej tam dotrzeć?
Który sport pasuje do tego państwa?
Jaką pamiątkę stamtąd postawisz na półce?
Kogo znanego stamtąd zaprosisz na kolację?
Jak ubierzesz się tam na spacer?
Od 1 do 10: jak tam gorąco?
Od 1 do 10: jak tam drogo?
Od 1 do 10: jak tam daleko?
Od 1 do 10: jak tam bezpiecznie?
Od 1 do 10: jak bardzo chcesz tam mieszkać?
Od 1 do 10: jak dobrze znasz to państwo?
Czy kupisz tam dom na starość?
Czy chcesz mieć tamtejszy paszport?
Czy pojedziesz tam, jeśli ktoś zapłaci?
Czy wrócisz stamtąd z opalenizną?
Czy odpoczniesz tam od hałasu?
Czy mieszkańcy mają tam długie nazwiska?
Czy znasz imię typowe dla tego państwa?
Czy ktoś z nas już tam był?
Czy wtopisz się tam w tłum?
Czy Twój szef pojedzie tam na urlop?
Czy biuro podróży ma to państwo w last minute?
Czy znajdziesz tam hotel all inclusive?
Czy wybierzesz się tam kamperem?
Czy popłyniesz tam statkiem?
Czy to państwo ma dostęp do oceanu?
Czy to państwo lubi się z sąsiadami?
Czy to państwo ma silną armię?
Czy to państwo wysyła rakiety w kosmos?
Czy to państwo ma dużo ropy?
Czy uprawia się tam coś, co masz w lodówce?
Czy wakacje szkolne są tam długie?
Czy dzieci noszą tam mundurki?
Czy szkoła jest tam surowa?
Czy ludzie pracują tam za dużo?
Czy ludzie żyją tam długo?
Czy ludzie są tam wysocy?
Czy rodziny są tam duże?
Czy babcia rządzi tam w kuchni?
Czy wesele trwa tam kilka dni?
Czy na ulicach gra tam muzyka?
Czy do tego państwa pasuje słowo „luz”?
Czy do tego państwa pasuje słowo „porządek”?
Czy do tego państwa pasuje słowo „egzotyka”?
Czy zrobisz tam zdjęcie profilowe?
Czy zrobisz tam sto zdjęć dziennie?
Czy influencerzy latają tam na sesje?
Czy pies dobrze zniesie tam klimat?
Czy spotkasz tam dzikiego niedźwiedzia?
Czy spotkasz tam jadowitego węża?
Czy u wybrzeży pływają tam rekiny?
Czy przed wejściem do domu zdejmuje się tam buty?
Czy sąsiedzi znają się tam po imieniu?`;

const ZAWOD = `
Czy do tej pracy potrzebne są studia?
Czy nauczysz się tego zawodu w weekend?
Czy rodzice będą dumni z takiej pracy dziecka?
Czy dzieci marzą o takiej pracy?
Czy w tej pracy zarywa się noce?
Czy wstaje się do tej pracy przed świtem?
Czy w tej pracy nosi się mundur?
Czy garnitur to w tej pracy dobry pomysł?
Czy w tej pracy łatwo się pobrudzić?
Czy tę pracę wykonuje się na siedząco?
Czy od tej pracy bolą plecy?
Czy od tej pracy bolą nogi?
Czy w tej pracy przydają się silne ręce?
Czy w tej pracy trzeba mieć mocne nerwy?
Czy w tej pracy przydaje się cierpliwość?
Czy w tej pracy przydaje się dobra pamięć?
Czy w tej pracy przydaje się poczucie humoru?
Czy w tej pracy przydaje się matematyka?
Czy w tej pracy przydają się języki obce?
Czy w tej pracy przydaje się prawo jazdy?
Czy w tej pracy przydaje się ładny głos?
Czy w tej pracy przydaje się sokoli wzrok?
Czy w tej pracy przydaje się dobry węch?
Czy w tej pracy dużo się mówi?
Czy w tej pracy czasem się kłamie?
Czy w tej pracy trzeba się ciągle uśmiechać?
Czy tę pracę da się wykonywać z domu?
Czy tę pracę da się wykonywać w piżamie?
Czy tę pracę da się wykonywać na emeryturze?
Czy tę pracę da się wykonywać po zarwanej nocy?
Czy w tej pracy święta są wolne?
Czy w sylwestra jest w tej pracy dużo roboty?
Czy latem jest w tej pracy najwięcej zajęć?
Czy deszcz psuje dzień w tej pracy?
Czy ta praca odbywa się na świeżym powietrzu?
Czy w tej pracy jest głośno?
Czy w tej pracy obowiązuje cisza?
Czy w tej pracy potrzebny jest cały zespół?
Czy w tej pracy codziennie poznaje się nowych ludzi?
Czy w tej pracy spotyka się sławnych ludzi?
Czy w tej pracy ma się kontakt ze zwierzętami?
Czy w tej pracy ma się kontakt z dziećmi?
Czy w tej pracy używa się czegoś ostrego?
Czy bez komputera ta praca stanie w miejscu?
Czy sprzęt do tej pracy dużo kosztuje?
Czy taka osoba nosi ze sobą walizkę lub torbę?
Czy narzędzia do tej pracy zmieszczą się w kieszeni?
Czy w tej pracy przydaje się drabina?
Czy w tej pracy przydaje się fartuch?
Czy w tej pracy przydają się rękawiczki?
Czy w tej pracy nosi się coś na głowie?
Czy w tej pracy ważne są dobre buty?
Czy ten zawód jest niebezpieczny?
Czy z tej pracy można trafić do szpitala?
Czy agent ubezpieczeniowy skrzywi się na ten zawód?
Czy pomyłka w tej pracy dużo kosztuje?
Czy pomyłkę w tej pracy zauważą wszyscy?
Czy w tej pracy ratuje się ludzi?
Czy w tej pracy łatwo kogoś zdenerwować?
Czy klienci często narzekają na takie osoby?
Czy do takiej osoby wraca się co miesiąc?
Czy takiej osobie płaci się od razu?
Czy taka osoba dostaje napiwki?
Czy w tej pracy dobrze się zarabia?
Czy na tej pracy można zbić majątek?
Czy w tej pracy łatwo o podwyżkę?
Czy w tej pracy szef patrzy na ręce?
Czy taka osoba może być swoim szefem?
Czy do tej pracy potrzebna jest licencja?
Czy istnieje szkoła, która uczy tego zawodu?
Czy dziadek może nauczyć wnuka tego zawodu?
Czy ten zawód przechodzi z pokolenia na pokolenie?
Czy sto lat temu ten zawód już istniał?
Czy w średniowieczu istniał taki zawód?
Czy za sto lat ten zawód nadal będzie istniał?
Czy robot może zastąpić taką osobę?
Czy aplikacja w telefonie zastąpi taką osobę?
Czy trudno dziś znaleźć taką osobę?
Czy w małym mieście mieszka ktoś taki?
Czy na wsi mieszka ktoś taki?
Czy jednemu miastu wystarczy jedna taka osoba?
Czy masz w telefonie numer do takiej osoby?
Czy znasz kogoś, kto wykonuje ten zawód?
Czy ktoś w Twojej rodzinie ma taki zawód?
Kto z nas najlepiej nadaje się do tej pracy?
Kto z nas najgorzej poradzi sobie w tej pracy?
Czy spotykasz taką osobę co tydzień?
Czy taką osobę spotyka się raz w życiu?
Czy wpuścisz taką osobę do domu?
Czy taka osoba przychodzi bez zaproszenia?
Czy do takiej osoby trzeba się umówić?
Czy na taką osobę trzeba długo czekać?
Czy ucieszysz się na widok takiej osoby?
Czy boisz się takiej osoby?
Czy dzieci boją się takiej osoby?
Czy poprosisz taką osobę o autograf?
Czy poprosisz taką osobę o radę?
Czy powierzysz takiej osobie swój sekret?
Czy taka osoba zna cudze tajemnice?
Czy pójdziesz z taką osobą na randkę?
Czy warto mieć kogoś takiego w rodzinie?
Czy warto mieć kogoś takiego za sąsiada?
Czy taka osoba zrobi wrażenie na imprezie?
Czy taka osoba zabiera pracę do domu?
Czy taka osoba ma ciekawe historie z pracy?
Czy krążą dowcipy o tym zawodzie?
Czy taka osoba występuje w bajkach?
Czy powstał serial o takich osobach?
Czy taka osoba bywa bohaterem filmu akcji?
Czy taka osoba bywa w filmach czarnym charakterem?
Czy jest taka figurka w zestawach klocków?
Czy dzieci bawią się w ten zawód?
Czy to dobry pomysł na przebranie na bal?
Czy rozpoznasz taką osobę po stroju?
Czy rozpoznasz taką osobę po zapachu?
Czy rozpoznasz taką osobę po dłoniach?
Czy rozpoznasz taką osobę po głosie?
Czy miejsce tej pracy jest w ciągłym ruchu?
Czy w tej pracy bywa się wysoko nad ziemią?
Czy w tej pracy bywa się pod ziemią?
Czy w tej pracy bywa się na wodzie?
Czy w tej pracy codziennie jest się gdzie indziej?
Czy w tej pracy dużo się podróżuje?
Czy w tej pracy jest czas na spokojny obiad?
Czy w tej pracy weekendy są wolne?
Czy w tej pracy ma się długie wakacje?
Czy w tej pracy można spóźnić się godzinę?
Czy w tej pracy można słuchać muzyki?
Czy w tej pracy wypada śpiewać?
Czy w tej pracy wypada przeklinać?
Czy w tej pracy przeszkadza broda?
Czy w tej pracy przeszkadza tatuaż na szyi?
Czy w tej pracy przeszkadzają długie paznokcie?
Czy w tej pracy przeszkadzają okulary?
Czy w tej pracy da się chodzić w szpilkach?
Czy w tej pracy przeszkadza lęk wysokości?
Czy w tej pracy przeszkadza strach przed krwią?
Czy w tej pracy przeszkadza strach przed ciemnością?
Czy poradzi sobie w tej pracy ktoś nieśmiały?
Czy poradzi sobie w tej pracy ktoś leniwy?
Czy poradzi sobie w tej pracy ktoś roztrzepany?
Czy poradzi sobie w tej pracy nastolatek?
Czy wytrzymasz w tej pracy tydzień?
Czy robisz czasem to samo w domu za darmo?
Czy film z internetu zastąpi pomoc takiej osoby?
Czy taka osoba potrzebuje pomocnika?
Czy w tej pracy goni czas?
Czy w tej pracy liczą się sekundy?
Czy w tej pracy patrzy na Ciebie tłum?
Czy w tej pracy dostaje się brawa?
Czy w tej pracy dostaje się kwiaty?
Czy wypada dać takiej osobie czekoladki?
Czy w tej pracy łatwo o mandat?
Czy tacy ludzie dostają hejt w internecie?
Czy takich ludzi pokazuje telewizja?
Czy taka osoba ma w kalendarzu swoje święto?
Czy w czasie wojny taka osoba jest potrzebna?
Czy na bezludnej wyspie przyda się ktoś taki?
Czy na weselu przyda się ktoś taki?
Czy na statku przyda się ktoś taki?
Czy podczas ataku zombie przyda się ktoś taki?
Czy pierwsza ekipa na Marsie weźmie kogoś takiego?
Czy król zatrudni kogoś takiego na dworze?
Czy cyrk zatrudni kogoś takiego?
Czy szpital zatrudnia takie osoby?
Czy szkoła zatrudnia takie osoby?
Czy hotel zatrudnia takie osoby?
Czy taka osoba pracuje dla państwa?
Czy taka osoba wystawia rachunek?
Czy taka osoba prowadzi notatki?
Czy taka osoba ma własne biurko?
Czy taka osoba rozdaje wizytówki?
Czy taka osoba ma pieczątkę?
Czy taka osoba ma czyste ręce po pracy?
Czy prysznic po tej pracy to konieczność?
Czy po tej pracy boli gardło?
Czy po tej pracy ładnie się pachnie?
Czy w tej pracy liczy się wygląd?
Czy w tej pracy liczy się wiek?
Czy w tej pracy liczy się wzrost?
Czy w tej pracy liczy się dokładność?
Czy w tej pracy liczy się wyobraźnia?
Czy w tej pracy liczy się kondycja?
Czy to praca dla artysty?
Czy to praca dla ścisłego umysłu?
Czy to praca dla samotnika?
Czy to praca dla gaduły?
Czy to praca dla odważnych?
Czy to praca sezonowa?
Czy to praca na całe życie?
Czy to dobra praca dla studenta?
Czy ta praca bywa nudna?
Czy w tej pracy każdy dzień wygląda tak samo?
Czy efekt tej pracy widać od razu?
Czy efekt tej pracy można zjeść?
Czy efekt tej pracy można powiesić na ścianie?
Czy efekt tej pracy przetrwa sto lat?
Czy efekt tej pracy zniknie do jutra?
Czy takim osobom wystawia się oceny w internecie?
Czy tę pracę da się wykonywać przez telefon?
Czy za granicą łatwo znaleźć taką pracę?
Czy ten zawód jest teraz modny?
Czy szkolny doradca poleci ten zawód?
Jaki przedmiot kojarzy Ci się z tym zawodem?
Jaki kolor kojarzy Ci się z tym zawodem?
Jaki dźwięk kojarzy Ci się z tym zawodem?
Jaki zapach kojarzy Ci się z tym zawodem?
O której zaczyna się dzień w tej pracy?
Ile lat trzeba się uczyć tego zawodu?
Ile osób dziennie spotyka ktoś taki?
Ile kaw dziennie wypija ktoś taki?
Jaka cecha najbardziej pomaga w tej pracy?
Co jest najgorsze w tej pracy?
Co jest najprzyjemniejsze w tej pracy?
O czym marzy ktoś taki po całym dniu?
Jakie buty zakłada się do tej pracy?
Co taka osoba ma w torbie?
Za co można dostać burę w tej pracy?
Od 1 do 10: jak męcząca jest ta praca?
Od 1 do 10: jak bardzo chcesz tak pracować?
Od 1 do 10: ile stresu jest w tej pracy?
Od 1 do 10: jak ważny jest ten zawód?
Czy pochwalisz się tą pracą na pierwszej randce?
Czy zamienisz swoje zajęcie na tę pracę?
Czy spróbujesz tej pracy przez jeden dzień?
Czy podejmiesz się tej pracy za milion złotych?
Czy w tej pracy potrzebny jest własny samochód?
Czy w tej pracy nosi się ciężary?
Czy w tej pracy ma się do czynienia z ogniem?
Czy w tej pracy ma się do czynienia z wodą?
Czy w tej pracy ma się do czynienia z prądem?
Czy w tej pracy ma się do czynienia z jedzeniem?
Czy w tej pracy ma się do czynienia z gotówką?
Czy w tej pracy wypełnia się dużo papierów?
Czy w tej pracy trzeba kogoś dotykać?
Czy w tej pracy patrzy się ludziom w oczy?
Czy w tej pracy wydaje się polecenia?
Czy w tej pracy ciągle ktoś mówi, co robić?
Czy w tej pracy stoi się cały dzień?
Czy w tej pracy czasem się biega?
Czy w tej pracy ważne jest ładne pismo?
Czy w tej pracy trzeba znać przepisy?
Czy w tej pracy wierzy się w przesądy?
Czy spotkanie takiej osoby przynosi szczęście?
Czy ludzie mylą ten zawód z innym?
Czy po urlopie chce się wracać do tej pracy?
Czy w tej pracy może towarzyszyć pies?
Czy w tej pracy przydaje się latarka?
Czy w tej pracy przydaje się telefon?
Czy taka osoba potrzebuje dobrego budzika?`;

const JEDZENIE = `
Czy zjesz to na śniadanie?
Czy zjesz to na kolację?
Czy zjesz to o północy prosto z lodówki?
Czy zjesz to palcami?
Czy potrzebujesz do tego łyżki?
Czy potrzebujesz do tego noża?
Czy przyda się do tego serwetka?
Czy łatwo się tym pobrudzić?
Czy plama po tym zejdzie w praniu?
Czy zjesz to w samochodzie?
Czy zjesz to w kinie?
Czy zjesz to w łóżku?
Czy zjesz to na pierwszej randce?
Czy zjesz to na spacerze?
Czy zjesz to przy biurku?
Czy w autobusie wszyscy poczują, co jesz?
Czy po tym przyda się miętówka?
Czy to pachnie z daleka?
Czy to chrupie?
Czy to się ciągnie?
Czy to się klei do palców?
Czy to jest śliskie?
Czy to jest miękkie?
Czy trzeba to długo żuć?
Czy to smakuje lepiej na ciepło?
Czy to smakuje lepiej następnego dnia?
Czy to smakuje lepiej na świeżym powietrzu?
Czy to smakuje najlepiej u babci?
Czy umiesz to zrobić?
Czy zrobisz to bez przepisu?
Czy zrobisz to w pięć minut?
Czy podgrzejesz to w mikrofalówce?
Czy potrzebujesz do tego piekarnika?
Czy potrzebujesz do tego patelni?
Czy łatwo to przypalić?
Czy początkujący kucharz może to zepsuć?
Czy włożysz to do zamrażarki?
Czy zjesz to na surowo?
Czy zjesz to na jeden kęs?
Czy dzieci to lubią?
Czy dzieci krzywią się na widok tego?
Czy pies zje to ze smakiem?
Czy kot się tym zainteresuje?
Czy wegetarianin to zje?
Czy weganin to zje?
Czy sportowiec zje to przed zawodami?
Czy lekarz to pochwali?
Czy dentysta to pochwali?
Czy to jest słodkie?
Czy to jest słone?
Czy to jest kwaśne?
Czy to jest ostre?
Czy polejesz to ketchupem?
Czy polejesz to czekoladą?
Czy posypiesz to cukrem?
Czy posypiesz to solą?
Czy posypiesz to tartym serem?
Czy pasuje do tego pieczywo?
Czy pasuje do tego piwo?
Czy pasuje do tego herbata?
Czy pasuje do tego mleko?
Czy pasuje do tego majonez?
Czy przyprawisz to pieprzem?
Czy zrobisz z tego zupę?
Czy zrobisz z tego sok?
Czy zrobisz z tego sałatkę?
Czy zrobisz z tego deser?
Czy zrobisz z tego kanapkę?
Czy włożysz to do śniadaniówki?
Czy to przetrwa dzień w plecaku?
Czy weźmiesz to na piknik?
Czy weźmiesz to pod namiot?
Czy upieczesz to na ognisku?
Czy położysz to na grillu?
Czy to pasuje na wigilijny stół?
Czy to pasuje na urodziny dziecka?
Czy to pasuje na wesele?
Czy to pasuje na niedzielny obiad?
Czy podają to w szkolnej stołówce?
Czy podają to w szpitalu?
Czy podają to w samolocie?
Czy podają to w drogich restauracjach?
Czy podają to w barze mlecznym?
Czy kupisz to na stacji benzynowej?
Czy kupisz to w warzywniaku?
Czy kupisz to na festynie?
Czy kupisz to nad morzem?
Czy kupuje się to na wagę?
Czy kupuje się to na sztuki?
Czy kupisz to w automacie?
Czy zamówisz to z dostawą?
Czy to kosztuje mniej niż bilet do kina?
Czy masz to teraz w domu?
Czy masz to w szafce na czarną godzinę?
Czy to długo postoi w lodówce?
Czy po tygodniu nadal to zjesz?
Czy to szybko spleśnieje?
Czy to rośnie na drzewie?
Czy to rośnie w ziemi?
Czy wyhodujesz to w ogródku?
Czy wyhodujesz to na balkonie?
Czy to kiedyś pływało?
Czy to kiedyś miało nogi?
Czy powstałoby to bez krowy?
Czy powstałoby to bez kury?
Czy potrzebna jest do tego mąka?
Czy to pochodzi z ciepłych krajów?
Czy jedzą to w Azji?
Czy Włosi to uwielbiają?
Czy Amerykanie to uwielbiają?
Czy to polska specjalność?
Czy obcokrajowiec skrzywi się na ten smak?
Czy poczęstujesz tym gościa z zagranicy?
Czy jedli to średniowieczni rycerze?
Czy jedli to jaskiniowcy?
Czy sto lat temu ludzie to jedli?
Czy za sto lat ludzie nadal będą to jeść?
Czy astronauta zje to w kosmosie?
Czy to się nada do bitwy na jedzenie?
Czy da się tym ubrudzić sufit?
Czy położysz to sobie na twarz jako maseczkę?
Czy to ładnie wygląda na zdjęciu?
Czy wrzucisz zdjęcie tego do internetu?
Czy to jest kolorowe?
Czy to jest okrągłe?
Czy to mieści się w dłoni?
Czy trzeba to kroić?
Czy trzeba to obierać?
Czy trzeba to umyć przed jedzeniem?
Czy trzeba to gotować?
Czy możesz trafić w tym na pestkę?
Czy możesz trafić w tym na ość lub kość?
Czy to ma skórkę?
Czy to ma coś w środku?
Czy to ma warstwy?
Czy to pływa w sosie?
Czy zostają po tym okruszki?
Czy zostają po tym śmieci?
Czy sprzedają to w słoiku lub puszce?
Czy to roztopi się na słońcu?
Czy popijesz to wodą?
Czy łatwo poparzyć sobie tym język?
Czy da się to jeść elegancko?
Czy wypada jeść to widelcem?
Czy wypada jeść to na imieninach u cioci?
Czy ludzie kłócą się, jak to jeść?
Czy podzielisz się tym z kimś?
Czy ostatni kawałek to powód do kłótni?
Czy poprosisz o dokładkę?
Czy zjesz to codziennie przez miesiąc?
Czy rozpoznasz to po samym zapachu?
Czy rozpoznasz to po odgłosie jedzenia?
Czy rozpoznasz to po smaku z zamkniętymi oczami?
Czy ktoś z nas tego nie znosi?
Czy ktoś z nas jadł to dzisiaj?
Czy jesz to częściej zimą?
Czy jesz to częściej latem?
Czy babcia da Ci to na przeziębienie?
Czy to poprawia humor?
Czy jesz to przed telewizorem?
Czy jesz to na stojąco?
Czy najesz się tym do syta?
Czy to raczej przekąska?
Czy to raczej dodatek niż danie?
Czy to coś na deser?
Czy to coś dla smakoszy?
Czy to coś dla odważnych?
Czy studenci jedzą to na okrągło?
Czy dziadkowie to lubią?
Czy król poda to na uczcie?
Czy jest o tym piosenka?
Czy ktoś je to w znanej bajce?
Czy to dobre imię dla kota?
Czy można tak czule nazwać ukochaną osobę?
Czy to dobry prezent?
Czy przyniesiesz to na parapetówkę?
Czy ozdobisz tym tort?
Czy postawisz to na stole podczas gry w karty?
Czy przekupisz tym dziecko?
Czy stoi się po to w kolejce?
Czy robi się to cały dzień?
Czy jesz to tylko raz w roku?
Czy potrzebne są do tego jajka?
Czy potrzebny jest do tego olej?
Czy potrzebny jest do tego cukier?
Czy trzymasz to w lodówce?
Czy leży to w koszyku na blacie?
Czy można to złowić?
Czy można to upolować?
Czy można to znaleźć w lesie?
Czy można to czymś posmarować?
Czy można to zwinąć w rulon?
Czy można to pokroić w plasterki?
Czy można to zetrzeć na tarce?
Czy można to wypić przez słomkę?
Czy można to zjeść bez zębów?
Czy można to pomylić z czymś innym?
Z czym to najlepiej smakuje?
Kiedy zjesz to następnym razem?
Z kim najchętniej to zjesz?
Gdzie to smakuje najlepiej?
O jakiej porze dnia najczęściej to jesz?
Czym to popijesz?
Ile zapłacisz za to w restauracji?
Ile minut zajmuje przygotowanie tego?
Co powie babcia, gdy zostawisz to na talerzu?
Jaki dźwięk słychać, gdy ktoś to je?
Jakie święto kojarzy Ci się z tym jedzeniem?
Jakie państwo kojarzy Ci się z tym jedzeniem?
Jakie wspomnienie masz z tym jedzeniem?
Od 1 do 10: jak bardzo to lubisz?
Od 1 do 10: jak trudno to zrobić?
Od 1 do 10: jak bardzo to brudzi?
Od 1 do 10: jak często to jesz?
Czy oddasz za to ostatnie dziesięć złotych?
Czy wstaniesz po to w nocy?
Czy pojedziesz po to na drugi koniec miasta?
Czy zjesz to przed rozmową o pracę?
Czy zjesz to przed pocałunkiem?
Czy zjesz to przy teściowej?
Czy teściowa pochwali Cię za podanie tego?
Czy to smakuje jak wakacje?
Czy to smakuje jak dzieciństwo?
Czy to pachnie jak święta?
Czy to kojarzy Ci się z zimą?
Czy reklamują to w telewizji?
Czy to ma jakąś słynną markę?
Czy dostaniesz to w kilku smakach?
Czy przepis na to ma więcej niż pięć składników?
Czy podasz to na białym obrusie?
Czy pięciolatek zrobi to z Twoją pomocą?
Czy coś przy tym skwierczy?
Czy przygotowanie tego wyciska łzy?
Czy podają to na patyku?
Czy to drogi przysmak?
Czy najlepszy jest w tym środek?
Czy sprzedają to w piekarni?
Czy sprzedają to w cukierni?
Czy małpa w zoo to zje?
Czy mrówki się do tego zlecą?
Czy zostawisz to dla Mikołaja pod choinką?
Czy złapiesz na to mysz?
Czy to dobra przynęta na ryby?
Czy jedzenie tego wymaga wprawy?
Czy to lepsze od szpinaku?
Czy zjesz to na festiwalu muzycznym?
Czy kucharz w telewizji to gotuje?
Czy turyści przywożą to jako pamiątkę?`;

const lista = t => t.trim().split('\n').map(s => s.trim());
export const PYTANIA = { miejsce: lista(MIEJSCE), rzecz: lista(RZECZ), 'państwo': lista(PANSTWO), 'zawód': lista(ZAWOD), jedzenie: lista(JEDZENIE) };
