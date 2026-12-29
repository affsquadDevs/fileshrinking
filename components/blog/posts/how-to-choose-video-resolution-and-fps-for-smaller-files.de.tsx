import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "So wählen Sie Videoauflösung und Bildrate für kleinere Dateien",
  description: "Wie Auflösung und Bildrate die Videodateigröße bestimmen, welche Einstellungen Sie für Web, Messaging und Archive wählen sollten und wie sie mit Bitrate und Codecs zusammenspielen.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Video", "Anleitung", "Komprimierung"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Wenn eine Videodatei zu groß ist, greifen die meisten Menschen sofort zum
              Bitraten-Regler &mdash; und die Bitrate ist tatsächlich wichtig. Aber zwei
              Einstellungen davor entscheiden stillschweigend darüber, wie viel Arbeit
              diese Bitrate zu leisten hat: die
              <strong> Auflösung</strong> (wie viele Pixel pro Bild) und die
              <strong> Bildrate</strong> (wie viele Bilder pro Sekunde). Stellen Sie diese
              beiden für Ihren tatsächlichen Anwendungsfall richtig ein, können Sie eine
              Datei halbieren, bevor Sie irgendetwas anderes anrühren &mdash; oft ohne
              sichtbaren Verlust. Stellen Sie sie falsch ein, zahlen Sie dafür, Pixel und
              Bilder zu kodieren, die niemand jemals bemerken wird.
              So denken Sie über beides nach.
            </p>

            <h2 id="why-resolution-dominates">Warum die Auflösung der größte Hebel ist</h2>
            <p>
              Die Auflösung wird üblicherweise über ihre Höhe beschrieben &mdash; 1080p, 720p, 480p
              &mdash;, aber was die Dateigröße antreibt, ist die Gesamtzahl der Pixel,
              die mit der <em>Fläche</em> skaliert. Das hat eine überraschende Folge:
              Der Wechsel von 1080p (1920&times;1080) auf 720p (1280&times;720) entfernt nicht
              ein Drittel der Pixel, sondern deutlich mehr als die Hälfte. Ein 1080p-Bild
              enthält etwa 2,07&nbsp;Millionen Pixel; ein 720p-Bild enthält etwa
              0,92&nbsp;Millionen. Deshalb führt ein Herunterstufen um eine Auflösungsstufe so oft
              zu einem dramatischen Größenrückgang, während das Bild auf einem Handy oder in
              einem eingebetteten Webplayer immer noch sauber aussieht.
            </p>
            <p>
              Der Encoder muss jedes einzelne dieser Pixel über jedes
              Bild hinweg beschreiben, also bedeuten weniger Pixel pro Bild weniger auszugebende Bytes. Wenn Ihr
              Video in einem kleinen Fenster angesehen wird &mdash; eine Produktdemo auf einer
              Landingpage, ein Clip in einem Slack-Thread, ein Tutorial, das mit 640px Breite eingebettet ist
              &mdash;, ist eine Kodierung in 4K reine Verschwendung. Der Bildschirm des Betrachters oder der
              Player skaliert es ohnehin herunter und wirft die Details weg, für deren
              Speicherung Sie bezahlt haben.
            </p>

            <h2 id="pick-resolution">Wählen Sie eine Auflösung danach, wo es tatsächlich abgespielt wird</h2>
            <p>
              Passen Sie die Auflösung an die größte Größe an, in der das Video realistischerweise
              dargestellt wird, nicht an die Größe, in der Sie es aufgenommen haben:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; nur lohnenswert für
                die Wiedergabe auf großen Bildschirmen, Archivmaster oder Material, das Sie zuschneiden und
                neu bearbeiten werden. Für das Teilen oder das Web fast nie nötig.
              </li>
              <li>
                <strong>1080p</strong> &mdash; die sinnvolle Standardeinstellung für die meisten Online-
                Videos: scharf auf Laptops und Fernsehern, dabei noch vertretbar in der Größe.
              </li>
              <li>
                <strong>720p</strong> &mdash; hervorragend für Messaging-Apps, E-Mail,
                Bildschirmaufnahmen und alles, was in einem mittelgroßen Fenster abgespielt wird.
                Auf einem Handy oft nicht von 1080p zu unterscheiden.
              </li>
              <li>
                <strong>480p und darunter</strong> &mdash; in Ordnung für Thumbnails, schnelle
                Vorschauen oder das Einhalten einer harten Größenobergrenze, wenn nichts anderes passt.
              </li>
            </ul>
            <p>
              Eine gute Angewohnheit: Prüfen Sie vor dem Export die tatsächliche Pixelbreite des
              Containers, in dem das Video leben wird. Wenn eine Seite Ihren Clip mit 800px
              Breite anzeigt, bringt es wenig, 1920px Breite auszuliefern &mdash; 1280px (720p)
              decken Sie mit Spielraum für hochauflösende Displays ab. Wenn Sie einen Clip
              herunterstufen müssen, lässt Sie der{" "}
              <Link href="/de/video-compressor">Video-Kompressor</Link> die
              Auflösung ändern und komplett in Ihrem Browser neu kodieren, sodass Sie die
              Ausgabegröße mit dem Original vergleichen können, ohne die Datei irgendwo hochzuladen.
            </p>

            <h2 id="frame-rate">Bildrate: Flüssigkeit, die Sie vielleicht nicht brauchen</h2>
            <p>
              Die Bildrate ist der zweite Hebel und wird weithin missverstanden. Mehr
              Bilder pro Sekunde bedeuten flüssigere Bewegung, aber auch mehr zu
              kodierende Bilder &mdash; und der Zusammenhang mit der Dateigröße ist etwa
              linear. Eine Halbierung der Bildrate entfernt die Hälfte der Bilder, die der Encoder
              beschreiben muss. Die Frage ist, ob Ihr Inhalt tatsächlich von den
              zusätzlichen Bildern profitiert.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;fps</strong> &mdash; der Standardbereich für
                Talking-Head-Videos, Interviews, Tutorials und die meisten Online-Inhalte.
                24&nbsp;fps ist der Kinostandard; 30&nbsp;fps ist üblich für Web-
                und Handyaufnahmen. Beides wirkt völlig natürlich.
              </li>
              <li>
                <strong>60&nbsp;fps</strong> &mdash; wirklich nützlich für schnelle Bewegung:
                Sport, Gaming-Aufnahmen, Action-Material oder alles, was Sie verlangsamen
                wollen. Bei einer statischen Bildschirmaufnahme oder einer sprechenden Person
                verdoppelt es meist nur Ihre Dateigröße ohne wahrnehmbaren Gewinn.
              </li>
              <li>
                <strong>Unter 24&nbsp;fps</strong> &mdash; die Bewegung beginnt
                ruckelig auszusehen. In Ordnung für eine diashow-artige Bildschirmaufnahme, aber meiden Sie es bei
                allem mit echter Bewegung.
              </li>
            </ul>
            <p>
              Die praktische Regel: Wenn Ihre Quelle mit 60&nbsp;fps aufgenommen wurde, der
              Inhalt aber wenig Bewegung hat, kann eine Neukodierung mit 30&nbsp;fps einen großen
              Teil der Datei ohne nennenswerten Verlust abwerfen. Gehen Sie jedoch nicht den umgekehrten Weg
              &mdash; das Hochinterpolieren auf eine höhere Bildrate, als Sie aufgenommen haben,
              fügt Bytes hinzu, ohne echte Flüssigkeit zu schaffen.
            </p>

            <h2 id="how-they-interact">Wie Auflösung, Bildrate und Bitrate zusammenspielen</h2>
            <p>
              Diese drei Einstellungen sind nicht unabhängig. Die Bitrate ist das Budget an Bytes
              pro Sekunde, das der Encoder ausgeben darf; Auflösung und Bildrate entscheiden,
              wie viele Pixel dieses Budget abdecken muss. Wenn Sie eine hohe Auflösung
              und Bildrate beibehalten, aber die Bitrate drastisch senken, um die Datei kleiner zu erzwingen, geht dem
              Encoder das Budget aus und Sie erhalten die hässlichen Ergebnisse, die jeder
              kennt: blockige Himmel, verschmierte Bewegung und matschige Details.
            </p>
            <p>
              Die klügere Reihenfolge ist, <strong>zuerst Pixel und Bilder
              zu reduzieren</strong> und dann eine Bitrate zu wählen, die zum Verbleibenden passt. Ein 720p-
              30&nbsp;fps-Clip braucht weit weniger Bitrate, um sauber auszusehen, als ein 1080p-
              60&nbsp;fps-Clip, weil es pro Sekunde schlicht weniger Information zu bewahren gibt.
              Wenn Sie einen tieferen Blick darauf werfen möchten, wie die Bitrate mit der wahrgenommenen
              Qualität und der Dateigröße zusammenhängt, behandelt unser Erklärtext zu{" "}
              <Link href="/de/blog/what-is-bitrate-and-how-it-affects-file-size">was
              Bitrate ist und wie sie die Dateigröße beeinflusst</Link> die Kompromisse im
              Detail.
            </p>

            <h2 id="codec-note">Vergessen Sie den Codec nicht</h2>
            <p>
              Auflösung und Bildrate entscheiden, wie viel es zu komprimieren gibt; der Codec
              entscheidet, wie effizient es komprimiert wird. Ein älterer Codec wie H.264
              erzeugt bei gleicher Auflösung und Qualität eine spürbar größere Datei als ein moderner wie H.265 oder
              VP9/AV1. So können sich zwei Clips mit identischen
              720p-30&nbsp;fps-Einstellungen je nach Codec und Container erheblich in der Größe unterscheiden. Wenn Sie Container- und Codec-Entscheidungen abwägen,
              ist der Vergleich in{" "}
              <Link href="/de/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> ein guter Begleiter zu diesem Leitfaden &mdash; wählen Sie hier die richtige
              Auflösung und dort den richtigen Container.
            </p>

            <h2 id="audio-too">Ein kurzes Wort zur Tonspur</h2>
            <p>
              Es ist leicht, sich auf das Bild zu versteifen und zu vergessen, dass auch der Audiostream
              Bytes verbraucht. Für ein sprechendes Video oder eine Bildschirmaufnahme ist Mono- oder
              Stereo-Audio mit mäßiger Bitrate mehr als genug; es gibt selten einen Grund,
              Audio in Studioqualität in einem Webclip auszuliefern. Wenn Audio einen bedeutenden Anteil
              Ihrer Datei ausmacht, kann es helfen, es separat zu komprimieren &mdash; der{" "}
              <Link href="/de/audio-compressor">Audio-Kompressor</Link> ist praktisch, wenn Sie
              mit einer eigenständigen Tonspur oder einem Voiceover arbeiten.
            </p>

            <h2 id="workflow">Ein einfacher, wiederholbarer Arbeitsablauf</h2>
            <p>
              Fügen Sie alles zusammen, und das Rezept für ein kleineres Video, das immer noch gut
              aussieht, ist kurz:
            </p>
            <ul>
              <li>
                <strong>Entscheiden Sie, wo es abgespielt wird</strong> und wählen Sie die kleinste
                Auflösung, die dort noch scharf aussieht &mdash; meist 1080p oder 720p.
              </li>
              <li>
                <strong>Passen Sie die Bildrate an die Bewegung an.</strong> 24&ndash;30&nbsp;fps
                für Gespräche und Bildschirmaufnahmen, 60&nbsp;fps nur für wirklich schnelle
                Action.
              </li>
              <li>
                <strong>Stellen Sie dann die Bitrate ein</strong>, damit sie zur reduzierten Pixel- und
                Bildlast passt, und senken Sie sie, bis Sie Artefakte sehen, dann eine Stufe
                zurück.
              </li>
              <li>
                <strong>Arbeiten Sie immer von der originalen</strong> hochwertigen Datei aus, nicht von einem
                Clip, der bereits neu kodiert wurde, um das Aufstapeln von Kompressions-
                artefakten zu vermeiden.
              </li>
            </ul>
            <p>
              Jeder dieser Schritte verstärkt sich mit den anderen, weshalb sie sich
              zu so großen Einsparungen summieren. Probieren Sie es an einer echten Datei aus: Ziehen Sie einen Clip in den{" "}
              <Link href="/de/video-compressor">Video-Kompressor</Link>, stufen Sie die
              Auflösung und Bildrate herunter, damit sie dazu passen, wo es tatsächlich
              angesehen wird, und vergleichen Sie das Ergebnis. Alles läuft in Ihrem Browser, sodass das
              Video Ihr Gerät nie verlässt und Sie frei experimentieren können.
            </p>
    </>
  );
}
