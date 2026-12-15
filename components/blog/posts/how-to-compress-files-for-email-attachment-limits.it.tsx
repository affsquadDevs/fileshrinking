import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-files-for-email-attachment-limits",
  title: "Come comprimere i file per rientrare nei limiti degli allegati email",
  description: "I limiti degli allegati di Gmail, Outlook e iCloud spiegati, perché il tuo file è davvero troppo grande e come ridurre PDF, foto e video per rientrare sotto il limite.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  authorId: "team",
  tags: ["Guida", "Compressione", "PDF"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Pochi errori sono frustranti in modo tanto silenzioso quanto premere
              invia e vedere la tua email tornare indietro con &ldquo;allegato troppo
              grande.&rdquo; L'hai compresso, pensi &mdash; oppure non ti eri reso conto
              che dovevi farlo. L'email non è mai stata progettata per spostare file di
              grandi dimensioni, e ogni provider impone un limite di dimensione. La
              buona notizia è che quasi ogni allegato può essere adattato con pochi
              minuti di lavoro. Questa guida copre i limiti reali, perché il tuo file è
              più grande di quanto ti aspetti e come ridurre ogni tipo comune per
              scivolare sotto il limite.
            </p>

            <h2 id="the-limits">Quali sono i veri limiti degli allegati</h2>
            <p>
              Il numero che devi battere dipende dal tuo provider, e c'è un trucco
              importante: il limite si applica al messaggio <em>codificato</em>, non al
              file grezzo. Gli allegati email sono avvolti in una codifica testuale
              chiamata Base64 che gonfia i dati binari di circa il <strong>33%</strong>.
              Quindi un limite di &ldquo;25&nbsp;MB&rdquo; significa in realtà che il
              tuo file deve essere intorno ai
              <strong>18&ndash;20&nbsp;MB</strong> prima della codifica per essere
              sicuro.
            </p>
            <ul>
              <li>
                <strong>Gmail</strong> &mdash; 25&nbsp;MB per messaggio. Allega
                qualcosa di più grande e offrirà automaticamente un link a Google Drive
                invece.
              </li>
              <li>
                <strong>Outlook / Microsoft 365</strong> &mdash; 20&nbsp;MB per
                Outlook.com, spesso 25&nbsp;MB per Microsoft 365, anche se le aziende
                possono impostare i propri limiti più bassi.
              </li>
              <li>
                <strong>iCloud Mail</strong> &mdash; 20&nbsp;MB, con Mail Drop che
                interviene per i file più grandi tramite un link iCloud.
              </li>
              <li>
                <strong>Yahoo</strong> &mdash; 25&nbsp;MB per messaggio.
              </li>
            </ul>
            <p>
              Altrettanto importante: anche il server del destinatario ha il suo
              limite, e vince il <strong>più piccolo dei due</strong>. Un server di
              posta aziendale potrebbe rifiutare qualsiasi cosa oltre i 10&nbsp;MB
              indipendentemente da ciò che consente il tuo provider. Nel dubbio,
              puntare a meno di 10&nbsp;MB ti mantiene al sicuro quasi ovunque.
            </p>

            <h2 id="why-too-big">Perché il tuo file è più grande di quanto pensi</h2>
            <p>
              Prima di ridurre qualsiasi cosa, aiuta sapere da dove viene il peso,
              perché la soluzione è diversa per ciascuno:
            </p>
            <ul>
              <li>
                <strong>I PDF</strong> sono di solito appesantiti da immagini ad alta
                risoluzione incorporate al loro interno &mdash; specialmente i
                documenti scansionati, dove ogni pagina è una fotografia completa. La
                nostra analisi su{" "}
                <Link href="/it/blog/why-is-my-pdf-so-big">perché i PDF diventano così grandi</Link>{" "}
                approfondisce il tema qui.
              </li>
              <li>
                <strong>Le foto</strong> di un telefono moderno sono larghe oltre 4000
                pixel e pesano diversi megabyte ciascuna; allegane una manciata e superi
                il limite all'istante.
              </li>
              <li>
                <strong>Il video</strong> è il peggior colpevole. Un minuto di video da
                telefono può essere di 100&nbsp;MB o più, ben oltre qualsiasi limite
                email. Vedi{" "}
                <Link href="/it/blog/why-is-my-phone-video-so-large">perché i video da
                telefono sono così grandi</Link>{" "}
                per i motivi.
              </li>
            </ul>
            <p>
              Sapere con quale di questi hai a che fare ti dice quale leva tirare.
              Affrontiamoli uno alla volta.
            </p>

            <h2 id="pdfs">Ridurre i PDF per l'email</h2>
            <p>
              Per la maggior parte dei PDF, la dimensione è dominata dalle immagini,
              quindi comprimerle è la via più rapida per rientrare sotto il limite. Un
              documento prevalentemente di testo si muoverà a malapena &mdash; il testo
              è già minuscolo &mdash; ma un contratto scansionato o un report ricco di
              immagini può spesso dimezzarsi o ridursi di più.
            </p>
            <p>
              Passa il file attraverso il{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link>, che ridimensiona e
              ricodifica le immagini incorporate lasciando intatti testo e layout. Per
              i documenti scansionati, abbassare la risoluzione delle immagini a circa
              150&nbsp;DPI è più che sufficiente per la lettura su schermo e per
              l'email, e riduce drasticamente la dimensione. Se il tuo PDF è una pila
              di foto, la guida più approfondita in{" "}
              <Link href="/it/blog/how-to-reduce-pdf-file-size-for-email-attachments">come
              ridurre le dimensioni di un PDF per gli allegati email</Link>{" "}
              copre le specifiche. Considera anche se ti serve l'intero documento
              &mdash; inviare solo le pagine rilevanti è la riduzione più semplice di
              tutte.
            </p>

            <h2 id="photos">Ridurre le foto per l'email</h2>
            <p>
              Le foto sono il guadagno più facile perché sono quasi sempre molto più
              grandi di quanto il destinatario le visualizzerà mai. Due mosse
              risolvono quasi ogni caso:
            </p>
            <ul>
              <li>
                <strong>Ridimensiona le dimensioni.</strong> Nessuno legge un allegato
                email a 4000 pixel. Ridimensionare il lato più lungo a
                1600&ndash;2000 pixel lo mantiene nitido su qualsiasi schermo pur
                riducendo il file a una frazione dell'originale.
              </li>
              <li>
                <strong>Riesporta a qualità 75&ndash;85.</strong> In quell'intervallo
                l'immagine appare identica all'occhio ma perde la maggior parte del suo
                peso.
              </li>
            </ul>
            <p>
              Il <Link href="/it/image-compressor">compressore di immagini</Link> fa
              entrambe le cose contemporaneamente, e poiché gira nel tuo browser puoi
              confrontare le impostazioni all'istante. Se stai allegando molte foto,
              non comprimerle una per una &mdash; la nostra guida sul{" "}
              <Link href="/it/blog/how-to-batch-compress-many-images-at-once">comprimere
              molte immagini in blocco</Link>{" "}
              mostra come elaborare un'intera cartella in una volta. E se il problema è
              la pura quantità, comprimere le immagini già compresse in un unico
              archivio zip mantiene ordinato il messaggio, anche se non ridurrà molto
              ulteriormente i JPEG già compressi.
            </p>

            <h2 id="video">Ridurre i video per l'email</h2>
            <p>
              Il video è l'unico tipo che spesso non può rientrare, per quanto tu lo
              comprima &mdash; ed è bene saperlo fin da subito. Una breve clip può
              essere spremuta sotto il limite; una di più minuti di solito non può
              senza distruggerla.
            </p>
            <p>
              Per le clip che <em>puoi</em> ridurre, le leve più grandi sono la
              risoluzione e il bitrate. Portare una clip 4K o 1080p a
              <strong>720p</strong> e abbassare il bitrate può tagliare le dimensioni
              dell'80% o più, il che è spesso sufficiente perché una clip di 30 secondi
              rientri. Il{" "}
              <Link href="/it/video-compressor">compressore video</Link> gestisce questo
              nel browser, e{" "}
              <Link href="/it/blog/what-is-bitrate-and-how-it-affects-file-size">la nostra
              spiegazione sul bitrate</Link>{" "}
              spiega esattamente perché funziona. Per qualunque cosa più lunga,
              accetta la realtà e invia invece un link &mdash; che è la prossima
              sezione.
            </p>

            <h2 id="when-not-to-attach">Quando inviare invece un link</h2>
            <p>
              A volte la scelta giusta è non allegare affatto il file. Se il tuo
              risultato compresso supera ancora il limite, o stai inviando un video di
              grandi dimensioni o un grosso insieme di file, un link condiviso è più
              pulito e più affidabile:
            </p>
            <ul>
              <li>
                <strong>Link all'archiviazione cloud</strong> &mdash; Google Drive,
                OneDrive, Dropbox o iCloud ti permettono di condividere un file di
                qualsiasi dimensione e lasciare che il destinatario lo scarichi su
                richiesta. Gmail e iCloud lo fanno automaticamente quando superi il
                limite.
              </li>
              <li>
                <strong>Sopravvive all'inoltro.</strong> Un allegato da 20&nbsp;MB
                inoltrato a cinque persone diventa 100&nbsp;MB di spazio nelle caselle
                di posta; un link resta un link.
              </li>
              <li>
                <strong>Mantieni il controllo.</strong> Puoi revocare l'accesso,
                aggiornare il file o vedere che è stato scaricato &mdash; nulla di cui
                un allegato sia capace.
              </li>
            </ul>
            <p>
              Una regola pratica sensata: comprimi e allega qualsiasi cosa rientri
              comodamente sotto i 10&nbsp;MB, e condividi un link per qualsiasi cosa più
              grande.
            </p>

            <h2 id="privacy">Una nota sulla privacy</h2>
            <p>
              Molti siti di &ldquo;compressore online gratuito&rdquo; caricano il tuo
              file sui loro server per fare il lavoro &mdash; il che significa che il
              tuo contratto, la tua risonanza medica o il tuo video di famiglia
              passano attraverso il computer di uno sconosciuto. Ogni strumento su
              FileShrinking gira <strong>interamente nel tuo browser</strong>, quindi il
              file che stai cercando di inviare per email non lascia mai il tuo
              dispositivo. Se sei curioso di come sia possibile, il nostro articolo su{" "}
              <Link href="/it/blog/is-it-safe-to-compress-files-online">se sia sicuro
              comprimere i file online</Link>{" "}
              spiega la differenza.
            </p>

            <h2 id="recap">Mettendo tutto insieme</h2>
            <p>
              I limiti dell'email sono reali ma raramente un vicolo cieco. Ricorda che
              la codifica Base64 aggiunge circa un terzo, quindi punta a qualche
              megabyte sotto il limite dichiarato &mdash; e sotto i 10&nbsp;MB per
              essere sicuro con qualsiasi destinatario. Comprimi nel modo giusto per il
              tipo di file: spremi le immagini incorporate nei PDF, ridimensiona e
              riesporta le foto e abbassa la risoluzione dei video brevi. Quando il
              risultato ancora non rientra, invia invece un link cloud. Riducilo nel
              tuo browser con i compressori{" "}
              <Link href="/it/pdf-compressor">PDF</Link>,{" "}
              <Link href="/it/image-compressor">immagini</Link> e{" "}
              <Link href="/it/video-compressor">video</Link> &mdash; nessun caricamento,
              nessun account e nulla lascia il tuo dispositivo.
            </p>
    </>
  );
}
