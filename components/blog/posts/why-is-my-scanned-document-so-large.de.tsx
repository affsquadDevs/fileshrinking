import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Warum ist mein gescanntes Dokument so groß (und wie Sie es beheben)",
  description: "Scans blähen sich auf Dutzende Megabyte auf, weil jede Seite als hochauflösendes Bild gespeichert wird. Hier erfahren Sie, warum das passiert und wie Sie Scans verkleinern, ohne die Lesbarkeit zu verlieren.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "Anleitung", "Komprimierung"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Sie scannen einen dreiseitigen Brief und erhalten am Ende eine
              25&nbsp;MB-Datei. Sie scannen eine Quittung und sie ist irgendwie
              8&nbsp;MB groß. Dieselben Dokumente als reiner Text getippt würden
              dagegen ein paar Kilobyte wiegen. Wenn gescannte PDFs im Vergleich zu
              &bdquo;normalen&ldquo; Dokumenten immer absurd schwer wirken, bilden Sie
              sich das nicht ein &mdash; und der Grund liegt an einer einfachen
              Tatsache darüber, wie Scanner arbeiten. Dieser Artikel erklärt, was
              tatsächlich in einem Scan steckt, warum er so groß wird und wie Sie ihn
              wieder auf eine vernünftige Größe bringen, während jedes Wort lesbar
              bleibt.
            </p>

            <h2 id="scans-are-images">Ein Scan ist ein Stapel Fotografien, kein Text</h2>
            <p>
              Das Entscheidende, das Sie verstehen müssen, ist, dass ein Scanner Ihr
              Dokument nicht liest &mdash; er <strong>fotografiert</strong> es. Jede
              Seite wird zu einem vollfarbigen Rasterbild, genau wie ein Foto, und
              diese Bilder werden in einen PDF-Container verpackt. Selbst eine Seite,
              die zu 99 % aus weißem Raum mit ein paar Zeilen schwarzem Text besteht,
              wird also als Millionen einzelner Pixel gespeichert, die meisten davon
              beschreiben das leere Papier in erschöpfendem Detail.
            </p>
            <p>
              Deshalb kann ein aus einer Textverarbeitung exportiertes getipptes PDF
              winzig sein, während ein Scan <em>derselben</em> Seite riesig ist. Die
              getippte Version speichert die tatsächlichen Buchstaben als kompakten
              Text und Schriftanweisungen; der Scan speichert ein Bild der Buchstaben.
              Sobald Sie wissen, dass ein Scan eigentlich ein getarntes Fotoalbum ist,
              ergibt jede andere Ursache für Aufblähung einen Sinn.
            </p>

            <h2 id="dpi">Die DPI-Falle: Auflösung, die Sie nie sehen werden</h2>
            <p>
              Der mit Abstand größte Treiber der Scangröße ist die
              <strong>DPI</strong> &mdash; Punkte pro Zoll, die Auflösung, mit der der
              Scanner aufnimmt. Viele Scanner und Scan-Apps verwenden standardmäßig
              600&nbsp;DPI, und manche gehen noch höher. Das klingt nach etwas Gutem
              &mdash; mehr Detail! &mdash; aber es ist weitaus mehr, als Sie für ein
              Textdokument brauchen.
            </p>
            <p>
              Da die Auflösung zweidimensional ist, <strong>vervierfacht</strong> eine
              Verdopplung der DPI grob{" "}
              die Anzahl der Pixel und damit die Dateigröße. Eine mit 600&nbsp;DPI
              gescannte Seite enthält viermal so viele Daten wie dieselbe Seite mit
              300&nbsp;DPI und sechzehnmal so viele wie ein 150&nbsp;DPI-Scan. Doch
              zum Lesen von Text am Bildschirm oder zum Drucken auf einem normalen
              Bürodrucker:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> ist für die meisten Textdokumente, die am
                Bildschirm betrachtet werden, vollkommen lesbar.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> ist der Standard für gestochen scharfes
                Drucken und reicht für praktisch jedes alltägliche Dokument
                vollkommen aus, auch für solche mit Kleindruck.
              </li>
              <li>
                <strong>600&nbsp;DPI und mehr</strong> wird eigentlich nur für
                Archivarbeiten, feine Strichzeichnungen oder OCR bei sehr kleiner
                Schrift benötigt &mdash; und es kostet Sie teuer an Dateigröße.
              </li>
            </ul>
            <p>
              Für die allermeisten Scans verringert das Herabsetzen von 600 auf
              300&nbsp;DPI die Größe um etwa drei Viertel, ohne sichtbaren Unterschied,
              wenn Sie das Dokument tatsächlich lesen oder drucken.
            </p>

            <h2 id="color-mode">Farbmodus: weißes Papier in Vollfarbe scannen</h2>
            <p>
              Der zweite große Übeltäter ist die <strong>Farbtiefe</strong>. Viele
              Scanner nehmen standardmäßig alles in 24-Bit-Vollfarbe auf, was bedeutet,
              dass jedes Pixel &mdash; einschließlich des riesigen Meers aus weißem
              Hintergrund &mdash; mit drei Farbkanälen beschrieben wird. Bei einem
              Schwarz-Weiß-Brief ist das eine enorme Datenmenge, die darauf verwendet
              wird, die Tatsache festzuhalten, dass das Papier tatsächlich weiß ist.
            </p>
            <ul>
              <li>
                <strong>Schwarz-Weiß (bitonal)</strong> ist ideal für reine
                Textdokumente ohne Fotos oder farbige Elemente. Es ist dramatisch
                kleiner und hält Text scharf.
              </li>
              <li>
                <strong>Graustufen</strong> sind ein guter Mittelweg für Dokumente mit
                Schattierungen, Bleistiftmarkierungen oder leichter Handschrift, die
                Sie erhalten möchten.
              </li>
              <li>
                <strong>Vollfarbe</strong> sollte Dokumenten vorbehalten sein, bei
                denen die Farbe wirklich wichtig ist &mdash; hervorgehobene
                Abschnitte, Farbfotos oder Formulare, bei denen die Tintenfarbe von
                Bedeutung ist.
              </li>
            </ul>
            <p>
              Den Farbmodus an den Inhalt anzupassen kann einen Scan um das Mehrfache
              verkleinern, bevor Sie irgendetwas anderes anrühren.
            </p>

            <h2 id="wrong-format">Das falsche Format im Container</h2>
            <p>
              Es gibt auch eine leisere Ursache für Aufblähung: <em>wie</em> jedes
              Seitenbild innerhalb des PDFs komprimiert wird. Manche Scan-Software
              speichert Seiten als verlustfreie oder nur leicht komprimierte Bilder,
              was für ein einzelnes Foto in Ordnung ist, aber über Dutzende Seiten
              hinweg enorm verschwenderisch. Die Wahl des Encoders ist genauso wichtig
              wie die Auflösung. Das ist einer von mehreren Gründen, warum PDFs
              allgemein aufquellen &mdash; unser Begleitartikel darüber,{" "}
              <Link href="/de/blog/why-is-my-pdf-so-big">warum PDFs so groß werden</Link>,{" "}
              erläutert die anderen häufigen Übeltäter, wie duplizierte Schriften und
              eingebettete Miniaturansichten.
            </p>

            <h2 id="fix-existing">So verkleinern Sie einen bereits erstellten Scan</h2>
            <p>
              Meistens entdecken Sie das Problem, <em>nachdem</em> der Scan existiert
              &mdash; er liegt bereits mit 25&nbsp;MB auf Ihrem Laufwerk und das
              E-Mail-Formular nimmt ihn nicht an. Sie müssen nicht neu scannen. Die
              Lösung besteht darin, die Bilder innerhalb des PDFs herunterzurechnen und
              sie mit einem effizienteren Encoder neu zu komprimieren, was genau das
              ist, was ein{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link> macht. Einen
              aufgeblähten Scan durch ihn laufen zu lassen, verringert die Datei
              typischerweise um 70&ndash;90 %, weil er genau die beiden oben genannten
              Probleme angeht &mdash; übermäßige DPI und ineffiziente Bildkomprimierung
              &mdash; und dabei den Text vollkommen lesbar lässt.
            </p>
            <p>
              Da FileShrinking alles{" "}
              <strong>in Ihrem Browser</strong> verarbeitet, ist das besonders bei
              Scans wichtig: Die Dokumente, die Menschen scannen &mdash; Verträge,
              Ausweise, medizinische Formulare, Steuerpapiere &mdash; sind oft
              zutiefst persönlich, und sie verlassen nie Ihr Gerät und werden nie auf
              einen Server hochgeladen. Sie können einen gescannten Reisepass oder
              Kontoauszug verkleinern, ohne dass er überhaupt das Internet berührt.
            </p>

            <h2 id="scan-better">So scannen Sie von Anfang an kleiner</h2>
            <p>
              Wenn der Scan noch nicht existiert, verhindern ein paar Entscheidungen
              das Problem vollständig:
            </p>
            <ul>
              <li>
                <strong>Stellen Sie die Auflösung auf 300&nbsp;DPI</strong> (oder 150
                für reine Bildschirmdokumente), anstatt sie beim 600&nbsp;DPI-Standard
                zu belassen.
              </li>
              <li>
                <strong>Wählen Sie Schwarz-Weiß oder Graustufen</strong> für
                Textdokumente und sparen Sie sich Vollfarbe für Seiten auf, die sie
                wirklich brauchen.
              </li>
              <li>
                <strong>Scannen Sie direkt in PDF</strong>, anstatt jede Seite als
                separates Bild in voller Auflösung zu speichern und sie später
                zusammenzufügen.
              </li>
              <li>
                <strong>Nutzen Sie den Dokumentenscanner Ihres Handys</strong>, falls
                Sie einen haben &mdash; moderne Scan-Apps schneiden, begradigen und
                komprimieren Seiten weitaus intelligenter als viele
                Flachbett-Standardeinstellungen.
              </li>
            </ul>

            <h2 id="legibility">Macht Komprimierung meinen Scan unleserlich?</h2>
            <p>
              Das ist die Angst, die Menschen dazu bringt, 25&nbsp;MB-Dateien zu
              versenden, und sie ist größtenteils unbegründet. Der Grund ist derselbe,
              der verlustbehaftete Bildkomprimierung so gut funktionieren lässt: Sie
              entfernen Details, die das Auge und der Drucker ohnehin nie aufgelöst
              hätten. Ein von 600 auf 300&nbsp;DPI reduzierter Scan hat immer noch die
              doppelte Auflösung eines typischen Bildschirms und entspricht einem
              Standarddrucker genau. Die Einsparungen kommen davon, unsichtbaren
              Überschuss wegzuwerfen, nicht vom Verwischen Ihres Textes. Wenn Sie die
              tiefere Begründung möchten, behandelt unser Erklärtext zu{" "}
              <Link href="/de/blog/lossy-vs-lossless-compression">
                verlustbehafteter gegenüber verlustfreier Komprimierung
              </Link>{" "}
              , wohin jede davon gehört &mdash; und für reine Textscans können
              verlustfreie oder bitonale Modi jede Kante messerscharf halten.
            </p>

            <h2 id="recap">Die Kurzfassung</h2>
            <p>
              Scans sind groß, weil jede Seite als hochauflösende Fotografie
              gespeichert wird, meist mit weit mehr DPI und Farbtiefe, als der Inhalt
              benötigt. Um einen Scan zu reparieren, den Sie bereits haben, lassen Sie
              ihn durch einen{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link> laufen, um die
              Seitenbilder herunterzurechnen und neu zu kodieren &mdash; oft wird die
              Datei um 80 % verkleinert, ohne Verlust der Lesbarkeit. Um das Problem
              nächstes Mal zu vermeiden, scannen Sie mit 300&nbsp;DPI in Schwarz-Weiß
              oder Graustufen für Textdokumente. So oder so bleiben Ihre Seiten lesbar
              und Ihr Posteingang bleibt zufrieden.
            </p>
            <p>
              Haben Sie gerade einen übergroßen Scan? Legen Sie ihn in den{" "}
              <Link href="/de/pdf-compressor">PDF-Kompressor</Link> und sehen Sie zu,
              wie er schrumpft &mdash; vollständig in Ihrem Browser, ohne dass etwas
              hochgeladen wird und ohne dass ein Konto erforderlich ist.
            </p>
    </>
  );
}
