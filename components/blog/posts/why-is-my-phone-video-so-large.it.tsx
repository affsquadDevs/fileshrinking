import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-phone-video-so-large",
  title: "Perché il video del mio telefono è così grande (e come ridurlo)",
  description: "Perché i video del telefono si gonfiano fino a diventare gigabyte: risoluzione, frame rate, bitrate, HDR e ProRes spiegati, più come ridurre un clip senza che appaia brutto.",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  authorId: "team",
  tags: ["Video", "Guida pratica", "Compressione"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Registri un clip di due minuti sul telefono, vai a condividerlo e scopri
              che è di <strong>900&nbsp;megabyte</strong>. Non si allega a un'
              email, blocca il tuo caricamento e non hai idea del perché un breve video
              pesi più di mille foto. La buona notizia è che la dimensione del video del
              telefono è determinata da una manciata di impostazioni molto comprensibili &mdash; e
              una volta che sai quali manopole contano, ridurre un clip senza rovinarlo è
              semplice.
            </p>

            <h2 id="four-multipliers">La dimensione del video è quattro numeri moltiplicati insieme</h2>
            <p>
              Un file video è, grosso modo, un flipbook molto veloce. La sua dimensione deriva da quanti
              pixel contiene ogni fotogramma, da quanti fotogrammi al secondo ci sono e da
              quanti bit spende il codificatore per descrivere tutto. Quattro fattori
              si moltiplicano insieme:
            </p>
            <ul>
              <li>
                <strong>Risoluzione</strong> &mdash; le dimensioni in pixel di ogni fotogramma.
                Il 4K è 3840&times;2160, che è <em>quattro volte</em> più pixel del
                1080p. Più pixel, più dati.
              </li>
              <li>
                <strong>Frame rate</strong> &mdash; fotogrammi al secondo. Passare da
                30&nbsp;fps a 60&nbsp;fps raddoppia il numero di fotogrammi che il codificatore deve
                memorizzare.
              </li>
              <li>
                <strong>Bitrate</strong> &mdash; quanti bit al secondo il codificatore
                spende effettivamente. Questa è la leva più grande in assoluto e quella che i telefoni
                spingono al massimo per mantenere il filmato impeccabile.
              </li>
              <li>
                <strong>Durata</strong> &mdash; quello ovvio. Il doppio della lunghezza significa
                il doppio della dimensione.
              </li>
            </ul>
            <p>
              Il tuo telefono imposta tutti questi valori di default verso la <em>massima qualità</em>,
              perché lo spazio di archiviazione è economico sul dispositivo e nessuno vuole rigirare un
              ricordo. Il risultato è un filmato che appare splendido ed è enormemente
              sovradimensionato per qualsiasi cosa tu voglia inviare per email o pubblicare. Se vuoi la storia
              completa sul più importante di questi numeri, la spiegazione su{" "}
              <Link href="/it/blog/what-is-bitrate-and-how-it-affects-file-size">
                cos'è il bitrate e come influisce sulla dimensione del file
              </Link>{" "}
              va più in profondità.
            </p>

            <h2 id="hdr-and-prores">HDR, 4K e ProRes: i moltiplicatori di dimensione nascosti</h2>
            <p>
              Oltre ai quattro numeri fondamentali, i telefoni recenti includono funzioni che silenziosamente
              moltiplicano ulteriormente la dimensione del file:
            </p>
            <ul>
              <li>
                <strong>4K a 60&nbsp;fps</strong> &mdash; combina alta risoluzione e
                alto frame rate e puoi facilmente raggiungere 400&nbsp;Mbps di bitrate.
                Sono circa <strong>3&nbsp;GB per dieci minuti</strong>.
              </li>
              <li>
                <strong>HDR / Dolby Vision</strong> &mdash; registrare con una gamma più
                ampia di luminosità e colore usa 10 bit per canale invece di 8,
                aggiungendo più dati per fotogramma e metadati extra in cima.
              </li>
              <li>
                <strong>ProRes</strong> &mdash; alcune modalità pro dei telefoni registrano in questo
                formato di editing leggermente compresso, che può consumare{" "}
                <strong>diversi gigabyte al minuto</strong>. È fantastico per
                il montaggio e assurdo per la condivisione.
              </li>
            </ul>
            <p>
              Niente di tutto questo è un difetto &mdash; è il tuo telefono che cattura il miglior
              filmato possibile. La discrepanza compare solo quando provi a spostare quel
              filmato in un posto con limiti reali, come il tetto di 25&nbsp;MB per un allegato
              email.
            </p>

            <h2 id="codec">Conta anche il codec: H.264 vs HEVC vs AV1</h2>
            <p>
              Lo stesso video può essere memorizzato in modo molto più efficiente a seconda del
              <strong> codec</strong> &mdash; l'algoritmo che impacchetta i fotogrammi. I
              tre che incontrerai:
            </p>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; il vecchio standard universale. Si riproduce
                ovunque, ma è il meno efficiente, quindi i file sono più grandi a
                parità di qualità.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; quello in cui la maggior parte dei telefoni moderni registra
                per impostazione predefinita. Circa <strong>40&ndash;50% più piccolo</strong> di H.264 a
                parità di qualità. È per questo che il filmato del tuo telefono, pur essendo enorme,
                è già abbastanza ben compresso.
              </li>
              <li>
                <strong>AV1</strong> &mdash; l'opzione più recente e più efficiente, ancora più
                piccola di HEVC, sempre più supportata per la riproduzione web.
              </li>
            </ul>
            <p>
              La conclusione pratica: un file registrato nel più vecchio H.264 ha molti
              sprechi che puoi recuperare semplicemente ricodificandolo in un codec moderno, spesso con
              nessuna perdita di qualità visibile. Per come differiscono i formati contenitore attorno a questi
              codec, vedi l'analisi di{" "}
              <Link href="/it/blog/mp4-vs-webm-vs-mov-vs-mkv">
                MP4 vs WebM vs MOV vs MKV
              </Link>.
            </p>

            <h2 id="what-to-change">Cosa cambiare davvero per ridurre un clip</h2>
            <p>
              Raramente hai bisogno di toccare tutti e quattro i fattori. Mira a quelli che corrispondono
              a come verrà usato il video:
            </p>
            <ul>
              <li>
                <strong>Abbassa prima il bitrate.</strong> È qui che vivono le vittorie facili.
                Il filmato del telefono è codificato con molti più bit di quanti ne servano per la
                visione casuale; ridurre il bitrate è di solito invisibile finché non lo
                spingi parecchio in là.
              </li>
              <li>
                <strong>Riduci la risoluzione per adattarla allo schermo.</strong> Se il
                video verrà guardato su un telefono o in un player web, il 1080p &mdash; o
                persino il 720p &mdash; appare bene ed è una frazione della dimensione del 4K. Nessuno
                che guarda un'app di messaggistica può vedere la differenza tra 4K e
                1080p su uno schermo da 6 pollici.
              </li>
              <li>
                <strong>Scendi da 60&nbsp;fps a 30&nbsp;fps</strong> per filmati di tipo talking-head o
                generici. Mantieni l'alto frame rate solo per genuino rallentatore
                o azione veloce.
              </li>
              <li>
                <strong>Taglia i tempi morti.</strong> Il byte più economico è quello che
                elimini &mdash; tagliare i tentennamenti all'inizio e alla fine di un clip
                rimuove peso con zero costo in qualità.
              </li>
            </ul>
            <p>
              Un clip che era di 900&nbsp;MB a 4K/60 con un bitrate impeccabile può comodamente
              diventare <strong>30&ndash;60&nbsp;MB</strong> a 1080p/30 con un bitrate
              sensato &mdash; abbastanza piccolo da condividere, e ancora perfettamente guardabile.
            </p>

            <h2 id="email-and-web">Target per email e web</h2>
            <p>
              Adatta le tue impostazioni alla destinazione:
            </p>
            <ul>
              <li>
                <strong>Gli allegati email</strong> solitamente hanno un tetto attorno ai 25&nbsp;MB.
                Punta a 1080p o 720p, un bitrate modesto, e taglia in modo aggressivo. Per una
                guida completa, la guida sulla{" "}
                <Link href="/it/blog/how-to-compress-video-for-email-and-web">
                  compressione dei video per email e web
                </Link>{" "}
                copre target concreti.
              </li>
              <li>
                <strong>Pagine web e social</strong> possono accettare di più, ma più piccolo
                significa comunque caricamento più veloce e riproduzione più fluida su connessioni lente. Il 1080p
                a un bitrate ragionevole è un default sicuro.
              </li>
              <li>
                <strong>L'archiviazione</strong> è l'unico caso in cui conservare il grande originale
                &mdash; conserva il master, condividi una copia compressa.
              </li>
            </ul>

            <h2 id="privacy">Fallo senza caricare il file</h2>
            <p>
              La maggior parte dei compressori video online ti chiede di caricare il clip sui loro
              server, di aspettare in coda e di riscaricarlo. Per un video grande questo
              è lento, e significa che il tuo filmato &mdash; che può essere personale o
              riservato &mdash; sta sulla macchina di qualcun altro. Comprimere
              <strong> nel browser</strong> evita tutto questo: il video non lascia mai
              il tuo dispositivo, non c'è alcun caricamento da attendere, e nulla viene memorizzato
              da nessuna parte. Mantieni sia la velocità che la privacy.
            </p>
            <p>
              Per ridurre un clip proprio ora, trascinalo nel{" "}
              <Link href="/it/video-compressor">compressore video</Link>, scegli una
              risoluzione e un target di qualità, e lascia che lo elabori localmente. Conserva il tuo
              master originale, condividi la copia più leggera, e lo spazio di archiviazione del tuo telefono
              &mdash; e la tua casella di posta &mdash; ti ringrazieranno.
            </p>
    </>
  );
}
