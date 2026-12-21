import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Dlaczego mój zeskanowany dokument jest tak duży (i jak to naprawić)",
  description: "Skany rozrastają się do dziesiątek megabajtów, ponieważ każda strona jest przechowywana jako obraz o wysokiej rozdzielczości. Oto dlaczego tak się dzieje i jak zmniejszyć skany bez utraty czytelności.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "Poradnik", "Kompresja"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Skanujesz trzystronicowy list i otrzymujesz plik o rozmiarze 25&nbsp;MB. Skanujesz
              paragon, a on jakimś cudem waży 8&nbsp;MB. Tymczasem te same dokumenty wpisane
              jako zwykły tekst ważyłyby kilka kilobajtów. Jeśli zeskanowane pliki PDF zawsze
              wydają się absurdalnie ciężkie w porównaniu z &bdquo;normalnymi&rdquo; dokumentami, to
              nie jest tylko twoje wrażenie &mdash; a powód sprowadza się do jednego prostego faktu
              dotyczącego działania skanerów. Ten artykuł wyjaśnia, co naprawdę kryje się w
              skanie, dlaczego staje się tak duży i jak sprowadzić go z powrotem do rozsądnego
              rozmiaru, zachowując czytelność każdego słowa.
            </p>

            <h2 id="scans-are-images">Skan to stos fotografii, a nie tekst</h2>
            <p>
              Najważniejsze do zrozumienia jest to, że skaner nie odczytuje twojego
              dokumentu &mdash; on go <strong>fotografuje</strong>. Każda strona staje się
              pełnokolorowym obrazem rastrowym, dokładnie jak zdjęcie, a te obrazy są
              opakowane w kontener PDF. Więc nawet strona, która w 99% jest pustą przestrzenią
              z kilkoma liniami czarnego tekstu, jest przechowywana jako miliony pojedynczych
              pikseli, z których większość opisuje pusty papier w drobiazgowych szczegółach.
            </p>
            <p>
              Dlatego wpisany plik PDF wyeksportowany z edytora tekstu może być maleńki, podczas gdy
              skan <em>tej samej</em> strony jest ogromny. Wersja wpisana przechowuje
              rzeczywiste litery jako zwarty tekst i instrukcje czcionek; skan przechowuje
              obraz liter. Gdy już wiesz, że skan to tak naprawdę album ze zdjęciami w
              przebraniu, każda inna przyczyna rozrostu nabiera sensu.
            </p>

            <h2 id="dpi">Pułapka DPI: rozdzielczość, której nigdy nie zobaczysz</h2>
            <p>
              Pojedynczym najważniejszym czynnikiem wpływającym na rozmiar skanu jest <strong>DPI</strong> &mdash;
              liczba punktów na cal, czyli rozdzielczość, z jaką przechwytuje skaner. Wiele skanerów i
              aplikacji skanujących domyślnie ustawia 600&nbsp;DPI, a niektóre idą wyżej. Brzmi
              to jak coś dobrego &mdash; więcej szczegółów! &mdash; ale to szalenie więcej, niż
              potrzebujesz dla dokumentu tekstowego.
            </p>
            <p>
              Ponieważ rozdzielczość jest dwuwymiarowa, podwojenie DPI z grubsza{" "}
              <strong>czterokrotnie</strong> zwiększa liczbę pikseli, a zatem rozmiar
              pliku. Strona zeskanowana w 600&nbsp;DPI zawiera cztery razy więcej danych niż ta sama
              strona w 300&nbsp;DPI i szesnaście razy więcej niż skan w 150&nbsp;DPI. A jednak do
              czytania tekstu na ekranie lub drukowania na zwykłej drukarce biurowej:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> jest doskonale czytelne dla większości dokumentów
                tekstowych oglądanych na ekranie.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> to standard dla ostrego druku i w zupełności
                wystarcza praktycznie dla każdego codziennego dokumentu, w tym tych z drobnym
                drukiem.
              </li>
              <li>
                <strong>600&nbsp;DPI i więcej</strong> jest naprawdę potrzebne tylko do
                prac archiwalnych, cienkiej grafiki liniowej lub OCR na bardzo małym piśmie &mdash; i
                sporo cię to kosztuje w rozmiarze pliku.
              </li>
            </ul>
            <p>
              Dla zdecydowanej większości skanów obniżenie z 600 do 300&nbsp;DPI zmniejsza
              rozmiar o około trzy czwarte bez widocznej różnicy, gdy faktycznie
              czytasz lub drukujesz dokument.
            </p>

            <h2 id="color-mode">Tryb koloru: skanowanie białego papieru w pełnym kolorze</h2>
            <p>
              Drugim głównym winowajcą jest <strong>głębia koloru</strong>. Wiele skanerów
              domyślnie przechwytuje wszystko w 24-bitowym pełnym kolorze, co oznacza, że każdy
              piksel &mdash; w tym rozległe morze białego tła &mdash; jest
              opisywany trzema kanałami koloru. Dla czarno-białego listu to
              ogromna ilość danych wydanych na zapisanie faktu, że papier jest w istocie
              biały.
            </p>
            <ul>
              <li>
                <strong>Czarno-biały (bitonalny)</strong> jest idealny dla zwykłych dokumentów
                tekstowych bez zdjęć czy kolorowych elementów. Jest dramatycznie
                mniejszy i zachowuje ostrość tekstu.
              </li>
              <li>
                <strong>Skala szarości</strong> to dobry złoty środek dla dokumentów z
                cieniowaniem, śladami ołówka lub lekkim pismem odręcznym, które chcesz zachować.
              </li>
              <li>
                <strong>Pełny kolor</strong> należy zarezerwować dla dokumentów, w których
                kolor rzeczywiście ma znaczenie &mdash; zaznaczone sekcje, kolorowe zdjęcia lub
                formularze, w których kolor atramentu jest istotny.
              </li>
            </ul>
            <p>
              Dopasowanie trybu koloru do treści może zmniejszyć skan kilkukrotnie,
              zanim jeszcze dotkniesz czegokolwiek innego.
            </p>

            <h2 id="wrong-format">Niewłaściwy format wewnątrz opakowania</h2>
            <p>
              Istnieje też cichsze źródło rozrostu: <em>to, jak</em> obraz każdej strony jest
              kompresowany wewnątrz PDF. Niektóre programy skanujące przechowują strony jako
              obrazy bezstratne lub lekko skompresowane, co jest w porządku dla pojedynczego zdjęcia,
              ale ogromnie marnotrawne na dziesiątkach stron. Wybór kodera ma takie samo
              znaczenie jak rozdzielczość. To jeden z kilku powodów, dla których pliki PDF rozrastają się
              w ogóle &mdash; nasz towarzyszący artykuł o tym,{" "}
              <Link href="/pl/blog/why-is-my-pdf-so-big">dlaczego pliki PDF stają się tak duże</Link>,{" "}
              omawia pozostałych częstych winowajców, takich jak zduplikowane czcionki i
              osadzone miniatury.
            </p>

            <h2 id="fix-existing">Jak zmniejszyć skan, który już wykonałeś</h2>
            <p>
              Najczęściej odkrywasz problem <em>po</em> wykonaniu skanu
              &mdash; leży już na twoim dysku, ma 25&nbsp;MB, a formularz e-mail
              go nie przyjmie. Nie musisz skanować ponownie. Rozwiązaniem jest
              zmniejszenie rozdzielczości obrazów wewnątrz PDF i ich ponowna kompresja wydajniejszym
              koderem, czyli dokładnie to, co robi{" "}
              <Link href="/pl/pdf-compressor">kompresor PDF</Link>. Przepuszczenie rozdętego
              skanu przez niego zazwyczaj zmniejsza plik o 70&ndash;90%, ponieważ atakuje
              dokładnie dwa powyższe problemy &mdash; nadmierne DPI i
              nieefektywną kompresję obrazów &mdash; pozostawiając tekst doskonale
              czytelny.
            </p>
            <p>
              Ponieważ FileShrinking przetwarza wszystko{" "}
              <strong>w twojej przeglądarce</strong>, ma to szczególne znaczenie przy skanach:
              dokumenty, które ludzie skanują &mdash; umowy, dowody, formularze medyczne, dokumenty podatkowe
              &mdash; są często głęboko osobiste, a nigdy nie opuszczają twojego urządzenia ani nie są
              przesyłane na serwer. Możesz zmniejszyć zeskanowany paszport lub wyciąg bankowy
              bez jakiegokolwiek kontaktu z internetem.
            </p>

            <h2 id="scan-better">Jak od razu skanować mniej</h2>
            <p>
              Jeśli skan jeszcze nie istnieje, kilka wyborów całkowicie zapobiega
              problemowi:
            </p>
            <ul>
              <li>
                <strong>Ustaw rozdzielczość na 300&nbsp;DPI</strong> (lub 150 dla
                dokumentów przeznaczonych tylko na ekran) zamiast pozostawiać domyślne 600&nbsp;DPI.
              </li>
              <li>
                <strong>Wybierz czarno-biały lub skalę szarości</strong> dla dokumentów
                tekstowych, zachowując pełny kolor dla stron, które naprawdę go potrzebują.
              </li>
              <li>
                <strong>Skanuj bezpośrednio do PDF</strong> zamiast zapisywać każdą stronę jako
                osobny obraz w pełnej rozdzielczości i zszywać je później.
              </li>
              <li>
                <strong>Użyj skanera dokumentów w swoim telefonie</strong>, jeśli go masz
                &mdash; nowoczesne aplikacje skanujące kadrują, prostują i kompresują strony znacznie
                inteligentniej niż wiele domyślnych ustawień skanerów płaskich.
              </li>
            </ul>

            <h2 id="legibility">Czy kompresja uczyni mój skan nieczytelnym?</h2>
            <p>
              To obawa, która sprawia, że ludzie wysyłają pliki o rozmiarze 25&nbsp;MB, i jest ona
              w większości bezpodstawna. Powód jest ten sam, który sprawia, że stratna kompresja
              obrazów działa tak dobrze: usuwasz szczegóły, których oko i drukarka
              i tak nigdy nie miały odwzorować. Skan zmniejszony z 600 do
              300&nbsp;DPI nadal ma dwukrotnie wyższą rozdzielczość niż typowy ekran i
              dokładnie odpowiada standardowej drukarce. Oszczędności pochodzą z odrzucenia
              niewidocznego nadmiaru, a nie z rozmycia tekstu. Jeśli chcesz głębszego
              wyjaśnienia, nasz artykuł o{" "}
              <Link href="/pl/blog/lossy-vs-lossless-compression">
                kompresji stratnej kontra bezstratnej
              </Link>{" "}
              omawia, gdzie każda z nich ma zastosowanie &mdash; a dla skanów zawierających tylko tekst tryby
              bezstratne lub bitonalne mogą zachować każdą krawędź ostrą jak brzytwa.
            </p>

            <h2 id="recap">Wersja skrócona</h2>
            <p>
              Skany są duże, ponieważ każda strona jest przechowywana jako fotografia o wysokiej
              rozdzielczości, zwykle o znacznie wyższym DPI i głębi koloru, niż wymaga tego
              treść. Aby naprawić skan, który już masz, przepuść go przez{" "}
              <Link href="/pl/pdf-compressor">kompresor PDF</Link>, by zmniejszyć rozdzielczość i
              ponownie zakodować obrazy stron &mdash; często zmniejszając plik o 80% bez
              utraty czytelności. Aby uniknąć problemu następnym razem, skanuj w 300&nbsp;DPI
              w czerni i bieli lub skali szarości dla dokumentów tekstowych. Tak czy inaczej, twoje
              strony pozostaną czytelne, a twoja skrzynka odbiorcza zadowolona.
            </p>
            <p>
              Masz teraz zbyt duży skan? Wrzuć go do{" "}
              <Link href="/pl/pdf-compressor">kompresora PDF</Link> i obserwuj, jak się kurczy
              &mdash; w całości w twojej przeglądarce, bez przesyłania czegokolwiek i bez wymaganego
              konta.
            </p>
    </>
  );
}
