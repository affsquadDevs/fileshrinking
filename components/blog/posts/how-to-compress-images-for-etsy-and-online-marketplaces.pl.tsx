import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "Jak kompresować zdjęcia produktów na Etsy i inne platformy sprzedażowe",
  description: "Spełnij wymagania dotyczące obrazów na Etsy, eBay, Amazon i Shopify bez rozmytych ofert: właściwe wymiary, formaty, limity rozmiaru plików i prosty proces przygotowania.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Obrazy", "Poradnik", "Kompresja"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Jeśli sprzedajesz online, Twoje zdjęcia pełnią dwie funkcje naraz: muszą
              wyglądać wystarczająco wyraźnie, by przekonać kupującego, i muszą spełniać
              zasady przesyłania na platformie, na której wystawiasz ofertę. Te dwa cele
              ciągną w przeciwnych kierunkach. Kupujący chcą dużych, powiększalnych i
              szczegółowych obrazów; platforma chce plików na tyle małych, by szybko
              serwować je milionom klientów. Dobra wiadomość jest taka, że przy odrobinie
              przygotowania możesz spokojnie mieć jedno i drugie &mdash; ostre oferty,
              które przesyłają się bez błędów i szybko wczytują na telefonie. Ten
              przewodnik przeprowadzi Cię przez rzeczywiste wymagania i powtarzalny
              proces.
            </p>

            <h2 id="why-marketplaces-are-picky">Dlaczego platformy są wybredne, jeśli chodzi o obrazy</h2>
            <p>
              Każda duża platforma sprzedażowa ponownie przetwarza przesyłane przez
              Ciebie obrazy. Gdy dodajesz zdjęcie na Etsy lub Amazon, platforma generuje
              z Twojego oryginału własny zestaw przeskalowanych miniatur, kadrów do
              powiększania i wariantów mobilnych. To oznacza dwie rzeczy. Po pierwsze,
              istnieje <strong>minimalny</strong> rozmiar, który musisz osiągnąć, aby
              funkcja powiększania miała wystarczająco dużo pikseli do pracy. Po drugie,
              istnieje <strong>maksymalny</strong> rozmiar pliku i wymiary, tak by ich
              system nie przetwarzał niepotrzebnie ogromnych przesyłek. Wyślij zbyt mały
              plik, a powiększenie będzie nieostre; wyślij ogromny, a dostaniesz
              odrzucenie lub boleśnie wolne przesyłanie przy słabym łączu.
            </p>
            <p>
              Idealnym rozwiązaniem jest plik wystarczająco duży wymiarowo, by spełnić
              wymagania powiększania, ale skompresowany na tyle skutecznie, by liczba
              bajtów pozostała rozsądna. To właśnie tę lukę wypełnia dobry krok
              przygotowawczy.
            </p>

            <h2 id="the-numbers">Liczby, które naprawdę mają znaczenie</h2>
            <p>
              Wymagania zmieniają się z czasem i różnią się między platformami, więc
              zawsze sprawdzaj je w aktualnej dokumentacji. Jako praktyczny zestaw
              wartości docelowych, który sprawdza się na głównych platformach w 2026
              roku:
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> zaleca, by krótszy bok miał około
                2000&nbsp;pikseli, a pliki mogą mieć nawet około 20&nbsp;MB. W praktyce
                najdłuższa krawędź 2000&ndash;3000&nbsp;pikseli w zupełności wystarczy.
              </li>
              <li>
                <strong>eBay</strong> wymaga zdjęć o co najmniej 500&nbsp;pikselach po
                najdłuższym boku, ale nagradza większe obrazy funkcją powiększania;
                celuj w 1600&nbsp;pikseli lub więcej.
              </li>
              <li>
                <strong>Amazon</strong> wymaga, by najdłuższy bok miał co najmniej
                1000&nbsp;pikseli, aby włączyć powiększanie, i zaleca około
                1600&nbsp;pikseli lub więcej dla głównego obrazu.
              </li>
              <li>
                <strong>Shopify</strong> i większość samodzielnych sklepów są
                elastyczne, ale ze względu na szybkość rzadko warto serwować więcej niż
                około 2048&nbsp;pikseli.
              </li>
            </ul>
            <p>
              Zauważ schemat: <strong>najdłuższa krawędź o długości około
              2000&nbsp;pikseli spełnia praktycznie wymagania powiększania każdej
              platformy</strong>, utrzymując jednocześnie rozsądny rozmiar pliku. Ten
              jeden wymiar jest kotwicą całego procesu.
            </p>

            <h2 id="pick-a-format">Wybierz właściwy format dla zdjęć produktów</h2>
            <p>
              Większość platform akceptuje JPEG i PNG, a niektóre akceptują teraz WebP.
              Dla zdecydowanej większości fotografii produktowej <strong>JPEG jest
              właściwym wyborem</strong>: jest powszechnie obsługiwany, dobrze radzi
              sobie z miękkimi tonami i teksturami rzeczywistych przedmiotów oraz
              kompresuje się do ułamka rozmiaru PNG. Zarezerwuj <strong>PNG</strong> na
              przypadki, w których naprawdę pomaga &mdash; grafiki z tekstem, etykiety w
              płaskich kolorach lub obrazy, które wymagają przezroczystego tła (niektóre
              platformy i tak wymagają czysto białego tła dla głównego obrazu, w którym
              to przypadku przezroczystość jest bez znaczenia).
            </p>
            <p>
              Jeśli Twój sklep jest hostowany samodzielnie i kontrolujesz sposób
              serwowania obrazów, WebP może zmniejszyć rozmiar pliku o kolejne
              25&ndash;35% bez widocznej różnicy. Zajrzyj do naszego{" "}
              <Link href="/pl/blog/jpeg-vs-png-vs-webp-vs-avif">porównania formatów</Link>{" "}
              po głębszą analizę tego, kiedy każdy z nich wygrywa. Ale gdy przesyłasz
              bezpośrednio na platformę sprzedażową, trzymaj się JPEG, chyba że ich
              dokumentacja wyraźnie zaleca inaczej.
            </p>

            <h2 id="the-workflow">Prosty czteroetapowy proces przygotowania</h2>
            <p>
              Oto rutyna, którą możesz wykonać na każdym zdjęciu produktu, zanim trafi
              ono do sieci. Zajmuje poniżej minuty, gdy zrobisz to kilka razy, i daje
              spójne, szybko wczytujące się oferty.
            </p>
            <h3 id="step-crop">1. Przytnij do spójnego kształtu</h3>
            <p>
              Zdecyduj się na jeden format proporcji &mdash; kwadrat (1:1) to
              najbezpieczniejsze ustawienie domyślne, bo czysto wypełnia miniatury w
              siatce na niemal każdej platformie &mdash; i przytnij wszystkie zdjęcia,
              by do niego pasowały. Spójne kadrowanie sprawia, że sklep wygląda
              profesjonalnie, i zapobiega dodawaniu przez platformę niezręcznych pasków
              letterbox.
            </p>
            <h3 id="step-resize">2. Zmień rozmiar najdłuższej krawędzi do ~2000&nbsp;px</h3>
            <p>
              To największa pojedyncza dźwignia wpływająca na rozmiar pliku. Nowoczesny
              aparat czy telefon robi zdjęcia o rozdzielczości 4000&nbsp;pikseli lub
              większej, a rozmiar pliku skaluje się z <em>powierzchnią</em> obrazu
              &mdash; więc zmniejszenie wymiarów o połowę obcina liczbę bajtów mniej
              więcej do ćwiartki. Zmniejsz najdłuższą krawędź do około 2000&nbsp;pikseli
              za pomocą{" "}
              <Link href="/pl/image-resizer">narzędzia do zmiany rozmiaru obrazów</Link>, a
              nie stracisz niczego, co kupujący kiedykolwiek zobaczy, bo platforma i tak
              zamierzała go przeskalować.
            </p>
            <h3 id="step-compress">3. Kompresuj przy jakości 80&ndash;85</h3>
            <p>
              Zdjęcia produktów muszą wytrzymać powiększenie, więc nie przesadzaj z
              kompresją. Eksportuj przy <strong>jakości 80 do 85</strong> &mdash;
              wystarczająco wysokiej, by zachować czystą teksturę tkanin, metaliczne
              refleksy i drobne krawędzie, wystarczająco niskiej, by pozbyć się
              większości wagi. Przepuść plik przez{" "}
              <Link href="/pl/image-compressor">narzędzie do kompresji obrazów</Link>,
              sprawdź rezultat w pełnym rozmiarze i obniżaj jakość tylko wtedy, gdy nadal
              potrzebujesz mniejszego pliku.
            </p>
            <h3 id="step-check">4. Sprawdź końcowy rozmiar i metadane</h3>
            <p>
              Po zmianie rozmiaru i kompresji plik JPEG produktu o rozdzielczości 2000
              pikseli zazwyczaj mieści się gdzieś między 300&nbsp;KB a 1&nbsp;MB &mdash;
              spokojnie poniżej każdego limitu platformy. To również na tyle mało, by
              niezawodnie przesłać z telefonu na danych komórkowych, co ma znaczenie,
              gdy wystawiasz oferty w ruchu.
            </p>

            <h2 id="batch-it">Zrób to wsadowo, gdy masz do przygotowania całą ofertę</h2>
            <p>
              Większość ofert potrzebuje od pięciu do dziesięciu zdjęć, a sklep może
              mieć dziesiątki ofert. Przetwarzanie ich po jednym to mozół. Sztuczka
              polega na zastosowaniu tych samych ustawień zmiany rozmiaru i kompresji do
              całej partii naraz, tak by każdy obraz wychodził o tych samych wymiarach i
              jakości. Nasz{" "}
              <Link href="/pl/blog/how-to-batch-compress-many-images-at-once">przewodnik po
              wsadowej kompresji obrazów</Link> opisuje, jak robić to wydajnie bez
              przesyłania czegokolwiek &mdash; przydatne, gdy odświeżasz cały katalog
              przed wyprzedażą.
            </p>

            <h2 id="mistakes">Częste błędy, które szkodzą ofertom</h2>
            <ul>
              <li>
                <strong>Przesyłanie prosto z aparatu.</strong> Surowe zdjęcie z telefonu
                o rozmiarze 8&nbsp;MB przesyła się wolno, czasem nie przechodzi i tak czy
                inaczej jest ponownie kompresowane przez platformę &mdash; więc tracisz
                jakość <em>dwukrotnie</em>.
              </li>
              <li>
                <strong>Nadmierna kompresja w pogoni za maleńkim rozmiarem.</strong>
                Powiększenie to miejsce, gdzie kupujący oglądają szwy, strukturę i
                wykończenie. Jakość 60 trochę oszczędza, ale wprowadza blokowe artefakty,
                które sprawiają, że przedmiot wygląda tanio.
              </li>
              <li>
                <strong>Mieszanie formatów i kształtów.</strong> Siatka niepasujących do
                siebie proporcji i przypadkowych teł wygląda amatorsko. Wybierz jeden
                kadr i jeden styl tła i trzymaj się ich.
              </li>
              <li>
                <strong>Ponowne zapisywanie już skompresowanego obrazu.</strong>
                Wielokrotna edycja i ponowny eksport pliku JPEG kumulują straty
                pokoleniowe. Zawsze zaczynaj od oryginału o najwyższej jakości i
                kompresuj raz.
              </li>
            </ul>

            <h2 id="privacy">Uwaga o prywatności</h2>
            <p>
              Zdjęcia produktów często niosą osadzone metadane &mdash; współrzędne GPS
              miejsca, gdzie zrobiono zdjęcie (czasem Twojego domowego studia), numery
              seryjne aparatu i znaczniki czasu. Zazwyczaj nie chcesz, by to było
              dołączone do publicznej oferty. Kompresja i ponowny eksport obrazu zwykle
              usuwają większość tych metadanych jako efekt uboczny, co jest cichym
              bonusem. A ponieważ każde narzędzie na FileShrinking działa w całości w
              Twojej przeglądarce, Twoje zdjęcia nigdy nie są przesyłane na serwer
              podczas przygotowania &mdash; opuszczają Twoje urządzenie dopiero wtedy,
              gdy <em>Ty</em> zdecydujesz się je opublikować.
            </p>

            <h2 id="recap">Szybkie podsumowanie</h2>
            <p>
              Aby mieć czyste, szybkie i zgodne z zasadami oferty na platformach:
              przytnij do spójnego kształtu, zmień rozmiar najdłuższej krawędzi do około
              2000&nbsp;pikseli, wyeksportuj jako JPEG przy jakości 80&ndash;85 i
              potwierdź, że plik mieści się poniżej limitu platformy. Pracuj na
              oryginale, przygotuj całą ofertę wsadowo naraz i zachowaj pliki
              wzorcowe, byś mógł ponownie wyeksportować, jeśli platforma zmieni zasady.
              Wypróbuj ten proces już teraz za pomocą{" "}
              <Link href="/pl/image-resizer">narzędzia do zmiany rozmiaru obrazów</Link> i{" "}
              <Link href="/pl/image-compressor">narzędzia do kompresji obrazów</Link> &mdash;
              bez przesyłania, bez kont i bez niczego, co opuszcza Twoje urządzenie.
            </p>
    </>
  );
}
