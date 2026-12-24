import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-email-newsletters",
  title: "Come comprimere le immagini per newsletter via email più veloci",
  description: "Dimensiona, formatta e comprimi le immagini della newsletter perché si carichino veloci e restino nitide — limiti di troncamento di Gmail, JPEG vs PNG, hosting, testo alternativo e GIF.",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  authorId: "team",
  tags: ["Immagini", "Guida pratica", "Compressione"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Le newsletter via email vivono e muoiono in base alla velocità con cui si
              caricano nella casella di posta. Un bell'immagine di apertura non vale
              nulla se arriva come un'icona rotta su una connessione mobile instabile,
              o se la tua campagna si gonfia oltre la dimensione in cui Gmail inizia a
              <strong>troncare</strong> il messaggio. La buona notizia è che le
              immagini nelle email seguono le stesse regole di compressione delle
              immagini sul web &mdash; con qualche vincolo in più che vale la pena
              conoscere. Questa guida ti spiega come dimensionare, formattare e
              comprimere le immagini della newsletter perché si carichino veloci,
              appaiano nitide e non mandino in crisi i client che i tuoi iscritti
              usano davvero.
            </p>

            <h2 id="why-email-is-different">Perché le email sono più rigide del web</h2>
            <p>
              Una pagina web può caricare le immagini in modo differito, servire
              formati moderni con un elemento{" "}
              <code>&lt;picture&gt;</code> e affidarsi a una CDN veloce. L'email non ha
              nessuna di queste flessibilità. I client di posta sono un ecosistema
              frammentato e conservatore, e tre vincoli modellano ogni decisione:
            </p>
            <ul>
              <li>
                <strong>Il limite di troncamento di Gmail.</strong> Gmail tronca un
                messaggio una volta che il suo HTML supera circa{" "}
                <strong>102&nbsp;KB</strong>, nascondendo il resto dietro un link
                &ldquo;Visualizza intero messaggio&rdquo;. Le immagini sono di solito
                ospitate esternamente, quindi non pesano su quel budget HTML, ma le
                immagini pesanti in linea o codificate in base64 sì &mdash; e ti
                faranno troncare in fretta.
              </li>
              <li>
                <strong>Supporto limitato ai formati.</strong> I formati moderni come
                AVIF e WebP sono ancora inaffidabili tra i client di posta. Outlook in
                particolare è famigerato per le sue stranezze di rendering. Per l'email
                dovresti attenerti al trio supportato universalmente:{" "}
                <strong>JPEG</strong>,{" "}
                <strong>PNG</strong> e <strong>GIF</strong>.
              </li>
              <li>
                <strong>Lettori mobile-first.</strong> Più della metà di tutte le email
                viene aperta su un telefono, spesso su rete dati cellulare. Ogni
                kilobyte che risparmi si traduce in un'apertura più veloce ed
                economica.
              </li>
            </ul>

            <h2 id="size-to-display">Dimensiona le immagini in base a come appaiono davvero</h2>
            <p>
              La leva più importante in assoluto nelle email, esattamente come sul web,
              sono le dimensioni. La maggior parte dei modelli di newsletter viene
              visualizzata con una larghezza del contenuto di circa{" "}
              <strong>600&nbsp;pixel</strong>. Per restare nitide sugli schermi Retina
              ad alta densità, vuoi che l'immagine di origine sia circa il{" "}
              <strong>doppio</strong> &mdash; quindi un'immagine di apertura a tutta
              larghezza dovrebbe essere esportata a circa{" "}
              <strong>1200&nbsp;pixel</strong> di larghezza e poi visualizzata a 600
              nel tuo HTML.
            </p>
            <p>
              Qualsiasi cosa oltre quello sono byte sprecati. Inserire un'esportazione
              da fotocamera di 4000 pixel direttamente in una newsletter costringe
              ogni iscritto a scaricare diversi megabyte per mostrare un banner di 600
              pixel. Poiché la dimensione del file scala con l'<em>area</em>
              dell'immagine, ridimensionare è molto più efficace che spostare un
              cursore di qualità. Imposta prima il lato più lungo su ciò che richiede
              il tuo modello con il{" "}
              <Link href="/it/image-resizer">ridimensionatore di immagini</Link>, e
              avrai di solito risolto gran parte del problema ancora prima di
              comprimere.
            </p>

            <h2 id="pick-format">Scegli JPEG o PNG in base al tipo di contenuto</h2>
            <p>
              Con i formati moderni fuori gioco per l'email, la scelta si riduce a cosa
              <em>è</em> ciascuna immagine:
            </p>
            <ul>
              <li>
                <strong>Fotografie, scatti di prodotto, immagini lifestyle:</strong>
                usa il JPEG. Comprime in modo efficiente le immagini realistiche a toni
                continui ed è supportato ovunque.
              </li>
              <li>
                <strong>Loghi, icone, grafiche piatte, banner ricchi di testo:</strong>
                usa il PNG. Il JPEG con perdita impasta i bordi nitidi e il testo in
                aloni sfocati, mentre un PNG senza perdita li mantiene nitidi. Per
                grafiche semplici a due o tre colori, un PNG a 8 bit può essere
                minuscolo.
              </li>
              <li>
                <strong>Tutto ciò che richiede trasparenza:</strong> PNG, poiché il
                JPEG non può memorizzare un canale alfa. Tieni presente che Outlook può
                renderizzare i PNG trasparenti su colori di sfondo strani, quindi fai
                dei test se lo sfondo è importante.
              </li>
            </ul>
            <p>
              Se vuoi approfondire i compromessi tra i formati raster, il nostro{" "}
              <Link href="/it/blog/jpeg-vs-png-vs-webp-vs-avif">
                confronto JPEG vs PNG vs WebP vs AVIF
              </Link>{" "}
              spiega dove ciascuno vince &mdash; ricorda solo che per l'email sei
              limitato ai primi due.
            </p>

            <h2 id="quality-settings">Comprimi a un livello di qualità sensato</h2>
            <p>
              Una volta che un'immagine è dimensionata correttamente, applica la
              compressione con perdita ai tuoi JPEG. Come per le immagini web, la curva
              di qualità ha rendimenti fortemente decrescenti: scendere dalla qualità
              100 all'intervallo <strong>70&ndash;80</strong> spesso rimuove metà della
              dimensione del file senza alcuna differenza visibile, mentre scendere
              sotto 60 inizia a introdurre artefatti a blocchi che sembrano scadenti in
              una campagna di marca.
            </p>
            <p>
              Un obiettivo pratico per una newsletter è mantenere ogni immagine sotto
              circa <strong>100&nbsp;KB</strong>, e l'intero carico di immagini
              dell'email sotto <strong>1&nbsp;MB</strong> quando possibile. Questo
              mantiene scattante il tempo di caricamento totale anche su rete dati
              mobile. Poiché il{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link> gira
              interamente nel tuo browser, puoi riesportare un'immagine di apertura a
              un paio di livelli di qualità e valutare i risultati a colpo d'occhio
              all'istante &mdash; nessun caricamento, nessun account, niente inviato a
              un server. Questo conta doppiamente quando le immagini della tua campagna
              sono prodotti non ancora lanciati o foto di clienti.
            </p>

            <h2 id="host-dont-embed">Ospita le tue immagini, non incorporarle</h2>
            <p>
              Potresti essere tentato di incorporare le immagini direttamente nell'HTML
              come URI di dati base64 così che l'email sia &ldquo;autocontenuta&rdquo;.
              Resisti. La codifica base64 gonfia i dati dell'immagine di circa il{" "}
              <strong>33%</strong>, fa pesare ognuno di quei byte sul budget di
              troncamento di 102&nbsp;KB di Gmail, ed è comunque mal supportata in
              Outlook. L'approccio standard e affidabile è{" "}
              <strong>ospitare ogni immagine su un server o una CDN</strong> e
              riferirla con un normale URL <code>&lt;img src&gt;</code>.
            </p>
            <p>
              Ospitare esternamente significa anche che i byte dell'immagine si caricano
              in modo differito man mano che il client li recupera, invece di gonfiare
              il corpo del messaggio. Assicurati solo che le tue immagini siano servite
              su HTTPS e che gli URL restino attivi &mdash; gli iscritti potrebbero
              aprire l'email mesi dopo.
            </p>

            <h2 id="alt-text">Scrivi sempre il testo alternativo e imposta le dimensioni</h2>
            <p>
              Una grande parte dei client di posta blocca le immagini per impostazione
              predefinita finché il lettore non clicca su &ldquo;mostra immagini&rdquo;.
              Questo significa che una frazione significativa del tuo pubblico vede la
              tua newsletter con <em>nessuna immagine</em> alla prima apertura. Due
              abitudini proteggono quell'esperienza:
            </p>
            <ul>
              <li>
                <strong>Scrivi un testo <code>alt</code> descrittivo</strong> su ogni
                immagine. Quando le immagini sono bloccate, il testo alternativo è ciò
                che il lettore vede, quindi deve trasmettere il messaggio &mdash;
                &ldquo;Saldi di primavera: 30% di sconto su tutte le giacche&rdquo; è
                molto meglio di &ldquo;immagine-apertura-finale-v2&rdquo;.
              </li>
              <li>
                <strong>Imposta attributi espliciti <code>width</code> e
                <code>height</code></strong>{" "}
                così che il layout riservi lo spazio giusto e non collassi o salti
                quando le immagini sono bloccate o ancora in caricamento.
              </li>
            </ul>
            <p>
              Non mettere mai informazioni critiche &mdash; il titolo, il codice
              sconto, la call-to-action &mdash; <em>solo</em> dentro un'immagine. Se le
              immagini sono bloccate, quel contenuto svanisce. Le immagini dovrebbero
              arricchire un messaggio che funziona già come testo.
            </p>

            <h2 id="animated-gifs">Due parole sulle GIF animate</h2>
            <p>
              Le GIF animate sono uno dei pochi formati di movimento che i client di
              posta renderizzano in modo affidabile, il che le rende allettanti per le
              demo di prodotto o i banner giocosi. L'inghippo è il peso: pochi secondi
              di animazione possono gonfiarsi in diversi megabyte, perché la GIF
              memorizza ogni fotogramma come un'immagine completa con una palette
              limitata a 256 colori.
            </p>
            <p>
              Se ne usi una, tienila breve, riduci il frame rate e diminuisci
              aggressivamente le dimensioni. Un dettaglio importante di ripiego:
              Outlook su Windows mostra <strong>solo il primo fotogramma</strong> di
              una GIF, quindi assicurati che quel primo fotogramma funzioni da solo e
              contenga il tuo messaggio chiave. Per qualsiasi cosa più lunga o
              dettagliata, considera invece di collegare un video ospitato con una
              miniatura di immagine statica &mdash; la nostra guida su{" "}
              <Link href="/it/blog/how-to-compress-gifs-and-when-to-use-video-instead">
                quando usare il video invece delle GIF
              </Link>{" "}
              affronta i compromessi.
            </p>

            <h2 id="checklist">Una rapida checklist pre-invio</h2>
            <p>Prima di premere invio, passa in rassegna questo:</p>
            <ul>
              <li>Immagini di apertura esportate a ~1200px di larghezza, visualizzate a ~600px.</li>
              <li>Foto come JPEG a qualità 70&ndash;80; grafiche e loghi come PNG.</li>
              <li>Ogni immagine sotto ~100&nbsp;KB; carico totale delle immagini intorno a 1&nbsp;MB o meno.</li>
              <li>Immagini ospitate esternamente, mai incorporate in base64.</li>
              <li>Ogni immagine ha un testo alternativo descrittivo e dimensioni esplicite.</li>
              <li>Nessun testo critico o CTA intrappolato dentro un'immagine.</li>
              <li>GIF mantenute brevi con un primo fotogramma autosufficiente.</li>
            </ul>
            <p>
              La compressione è da dove viene la maggior parte di questi vantaggi, e
              puoi farlo tutto in modo privato, proprio nel tuo browser. Ridimensiona i
              tuoi banner con il{" "}
              <Link href="/it/image-resizer">ridimensionatore di immagini</Link>, poi
              comprimi ciascuno con il{" "}
              <Link href="/it/image-compressor">compressore di immagini</Link> &mdash;
              gli asset della tua campagna non lasciano mai il tuo dispositivo, e i
              tuoi iscritti ricevono un'email che si carica nel momento in cui la
              aprono.
            </p>
    </>
  );
}
