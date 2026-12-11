import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-phone-video-so-large",
  title: "Dlaczego moje nagranie z telefonu jest tak duże (i jak je zmniejszyć)",
  description: "Dlaczego nagrania z telefonu rozrastają się do gigabajtów: rozdzielczość, liczba klatek, bitrate, HDR i ProRes w prostych słowach, plus jak zmniejszyć klip, by nie wyglądał źle.",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  authorId: "team",
  tags: ["Wideo", "Poradnik", "Kompresja"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Nagrywasz dwuminutowy klip na telefonie, chcesz go udostępnić i odkrywasz,
              że ma <strong>900&nbsp;megabajtów</strong>. Nie dołączy się do
              e-maila, dławi twoje przesyłanie, i nie masz pojęcia, dlaczego krótki film
              waży więcej niż tysiąc zdjęć. Dobra wiadomość jest taka, że rozmiar wideo
              z telefonu zależy od garstki bardzo zrozumiałych ustawień &mdash; a
              gdy już wiesz, które pokrętła mają znaczenie, zmniejszenie klipu bez jego zniszczenia
              jest proste.
            </p>

            <h2 id="four-multipliers">Rozmiar wideo to cztery liczby pomnożone przez siebie</h2>
            <p>
              Plik wideo to z grubsza bardzo szybki flipbook. Jego rozmiar wynika z tego, ile
              pikseli mieści każda klatka, ile klatek na sekundę jest, oraz
              ile bitów koder poświęca na opisanie tego wszystkiego. Cztery czynniki
              mnożą się razem:
            </p>
            <ul>
              <li>
                <strong>Rozdzielczość</strong> &mdash; wymiary pikselowe każdej klatki.
                4K to 3840&times;2160, co stanowi <em>cztery razy</em> więcej pikseli niż
                1080p. Więcej pikseli, więcej danych.
              </li>
              <li>
                <strong>Liczba klatek na sekundę</strong> &mdash; klatki na sekundę. Przeskok z
                30&nbsp;kl./s do 60&nbsp;kl./s podwaja liczbę klatek, które koder musi
                zapisać.
              </li>
              <li>
                <strong>Bitrate</strong> &mdash; ile bitów na sekundę koder
                faktycznie poświęca. To pojedynczo największa dźwignia i ta, którą telefony
                podkręcają, by materiał wyglądał nieskazitelnie.
              </li>
              <li>
                <strong>Czas trwania</strong> &mdash; oczywisty czynnik. Dwa razy dłuższy to
                dwa razy większy.
              </li>
            </ul>
            <p>
              Twój telefon domyślnie ustawia wszystkie te parametry w stronę <em>maksymalnej jakości</em>,
              ponieważ pamięć na urządzeniu jest tania i nikt nie chce nagrywać ponownie
              wspomnienia. W rezultacie powstaje materiał, który wygląda wspaniale i jest szalenie
              przewymiarowany dla czegokolwiek, co wysłałbyś e-mailem lub opublikował. Jeśli chcesz pełnej
              historii o najważniejszej z tych liczb, objaśnienie o tym,{" "}
              <Link href="/pl/blog/what-is-bitrate-and-how-it-affects-file-size">
                czym jest bitrate i jak wpływa na rozmiar pliku
              </Link>{" "}
              wchodzi głębiej.
            </p>

            <h2 id="hdr-and-prores">HDR, 4K i ProRes: ukryte mnożniki rozmiaru</h2>
            <p>
              Poza czterema kluczowymi liczbami, nowsze telefony mają funkcje, które po cichu
              jeszcze bardziej mnożą rozmiar pliku:
            </p>
            <ul>
              <li>
                <strong>4K przy 60&nbsp;kl./s</strong> &mdash; połącz wysoką rozdzielczość i
                wysoką liczbę klatek, a z łatwością osiągniesz 400&nbsp;Mb/s bitrate.
                To mniej więcej <strong>3&nbsp;GB na dziesięć minut</strong>.
              </li>
              <li>
                <strong>HDR / Dolby Vision</strong> &mdash; nagrywanie z szerszym
                zakresem jasności i koloru używa 10 bitów na kanał zamiast 8,
                dodając więcej danych na klatkę i dodatkowe metadane na dokładkę.
              </li>
              <li>
                <strong>ProRes</strong> &mdash; niektóre profesjonalne tryby telefonu nagrywają w tym
                lekko skompresowanym formacie montażowym, który może zużywać{" "}
                <strong>kilka gigabajtów na minutę</strong>. Jest fantastyczny do
                montażu i absurdalny do udostępniania.
              </li>
            </ul>
            <p>
              Nic z tego nie jest wadą &mdash; to twój telefon przechwytujący najlepszy
              materiał, na jaki go stać. Niedopasowanie pojawia się dopiero wtedy, gdy próbujesz przenieść ten
              materiał gdzieś, gdzie panują realne ograniczenia, jak limit załącznika e-mailowego
              wynoszący 25&nbsp;MB.
            </p>

            <h2 id="codec">Kodek też ma znaczenie: H.264 vs HEVC vs AV1</h2>
            <p>
              To samo wideo można przechować znacznie wydajniej w zależności od
              <strong> kodeka</strong> &mdash; algorytmu, który pakuje klatki.
              Trzy, na które natrafisz:
            </p>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; stary uniwersalny standard. Odtwarza się
                wszędzie, ale jest najmniej wydajny, więc pliki są większe dla
                tej samej jakości.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; w czym domyślnie nagrywa większość nowoczesnych
                telefonów. Z grubsza <strong>40&ndash;50% mniejszy</strong> niż H.264 przy
                tej samej jakości. Właśnie dlatego materiał z twojego telefonu, mimo że jest ogromny,
                jest już całkiem nieźle skompresowany.
              </li>
              <li>
                <strong>AV1</strong> &mdash; najnowsza, najwydajniejsza opcja, jeszcze mniejsza
                niż HEVC, coraz lepiej obsługiwana w odtwarzaniu w sieci.
              </li>
            </ul>
            <p>
              Praktyczny wniosek: plik nagrany w starszym H.264 ma sporo
              marnotrawstwa, które możesz odzyskać już przez ponowne zakodowanie do nowoczesnego kodeka, często z
              brakiem widocznej utraty jakości. O tym, jak różnią się formaty kontenerów wokół tych
              kodeków, zobacz zestawienie{" "}
              <Link href="/pl/blog/mp4-vs-webm-vs-mov-vs-mkv">
                MP4 vs WebM vs MOV vs MKV
              </Link>.
            </p>

            <h2 id="what-to-change">Co faktycznie zmienić, by zmniejszyć klip</h2>
            <p>
              Rzadko kiedy musisz dotykać wszystkich czterech czynników. Celuj w te, które pasują do tego,
              jak wideo będzie używane:
            </p>
            <ul>
              <li>
                <strong>Najpierw obniż bitrate.</strong> Tu kryją się łatwe zyski.
                Materiał z telefonu jest kodowany z o wiele większą liczbą bitów, niż potrzebuje do
                zwyczajnego oglądania; obniżenie bitrate jest zwykle niewidoczne, dopóki nie
                posuniesz się dość daleko.
              </li>
              <li>
                <strong>Zmniejsz rozdzielczość, by pasowała do ekranu.</strong> Jeśli
                wideo będzie oglądane na telefonie lub w odtwarzaczu webowym, 1080p &mdash; czy
                nawet 720p &mdash; wygląda dobrze i jest ułamkiem rozmiaru 4K. Nikt
                oglądający w komunikatorze nie zobaczy różnicy między 4K a
                1080p na 6-calowym ekranie.
              </li>
              <li>
                <strong>Obniż 60&nbsp;kl./s do 30&nbsp;kl./s</strong> dla materiału typu gadająca głowa lub
                ogólnego. Zachowaj wysoką liczbę klatek tylko dla prawdziwego slow motion
                lub szybkiej akcji.
              </li>
              <li>
                <strong>Przytnij martwy czas.</strong> Najtańszy bajt to ten, który
                usuniesz &mdash; wycięcie nieporadnego początku i końca klipu
                usuwa wagę przy zerowym koszcie jakości.
              </li>
            </ul>
            <p>
              Klip, który miał 900&nbsp;MB w 4K/60 przy nieskazitelnym bitrate, może komfortowo
              stać się <strong>30&ndash;60&nbsp;MB</strong> w 1080p/30 przy rozsądnym
              bitrate &mdash; na tyle mały, by go udostępnić, i wciąż świetnie oglądalny.
            </p>

            <h2 id="email-and-web">Cele dla e-maila i sieci</h2>
            <p>
              Dopasuj swoje ustawienia do miejsca docelowego:
            </p>
            <ul>
              <li>
                <strong>Załączniki e-mailowe</strong> zwykle mają limit około 25&nbsp;MB.
                Celuj w 1080p lub 720p, umiarkowany bitrate i przycinaj agresywnie. Dla
                pełnego przewodnika, poradnik o{" "}
                <Link href="/pl/blog/how-to-compress-video-for-email-and-web">
                  kompresowaniu wideo dla e-maila i sieci
                </Link>{" "}
                omawia konkretne cele.
              </li>
              <li>
                <strong>Strony internetowe i media społecznościowe</strong> wytrzymają więcej, ale mniejszy wciąż
                oznacza szybsze ładowanie i płynniejsze odtwarzanie na wolnych połączeniach. 1080p
                przy rozsądnym bitrate to bezpieczne ustawienie domyślne.
              </li>
              <li>
                <strong>Archiwizacja</strong> to jedyny przypadek, by zachować duży oryginał
                &mdash; przechowaj wersję główną, udostępnij skompresowaną kopię.
              </li>
            </ul>

            <h2 id="privacy">Zrób to bez wysyłania pliku</h2>
            <p>
              Większość internetowych kompresorów wideo prosi cię o wysłanie klipu na ich
              serwery, czekanie w kolejce i pobranie go z powrotem. Dla dużego wideo jest to
              wolne, a oznacza to, że twój materiał &mdash; który może być osobisty lub
              poufny &mdash; leży na czyjejś maszynie. Kompresowanie
              <strong> w przeglądarce</strong> unika tego wszystkiego: wideo nigdy nie
              opuszcza twojego urządzenia, nie ma przesyłania, na które trzeba czekać, i nic nie jest nigdzie
              przechowywane. Zachowujesz zarówno szybkość, jak i prywatność.
            </p>
            <p>
              Aby zmniejszyć klip już teraz, wrzuć go do{" "}
              <Link href="/pl/video-compressor">kompresora wideo</Link>, wybierz
              rozdzielczość i docelową jakość, i pozwól mu przetworzyć go lokalnie. Zachowaj swoją
              oryginalną wersję główną, udostępnij lżejszą kopię, a pamięć twojego telefonu
              &mdash; i twoja skrzynka odbiorcza &mdash; będą ci wdzięczne.
            </p>
    </>
  );
}
