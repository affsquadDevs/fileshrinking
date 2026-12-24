import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-email-newsletters",
  title: "Jak kompresować obrazy, aby newslettery e-mailowe ładowały się szybciej",
  description: "Dobierz rozmiar, format i kompresję obrazów w newsletterze, aby szybko się ładowały i pozostały ostre — limity przycinania w Gmailu, JPEG kontra PNG, hosting, tekst alternatywny i pliki GIF.",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  authorId: "team",
  tags: ["Obrazy", "Poradnik", "Kompresja"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Newslettery e-mailowe żyją lub giną w zależności od tego, jak szybko
              renderują się w skrzynce odbiorczej. Piękny obraz nagłówkowy jest
              bezwartościowy, jeśli dociera jako uszkodzona ikona przy słabym połączeniu
              mobilnym lub jeśli Twoja kampania przekroczy rozmiar, przy którym
              Gmail zaczyna <strong>przycinać</strong> Twoją wiadomość. Dobra wiadomość
              jest taka, że obrazy w e-mailach podlegają tym samym regułom kompresji
              co obrazy w sieci &mdash; z kilkoma dodatkowymi ograniczeniami, które
              warto znać. Ten przewodnik pokazuje, jak dobrać rozmiar, format i
              kompresję obrazów w newsletterze, aby ładowały się szybko, wyglądały
              ostro i nie zawodziły klientów pocztowych, z których faktycznie
              korzystają Twoi subskrybenci.
            </p>

            <h2 id="why-email-is-different">Dlaczego e-mail jest bardziej wymagający niż sieć</h2>
            <p>
              Strona internetowa może leniwie ładować obrazy, serwować nowoczesne
              formaty za pomocą elementu{" "}
              <code>&lt;picture&gt;</code> i polegać na szybkim CDN. E-mail nie ma
              żadnej z tych elastyczności. Klienty pocztowe to rozdrobniony,
              konserwatywny ekosystem, a każdą decyzję kształtują trzy ograniczenia:
            </p>
            <ul>
              <li>
                <strong>Limit przycinania w Gmailu.</strong> Gmail obcina wiadomość,
                gdy jej kod HTML przekracza mniej więcej <strong>102&nbsp;KB</strong>,
                ukrywając resztę za linkiem &ldquo;Wyświetl całą wiadomość&rdquo;.
                Obrazy są zwykle hostowane zewnętrznie, więc nie wliczają się do tego
                budżetu HTML, ale ciężkie obrazy osadzone w treści lub zakodowane w
                base64 jak najbardziej się wliczają &mdash; i szybko spowodują
                przycięcie.
              </li>
              <li>
                <strong>Ograniczone wsparcie formatów.</strong> Nowoczesne formaty
                takie jak AVIF i WebP wciąż są zawodne w klientach pocztowych.
                Szczególnie Outlook słynie z dziwactw renderowania. W e-mailach
                powinieneś trzymać się powszechnie obsługiwanego trio:{" "}
                <strong>JPEG</strong>,{" "}
                <strong>PNG</strong> i <strong>GIF</strong>.
              </li>
              <li>
                <strong>Czytelnicy mobilni na pierwszym miejscu.</strong> Ponad połowa
                wszystkich e-maili jest otwierana na telefonie, często na danych
                komórkowych. Każdy zaoszczędzony kilobajt oznacza szybsze i tańsze
                otwarcie.
              </li>
            </ul>

            <h2 id="size-to-display">Dobierz rozmiar obrazów do tego, jak faktycznie się wyświetlają</h2>
            <p>
              Największą dźwignią w e-mailu, dokładnie tak jak w sieci, są wymiary.
              Większość szablonów newsletterów renderuje się przy szerokości treści
              około{" "}
              <strong>600&nbsp;pikseli</strong>. Aby zachować ostrość na ekranach
              Retina o dużej gęstości, obraz źródłowy powinien mieć około{" "}
              <strong>dwa razy</strong> tyle &mdash; więc obraz nagłówkowy na pełną
              szerokość powinien być wyeksportowany w szerokości mniej więcej{" "}
              <strong>1200&nbsp;pikseli</strong>, a następnie wyświetlany przy 600 w
              kodzie HTML.
            </p>
            <p>
              Wszystko powyżej tego to zmarnowane bajty. Wrzucenie 4000-pikselowego
              eksportu z aparatu prosto do newslettera zmusza każdego subskrybenta do
              pobrania kilku megabajtów, aby wyświetlić 600-pikselowy baner. Ponieważ
              rozmiar pliku skaluje się z
              <em> powierzchnią</em> obrazu, zmiana rozmiaru jest znacznie
              skuteczniejsza niż przesuwanie suwaka jakości. Najpierw ustaw najdłuższą
              krawędź na to, czego potrzebuje Twój szablon, za pomocą{" "}
              <Link href="/pl/image-resizer">narzędzia do zmiany rozmiaru obrazów</Link>,
              a zwykle rozwiążesz większość problemu, zanim w ogóle zaczniesz
              kompresować.
            </p>

            <h2 id="pick-format">Wybierz JPEG lub PNG w zależności od typu treści</h2>
            <p>
              Skoro nowoczesne formaty odpadają w e-mailu, wybór sprowadza się do
              tego, czym każdy obraz <em>jest</em>:
            </p>
            <ul>
              <li>
                <strong>Fotografie, zdjęcia produktów, zdjęcia lifestylowe:</strong>
                używaj JPEG. Efektywnie kompresuje realistyczne obrazy o ciągłych
                tonach i jest obsługiwany wszędzie.
              </li>
              <li>
                <strong>Logo, ikony, płaska grafika, banery z dużą ilością tekstu:</strong>
                używaj PNG. Stratny JPEG rozmazuje ostre krawędzie i tekst w zamglone
                aureole, podczas gdy bezstratny PNG utrzymuje je ostre. W przypadku
                prostej dwu- lub trzykolorowej grafiki 8-bitowy PNG może być
                maleńki.
              </li>
              <li>
                <strong>Cokolwiek wymagającego przezroczystości:</strong> PNG, ponieważ
                JPEG nie potrafi przechowywać kanału alfa. Pamiętaj, że Outlook może
                renderować przezroczyste pliki PNG na dziwnych kolorach tła, więc
                przetestuj, jeśli tło ma znaczenie.
              </li>
            </ul>
            <p>
              Jeśli chcesz poznać głębsze kompromisy między formatami rastrowymi, nasze
              porównanie{" "}
              <Link href="/pl/blog/jpeg-vs-png-vs-webp-vs-avif">
                JPEG kontra PNG kontra WebP kontra AVIF
              </Link>{" "}
              rozkłada na czynniki pierwsze, gdzie każdy z nich wygrywa &mdash; tylko
              pamiętaj, że w e-mailu jesteś ograniczony do dwóch pierwszych.
            </p>

            <h2 id="quality-settings">Kompresuj do rozsądnego poziomu jakości</h2>
            <p>
              Gdy obraz ma już prawidłowy rozmiar, zastosuj kompresję stratną do plików
              JPEG. Podobnie jak w przypadku obrazów internetowych krzywa jakości jest
              stromo malejąca: obniżenie jakości ze 100 do zakresu{" "}
              <strong>70&ndash;80</strong> często usuwa połowę rozmiaru pliku bez
              widocznej różnicy, podczas gdy zejście poniżej 60 zaczyna wprowadzać
              blokowe artefakty, które wyglądają tanio w markowej kampanii.
            </p>
            <p>
              Praktyczny cel dla newslettera to utrzymanie każdego obrazu poniżej mniej
              więcej
              <strong> 100&nbsp;KB</strong> i całkowitego ciężaru obrazów w e-mailu
              poniżej <strong>1&nbsp;MB</strong>, o ile to możliwe. Dzięki temu łączny
              czas ładowania pozostaje szybki nawet na danych mobilnych. Ponieważ{" "}
              <Link href="/pl/image-compressor">kompresor obrazów</Link> działa w całości
              w Twojej przeglądarce, możesz ponownie wyeksportować obraz nagłówkowy w
              kilku poziomach jakości i natychmiast ocenić wyniki wzrokiem &mdash; bez
              przesyłania, bez konta, bez wysyłania czegokolwiek na serwer. Ma to
              podwójne znaczenie, gdy obrazy Twojej kampanii to niewydane produkty lub
              zdjęcia klientów.
            </p>

            <h2 id="host-dont-embed">Hostuj swoje obrazy, nie osadzaj ich</h2>
            <p>
              Możesz ulec pokusie osadzenia obrazów bezpośrednio w kodzie HTML jako
              identyfikatory URI danych base64, aby e-mail był
              &ldquo;samowystarczalny&rdquo;. Oprzyj się temu. Kodowanie base64
              zwiększa dane obrazu o około <strong>33%</strong>, wlicza każdy z tych
              bajtów do budżetu przycinania Gmaila wynoszącego 102&nbsp;KB i tak czy
              inaczej jest słabo obsługiwane w Outlooku. Standardowe, niezawodne
              podejście to <strong>hostowanie każdego obrazu na serwerze lub CDN</strong>
              i odwoływanie się do niego za pomocą zwykłego adresu URL{" "}
              <code>&lt;img src&gt;</code>.
            </p>
            <p>
              Hostowanie zewnętrzne oznacza również, że bajty obrazu ładują się leniwie,
              gdy klient je pobiera, zamiast powiększać treść wiadomości. Po prostu
              upewnij się, że Twoje obrazy są serwowane przez HTTPS i że adresy URL
              pozostają aktywne &mdash; subskrybenci mogą otworzyć e-mail dopiero po
              miesiącach.
            </p>

            <h2 id="alt-text">Zawsze pisz tekst alternatywny i ustawiaj wymiary</h2>
            <p>
              Duża część klientów pocztowych domyślnie blokuje obrazy, dopóki czytelnik
              nie kliknie &ldquo;pokaż obrazy&rdquo;. Oznacza to, że znaczna część
              Twoich odbiorców widzi newsletter <em>bez żadnych obrazów</em> przy
              pierwszym otwarciu. Dwa nawyki chronią to doświadczenie:
            </p>
            <ul>
              <li>
                <strong>Pisz opisowy tekst <code>alt</code></strong> na każdym
                obrazie. Gdy obrazy są zablokowane, to tekst alternatywny jest tym, co
                widzi czytelnik, więc powinien nieść przekaz &mdash; &ldquo;Wiosenna
                wyprzedaż: 30% zniżki na wszystkie kurtki&rdquo; jest znacznie lepszy
                niż &ldquo;hero-image-final-v2&rdquo;.
              </li>
              <li>
                <strong>Ustaw jawne atrybuty <code>width</code> i <code>height</code></strong>{" "}
                aby układ zarezerwował odpowiednie miejsce i nie zapadał się ani nie
                przeskakiwał, gdy obrazy są zablokowane lub nadal się ładują.
              </li>
            </ul>
            <p>
              Nigdy nie umieszczaj kluczowych informacji &mdash; nagłówka, kodu
              rabatowego, wezwania do działania &mdash; <em>wyłącznie</em> wewnątrz
              obrazu. Jeśli obrazy są zablokowane, ta treść znika. Obrazy powinny
              wzbogacać przekaz, który już działa jako tekst.
            </p>

            <h2 id="animated-gifs">Słowo o animowanych plikach GIF</h2>
            <p>
              Animowane pliki GIF to jeden z nielicznych formatów ruchu, które klienty
              pocztowe renderują niezawodnie, co czyni je kuszącymi dla demonstracji
              produktów lub figlarnych banerów. Haczyk tkwi w wadze: kilka sekund
              animacji może rozdąć się do kilku megabajtów, ponieważ GIF przechowuje
              każdą klatkę jako pełny obraz z ograniczoną 256-kolorową paletą.
            </p>
            <p>
              Jeśli zdecydujesz się na jego użycie, utrzymaj go krótkim, ogranicz
              liczbę klatek na sekundę i agresywnie zmniejsz wymiary. Jeden ważny
              szczegół dotyczący rozwiązania awaryjnego: Outlook w systemie Windows
              wyświetla <strong>tylko pierwszą klatkę</strong> pliku GIF, więc upewnij
              się, że ta pierwsza klatka broni się sama i zawiera Twój kluczowy
              przekaz. W przypadku czegoś dłuższego lub bardziej szczegółowego rozważ
              zamiast tego link do hostowanego wideo ze statyczną miniaturą &mdash;
              nasz przewodnik dotyczący tego,{" "}
              <Link href="/pl/blog/how-to-compress-gifs-and-when-to-use-video-instead">
                kiedy używać wideo zamiast GIF
              </Link>{" "}
              omawia te kompromisy.
            </p>

            <h2 id="checklist">Szybka lista kontrolna przed wysłaniem</h2>
            <p>Zanim naciśniesz przycisk wyślij, przejdź przez to:</p>
            <ul>
              <li>Obrazy nagłówkowe wyeksportowane w szerokości ~1200px, wyświetlane przy ~600px.</li>
              <li>Zdjęcia jako JPEG w jakości 70&ndash;80; grafika i logo jako PNG.</li>
              <li>Każdy obraz poniżej ~100&nbsp;KB; całkowity ciężar obrazów około 1&nbsp;MB lub mniej.</li>
              <li>Obrazy hostowane zewnętrznie, nigdy osadzone w base64.</li>
              <li>Każdy obraz ma opisowy tekst alternatywny i jawne wymiary.</li>
              <li>Żaden kluczowy tekst ani wezwanie do działania nie jest uwięzione w obrazie.</li>
              <li>Pliki GIF utrzymane krótko z samowystarczalną pierwszą klatką.</li>
            </ul>
            <p>
              Kompresja to źródło większości tych zysków, a wszystko to możesz zrobić
              prywatnie, bezpośrednio w przeglądarce. Zmień rozmiar banerów za pomocą{" "}
              <Link href="/pl/image-resizer">narzędzia do zmiany rozmiaru obrazów</Link>,
              a następnie skompresuj każdy z nich za pomocą{" "}
              <Link href="/pl/image-compressor">kompresora obrazów</Link> &mdash;
              zasoby Twojej kampanii nigdy nie opuszczają Twojego urządzenia, a Twoi
              subskrybenci otrzymują e-mail, który ładuje się w momencie otwarcia.
            </p>
    </>
  );
}
