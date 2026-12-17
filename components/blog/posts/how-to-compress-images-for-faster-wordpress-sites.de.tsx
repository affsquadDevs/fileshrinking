import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-wordpress-sites",
  title: "Bilder komprimieren für eine schnellere WordPress-Website",
  description: "Bilder sind die häufigste Ursache für langsame WordPress-Seiten. So verkleinern, komprimieren und liefern Sie die richtigen Formate, damit Ihre Website schnell lädt.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  authorId: "team",
  tags: ["Bilder", "Web-Performance", "Anleitung"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Wenn sich Ihre WordPress-Website träge anfühlt, besteht eine sehr gute
              Chance, dass Ihre Bilder daran schuld sind. Auf einer typischen
              WordPress-Seite verursachen Bilder mehr übertragene Bytes als alles andere
              zusammen &mdash; Theme-Code, Plugins, Schriften und Tracking-Skripte
              eingeschlossen. Die gute Nachricht ist, dass dies auch das am leichtesten
              zu behebende Problem ist, und der Großteil der Arbeit passiert{" "}
              <strong>bevor</strong> ein Bild überhaupt Ihre Mediathek erreicht. Dieser
              Leitfaden führt Sie durch einen praktischen, ehrlichen Workflow, um Bilder
              leicht zu halten, ohne ihr Aussehen zu ruinieren.
            </p>

            <h2 id="why-wordpress-images-get-heavy">Warum WordPress-Bilder so schwer werden</h2>
            <p>
              WordPress macht es gefährlich einfach, ein Foto direkt von Ihrem Handy
              oder Ihrer Kamera hochzuladen. Diese Dateien sind riesig &mdash; oft
              4000&nbsp;Pixel breit und jeweils mehrere Megabyte groß &mdash; weil sie
              für den Druck und die Bearbeitung gebaut sind, nicht für einen Browser.
              WordPress erzeugt zwar automatisch kleinere &bdquo;Thumbnail&ldquo;-Größen,
              aber einige Dinge laufen trotzdem schief:
            </p>
            <ul>
              <li>
                <strong>Das Original wird behalten und oft ausgeliefert.</strong> Themes
                und Page-Builder verweisen häufig auf die Datei in voller Größe für
                Hero-Bilder und Galerien, sodass dieses riesige Original trotzdem an die
                Besucher ausgeliefert wird.
              </li>
              <li>
                <strong>Automatisch erzeugte Größen werden nicht aggressiv komprimiert.</strong>{" "}
                WordPress kodiert JPEGs standardmäßig mit mittelmäßiger Qualität neu, was
                ein Kompromiss und kein Optimum ist.
              </li>
              <li>
                <strong>Jeder Upload vervielfacht sich.</strong> Ein einziges Foto kann
                fünf oder sechs abgeleitete Dateien erzeugen, sodass das Hochladen
                unkomprimierter Originale auch Ihren Speicher und Ihre Backups aufbläht.
              </li>
            </ul>
            <p>
              Die Lösung besteht darin, die Komprimierung als einen Schritt zu
              behandeln, für den Sie selbst verantwortlich sind, und nicht als etwas,
              das Sie von der Plattform erhoffen.
            </p>

            <h2 id="resize-before-upload">Vor dem Hochladen verkleinern &mdash; der größte Gewinn</h2>
            <p>
              Das Wirksamste, was Sie tun können, ist,{" "}
              <strong>Bilder auf die Abmessungen zu verkleinern, in denen sie
              tatsächlich angezeigt werden</strong>, bevor Sie sie hochladen. Die
              meisten Inhaltsbereiche in einem WordPress-Theme sind zwischen 700 und
              1200&nbsp;Pixeln breit. Hero-Bilder in voller Breite benötigen selbst auf
              großen Bildschirmen selten mehr als etwa 2000&nbsp;Pixel. Ein Original mit
              4000&nbsp;Pixeln trägt daher zwei- bis viermal mehr Pixel, als je ein
              Besucher zu sehen bekommt.
            </p>
            <p>
              Da das Dateigewicht mit der <em>Fläche</em> eines Bildes skaliert,
              reduziert das Halbieren von Breite und Höhe die Pixelzahl &mdash; und
              damit ungefähr auch die Dateigröße &mdash; auf ein Viertel. Die längste
              Kante auf das zu setzen, was Ihr Layout benötigt, verkleinert eine Datei
              meist stärker als jeder Qualitätsregler, und zwar ohne sichtbaren Verlust
              bei der Anzeigegröße. Schicken Sie Ihre Fotos zuerst durch den{" "}
              <Link href="/de/image-resizer">Bild-Resizer</Link>, und der Rest der
              Verarbeitungskette wird einfacher.
            </p>

            <h2 id="compress-to-the-right-quality">Auf ein sinnvolles Qualitätsniveau komprimieren</h2>
            <p>
              Komprimieren Sie nach dem Verkleinern jedes Bild, anstatt es in voller
              Qualität hochzuladen. Für fotografische Inhalte entfernt eine
              Qualitätseinstellung von etwa{" "}
              <strong>70 bis 85</strong> den Großteil des Dateigewichts, während
              Hauttöne, Farbverläufe und Kanten sauber bleiben. Der Sprung von Qualität
              100 auf 85 wirft oft die Hälfte der Bytes ab, ohne dass Sie bei normaler
              Betrachtungsgröße einen Unterschied erkennen, während das Absenken unter
              etwa 60 beginnt, sichtbare, klotzige Artefakte einzuführen.
            </p>
            <p>
              Da der{" "}
              <Link href="/de/image-compressor">Bild-Kompressor</Link> vollständig in
              Ihrem Browser läuft, können Sie ein Foto mit mehreren Einstellungen
              exportieren und sie nebeneinander vergleichen, bevor etwas Ihre Website
              berührt. Für einen tieferen Blick auf die Wahl der Qualitätsstufen und das
              Vermeiden von Überkomprimierung behandelt unser Leitfaden dazu, wie man{" "}
              <Link href="/de/blog/compress-images-without-losing-quality">
                Bilder ohne Qualitätsverlust komprimiert
              </Link>{" "}
              die Kompromisse im Detail.
            </p>

            <h2 id="use-modern-formats">Moderne Formate wie WebP ausliefern</h2>
            <p>
              Die Formatwahl verändert die Rechnung komplett.{" "}
              <strong>WebP</strong> erzeugt bei gleicher visueller Qualität
              typischerweise Dateien, die 25&ndash;35&nbsp;% kleiner sind als JPEG, und
              es wird von jedem aktuellen Browser unterstützt. Für die meisten
              WordPress-Websites ist das Konvertieren von Fotos in WebP vor dem Upload
              &mdash; oder ein Plugin, das WebP-Versionen ausliefert &mdash; einer der
              saubersten verfügbaren Performance-Gewinne.
            </p>
            <ul>
              <li>
                <strong>Fotografien:</strong> JPEG funktioniert, aber{" "}
                <Link href="/de/compress-webp">WebP</Link> ist bei gleicher Qualität
                kleiner.
              </li>
              <li>
                <strong>Logos, Icons und Screenshots mit scharfem Text:</strong>
                behalten Sie diese als PNG, damit die Kanten scharf bleiben, oder nutzen
                Sie SVG für Vektorlogos.
              </li>
              <li>
                <strong>Bilder, die Transparenz benötigen:</strong> PNG oder WebP, da
                JPEG keinen Alphakanal speichern kann.
              </li>
            </ul>
            <p>
              Wenn Sie die absolut kleinsten Dateien wollen und Ihr Publikum aktuelle
              Browser nutzt, geht AVIF noch weiter &mdash; oft 30&ndash;50&nbsp;%
              kleiner als JPEG. Unsere Aufschlüsselung der{" "}
              <Link href="/de/blog/best-image-formats-for-the-web-2026">
                besten Bildformate fürs Web
              </Link>{" "}
              erklärt, wann jedes einzelne die richtige Wahl ist.
            </p>

            <h2 id="plugins-vs-manual">Plugins versus Selbermachen</h2>
            <p>
              WordPress hat ein ganzes Ökosystem an Plugins zur Bildoptimierung, und sie
              können wirklich nützlich sein &mdash; aber es hilft zu verstehen, was sie
              tatsächlich tun und wo die Kompromisse liegen.
            </p>
            <ul>
              <li>
                <strong>Cloud-basierte Optimierer</strong> laden jedes Bild zu einem
                externen Dienst hoch, komprimieren es dort und schicken es zurück. Sie
                funktionieren gut, bedeuten aber, dass Ihre Bilder Ihren Server
                verlassen, oft mit monatlichen Limits oder Kosten, sobald Sie ein
                kostenloses Kontingent überschreiten.
              </li>
              <li>
                <strong>Lokale Optimierer</strong> komprimieren auf Ihrem eigenen Server
                mithilfe von Bibliotheken, die mit dem Plugin gebündelt sind. Diese
                vermeiden die Datenschutz- und Kostenbedenken, können aber günstiges
                Shared Hosting belasten.
              </li>
              <li>
                <strong>Komprimierung vor dem Upload</strong> &mdash; das Verkleinern
                von Bildern, bevor sie überhaupt in die Mediathek gelangen &mdash;
                umgeht all das. Ihre Originale sind bereits klein, sodass Plugins weniger
                zu tun haben und Ihre Backups schlank bleiben.
              </li>
            </ul>
            <p>
              Ein guter Mittelweg ist, im Vorfeld mit einem Tool wie FileShrinking zu
              komprimieren und zu verkleinern, bei dem alles in Ihrem Browser passiert
              und nichts hochgeladen wird, und dann ein leichtgewichtiges Plugin die
              Formatauslieferung und das Lazy-Loading übernehmen zu lassen. So erhalten
              Sie kleine Dateien, ohne Ihre Medien an Dritte weiterzugeben.
            </p>

            <h2 id="core-web-vitals">Bilder und Core Web Vitals</h2>
            <p>
              Schnellere Bilder sind nicht nur eine Nettigkeit; sie fließen direkt in
              Googles Core Web Vitals ein, die sowohl die Nutzererfahrung als auch das
              Suchranking beeinflussen. Die Kennzahl, die am engsten mit Bildern
              verknüpft ist, ist{" "}
              <strong>Largest Contentful Paint (LCP)</strong> &mdash; auf den meisten
              Seiten ist das größte Element das Hero-Bild, sodass das Tempo, mit dem es
              eintrifft, den Wert maßgeblich bestimmt. Googles Zielwert ist ein LCP
              unter{" "}
              <strong>2,5 Sekunden</strong> für den Großteil Ihrer Besuche. Einige
              WordPress-Besonderheiten helfen hier:
            </p>
            <ul>
              <li>
                <strong>Laden Sie das Hero-Bild nicht per Lazy-Loading.</strong>
                WordPress lädt Bilder standardmäßig per Lazy-Loading, was unterhalb des
                sichtbaren Bereichs großartig ist, aber Ihr LCP-Element verzögert, wenn
                es auf das Hero-Bild angewendet wird. Markieren Sie das Hauptbild so,
                dass es sofort geladen wird.
              </li>
              <li>
                <strong>Lassen Sie WordPress Breite und Höhe festlegen.</strong> Das
                reserviert Layout-Platz und verhindert, dass die Seite beim Laden der
                Bilder springt, was Ihren Wert für Cumulative Layout Shift schützt.
              </li>
              <li>
                <strong>Reduzieren Sie zuerst die Bytes.</strong> Ein kleineres
                LCP-Bild trifft einfach früher ein &mdash; kein noch so gutes Caching
                schlägt das Senden von weniger Bytes.
              </li>
            </ul>
            <p>
              Der{" "}
              <a
                href="https://web.dev/articles/optimize-lcp"
                target="_blank"
                rel="noopener noreferrer"
              >
                web.dev-Leitfaden zur Optimierung von LCP
              </a>{" "}
              ist eine solide Referenz, wenn Sie dies richtig messen und feinjustieren
              möchten.
            </p>

            <h2 id="a-simple-workflow">Ein einfacher, wiederholbarer Workflow</h2>
            <p>
              Sie brauchen keine komplizierte Verarbeitungskette, um eine
              WordPress-Website schnell zu halten. Eine zuverlässige Routine sieht so
              aus:
            </p>
            <ul>
              <li>
                <strong>Verkleinern</strong> Sie jedes Bild so, dass seine längste Kante
                dem entspricht, was das Layout anzeigt &mdash; etwa 1200&nbsp;Pixel für
                Inhalte, bis zu etwa 2000 für Hero-Bilder in voller Breite.
              </li>
              <li>
                <strong>Konvertieren</strong> Sie Fotos in WebP (oder AVIF) und behalten
                Sie scharfe Grafiken als PNG oder SVG.
              </li>
              <li>
                <strong>Komprimieren</strong> Sie mit Qualität 70&ndash;85 und begutachten
                Sie das Ergebnis in voller Größe.
              </li>
              <li>
                <strong>Laden</strong> Sie die fertige, leichtgewichtige Datei hoch
                &mdash; und bewahren Sie Ihr hochauflösendes Original an einem sicheren
                Ort auf, damit Sie es später ohne Generationsverlust erneut exportieren
                können.
              </li>
            </ul>
            <p>
              Tun Sie dies konsequent, und Ihre Seiten laden schneller, Ihr Speicher und
              Ihre Backups schrumpfen, und Ihre Core Web Vitals verbessern sich von
              selbst. Jeden Schritt oben können Sie jetzt sofort in Ihrem Browser mit
              FileShrinking erledigen &mdash; ziehen Sie ein Foto in den{" "}
              <Link href="/de/image-compressor">Bild-Kompressor</Link>, verkleinern Sie
              es, wählen Sie ein Format und vergleichen Sie das Ergebnis. Es wird nichts
              hochgeladen, und Ihre Dateien verlassen niemals Ihr Gerät.
            </p>
    </>
  );
}
