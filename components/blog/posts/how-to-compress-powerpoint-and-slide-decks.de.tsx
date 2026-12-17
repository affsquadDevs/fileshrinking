import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-powerpoint-and-slide-decks",
  title: "Zu große PowerPoint- und Foliensätze komprimieren",
  description: "Warum PowerPoint- und Keynote-Dateien aufblähen und wie Sie sie fürs Versenden per E-Mail verkleinern, indem Sie Bilder, Medien und eingebettete Schriften zähmen.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  authorId: "team",
  tags: ["Komprimierung", "Anleitung", "Bilder"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Sie stellen eine Präsentation fertig, wollen sie per E-Mail versenden und
              werden abgewiesen: die Datei ist zu groß. Foliensätze haben die
              hinterhältige Angewohnheit, auf 50, 100 oder sogar 200&nbsp;Megabyte
              anzuschwellen &mdash; weit über die Grenzen, die die meisten
              E-Mail-Anbieter durchsetzen. Der Übeltäter sind fast nie die Folien
              selbst; es ist das, was Sie darauf gezogen haben. Dieser Leitfaden
              erklärt, warum Foliensätze so schwer werden und wie Sie einen wieder auf
              eine sinnvolle Größe verkleinern, ohne irgendetwas neu zu gestalten.
            </p>

            <h2 id="why-decks-get-big">Warum Foliensätze so groß werden</h2>
            <p>
              Eine PowerPoint-<code>.pptx</code>- oder Keynote-<code>.key</code>-Datei
              ist in Wirklichkeit ein Bündel von zusammengepackten Assets. Der
              Folientext und das Layout wiegen so gut wie nichts. Das Gewicht kommt von
              den Medien, die Sie einbetten:
            </p>
            <ul>
              <li>
                <strong>Bilder in voller Auflösung.</strong> Ziehen Sie ein Foto direkt
                von Ihrem Handy auf eine Folie, und Sie haben eine 4000&nbsp;Pixel
                große, mehrere Megabyte schwere Datei eingebettet &mdash; obwohl die
                Folie sie nur mit einem Bruchteil dieser Größe anzeigt. Zehn solcher
                Fotos, und Ihr Foliensatz ist bereits riesig.
              </li>
              <li>
                <strong>Eingebettetes Video und Audio.</strong> Ein einziger kurzer
                Clip kann alles andere in der Datei in den Schatten stellen.
                Präsentationssoftware bettet bereitwillig das originale, unkomprimierte
                Medium ein.
              </li>
              <li>
                <strong>Eingefügte Screenshots.</strong> Screenshots werden oft als
                verlustfreie PNGs eingefügt, die weit größer sind als ein komprimiertes
                JPEG desselben Bildes.
              </li>
              <li>
                <strong>Eingebettete Schriften und Überreste.</strong> Das Einbetten
                von Schriften für die Portabilität fügt Gewicht hinzu, und zugeschnittene
                Bilder behalten manchmal ihre verborgenen Originalpixel.
              </li>
            </ul>
            <p>
              Sobald Sie wissen, wo die Bytes stecken, ist das Verkleinern des
              Foliensatzes größtenteils eine Frage der Komprimierung dieser Assets
              &mdash; idealerweise bevor sie hineinkommen, oder nachträglich, wenn die
              Datei bereits existiert.
            </p>

            <h2 id="compress-images-first">Beginnen Sie mit den Bildern &mdash; sie sind meist das Problem</h2>
            <p>
              Bei der überwiegenden Mehrheit übergroßer Foliensätze sind Bilder der
              dominierende Kostenfaktor. Die beste Lösung ist, jedes Foto zu verkleinern
              und zu komprimieren,{" "}
              <strong>bevor</strong> Sie es auf eine Folie platzieren. Eine
              16:9-Folie ist bei Full HD nur etwa 1920&nbsp;Pixel breit, also gibt es
              keinen Grund, etwas Größeres als das einzubetten, und oft viel weniger für
              Bilder, die nur einen Teil einer Folie ausfüllen.
            </p>
            <p>
              Schicken Sie Ihre Fotos durch den{" "}
              <Link href="/de/image-resizer">Bild-Resizer</Link>, um die längste Kante
              auf etwa 1600&ndash;2000&nbsp;Pixel zu bringen, und dann durch den{" "}
              <Link href="/de/image-compressor">Bild-Kompressor</Link> mit einer
              Qualität von etwa 75&ndash;85. Ein Foto, das 4&nbsp;MB groß war, kann
              leicht zu 300&nbsp;KB werden, ohne einen sichtbaren Unterschied auf einem
              Beamer oder Bildschirm. Da alles in Ihrem Browser läuft, können Sie einen
              Ordner voller Bilder in Minuten vorbereiten, ohne irgendetwas
              hochzuladen.
            </p>
            <p>
              Wenn der Foliensatz bereits existiert und aufgebläht ist, enthalten sowohl
              PowerPoint als auch Keynote eine eingebaute Option &bdquo;Medien
              komprimieren&ldquo; bzw. &bdquo;Dateigröße reduzieren&ldquo;, die
              eingebettete Bilder in einem Durchgang herunterrechnet. Sie ist grob, aber
              wirkungsvoll, und ein guter erster Schritt, bevor Sie anfangen, Assets von
              Hand zu ersetzen.
            </p>

            <h2 id="screenshots-and-png">Screenshots, PNGs und Formatwahl</h2>
            <p>
              Screenshots verdienen besondere Aufmerksamkeit, weil sie oft als PNGs
              eingefügt werden, die verlustfrei und daher für fotografische Inhalte groß
              sind. Das richtige Format hängt davon ab, was das Bild tatsächlich ist:
            </p>
            <ul>
              <li>
                <strong>Fotografien und realistische Bilder:</strong> verwenden Sie
                JPEG oder WebP, die bei gleicher visueller Qualität weit kleiner sind
                als PNG.
              </li>
              <li>
                <strong>Screenshots von Text, Diagrammen und Benutzeroberflächen:</strong>
                PNG hält die scharfen Kanten klar, aber schneiden Sie eng zu und
                verkleinern Sie auf das, was die Folie zeigt, damit Sie keine
                verschwendeten Pixel speichern.
              </li>
              <li>
                <strong>Diagramme und Logos:</strong> wenn möglich, fügen Sie sie als
                Vektorformen statt als Bilder ein &mdash; Vektoren bleiben scharf und
                wiegen so gut wie nichts.
              </li>
            </ul>
            <p>
              Wenn Sie einen Foliensatz mit vielen Screenshots haben, kann das
              Konvertieren dieser PNGs in komprimierte JPEGs dort, wo der Inhalt
              fotografisch ist, überraschend viel Platz zurückgewinnen. Für einen
              vollständigeren Vergleich, wann welches Format gewinnt, ist unser
              Leitfaden zu den{" "}
              <Link href="/de/blog/best-image-formats-for-the-web-2026">
                besten Bildformaten
              </Link>{" "}
              eine nützliche Referenz, selbst für Offline-Dokumente.
            </p>

            <h2 id="handle-video">Eingebettetes Video gesondert behandeln</h2>
            <p>
              Ein einziges eingebettetes Video kann größer sein als alle anderen Assets
              in Ihrem Foliensatz zusammen, daher verdient es eine eigene Behandlung.
              Sie haben zwei grobe Möglichkeiten:
            </p>
            <ul>
              <li>
                <strong>Den Clip komprimieren und eingebettet lassen.</strong> Das
                Verkleinern der Bitrate und Auflösung eines Videos vor dem Einbetten
                kann seine Größe dramatisch reduzieren, während es auf einem Bildschirm
                weiterhin gut aussieht. Schicken Sie es zuerst durch den{" "}
                <Link href="/de/video-compressor">Video-Kompressor</Link> und fügen Sie
                dann die kleinere Datei ein.
              </li>
              <li>
                <strong>Darauf verlinken, statt es einzubetten.</strong> Wenn der
                Foliensatz von einem Rechner mit Internetzugang präsentiert wird, hält
                das Verlinken auf ein gehostetes Video die Datei winzig &mdash; obwohl
                Sie die Portabilität verlieren, falls die Verbindung ausfällt.
              </li>
            </ul>
            <p>
              In den meisten Situationen ist Komprimieren und Einbetten die sicherere
              Wahl, weil der Foliensatz in sich geschlossen bleibt. Wenn Sie verstehen
              wollen, was die Videodateigröße tatsächlich bestimmt, bevor Sie
              komprimieren, macht unser Erklärstück zu{" "}
              <Link href="/de/blog/what-is-bitrate-and-how-it-affects-file-size">
                Bitrate und Dateigröße
              </Link>{" "}
              die Kompromisse klar.
            </p>

            <h2 id="export-to-pdf">Wann ein PDF-Export die richtige Antwort ist</h2>
            <p>
              Hier ist eine ehrliche Wahrheit: Oft muss die Person, die Ihren
              Foliensatz erhält, ihn gar nicht bearbeiten &mdash; sie muss ihn nur
              lesen. In diesem Fall ist der Export als <strong>PDF</strong> häufig der
              einfachste Weg, eine kleine, universell öffenbare Datei zu erhalten. Ein
              PDF flacht Ihre Folien ab, bettet nur die benötigten Schriften ein und
              entfernt die bearbeitbare Maschinerie, die die Quelldatei aufbläht.
            </p>
            <p>
              Wenn das exportierte PDF immer noch größer ist, als Ihnen lieb wäre
              &mdash; meist wegen hochauflösender Bilder, die in die Folien eingebacken
              sind &mdash; können Sie es mit dem{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link> weiter verkleinern,
              der eingebettete Bilder herunterrechnet, ohne den Text anzutasten. Ein
              ordentliches PDF statt einer 120&nbsp;MB großen Präsentationsdatei zu
              verschicken, ist häufig der schnellste Weg an einem E-Mail-Größenlimit
              vorbei.
            </p>

            <h2 id="get-under-email-limits">Unter E-Mail-Größenlimits kommen</h2>
            <p>
              Die meisten E-Mail-Anbieter begrenzen Anhänge auf etwa
              20&ndash;25&nbsp;MB, und manche Firmen-Mailsysteme sind strenger. Wenn Ihr
              Foliensatz nach dem Komprimieren der Medien immer noch zu groß ist, helfen
              ein paar Rückfalloptionen:
            </p>
            <ul>
              <li>
                <strong>Ungenutzte Folien und verborgene Medien entfernen.</strong> Alte
                Entwürfe und weggeschnittene Bilddaten fügen still und leise Gewicht
                hinzu.
              </li>
              <li>
                <strong>Vermeiden Sie das Einbetten von Schriften, die Sie nicht
                brauchen.</strong> Betten Sie nur die Schriften ein, die der Foliensatz
                tatsächlich verwendet, nicht die gesamte Familie.
              </li>
              <li>
                <strong>Teilen Sie einen Link für wirklich große Dateien.</strong> Wenn
                ein Foliensatz mit berechtigterweise hochwertigem Video vollgepackt ist,
                ist ein geteilter Download-Link zuverlässiger als der Kampf gegen
                Anhangslimits.
              </li>
            </ul>
            <p>
              Für einen breiteren Blick darauf, wie man Dateien unter diese Schwellen
              quetscht, lesen Sie unseren Leitfaden dazu, wie man{" "}
              <Link href="/de/blog/how-to-compress-files-for-email-attachment-limits">
                Dateien für E-Mail-Anhangslimits komprimiert
              </Link>.
            </p>

            <h2 id="recap">Die Kurzfassung</h2>
            <p>
              Foliensätze sind schwer wegen der Medien in ihnen, nicht wegen der Folien.
              Verkleinern und komprimieren Sie Bilder, bevor Sie sie platzieren, halten
              Sie Screenshots im richtigen Format, komprimieren Sie eingebettetes Video
              und exportieren Sie als PDF, wenn der Empfänger es nur lesen muss. Tun Sie
              das, und ein 150&nbsp;MB großes Monster schrumpft routinemäßig auf wenige
              Megabyte ohne sichtbaren Verlust. Jedes Werkzeug, das Sie brauchen &mdash;
              der{" "}
              <Link href="/de/image-compressor">Bild-Kompressor</Link>, der{" "}
              <Link href="/de/video-compressor">Video-Kompressor</Link> und der{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link> &mdash; läuft
              vollständig in Ihrem Browser, sodass Ihre Präsentation niemals Ihr Gerät
              verlässt.
            </p>
    </>
  );
}
