import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-wordpress-sites",
  title: "Come comprimere le immagini per un sito WordPress più veloce",
  description: "Le immagini sono la causa numero uno della lentezza delle pagine WordPress. Ecco come ridimensionarle, comprimerle e servire i formati giusti affinché il tuo sito si carichi velocemente.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  authorId: "team",
  tags: ["Immagini", "Prestazioni web", "Guida"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Se il tuo sito WordPress ti sembra lento, è molto probabile che la colpa
              sia delle tue immagini. In una tipica pagina WordPress, le immagini
              rappresentano più byte trasferiti di tutto il resto messo insieme &mdash;
              codice del tema, plugin, font e script di tracciamento compresi. La buona
              notizia è che questo è anche il problema più facile da risolvere, e gran
              parte del lavoro avviene{" "}
              <strong>prima</strong> che un'immagine raggiunga la tua libreria
              multimediale. Questa guida illustra un flusso di lavoro pratico e onesto
              per mantenere le immagini leggere senza rovinarne l'aspetto.
            </p>

            <h2 id="why-wordpress-images-get-heavy">Perché le immagini di WordPress diventano così pesanti</h2>
            <p>
              WordPress rende pericolosamente facile caricare una foto direttamente dal
              tuo telefono o dalla tua fotocamera. Quei file sono enormi &mdash; spesso
              larghi 4000&nbsp;pixel e di diversi megabyte ciascuno &mdash; perché sono
              pensati per la stampa e la modifica, non per un browser. WordPress genera
              automaticamente dimensioni &ldquo;miniatura&rdquo; più piccole, ma alcune
              cose vanno comunque storte:
            </p>
            <ul>
              <li>
                <strong>L'originale viene conservato e spesso servito.</strong> I temi
                e i page builder fanno frequentemente riferimento al file a dimensione
                piena per le immagini hero e le gallerie, quindi quell'enorme originale
                viene comunque inviato ai visitatori.
              </li>
              <li>
                <strong>Le dimensioni generate automaticamente non sono compresse in modo aggressivo.</strong>{" "}
                WordPress ricodifica i JPEG a una qualità media per impostazione
                predefinita, che è un compromesso piuttosto che un ottimo.
              </li>
              <li>
                <strong>Ogni caricamento si moltiplica.</strong> Una singola foto può
                generare cinque o sei file derivati, quindi caricare originali non
                compressi gonfia anche il tuo spazio di archiviazione e i tuoi backup.
              </li>
            </ul>
            <p>
              La soluzione è trattare la compressione come un passaggio di cui ti
              occupi tu, non qualcosa che speri venga gestito dalla piattaforma al posto
              tuo.
            </p>

            <h2 id="resize-before-upload">Ridimensiona prima di caricare &mdash; il vantaggio più grande</h2>
            <p>
              La singola cosa più efficace che puoi fare è{" "}
              <strong>ridimensionare le immagini alle dimensioni con cui verranno
              effettivamente visualizzate</strong> prima di caricarle. La maggior parte
              delle aree di contenuto in un tema WordPress è larga tra i 700 e i
              1200&nbsp;pixel. Le immagini hero a tutta larghezza raramente necessitano
              di più di circa 2000&nbsp;pixel anche su schermi grandi. Un originale da
              4000 pixel contiene quindi da due a quattro volte più pixel di quanti ne
              vedrà mai un qualsiasi visitatore.
            </p>
            <p>
              Poiché il peso del file scala con l'<em>area</em> di un'immagine,
              dimezzare sia la larghezza che l'altezza riduce il numero di pixel
              &mdash; e all'incirca la dimensione del file &mdash; a un quarto.
              Impostare il lato più lungo in base a ciò di cui ha bisogno il tuo layout
              di solito riduce un file più di quanto possa fare qualsiasi cursore di
              qualità, senza perdite visibili alla dimensione di visualizzazione. Fai
              passare prima le tue foto attraverso il{" "}
              <Link href="/it/image-resizer">ridimensionatore di immagini</Link> e il
              resto del processo diventa più semplice.
            </p>

            <h2 id="compress-to-the-right-quality">Comprimi a un livello di qualità intelligente</h2>
            <p>
              Dopo il ridimensionamento, comprimi ogni immagine invece di caricarla a
              piena qualità. Per i contenuti fotografici, un'impostazione di qualità di
              circa{" "}
              <strong>70-85</strong> rimuove la maggior parte del peso del file
              mantenendo puliti i toni della pelle, le sfumature e i bordi. Il passaggio
              dalla qualità 100 a 85 spesso elimina metà dei byte senza alcuna
              differenza percepibile alla normale dimensione di visualizzazione, mentre
              scendere sotto il 60 circa inizia a introdurre artefatti a blocchi
              visibili.
            </p>
            <p>
              Poiché il{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link> funziona
              interamente nel tuo browser, puoi esportare una foto con un paio di
              impostazioni e confrontarle fianco a fianco prima che qualcosa tocchi il
              tuo sito. Per un'analisi più approfondita sulla scelta dei livelli di
              qualità e su come evitare l'eccessiva compressione, la nostra guida su
              come{" "}
              <Link href="/it/blog/compress-images-without-losing-quality">
                comprimere le immagini senza perdere qualità
              </Link>{" "}
              tratta i compromessi in dettaglio.
            </p>

            <h2 id="use-modern-formats">Servi formati moderni come WebP</h2>
            <p>
              La scelta del formato cambia completamente i conti.{" "}
              <strong>WebP</strong> produce in genere file del 25&ndash;35% più piccoli
              rispetto al JPEG a parità di qualità visiva, ed è supportato da ogni
              browser attuale. Per la maggior parte dei siti WordPress, convertire le
              foto in WebP prima del caricamento &mdash; o lasciare che un plugin serva
              le versioni WebP &mdash; è uno dei vantaggi prestazionali più puliti
              disponibili.
            </p>
            <ul>
              <li>
                <strong>Fotografie:</strong> il JPEG funziona, ma{" "}
                <Link href="/it/compress-webp">WebP</Link> è più piccolo a parità di qualità.
              </li>
              <li>
                <strong>Loghi, icone e screenshot con testo nitido:</strong> mantieni
                questi come PNG affinché i bordi rimangano nitidi, oppure usa SVG per i
                loghi vettoriali.
              </li>
              <li>
                <strong>Immagini che richiedono trasparenza:</strong> PNG o WebP, dato
                che il JPEG non può memorizzare un canale alfa.
              </li>
            </ul>
            <p>
              Se vuoi i file in assoluto più piccoli e il tuo pubblico usa browser
              attuali, AVIF va ancora oltre &mdash; spesso del 30&ndash;50% più piccolo
              del JPEG. La nostra analisi dei{" "}
              <Link href="/it/blog/best-image-formats-for-the-web-2026">
                migliori formati di immagine per il web
              </Link>{" "}
              spiega quando ciascuno è la scelta giusta.
            </p>

            <h2 id="plugins-vs-manual">Plugin contro il farlo da soli</h2>
            <p>
              WordPress ha un intero ecosistema di plugin per l'ottimizzazione delle
              immagini, e possono essere davvero utili &mdash; ma aiuta capire cosa
              fanno realmente e dove stanno i compromessi.
            </p>
            <ul>
              <li>
                <strong>Gli ottimizzatori basati su cloud</strong> caricano ogni
                immagine su un servizio remoto, la comprimono lì e la rimandano
                indietro. Funzionano bene ma significa che le tue immagini lasciano il
                tuo server, spesso con limiti o costi mensili una volta superato un
                piano gratuito.
              </li>
              <li>
                <strong>Gli ottimizzatori locali</strong> comprimono sul tuo stesso
                server usando librerie incluse nel plugin. Questi evitano i problemi di
                privacy e di costo ma possono mettere sotto sforzo l'hosting condiviso
                economico.
              </li>
              <li>
                <strong>La compressione pre-caricamento</strong> &mdash; ridurre le
                immagini prima che entrino nella libreria multimediale &mdash; aggira
                tutto questo. I tuoi originali sono già piccoli, quindi i plugin hanno
                meno da fare e i tuoi backup restano snelli.
              </li>
            </ul>
            <p>
              Una buona via di mezzo è comprimere e ridimensionare in anticipo con uno
              strumento come FileShrinking, dove tutto avviene nel tuo browser e nulla
              viene caricato, per poi lasciare che un plugin leggero gestisca la
              distribuzione del formato e il caricamento lazy. Ottieni file piccoli
              senza consegnare i tuoi contenuti multimediali a terzi.
            </p>

            <h2 id="core-web-vitals">Immagini e Core Web Vitals</h2>
            <p>
              Immagini più veloci non sono solo una comodità; influenzano direttamente
              i Core Web Vitals di Google, che riguardano sia l'esperienza utente sia
              il posizionamento nei motori di ricerca. La metrica più legata alle
              immagini è il{" "}
              <strong>Largest Contentful Paint (LCP)</strong> &mdash; nella maggior
              parte delle pagine l'elemento più grande è l'immagine hero, quindi la
              velocità con cui arriva determina in gran parte il punteggio. L'obiettivo
              di Google è un LCP sotto i{" "}
              <strong>2,5 secondi</strong> per la maggior parte delle tue visite.
              Alcune specificità di WordPress aiutano in questo:
            </p>
            <ul>
              <li>
                <strong>Non caricare in modalità lazy l'immagine hero.</strong>
                WordPress carica le immagini in modalità lazy per impostazione
                predefinita, il che è ottimo sotto la piega ma ritarda il tuo elemento
                LCP se applicato all'hero. Contrassegna l'immagine principale affinché
                venga caricata subito.
              </li>
              <li>
                <strong>Lascia che WordPress imposti larghezza e altezza.</strong>
                Questo riserva lo spazio del layout e impedisce alla pagina di saltare
                durante il caricamento delle immagini, proteggendo il tuo punteggio di
                Cumulative Layout Shift.
              </li>
              <li>
                <strong>Riduci prima i byte.</strong> Un'immagine LCP più piccola
                arriva semplicemente prima &mdash; nessuna quantità di caching batte
                l'invio di meno byte.
              </li>
            </ul>
            <p>
              La{" "}
              <a
                href="https://web.dev/articles/optimize-lcp"
                target="_blank"
                rel="noopener noreferrer"
              >
                guida di web.dev all'ottimizzazione dell'LCP
              </a>{" "}
              è un solido riferimento se vuoi misurare e regolare tutto questo
              correttamente.
            </p>

            <h2 id="a-simple-workflow">Un semplice flusso di lavoro ripetibile</h2>
            <p>
              Non ti serve un processo complicato per mantenere veloce un sito
              WordPress. Una routine affidabile ha questo aspetto:
            </p>
            <ul>
              <li>
                <strong>Ridimensiona</strong> ogni immagine affinché il suo lato più
                lungo corrisponda a ciò che il layout mostra &mdash; circa
                1200&nbsp;pixel per i contenuti, fino a circa 2000 per gli hero a tutta
                larghezza.
              </li>
              <li>
                <strong>Converti</strong> le foto in WebP (o AVIF) e mantieni la grafica
                nitida come PNG o SVG.
              </li>
              <li>
                <strong>Comprimi</strong> con qualità 70&ndash;85 e valuta il risultato
                a dimensione piena.
              </li>
              <li>
                <strong>Carica</strong> il file finito e leggero &mdash; e conserva il
                tuo originale ad alta risoluzione in un posto sicuro così da poterlo
                riesportare in seguito senza perdita di generazione.
              </li>
            </ul>
            <p>
              Fallo in modo coerente e le tue pagine si caricheranno più velocemente,
              il tuo spazio di archiviazione e i tuoi backup si ridurranno e i tuoi
              Core Web Vitals miglioreranno da soli. Ogni passaggio sopra descritto può
              essere eseguito proprio ora nel tuo browser con FileShrinking &mdash;
              trascina una foto nel{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link>,
              ridimensionala, scegli un formato e confronta il risultato. Nulla viene
              caricato e i tuoi file non lasciano mai il tuo dispositivo.
            </p>
    </>
  );
}
