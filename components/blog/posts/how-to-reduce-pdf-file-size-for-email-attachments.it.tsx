import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-reduce-pdf-file-size-for-email-attachments",
  title: "Come ridurre le dimensioni di un PDF per gli allegati email",
  description: "Perché i PDF superano i limiti di dimensione delle email, cosa li rende davvero pesanti e come ridurli sotto i 10 MB o 25 MB senza rovinare il testo o le scansioni.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["PDF", "Guida", "Compressione"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Finisci un contratto, un portfolio o un modulo scansionato, premi{" "}
              <strong>allega</strong> nella tua email e ti ritrovi respinto con il
              temuto messaggio &ldquo;allegato troppo grande&rdquo;. I PDF sono di
              solito i colpevoli, e il motivo non è quasi mai il testo &mdash; sono le
              immagini nascoste al loro interno. La buona notizia è che la maggior parte
              dei PDF troppo grandi può essere ridotta della metà o più mantenendo il
              documento pulito. Questa guida spiega da dove viene il peso e come
              rientrare nei comuni limiti delle email senza trasformare il tuo file in
              poltiglia.
            </p>

            <h2 id="email-limits">I limiti di dimensione contro cui combatti</h2>
            <p>
              Ogni provider di posta impone un tetto alle dimensioni degli allegati, e
              i numeri sono più piccoli di quanto la gente si aspetti. Gmail e Outlook
              consentono entrambi fino a{" "}
              <strong>25&nbsp;MB</strong> per messaggio, ma quel limite si applica al
              messaggio <em>codificato</em> &mdash; gli allegati vengono gonfiati di
              circa il 33% quando sono codificati in MIME, quindi un tetto di
              25&nbsp;MB significa in realtà circa 20&nbsp;MB di file effettivo. Molti
              server di posta aziendali sono ancora più severi e rifiutano qualsiasi
              cosa superi i <strong>10&nbsp;MB</strong>. Se stai inviando a un
              destinatario sconosciuto, puntare a stare sotto i
              <strong>10&nbsp;MB</strong> è l'obiettivo sicuro che passa quasi ovunque.
            </p>
            <p>
              I portali e i moduli di caricamento governativi sono ancora più
              restrittivi &mdash; molti limitano i singoli PDF a 2 o 4&nbsp;MB. Se è la
              tua situazione, la nostra guida dedicata su come{" "}
              <Link href="/it/blog/compress-pdf-for-ircc">comprimere un PDF per l'IRCC</Link>{" "}
              illustra come rispettare un limite rigido senza perdere leggibilità.
            </p>

            <h2 id="what-makes-pdfs-big">Cosa rende davvero grande un PDF</h2>
            <p>
              Un PDF pieno di testo normale è minuscolo &mdash; un documento di testo di
              40 pagine può pesare ben meno di un megabyte. Quando un PDF si gonfia
              fino a 20, 50 o 100&nbsp;MB, il peso proviene quasi sempre da una di
              poche fonti:
            </p>
            <ul>
              <li>
                <strong>Pagine scansionate.</strong> Uno scanner salva ogni pagina come
                una fotografia a piena risoluzione. Una singola scansione a colori a
                600&nbsp;DPI può pesare diversi megabyte da sola, quindi un documento
                scansionato di 20 pagine supera facilmente i 40&nbsp;MB.
              </li>
              <li>
                <strong>Immagini incorporate ad alta risoluzione.</strong> Le foto
                trascinate direttamente da una fotocamera o un telefono mantengono le
                loro piene dimensioni in pixel anche quando appaiono piccole sulla
                pagina.
              </li>
              <li>
                <strong>Font incorporati.</strong> I file di font completi inclusi nel
                documento aggiungono peso, soprattutto quando diversi font sono
                incorporati per intero anziché ridotti ai soli caratteri effettivamente
                usati.
              </li>
              <li>
                <strong>Zavorra nascosta.</strong> Miniature, cronologia delle
                revisioni, dati dei moduli e metadati lasciati dallo strumento di
                creazione.
              </li>
            </ul>
            <p>
              Approfondiamo questo aspetto in{" "}
              <Link href="/it/blog/why-is-my-pdf-so-big">perché il mio PDF è così grande</Link>, ma
              il concetto è semplice: se il tuo PDF è pesante, guarda prima le immagini.
            </p>

            <h2 id="the-fastest-fix">La soluzione più rapida: passalo in un compressore</h2>
            <p>
              Prima di iniziare a riesportare manualmente qualsiasi cosa, prova
              l'approccio in un solo passo. Un compressore PDF ricodifica le immagini
              incorporate a una risoluzione e qualità ragionevoli, riduce i font ai
              caratteri usati e rimuove i metadati residui &mdash; tutto in un'unica
              passata. Per la maggior parte dei documenti questo da solo ti fa stare
              comodamente sotto i 10&nbsp;MB.
            </p>
            <p>
              Trascina il tuo file nel{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link> ed esso elabora
              tutto nel tuo browser &mdash; nulla viene caricato su un server, il che
              conta moltissimo quando il documento è un contratto firmato, un modulo
              fiscale o qualsiasi cosa contenga informazioni personali. Vedi la nuova
              dimensione immediatamente e puoi aumentare o diminuire l'impostazione
              finché non rientra.
            </p>

            <h2 id="downsample-scans">Downsampling: il grande vantaggio per le scansioni</h2>
            <p>
              La leva più efficace in assoluto per un PDF scansionato è il{" "}
              <strong>downsampling</strong> delle immagini delle pagine. Gli scanner
              spesso acquisiscono a 300 o 600&nbsp;DPI, ma un documento che verrà letto
              solo a schermo o stampato su una normale stampante da ufficio appare
              perfettamente nitido a{" "}
              <strong>150&nbsp;DPI</strong>. Poiché i dati delle immagini scalano con il
              quadrato della risoluzione, passare da 600 a 150&nbsp;DPI può ridurre il
              peso delle immagini a un sedicesimo della dimensione originale.
            </p>
            <p>
              Una regola pratica sensata:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> &mdash; va bene per la lettura a schermo e
                le email di tutti i giorni. È l'impostazione da provare per prima.
              </li>
              <li>
                <strong>200&ndash;300&nbsp;DPI</strong> &mdash; usala quando il
                destinatario stamperà il documento o dovrà ingrandire la stampa più
                minuta.
              </li>
              <li>
                <strong>Conserva l'originale</strong> &mdash; per copie legali o di
                archivio dove ogni dettaglio deve essere preservato, conserva la
                versione master a piena risoluzione e invia solo quella compressa.
              </li>
            </ul>

            <h2 id="color-vs-grayscale">Converti le scansioni a colori in scala di grigi</h2>
            <p>
              Se hai scansionato un documento in bianco e nero in modalità a colori
              &mdash; cosa che gli scanner fanno spesso di default &mdash; ogni pagina
              memorizza tre canali di colore di cui non ha bisogno. Convertire quelle
              scansioni in{" "}
              <strong>scala di grigi</strong>, o persino in puro bianco e nero per le
              pagine di solo testo, rimuove d'un colpo due terzi dei dati di colore.
              Per un modulo firmato o una lettera stampata questo è spesso invisibile
              al lettore pur riducendo drasticamente le dimensioni del file. Riserva il
              colore pieno alle pagine che lo contengono davvero, come foto, grafici o
              diagrammi codificati a colori.
            </p>

            <h2 id="export-settings">Esporta più piccolo dalla fonte quando puoi</h2>
            <p>
              Se sei tu a creare il PDF &mdash; da Word, Google Docs, InDesign o una
              presentazione &mdash; puoi prevenire il gonfiore prima che si verifichi.
              Alcune abitudini aiutano:
            </p>
            <ul>
              <li>
                <strong>Ridimensiona le immagini prima di inserirle.</strong> Rimpicciolire
                una foto da 4000 pixel alla dimensione con cui appare effettivamente
                sulla pagina, usando prima il{" "}
                <Link href="/it/image-compressor">compressore di immagini</Link>,
                mantiene il PDF leggero fin dall'inizio.
              </li>
              <li>
                <strong>Scegli un preset di esportazione &ldquo;dimensione file minima&rdquo;
                o &ldquo;web&rdquo;</strong> anziché &ldquo;stampa di alta qualità&rdquo;
                quando il documento è destinato alla visualizzazione a schermo.
              </li>
              <li>
                <strong>Riduci i font.</strong> La maggior parte delle finestre di
                esportazione ha un'opzione per incorporare solo i caratteri usati, che è
                molto più piccola rispetto a incorporare l'intero carattere.
              </li>
              <li>
                <strong>Appiattisci prima di esportare</strong> se il tuo strumento ha
                mantenuto livelli, commenti o campi modulo che non ti servono più.
              </li>
            </ul>

            <h2 id="split-the-file">Dividi o invia un link invece di forzare la riduzione</h2>
            <p>
              A volte un documento deve davvero rimanere grande &mdash; un portfolio
              altamente dettagliato o una relazione tecnica piena di figure. Anziché
              comprimerlo fino a renderlo sfocato, considera due alternative. Puoi{" "}
              <strong>dividere il PDF</strong> in parti logiche e inviarle in un paio di
              email, mantenendo ciascuna sotto il limite. Oppure puoi caricare il file
              su un servizio di archiviazione e inviare invece un <strong>link</strong>;
              tutti i principali provider di posta ti spingono comunque verso questa
              soluzione per gli allegati troppo grandi. Compressione e divisione non si
              escludono a vicenda &mdash; prima riduci, poi dividi solo se ne hai ancora
              bisogno.
            </p>

            <h2 id="privacy">Una parola sulla privacy</h2>
            <p>
              Molti siti gratuiti &ldquo;comprimi PDF&rdquo; funzionano caricando il tuo
              documento sui loro server, elaborandolo lì e restituendoti un link. Per un
              volantino usa e getta va bene, ma per qualsiasi cosa contenga una firma,
              un indirizzo, dati finanziari o informazioni mediche, stai consegnando al
              server di uno sconosciuto una copia di un file sensibile. Gli strumenti
              basati sul browser evitano del tutto questo perché la compressione viene
              eseguita sulla tua stessa macchina. Se vuoi capire i meccanismi, ne
              parliamo in{" "}
              <Link href="/it/blog/how-client-side-file-compression-works">come funziona
              la compressione dei file lato client</Link>.
            </p>

            <h2 id="recap">La versione breve</h2>
            <p>
              Per far rientrare un PDF nel limite di un'email: passalo prima nel{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link>, fai il downsampling
              delle pagine scansionate a circa 150&nbsp;DPI, converti le scansioni a
              colori in scala di grigi quando non c'è colore reale da mantenere e
              ridimensiona le immagini prima di costruire il documento. Punta a stare
              sotto i 10&nbsp;MB per superare quasi qualsiasi casella di posta e, se il
              file ancora non si riduce abbastanza, dividilo o condividi un link anziché
              distruggere la qualità. Tutto ciò di cui hai bisogno gira nel tuo browser,
              quindi il documento non lascia mai il tuo dispositivo lungo il percorso.
            </p>
    </>
  );
}
