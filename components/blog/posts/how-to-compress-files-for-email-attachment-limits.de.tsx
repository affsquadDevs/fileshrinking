import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-files-for-email-attachment-limits",
  title: "Wie man Dateien komprimiert, damit sie die Anhang-Grenzen von E-Mails einhalten",
  description: "Die Anhang-Grenzen von Gmail, Outlook und iCloud erklärt, warum deine Datei wirklich zu groß ist, und wie du PDFs, Fotos und Videos verkleinerst, damit sie unter das Limit passen.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  authorId: "team",
  tags: ["Anleitung", "Kompression", "PDF"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Wenige Fehler sind so still frustrierend, wie auf Senden zu klicken und zu
              sehen, wie deine E-Mail mit &bdquo;Anhang zu groß&ldquo; zurückkommt. Du
              hast sie komprimiert, denkst du &mdash; oder dir war nicht klar, dass du
              das musstest. E-Mail wurde nie dafür entworfen, große Dateien zu
              bewegen, und jeder Anbieter erzwingt eine Größenobergrenze. Die gute
              Nachricht ist, dass fast jeder Anhang mit ein paar Minuten Arbeit
              passend gemacht werden kann. Diese Anleitung behandelt die tatsächlichen
              Grenzen, warum deine Datei größer ist als erwartet und wie du jeden
              gängigen Typ verkleinerst, damit er unter die Grenze rutscht.
            </p>

            <h2 id="the-limits">Wie die tatsächlichen Anhang-Grenzen aussehen</h2>
            <p>
              Die Zahl, die du unterbieten musst, hängt von deinem Anbieter ab, und es
              gibt einen wichtigen Haken: Das Limit gilt für die <em>kodierte</em>
              Nachricht, nicht für die Rohdatei. E-Mail-Anhänge werden in eine Text-
              Kodierung namens Base64 verpackt, die Binärdaten um etwa
              <strong>33%</strong> aufbläht. Ein &bdquo;25&nbsp;MB&ldquo;-Limit bedeutet
              also in Wirklichkeit, dass deine Datei vor der Kodierung etwa
              <strong>18&ndash;20&nbsp;MB</strong> groß sein muss, um sicher zu sein.
            </p>
            <ul>
              <li>
                <strong>Gmail</strong> &mdash; 25&nbsp;MB pro Nachricht. Hänge etwas
                Größeres an und es bietet automatisch stattdessen einen Google-Drive-
                Link an.
              </li>
              <li>
                <strong>Outlook / Microsoft 365</strong> &mdash; 20&nbsp;MB für
                Outlook.com, oft 25&nbsp;MB für Microsoft 365, wobei Organisationen
                ihre eigenen niedrigeren Grenzen festlegen können.
              </li>
              <li>
                <strong>iCloud Mail</strong> &mdash; 20&nbsp;MB, wobei Mail Drop bei
                größeren Dateien über einen iCloud-Link einspringt.
              </li>
              <li>
                <strong>Yahoo</strong> &mdash; 25&nbsp;MB pro Nachricht.
              </li>
            </ul>
            <p>
              Genauso wichtig: Der Server des Empfängers hat ebenfalls sein eigenes
              Limit, und das <strong>kleinere der beiden</strong> gewinnt. Ein
              Firmen-Mailserver könnte alles über 10&nbsp;MB ablehnen, egal was dein
              Anbieter erlaubt. Im Zweifel hält dich das Ziel von unter 10&nbsp;MB fast
              überall sicher.
            </p>

            <h2 id="why-too-big">Warum deine Datei größer ist, als du denkst</h2>
            <p>
              Bevor du irgendetwas verkleinerst, hilft es zu wissen, woher das Gewicht
              kommt, denn die Lösung ist jedes Mal eine andere:
            </p>
            <ul>
              <li>
                <strong>PDFs</strong> sind meist durch hochauflösende Bilder aufgebläht,
                die darin eingebettet sind &mdash; besonders gescannte Dokumente, bei
                denen jede Seite ein vollständiges Foto ist. Unsere Aufschlüsselung,{" "}
                <Link href="/de/blog/why-is-my-pdf-so-big">warum PDFs so groß werden</Link>,{" "}
                geht hier tiefer.
              </li>
              <li>
                <strong>Fotos</strong> von einem modernen Handy sind über 4000 Pixel
                breit und mehrere Megabyte groß; hänge eine Handvoll an und du sprengst
                das Limit sofort.
              </li>
              <li>
                <strong>Video</strong> ist der schlimmste Übeltäter. Eine Minute
                Handyvideo kann 100&nbsp;MB oder mehr sein, weit jenseits jeder E-Mail-
                Grenze. Siehe{" "}
                <Link href="/de/blog/why-is-my-phone-video-so-large">warum Handyvideo so
                groß ist</Link>{" "}
                für die Gründe.
              </li>
            </ul>
            <p>
              Zu wissen, mit welchem davon du es zu tun hast, sagt dir, welche
              Stellschraube du ziehen musst. Nehmen wir sie uns eine nach der anderen vor.
            </p>

            <h2 id="pdfs">PDFs für E-Mail verkleinern</h2>
            <p>
              Bei den meisten PDFs wird die Größe von Bildern dominiert, sodass deren
              Kompression der schnellste Weg unter die Grenze ist. Ein überwiegend
              textbasiertes Dokument bewegt sich kaum &mdash; Text ist bereits winzig
              &mdash; aber ein gescannter Vertrag oder ein bildlastiger Bericht kann
              oft um die Hälfte oder mehr schrumpfen.
            </p>
            <p>
              Schicke die Datei durch den{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link>, der die eingebetteten
              Bilder herunterrechnet und neu kodiert, während Text und Layout intakt
              bleiben. Bei gescannten Dokumenten reicht ein Absenken der Bildauflösung
              auf etwa 150&nbsp;DPI für das Lesen am Bildschirm und für E-Mail völlig aus
              und senkt die Größe drastisch. Wenn dein PDF ein Stapel Fotos ist, deckt
              die ausführlichere Anleitung in{" "}
              <Link href="/de/blog/how-to-reduce-pdf-file-size-for-email-attachments">wie
              man die PDF-Dateigröße für E-Mail-Anhänge reduziert</Link>{" "}
              die Einzelheiten ab. Überlege auch, ob du das ganze Dokument brauchst
              &mdash; nur die relevanten Seiten zu senden ist die einfachste Reduktion
              überhaupt.
            </p>

            <h2 id="photos">Fotos für E-Mail verkleinern</h2>
            <p>
              Fotos sind der leichteste Gewinn, weil sie fast immer weit größer sind,
              als der Empfänger sie je ansehen wird. Zwei Schritte decken nahezu jeden
              Fall ab:
            </p>
            <ul>
              <li>
                <strong>Ändere die Abmessungen.</strong> Niemand liest einen E-Mail-
                Anhang mit 4000 Pixeln. Die längste Kante auf
                1600&ndash;2000 Pixel zu verkleinern hält es auf jedem Bildschirm scharf
                und reduziert die Datei auf einen Bruchteil des Originals.
              </li>
              <li>
                <strong>Exportiere neu mit Qualität 75&ndash;85.</strong> In diesem
                Bereich sieht das Bild für das Auge identisch aus, verliert aber den
                Großteil seines Gewichts.
              </li>
            </ul>
            <p>
              Der <Link href="/de/image-compressor">Bild-Kompressor</Link> erledigt beides
              auf einmal, und weil er in deinem Browser läuft, kannst du Einstellungen
              sofort vergleichen. Wenn du viele Fotos anhängst, komprimiere sie nicht
              einzeln &mdash; unsere Anleitung zum{" "}
              <Link href="/de/blog/how-to-batch-compress-many-images-at-once">Stapel-
              Komprimieren vieler Bilder</Link>{" "}
              zeigt, wie du einen ganzen Ordner auf einmal verarbeitest. Und wenn die
              schiere Anzahl das Problem ist, hält das Zusammenpacken der komprimierten
              Bilder in ein einziges Archiv die Nachricht ordentlich, auch wenn es
              bereits komprimierte JPEGs nicht viel weiter verkleinert.
            </p>

            <h2 id="video">Video für E-Mail verkleinern</h2>
            <p>
              Video ist der eine Typ, der oft nicht passt, egal wie stark du
              komprimierst &mdash; und das ist gut, vorab zu wissen. Ein kurzer Clip
              lässt sich unter die Grenze quetschen; ein mehrminütiger meist nicht, ohne
              ihn zu zerstören.
            </p>
            <p>
              Für Clips, die du verkleinern <em>kannst</em>, sind die größten
              Stellschrauben Auflösung und Bitrate. Einen 4K- oder 1080p-Clip auf
              <strong>720p</strong> abzusenken und die Bitrate zu reduzieren kann die
              Größe um 80% oder mehr senken, was oft genug ist, damit ein 30-Sekunden-
              Clip passt. Der{" "}
              <Link href="/de/video-compressor">Video-Kompressor</Link> erledigt das im
              Browser, und{" "}
              <Link href="/de/blog/what-is-bitrate-and-how-it-affects-file-size">unser
              Erklärstück zur Bitrate</Link>{" "}
              erklärt genau, warum das funktioniert. Für alles Längere akzeptiere die
              Realität und sende stattdessen einen Link &mdash; was der nächste
              Abschnitt ist.
            </p>

            <h2 id="when-not-to-attach">Wann man stattdessen einen Link sendet</h2>
            <p>
              Manchmal ist die richtige Entscheidung, die Datei gar nicht anzuhängen.
              Wenn dein komprimiertes Ergebnis noch über der Grenze liegt oder du ein
              großes Video oder einen großen Stapel Dateien sendest, ist ein geteilter
              Link sauberer und zuverlässiger:
            </p>
            <ul>
              <li>
                <strong>Cloud-Speicher-Links</strong> &mdash; Google Drive, OneDrive,
                Dropbox oder iCloud lassen dich eine Datei beliebiger Größe teilen und
                den Empfänger bei Bedarf herunterladen. Gmail und iCloud machen das
                automatisch, wenn du die Grenze überschreitest.
              </li>
              <li>
                <strong>Es übersteht das Weiterleiten.</strong> Ein 20&nbsp;MB-Anhang,
                an fünf Personen weitergeleitet, wird zu 100&nbsp;MB
                Postfachspeicher; ein Link bleibt ein Link.
              </li>
              <li>
                <strong>Du behältst die Kontrolle.</strong> Du kannst den Zugriff
                widerrufen, die Datei aktualisieren oder sehen, dass sie
                heruntergeladen wurde &mdash; nichts davon erlaubt ein Anhang.
              </li>
            </ul>
            <p>
              Eine sinnvolle Faustregel: Komprimiere und hänge alles an, was bequem
              unter 10&nbsp;MB passt, und teile einen Link für alles Größere.
            </p>

            <h2 id="privacy">Eine Anmerkung zum Datenschutz</h2>
            <p>
              Viele &bdquo;kostenlose Online-Kompressor&ldquo;-Seiten laden deine Datei
              auf ihre Server hoch, um die Arbeit zu erledigen &mdash; was bedeutet, dass
              dein Vertrag, dein medizinischer Scan oder dein Familienvideo über den
              Computer eines Fremden läuft. Jedes Werkzeug auf FileShrinking läuft
              <strong>vollständig in deinem Browser</strong>, sodass die Datei, die du
              per E-Mail versenden willst, nie dein Gerät verlässt. Wenn dich
              interessiert, wie das möglich ist, erklärt unser Beitrag dazu,{" "}
              <Link href="/de/blog/is-it-safe-to-compress-files-online">ob es sicher ist,
              Dateien online zu komprimieren</Link>,{" "}
              den Unterschied.
            </p>

            <h2 id="recap">Alles zusammengenommen</h2>
            <p>
              E-Mail-Grenzen sind real, aber selten eine Sackgasse. Denk daran, dass die
              Base64-Kodierung etwa ein Drittel hinzufügt, also ziele auf ein paar
              Megabyte unter der angegebenen Grenze &mdash; und auf unter 10&nbsp;MB, um
              für jeden Empfänger sicher zu sein. Komprimiere auf die richtige Art für
              den Dateityp: quetsche die eingebetteten Bilder in PDFs, verkleinere und
              exportiere Fotos neu, und senke die Auflösung von kurzen Videos. Wenn das
              Ergebnis trotzdem nicht passt, sende stattdessen einen Cloud-Link.
              Verkleinere es in deinem Browser mit den{" "}
              <Link href="/de/pdf-compressor">PDF-</Link>,{" "}
              <Link href="/de/image-compressor">Bild-</Link> und{" "}
              <Link href="/de/video-compressor">Video-</Link>Kompressoren &mdash; keine
              Uploads, keine Konten, und nichts verlässt dein Gerät.
            </p>
    </>
  );
}
