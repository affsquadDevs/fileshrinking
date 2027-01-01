import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "Come comprimere le foto dei prodotti per Etsy e i marketplace online",
  description: "Rispetta le regole sulle immagini di Etsy, eBay, Amazon e Shopify senza annunci sfocati: le dimensioni giuste, i formati, i limiti di dimensione dei file e un semplice flusso di preparazione.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Immagini", "Guida pratica", "Compressione"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Se vendi online, le tue foto svolgono due compiti contemporaneamente: devono
              apparire abbastanza nitide da convincere un acquirente e devono soddisfare le
              regole di caricamento del marketplace su cui stai pubblicando l'annuncio. Questi
              due obiettivi tirano in direzioni opposte. Gli acquirenti vogliono immagini grandi,
              zoomabili e dettagliate; la piattaforma vuole file abbastanza piccoli da essere
              serviti rapidamente a milioni di acquirenti.
              La buona notizia è che con un po' di preparazione puoi tranquillamente avere
              entrambe le cose &mdash; annunci nitidi che si caricano senza errori e si caricano
              velocemente su un telefono. Questa guida illustra i requisiti reali e un
              flusso di lavoro ripetibile.
            </p>

            <h2 id="why-marketplaces-are-picky">Perché i marketplace sono esigenti riguardo alle immagini</h2>
            <p>
              Ogni grande marketplace rielabora le immagini che carichi. Quando aggiungi
              una foto a Etsy o Amazon, la piattaforma genera il proprio set di miniature
              ridimensionate, ritagli per lo zoom e varianti mobile a partire dall'originale. Questo
              significa due cose. Primo, c'è una dimensione <strong>minima</strong> che devi raggiungere
              affinché la loro funzione di zoom abbia abbastanza pixel su cui lavorare. Secondo, c'è una
              dimensione del file e dei pixel <strong>massima</strong>, in modo che la loro pipeline non
              si trovi a masticare caricamenti inutilmente enormi. Invia un file troppo piccolo e
              lo zoom apparirà sfocato; inviane uno enorme e ottieni un rifiuto o un
              caricamento dolorosamente lento su una connessione debole.
            </p>
            <p>
              Il punto ideale è un file abbastanza grande nelle dimensioni da soddisfare lo
              zoom, ma compresso in modo efficiente così che il numero di byte rimanga contenuto. È
              esattamente questa lacuna che un buon passaggio di preparazione colma.
            </p>

            <h2 id="the-numbers">I numeri che contano davvero</h2>
            <p>
              I requisiti cambiano nel tempo e variano da piattaforma a piattaforma, quindi conferma
              sempre confrontandoli con la documentazione attuale. Come set pratico di obiettivi che
              funziona sui principali marketplace nel 2026:
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> raccomanda che il lato più corto sia intorno ai
                2000&nbsp;pixel, con file fino a circa 20&nbsp;MB. In pratica un
                lato più lungo di 2000&ndash;3000&nbsp;pixel è più che sufficiente.
              </li>
              <li>
                <strong>eBay</strong> richiede foto di almeno 500&nbsp;pixel sul
                lato più lungo, ma premia le immagini più grandi con una funzione di zoom; punta a
                1600&nbsp;pixel o più.
              </li>
              <li>
                <strong>Amazon</strong> richiede che il lato più lungo sia di almeno
                1000&nbsp;pixel per abilitare lo zoom, e raccomanda circa
                1600&nbsp;pixel o più per l'immagine principale.
              </li>
              <li>
                <strong>Shopify</strong> e la maggior parte dei negozi indipendenti sono flessibili, ma
                per la velocità raramente vuoi servire più di circa 2048&nbsp;pixel.
              </li>
            </ul>
            <p>
              Nota lo schema: <strong>un lato più lungo di circa 2000&nbsp;pixel
              soddisfa essenzialmente il requisito di zoom di ogni piattaforma</strong>
              mantenendo il file ragionevole. Quella singola dimensione è il punto di ancoraggio per
              l'intero flusso di lavoro.
            </p>

            <h2 id="pick-a-format">Scegli il formato giusto per le foto dei prodotti</h2>
            <p>
              La maggior parte dei marketplace accetta JPEG e PNG, e alcuni ora accettano WebP. Per la
              stragrande maggioranza della fotografia di prodotto, <strong>JPEG è la scelta
              corretta</strong>: è supportato universalmente, gestisce bene i toni morbidi
              e le texture degli oggetti reali e si comprime a una frazione delle dimensioni di un
              PNG. Riserva il <strong>PNG</strong> ai casi in cui aiuta
              davvero &mdash; grafica con testo, etichette a colori piatti o immagini
              che necessitano di uno sfondo trasparente (alcune piattaforme richiedono comunque uno sfondo
              bianco puro per l'immagine principale, nel qual caso la trasparenza è irrilevante).
            </p>
            <p>
              Se il tuo negozio è self-hosted e controlli come vengono servite le immagini, il WebP
              può ridurre di un ulteriore 25&ndash;35% la dimensione del file senza alcuna
              differenza visibile. Consulta il nostro{" "}
              <Link href="/it/blog/jpeg-vs-png-vs-webp-vs-avif">confronto tra formati</Link>{" "}
              per un'analisi più approfondita di quando ciascuno è vincente. Ma quando carichi
              direttamente su un marketplace, resta con il JPEG a meno che la loro documentazione
              non raccomandi esplicitamente il contrario.
            </p>

            <h2 id="the-workflow">Un semplice flusso di preparazione in quattro passaggi</h2>
            <p>
              Ecco una routine che puoi eseguire su ogni foto di prodotto prima che vada online.
              Richiede meno di un minuto una volta che l'hai fatta un paio di volte, e
              produce annunci coerenti e a caricamento rapido.
            </p>
            <h3 id="step-crop">1. Ritaglia in una forma coerente</h3>
            <p>
              Decidi un solo rapporto d'aspetto &mdash; il quadrato (1:1) è il valore predefinito più sicuro
              perché riempie le miniature delle griglie in modo pulito su quasi tutte le piattaforme &mdash;
              e ritaglia tutte le tue foto di conseguenza. Un'inquadratura coerente fa apparire un negozio
              professionale e impedisce alla piattaforma di aggiungere fastidiose bande nere.
            </p>
            <h3 id="step-resize">2. Ridimensiona il lato più lungo a ~2000&nbsp;px</h3>
            <p>
              Questa è la leva più importante sulla dimensione del file. Una fotocamera o un telefono
              moderno scatta a 4000&nbsp;pixel o più, e la dimensione del file scala con
              l'<em>area</em> dell'immagine &mdash; quindi dimezzando le dimensioni si riduce il numero
              di byte a circa un quarto. Riduci il lato più lungo a circa
              2000&nbsp;pixel con il{" "}
              <Link href="/it/image-resizer">ridimensionatore di immagini</Link> e non perdi nulla che un
              acquirente vedrà mai, perché la piattaforma l'avrebbe comunque ridimensionata verso il basso.
            </p>
            <h3 id="step-compress">3. Comprimi a qualità 80&ndash;85</h3>
            <p>
              Le foto di prodotto devono reggere allo zoom, quindi non spingere troppo la
              compressione. Esporta a <strong>qualità da 80 a 85</strong> &mdash; abbastanza alta
              da mantenere pulite la texture del tessuto, i riflessi metallici e i bordi fini, abbastanza bassa
              da eliminare la maggior parte del peso. Passa il file attraverso il{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link>, controlla il risultato
              a dimensione piena e abbassa la qualità solo se hai ancora bisogno di un file più piccolo.
            </p>
            <h3 id="step-check">4. Controlla la dimensione finale e i metadati</h3>
            <p>
              Dopo il ridimensionamento più la compressione, un JPEG di prodotto da 2000 pixel in genere si colloca
              da qualche parte tra 300&nbsp;KB e 1&nbsp;MB &mdash; comodamente sotto ogni
              limite dei marketplace. È anche abbastanza piccolo da caricarsi in modo affidabile da un
              telefono con dati mobili, il che conta se pubblichi annunci mentre sei in giro.
            </p>

            <h2 id="batch-it">Elaborala in batch quando hai un intero annuncio da preparare</h2>
            <p>
              La maggior parte degli annunci ha bisogno da cinque a dieci foto, e un negozio può avere decine di
              annunci. Elaborarle una alla volta è una faticaccia. Il trucco è applicare
              le stesse impostazioni di ridimensionamento e compressione all'intero batch in una volta, così che
              ogni immagine esca con le stesse dimensioni e qualità. La nostra{" "}
              <Link href="/it/blog/how-to-batch-compress-many-images-at-once">guida alla
              compressione in batch delle immagini</Link> spiega come farlo in modo efficiente senza
              caricare nulla &mdash; utile quando aggiorni un intero catalogo
              prima di un saldo.
            </p>

            <h2 id="mistakes">Errori comuni che danneggiano gli annunci</h2>
            <ul>
              <li>
                <strong>Caricare direttamente dalla fotocamera.</strong> Una foto da telefono grezza da 8&nbsp;MB
                si carica lentamente, a volte fallisce, e viene comunque ricompressa dalla
                piattaforma &mdash; quindi perdi qualità <em>due volte</em>.
              </li>
              <li>
                <strong>Comprimere eccessivamente per raggiungere una dimensione minuscola.</strong> Lo zoom è dove
                gli acquirenti ispezionano cuciture, grana e finitura. La qualità 60 risparmia un po'
                ma introduce artefatti a blocchi che fanno apparire un articolo scadente.
              </li>
              <li>
                <strong>Mescolare formati e forme.</strong> Una griglia di rapporti
                d'aspetto non corrispondenti e sfondi casuali sembra amatoriale. Scegli un ritaglio
                e uno stile di sfondo e mantienili.
              </li>
              <li>
                <strong>Risalvare un'immagine già compressa.</strong> Modificare e
                riesportare ripetutamente un JPEG accumula perdita di generazione. Parti sempre
                dal tuo originale della massima qualità e comprimi una sola volta.
              </li>
            </ul>

            <h2 id="privacy">Una nota sulla privacy</h2>
            <p>
              Le foto di prodotto spesso portano metadati incorporati &mdash; coordinate GPS di
              dove è stato scattato lo scatto (a volte il tuo studio casalingo), numeri di serie
              della fotocamera e timestamp. Di solito non vuoi che siano allegati a un annuncio
              pubblico. Comprimere e riesportare un'immagine in genere rimuove la maggior parte di
              questi metadati come effetto collaterale, il che è un bonus silenzioso. E poiché ogni
              strumento su FileShrinking funziona interamente nel tuo browser, le tue foto non vengono mai
              caricate su un server durante la preparazione &mdash; lasciano il tuo dispositivo solo quando
              <em>tu</em> scegli di pubblicarle.
            </p>

            <h2 id="recap">Il riepilogo rapido</h2>
            <p>
              Per annunci nei marketplace puliti, veloci e conformi alle policy: ritaglia in una
              forma coerente, ridimensiona il lato più lungo a circa 2000&nbsp;pixel,
              esporta come JPEG a qualità 80&ndash;85 e conferma che il file rimanga sotto
              il limite della piattaforma. Lavora dal tuo originale, elabora in batch l'intero
              annuncio in una volta e conserva gli originali così da poter riesportare se una piattaforma
              cambia le sue regole. Prova il flusso di lavoro ora con il{" "}
              <Link href="/it/image-resizer">ridimensionatore di immagini</Link> e il{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link> &mdash; nessun
              caricamento, nessun account, e niente lascia il tuo dispositivo.
            </p>
    </>
  );
}
