import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "So komprimierst du Produktfotos für Etsy und Online-Marktplätze",
  description: "Erfülle die Bildanforderungen von Etsy, eBay, Amazon und Shopify ohne unscharfe Artikel: die richtigen Abmessungen, Formate, Dateigrößenlimits und ein einfacher Vorbereitungs-Workflow.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Bilder", "Anleitung", "Komprimierung"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Wenn du online verkaufst, erfüllen deine Fotos gleich zwei Aufgaben: Sie
              müssen scharf genug aussehen, um einen Käufer zu überzeugen, und sie
              müssen die Upload-Regeln des jeweiligen Marktplatzes erfüllen, auf dem du
              inserierst. Diese beiden Ziele ziehen in entgegengesetzte Richtungen.
              Käufer wollen große, zoombare, detailreiche Bilder; die Plattform will
              Dateien, die klein genug sind, um sie Millionen von Käufern schnell
              auszuliefern. Die gute Nachricht ist, dass du mit ein wenig Vorbereitung
              bequem beides haben kannst &mdash; scharfe Artikel, die ohne Fehler
              hochgeladen werden und auf dem Smartphone schnell laden. Dieser Leitfaden
              führt dich durch die echten Anforderungen und einen wiederholbaren
              Workflow.
            </p>

            <h2 id="why-marketplaces-are-picky">Warum Marktplätze bei Bildern wählerisch sind</h2>
            <p>
              Jeder große Marktplatz verarbeitet die hochgeladenen Bilder erneut. Wenn
              du ein Foto zu Etsy oder Amazon hinzufügst, erzeugt die Plattform aus
              deinem Original ihren eigenen Satz an skalierten Thumbnails, Zoom-
              Ausschnitten und Mobilvarianten. Das bedeutet zweierlei. Erstens gibt es
              eine <strong>Mindestgröße</strong>, die du erreichen musst, damit ihre
              Zoom-Funktion genug Pixel zum Arbeiten hat. Zweitens gibt es eine
              <strong>maximale</strong> Dateigröße und -abmessung, damit ihre Pipeline
              sich nicht durch unnötig riesige Uploads quälen muss. Schicke eine zu
              kleine Datei und der Zoom wirkt weich; schicke eine riesige und du
              bekommst eine Ablehnung oder einen quälend langsamen Upload bei schwacher
              Verbindung.
            </p>
            <p>
              Der ideale Kompromiss ist eine Datei, deren Abmessungen groß genug für
              den Zoom sind, die aber effizient komprimiert ist, sodass die Byte-Anzahl
              überschaubar bleibt. Genau diese Lücke füllt ein guter
              Vorbereitungsschritt.
            </p>

            <h2 id="the-numbers">Die Zahlen, auf die es wirklich ankommt</h2>
            <p>
              Anforderungen ändern sich im Laufe der Zeit und unterscheiden sich je
              nach Plattform, also prüfe sie immer anhand der aktuellen Dokumentation.
              Als praktische Zielwerte, die auf den großen Marktplätzen im Jahr 2026
              funktionieren:
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> empfiehlt eine kürzeste Seite von rund
                2000&nbsp;Pixel, mit Dateien von bis zu etwa 20&nbsp;MB. In der Praxis
                reicht eine längste Kante von 2000&ndash;3000&nbsp;Pixel völlig aus.
              </li>
              <li>
                <strong>eBay</strong> verlangt Fotos mit mindestens 500&nbsp;Pixel an
                der längsten Seite, belohnt größere Bilder aber mit einer Zoom-
                Funktion; ziele auf 1600&nbsp;Pixel oder mehr.
              </li>
              <li>
                <strong>Amazon</strong> erfordert eine längste Seite von mindestens
                1000&nbsp;Pixel, um den Zoom zu aktivieren, und empfiehlt für das
                Hauptbild rund 1600&nbsp;Pixel oder mehr.
              </li>
              <li>
                <strong>Shopify</strong> und die meisten eigenständigen Shops sind
                flexibel, aber aus Gründen der Geschwindigkeit willst du selten mehr
                als etwa 2048&nbsp;Pixel ausliefern.
              </li>
            </ul>
            <p>
              Beachte das Muster: <strong>eine längste Kante von rund 2000&nbsp;Pixel
              erfüllt im Grunde die Zoom-Anforderung jeder Plattform</strong> und hält
              die Datei dabei vernünftig klein. Diese eine Abmessung ist der Ankerpunkt
              für den gesamten Workflow.
            </p>

            <h2 id="pick-a-format">Wähle das richtige Format für Produktfotos</h2>
            <p>
              Die meisten Marktplätze akzeptieren JPEG und PNG, und manche akzeptieren
              inzwischen WebP. Für die allermeiste Produktfotografie ist
              <strong>JPEG die richtige Wahl</strong>: Es wird universell unterstützt,
              bewältigt die weichen Töne und Texturen echter Objekte gut und
              komprimiert auf einen Bruchteil der Größe einer PNG. Reserviere
              <strong>PNG</strong> für die Fälle, in denen es wirklich hilft &mdash;
              Grafiken mit Text, einfarbige Etiketten oder Bilder, die einen
              transparenten Hintergrund brauchen (manche Plattformen verlangen für das
              Hauptbild ohnehin einen reinweißen Hintergrund, in welchem Fall
              Transparenz hinfällig ist).
            </p>
            <p>
              Wenn dein Shop selbst gehostet ist und du steuerst, wie Bilder
              ausgeliefert werden, kann WebP weitere 25&ndash;35&nbsp;% der Dateigröße
              einsparen, ohne sichtbaren Unterschied. Siehe unseren{" "}
              <Link href="/de/blog/jpeg-vs-png-vs-webp-vs-avif">Formatvergleich</Link>{" "}
              für eine tiefere Aufschlüsselung, wann welches Format gewinnt. Aber wenn
              du direkt zu einem Marktplatz hochlädst, bleib bei JPEG, sofern dessen
              Dokumentation nicht ausdrücklich etwas anderes empfiehlt.
            </p>

            <h2 id="the-workflow">Ein einfacher Vier-Schritte-Vorbereitungs-Workflow</h2>
            <p>
              Hier ist eine Routine, die du bei jedem Produktfoto durchführen kannst,
              bevor es online geht. Sie dauert weniger als eine Minute, sobald du sie
              ein paarmal gemacht hast, und liefert konsistente, schnell ladende
              Artikel.
            </p>
            <h3 id="step-crop">1. Auf eine einheitliche Form zuschneiden</h3>
            <p>
              Entscheide dich für ein Seitenverhältnis &mdash; quadratisch (1:1) ist
              die sicherste Standardwahl, weil es Raster-Thumbnails auf fast jeder
              Plattform sauber ausfüllt &mdash; und schneide alle deine Fotos passend
              zu. Einheitliche Bildausschnitte lassen einen Shop professionell wirken
              und verhindern, dass die Plattform unschöne Letterbox-Balken hinzufügt.
            </p>
            <h3 id="step-resize">2. Längste Kante auf ~2000&nbsp;px verkleinern</h3>
            <p>
              Das ist der größte einzelne Hebel für die Dateigröße. Eine moderne Kamera
              oder ein Smartphone nimmt mit 4000&nbsp;Pixel oder mehr auf, und die
              Dateigröße skaliert mit der <em>Fläche</em> des Bildes &mdash; die
              Abmessungen zu halbieren senkt die Byte-Anzahl also auf etwa ein Viertel.
              Reduziere die längste Kante mit dem{" "}
              <Link href="/de/image-resizer">Bildgrößen-Tool</Link> auf etwa
              2000&nbsp;Pixel und du verlierst nichts, was ein Käufer jemals sehen
              wird, denn die Plattform hätte es ohnehin herunterskaliert.
            </p>
            <h3 id="step-compress">3. Mit Qualität 80&ndash;85 komprimieren</h3>
            <p>
              Produktfotos müssen dem Zoom standhalten, also übertreibe es nicht mit
              der Komprimierung. Exportiere mit <strong>Qualität 80 bis 85</strong>
              &mdash; hoch genug, um Stofftextur, Metallglanz und feine Kanten sauber zu
              halten, niedrig genug, um den Großteil des Gewichts abzuwerfen. Jage die
              Datei durch den{" "}
              <Link href="/de/image-compressor">Bildkompressor</Link>, prüfe das
              Ergebnis in voller Größe und senke die Qualität nur weiter, wenn du
              immer noch eine kleinere Datei brauchst.
            </p>
            <h3 id="step-check">4. Endgröße und Metadaten prüfen</h3>
            <p>
              Nach Verkleinern plus Komprimieren landet ein 2000-Pixel-Produkt-JPEG
              typischerweise irgendwo zwischen 300&nbsp;KB und 1&nbsp;MB &mdash;
              bequem unter jedem Marktplatz-Limit. Das ist auch klein genug, um
              zuverlässig vom Smartphone über mobile Daten hochzuladen, was wichtig
              ist, wenn du unterwegs inserierst.
            </p>

            <h2 id="batch-it">Arbeite im Stapel, wenn du einen ganzen Artikel vorbereitest</h2>
            <p>
              Die meisten Artikel brauchen fünf bis zehn Fotos, und ein Shop kann
              Dutzende Artikel haben. Sie einzeln zu bearbeiten ist mühsam. Der Trick
              ist, dieselben Verkleinerungs- und Komprimierungseinstellungen auf den
              gesamten Stapel auf einmal anzuwenden, sodass jedes Bild in denselben
              Abmessungen und derselben Qualität herauskommt. Unser{" "}
              <Link href="/de/blog/how-to-batch-compress-many-images-at-once">Leitfaden
              zum Stapelkomprimieren von Bildern</Link> behandelt, wie du das effizient
              erledigst, ohne irgendetwas hochzuladen &mdash; nützlich, wenn du vor
              einem Sale einen ganzen Katalog auffrischst.
            </p>

            <h2 id="mistakes">Häufige Fehler, die Artikeln schaden</h2>
            <ul>
              <li>
                <strong>Direkt von der Kamera hochladen.</strong> Ein rohes 8&nbsp;MB
                großes Smartphone-Foto lädt langsam hoch, schlägt manchmal fehl und
                wird von der Plattform ohnehin neu komprimiert &mdash; du verlierst
                also <em>zweimal</em> Qualität.
              </li>
              <li>
                <strong>Überkomprimieren, um eine winzige Größe zu erreichen.</strong>
                Beim Zoom prüfen Käufer Nähte, Körnung und Verarbeitung. Qualität 60
                spart ein wenig, führt aber blockige Artefakte ein, die einen Artikel
                billig aussehen lassen.
              </li>
              <li>
                <strong>Formate und Formen mischen.</strong> Ein Raster aus nicht
                zusammenpassenden Seitenverhältnissen und zufälligen Hintergründen
                wirkt amateurhaft. Wähle einen Zuschnitt und einen Hintergrundstil und
                bleib dabei.
              </li>
              <li>
                <strong>Ein bereits komprimiertes Bild erneut speichern.</strong> Ein
                JPEG wiederholt zu bearbeiten und neu zu exportieren stapelt
                Generationsverluste. Beginne immer mit deinem Original in höchster
                Qualität und komprimiere einmal.
              </li>
            </ul>

            <h2 id="privacy">Ein Hinweis zum Datenschutz</h2>
            <p>
              Produktfotos tragen oft eingebettete Metadaten &mdash; GPS-Koordinaten
              davon, wo die Aufnahme gemacht wurde (manchmal dein Heimstudio),
              Kamera-Seriennummern und Zeitstempel. Normalerweise willst du das nicht
              an einen öffentlichen Artikel angehängt haben. Das Komprimieren und
              erneute Exportieren eines Bildes entfernt als Nebeneffekt typischerweise
              die meisten dieser Metadaten, was ein stiller Bonus ist. Und weil jedes
              Tool auf FileShrinking vollständig in deinem Browser läuft, werden deine
              Fotos während der Vorbereitung nie auf einen Server hochgeladen &mdash;
              sie verlassen dein Gerät erst, wenn <em>du</em> dich entscheidest, sie zu
              veröffentlichen.
            </p>

            <h2 id="recap">Die kurze Zusammenfassung</h2>
            <p>
              Für saubere, schnelle, richtlinienkonforme Marktplatz-Artikel: Schneide
              auf eine einheitliche Form zu, verkleinere die längste Kante auf rund
              2000&nbsp;Pixel, exportiere als JPEG mit Qualität 80&ndash;85 und
              bestätige, dass die Datei unter dem Limit der Plattform landet. Arbeite
              von deinem Original aus, bearbeite den gesamten Artikel im Stapel und
              behalte die Master, damit du erneut exportieren kannst, falls eine
              Plattform ihre Regeln ändert. Probiere den Workflow jetzt mit dem{" "}
              <Link href="/de/image-resizer">Bildgrößen-Tool</Link> und dem{" "}
              <Link href="/de/image-compressor">Bildkompressor</Link> aus &mdash; keine
              Uploads, keine Konten und nichts verlässt dein Gerät.
            </p>
    </>
  );
}
