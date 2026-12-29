import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "Jak dobrać rozdzielczość i liczbę klatek na sekundę, aby uzyskać mniejsze pliki wideo",
  description: "Jak rozdzielczość i liczba klatek na sekundę wpływają na rozmiar pliku wideo, jakie ustawienia wybrać do internetu, komunikatorów i archiwów oraz jak współgrają one z przepływnością i kodekami.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Wideo", "Poradnik", "Kompresja"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Gdy plik wideo jest zbyt duży, większość osób od razu sięga po suwak
              przepływności (bitrate) &mdash; i przepływność rzeczywiście ma znaczenie. Ale dwa
              ustawienia stojące przed nią po cichu decydują, ile pracy musi wykonać ta przepływność:
              <strong> rozdzielczość</strong> (ile pikseli na klatkę) oraz
              <strong> liczba klatek na sekundę</strong> (ile klatek przypada na sekundę). Dobierz te dwa
              parametry właściwie do swojego rzeczywistego zastosowania, a zmniejszysz plik o połowę, zanim
              dotkniesz czegokolwiek innego, często bez widocznej utraty jakości. Dobierz je źle, a
              będziesz płacić za kodowanie pikseli i klatek, których nikt nigdy nie zauważy.
              Oto jak myśleć o obu.
            </p>

            <h2 id="why-resolution-dominates">Dlaczego rozdzielczość to największa dźwignia</h2>
            <p>
              Rozdzielczość zwykle opisuje się jej wysokością &mdash; 1080p, 720p, 480p
              &mdash; ale tym, co napędza rozmiar pliku, jest całkowita liczba pikseli,
              która skaluje się z <em>powierzchnią</em>. Ma to zaskakującą konsekwencję:
              zejście z 1080p (1920&times;1080) do 720p (1280&times;720) nie
              usuwa jednej trzeciej pikseli, lecz znacznie ponad połowę. Klatka 1080p
              zawiera około 2,07&nbsp;miliona pikseli; klatka 720p zawiera około
              0,92&nbsp;miliona. Dlatego obniżenie o jeden poziom rozdzielczości tak często
              powoduje dramatyczny spadek rozmiaru, a obraz wciąż wygląda czysto na telefonie lub w
              osadzonym odtwarzaczu internetowym.
            </p>
            <p>
              Koder musi opisać każdy z tych pikseli w każdej
              klatce, więc mniej pikseli na klatkę oznacza mniej bajtów do wydania. Jeśli Twoje
              wideo będzie oglądane w małym oknie &mdash; demo produktu na
              stronie docelowej, klip w wątku na Slacku, samouczek osadzony o szerokości 640px
              &mdash; kodowanie go w 4K to czysta strata. Ekran widza lub
              odtwarzacz i tak je przeskaluje w dół, odrzucając szczegóły, za których przechowywanie zapłaciłeś.
            </p>

            <h2 id="pick-resolution">Dobierz rozdzielczość do miejsca, w którym faktycznie będzie odtwarzane</h2>
            <p>
              Dopasuj rozdzielczość do największego rozmiaru, w jakim wideo będzie realnie
              wyświetlane, a nie do rozmiaru, w jakim je nagrałeś:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; warto zachować tylko do oglądania na
                dużych ekranach, do kopii archiwalnych lub materiału, który będziesz kadrować i
                montować ponownie. Niemal nigdy nie jest potrzebne do udostępniania czy sieci.
              </li>
              <li>
                <strong>1080p</strong> &mdash; rozsądny domyślny wybór dla większości wideo
                online: ostre na laptopach i telewizorach, a wciąż o rozsądnym rozmiarze.
              </li>
              <li>
                <strong>720p</strong> &mdash; świetne do komunikatorów, poczty,
                nagrań ekranu i wszystkiego, co odtwarza się w oknie średniej wielkości.
                Często nie do odróżnienia od 1080p na telefonie.
              </li>
              <li>
                <strong>480p i niżej</strong> &mdash; dobre do miniatur, szybkich
                podglądów lub wpasowania się w twardy limit rozmiaru, gdy nic innego się nie mieści.
              </li>
            </ul>
            <p>
              Dobry nawyk: przed eksportem sprawdź rzeczywistą szerokość w pikselach
              kontenera, w którym wideo będzie żyło. Jeśli strona wyświetla Twój klip o szerokości 800px,
              nie ma większego sensu dostarczać szerokości 1920px &mdash; 1280px (720p)
              wystarczy z zapasem na ekrany o wysokiej gęstości. Gdy musisz obniżyć
              parametry klipu,{" "}
              <Link href="/pl/video-compressor">kompresor wideo</Link> pozwala zmienić
              rozdzielczość i przekodować całość w przeglądarce, dzięki czemu możesz porównać
              rozmiar wyniku z oryginałem bez wysyłania pliku gdziekolwiek.
            </p>

            <h2 id="frame-rate">Liczba klatek na sekundę: płynność, której możesz nie potrzebować</h2>
            <p>
              Liczba klatek na sekundę to druga dźwignia i jest powszechnie źle rozumiana. Więcej
              klatek na sekundę oznacza płynniejszy ruch, ale oznacza też więcej klatek do
              zakodowania &mdash; a zależność z rozmiarem pliku jest w przybliżeniu liniowa.
              Zmniejszenie liczby klatek o połowę usuwa połowę klatek, które koder musi
              opisać. Pytanie brzmi, czy Twoja treść faktycznie zyskuje na
              dodatkowych klatkach.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;kl./s</strong> &mdash; standardowy zakres dla
                wideo z gadającą głową, wywiadów, samouczków i większości treści online.
                24&nbsp;kl./s to standard kinowy; 30&nbsp;kl./s jest powszechne dla sieci
                i nagrań z telefonu. Oba wyglądają całkowicie naturalnie.
              </li>
              <li>
                <strong>60&nbsp;kl./s</strong> &mdash; naprawdę przydatne przy szybkim ruchu:
                sport, nagrania z gier, materiał akcji lub cokolwiek, co planujesz
                zwolnić. W przypadku statycznego nagrania ekranu lub mówiącej osoby zwykle
                po prostu podwaja rozmiar pliku bez zauważalnego zysku.
              </li>
              <li>
                <strong>Poniżej 24&nbsp;kl./s</strong> &mdash; ruch zaczyna wyglądać
                skokowo. W porządku dla nagrania ekranu w stylu pokazu slajdów, ale unikaj tego przy
                czymkolwiek z prawdziwym ruchem.
              </li>
            </ul>
            <p>
              Praktyczna zasada: jeśli źródło nagrano w 60&nbsp;kl./s, ale
              treść ma niewiele ruchu, przekodowanie do 30&nbsp;kl./s może pozbyć się dużej
              części pliku bez znaczącej utraty jakości. Nie działaj jednak w drugą stronę
              &mdash; interpolacja w górę do wyższej liczby klatek niż nagrałeś
              dodaje bajty bez dodawania prawdziwej płynności.
            </p>

            <h2 id="how-they-interact">Jak rozdzielczość, liczba klatek i przepływność współdziałają</h2>
            <p>
              Te trzy ustawienia nie są niezależne. Przepływność to budżet bajtów
              na sekundę, które koder może wydać; rozdzielczość i liczba klatek decydują,
              ile pikseli ten budżet musi pokryć. Jeśli zachowasz wysoką rozdzielczość
              i liczbę klatek, ale drastycznie obetniesz przepływność, aby zmniejszyć plik, 
              koderowi zabraknie budżetu i uzyskasz brzydkie rezultaty, które każdy
              rozpoznaje: blokowe niebo, rozmazany ruch i papkowate szczegóły.
            </p>
            <p>
              Mądrzejsza kolejność działań to <strong>najpierw zredukować piksele i klatki</strong>,
              a następnie ustawić przepływność odpowiednią do tego, co zostanie. Klip 720p
              30&nbsp;kl./s potrzebuje znacznie mniejszej przepływności, aby wyglądać czysto, niż 1080p
              60&nbsp;kl./s, bo po prostu jest mniej informacji do zachowania na
              sekundę. Jeśli chcesz głębiej przyjrzeć się temu, jak przepływność łączy się z postrzeganą
              jakością i rozmiarem pliku, nasz artykuł o tym,{" "}
              <Link href="/pl/blog/what-is-bitrate-and-how-it-affects-file-size">czym
              jest przepływność i jak wpływa na rozmiar pliku</Link>, omawia te kompromisy
              szczegółowo.
            </p>

            <h2 id="codec-note">Nie zapomnij o kodeku</h2>
            <p>
              Rozdzielczość i liczba klatek decydują, ile jest do skompresowania; kodek
              decyduje, jak wydajnie zostanie to skompresowane. Starszy kodek jak H.264
              wytworzy zauważalnie większy plik niż nowoczesny, jak H.265 czy
              VP9/AV1, przy tej samej rozdzielczości i jakości. Dlatego dwa klipy o identycznych
              ustawieniach 720p 30&nbsp;kl./s mogą znacznie różnić się rozmiarem w zależności od
              kodeka i kontenera. Jeśli rozważasz wybór kontenera i kodeka,
              porównanie w artykule{" "}
              <Link href="/pl/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> jest dobrym uzupełnieniem tego poradnika &mdash; wybierz właściwą
              rozdzielczość tutaj, a potem właściwy kontener tam.
            </p>

            <h2 id="audio-too">Krótko o ścieżce dźwiękowej</h2>
            <p>
              Łatwo zafiksować się na obrazie i zapomnieć, że strumień audio
              również zjada bajty. Dla gadającego wideo lub nagrania ekranu mono lub
              stereo o umiarkowanej przepływności w zupełności wystarczy; rzadko jest powód, by dostarczać
              dźwięk w jakości studyjnej wewnątrz klipu internetowego. Jeśli audio stanowi znaczącą część
              Twojego pliku, kompresowanie go osobno może pomóc &mdash;{" "}
              <Link href="/pl/audio-compressor">kompresor audio</Link> jest przydatny, gdy
              pracujesz z samodzielną ścieżką dźwiękową lub lektorem.
            </p>

            <h2 id="workflow">Prosty, powtarzalny proces</h2>
            <p>
              Złóż to wszystko razem, a przepis na mniejsze wideo, które wciąż wygląda
              dobrze, jest krótki:
            </p>
            <ul>
              <li>
                <strong>Zdecyduj, gdzie będzie odtwarzane</strong> i wybierz najmniejszą
                rozdzielczość, która wciąż wygląda tam ostro &mdash; zwykle 1080p lub 720p.
              </li>
              <li>
                <strong>Dopasuj liczbę klatek do ruchu.</strong> 24&ndash;30&nbsp;kl./s
                dla gadania i nagrań ekranu, 60&nbsp;kl./s tylko dla naprawdę szybkiej
                akcji.
              </li>
              <li>
                <strong>Następnie ustaw przepływność</strong> dopasowaną do zmniejszonego obciążenia
                pikselami i klatkami, obniżając ją, aż zobaczysz artefakty, a potem podnosząc o jeden
                stopień.
              </li>
              <li>
                <strong>Zawsze pracuj z oryginalnym</strong> plikiem wysokiej jakości, a nie z
                klipem, który już raz został przekodowany, aby uniknąć nawarstwiania artefaktów kompresji.
              </li>
            </ul>
            <p>
              Każdy z tych kroków łączy się z pozostałymi, dlatego sumują się
              w tak duże oszczędności. Wypróbuj to na prawdziwym pliku: wrzuć klip do{" "}
              <Link href="/pl/video-compressor">kompresora wideo</Link>, obniż
              rozdzielczość i liczbę klatek, aby pasowały do miejsca, w którym faktycznie będzie
              oglądane, i porównaj wynik. Wszystko działa w Twojej przeglądarce, więc
              wideo nigdy nie opuszcza Twojego urządzenia i możesz swobodnie eksperymentować.
            </p>
    </>
  );
}
