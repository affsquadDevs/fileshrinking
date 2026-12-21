import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Perché il mio documento scansionato è così grande (e come risolverlo)",
  description: "Le scansioni gonfiano fino a decine di megabyte perché ogni pagina viene archiviata come immagine ad alta risoluzione. Ecco perché accade e come ridurre le scansioni senza perdere leggibilità.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "Guida pratica", "Compressione"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Scansioni una lettera di tre pagine e ti ritrovi con un file da 25&nbsp;MB. Scansioni una
              ricevuta ed è in qualche modo di 8&nbsp;MB. Nel frattempo gli stessi documenti scritti
              come semplice testo peserebbero pochi kilobyte. Se i PDF scansionati sembrano sempre
              assurdamente pesanti rispetto ai documenti &ldquo;normali&rdquo;, non te
              lo stai immaginando &mdash; e il motivo si riduce a un semplice fatto
              su come funzionano gli scanner. Questo articolo spiega cosa c'è davvero dentro una
              scansione, perché diventa così grande, e come riportarla a una dimensione
              ragionevole mantenendo ogni parola leggibile.
            </p>

            <h2 id="scans-are-images">Una scansione è una pila di fotografie, non testo</h2>
            <p>
              La cosa fondamentale da capire è che uno scanner non legge il tuo
              documento &mdash; lo <strong>fotografa</strong>. Ogni pagina diventa
              un'immagine raster a colori pieni, esattamente come una foto, e quelle immagini vengono
              racchiuse all'interno di un contenitore PDF. Quindi anche una pagina bianca al 99% con
              poche righe di testo nero viene archiviata come milioni di singoli
              pixel, la maggior parte dei quali descrive la carta bianca in minimo dettaglio.
            </p>
            <p>
              Ecco perché un PDF digitato esportato da un elaboratore di testi può essere piccolissimo mentre una
              scansione della <em>stessa</em> pagina è enorme. La versione digitata archivia le
              lettere effettive come testo compatto e istruzioni per i font; la scansione archivia un'
              immagine delle lettere. Una volta che sai che una scansione è in realtà un album fotografico
              travestito, ogni altra causa di gonfiore ha senso.
            </p>

            <h2 id="dpi">La trappola dei DPI: una risoluzione che non vedrai mai</h2>
            <p>
              Il singolo fattore più determinante della dimensione di una scansione è il <strong>DPI</strong> &mdash;
              punti per pollice, la risoluzione con cui lo scanner acquisisce. Molti scanner e
              app di scansione usano come impostazione predefinita 600&nbsp;DPI, e alcuni vanno oltre. Sembra
              una buona cosa &mdash; più dettaglio! &mdash; ma è molto più di
              quanto ti serva per un documento di testo.
            </p>
            <p>
              Poiché la risoluzione è bidimensionale, raddoppiare i DPI all'incirca{" "}
              <strong>quadruplica</strong> il numero di pixel, e quindi la dimensione
              del file. Una pagina scansionata a 600&nbsp;DPI contiene quattro volte i dati della stessa
              pagina a 300&nbsp;DPI, e sedici volte quelli di una scansione a 150&nbsp;DPI. Eppure per
              leggere testo sullo schermo o stampare su una normale stampante da ufficio:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> è perfettamente leggibile per la maggior parte dei documenti
                di testo visualizzati sullo schermo.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> è lo standard per una stampa nitida ed è
                più che sufficiente per praticamente qualsiasi documento quotidiano, inclusi quelli con caratteri
                piccoli.
              </li>
              <li>
                <strong>600&nbsp;DPI e oltre</strong> serve davvero solo per
                lavori d'archivio, disegni al tratto fini, o OCR su caratteri molto piccoli &mdash; e ti
                costa caro in termini di dimensione del file.
              </li>
            </ul>
            <p>
              Per la stragrande maggioranza delle scansioni, passare da 600 a 300&nbsp;DPI riduce
              la dimensione di circa tre quarti senza differenze visibili quando
              leggi o stampi effettivamente il documento.
            </p>

            <h2 id="color-mode">Modalità colore: scansionare carta bianca a colori pieni</h2>
            <p>
              Il secondo grande colpevole è la <strong>profondità di colore</strong>. Molti scanner
              acquisiscono tutto a colori pieni a 24 bit per impostazione predefinita, il che significa che ogni
              pixel &mdash; incluso il vasto mare di sfondo bianco &mdash; viene
              descritto con tre canali di colore. Per una lettera in bianco e nero, questa
              è un'enorme quantità di dati spesa per registrare il fatto che la carta è, di fatto,
              bianca.
            </p>
            <ul>
              <li>
                <strong>Bianco e nero (bitonale)</strong> è ideale per documenti di testo
                semplice senza foto o elementi colorati. È drasticamente
                più piccolo e mantiene il testo nitido.
              </li>
              <li>
                <strong>Scala di grigi</strong> è una buona via di mezzo per documenti con
                sfumature, segni a matita o scrittura a mano leggera che vuoi preservare.
              </li>
              <li>
                <strong>Colori pieni</strong> dovrebbe essere riservato ai documenti in cui il
                colore conta davvero &mdash; sezioni evidenziate, foto a colori, o
                moduli in cui il colore dell'inchiostro è significativo.
              </li>
            </ul>
            <p>
              Abbinare la modalità colore al contenuto può ridurre una scansione di diverse volte
              prima ancora di toccare qualsiasi altra cosa.
            </p>

            <h2 id="wrong-format">Il formato sbagliato dentro il contenitore</h2>
            <p>
              C'è anche una fonte di gonfiore più silenziosa: <em>come</em> ogni immagine di pagina viene
              compressa all'interno del PDF. Alcuni software di scansione archiviano le pagine come
              immagini senza perdita o leggermente compresse, il che va bene per una singola foto
              ma è enormemente dispendioso su decine di pagine. La scelta del codificatore conta
              quanto la risoluzione. Questa è una delle diverse ragioni per cui i PDF si gonfiano in
              generale &mdash; il nostro articolo complementare su{" "}
              <Link href="/it/blog/why-is-my-pdf-so-big">perché i PDF diventano così grandi</Link>{" "}
              analizza gli altri colpevoli comuni, come font duplicati e
              miniature incorporate.
            </p>

            <h2 id="fix-existing">Come ridurre una scansione che hai già fatto</h2>
            <p>
              Il più delle volte scopri il problema <em>dopo</em> che la scansione esiste
              &mdash; è già sul tuo disco a 25&nbsp;MB e il modulo email
              non la accetta. Non hai bisogno di riscansionare. La soluzione è
              sottocampionare le immagini all'interno del PDF e ricomprimerle con un codificatore più
              efficiente, che è esattamente ciò che fa un{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link>. Passare una scansione gonfiata
              attraverso di esso riduce tipicamente il file del 70&ndash;90% perché sta
              attaccando esattamente i due problemi di cui sopra &mdash; DPI eccessivi e
              compressione delle immagini inefficiente &mdash; lasciando il testo perfettamente
              leggibile.
            </p>
            <p>
              Poiché FileShrinking elabora tutto{" "}
              <strong>nel tuo browser</strong>, questo conta soprattutto per le scansioni: i
              documenti che le persone scansionano &mdash; contratti, documenti d'identità, moduli medici, documenti fiscali
              &mdash; sono spesso profondamente personali, e non lasciano mai il tuo dispositivo né vengono
              caricati su un server. Puoi ridurre un passaporto scansionato o un estratto conto
              senza che tocchi affatto internet.
            </p>

            <h2 id="scan-better">Come scansionare più piccolo fin dall'inizio</h2>
            <p>
              Se la scansione non esiste ancora, alcune scelte prevengono il problema
              del tutto:
            </p>
            <ul>
              <li>
                <strong>Imposta la risoluzione a 300&nbsp;DPI</strong> (o 150 per
                documenti destinati solo allo schermo) invece di lasciarla al valore predefinito di 600&nbsp;DPI.
              </li>
              <li>
                <strong>Scegli il bianco e nero o la scala di grigi</strong> per i documenti
                di testo, riservando i colori pieni alle pagine che ne hanno davvero bisogno.
              </li>
              <li>
                <strong>Scansiona direttamente in PDF</strong> invece di salvare ogni pagina come
                un'immagine separata a piena risoluzione e unirle insieme in seguito.
              </li>
              <li>
                <strong>Usa lo scanner di documenti del tuo telefono</strong> se ne hai
                uno &mdash; le moderne app di scansione ritagliano, raddrizzano e comprimono le pagine in modo molto
                più intelligente di molte impostazioni predefinite degli scanner piani.
              </li>
            </ul>

            <h2 id="legibility">La compressione renderà la mia scansione illeggibile?</h2>
            <p>
              Questa è la paura che spinge le persone a inviare file da 25&nbsp;MB, ed è
              per lo più infondata. Il motivo è lo stesso che rende la compressione
              delle immagini con perdita così efficace: stai rimuovendo dettagli che l'occhio e la stampante
              non avrebbero comunque mai colto. Una scansione ridotta da 600 a
              300&nbsp;DPI ha ancora il doppio della risoluzione di uno schermo tipico e
              corrisponde esattamente a una stampante standard. Il risparmio deriva dall'eliminare
              l'eccesso invisibile, non dallo sfocare il tuo testo. Se vuoi il ragionamento più
              approfondito, il nostro articolo esplicativo su{" "}
              <Link href="/it/blog/lossy-vs-lossless-compression">
                compressione con perdita rispetto a quella senza perdita
              </Link>{" "}
              spiega dove ciascuna è appropriata &mdash; e per le scansioni di solo testo, le modalità
              senza perdita o bitonali possono mantenere ogni bordo nitidissimo.
            </p>

            <h2 id="recap">La versione breve</h2>
            <p>
              Le scansioni sono grandi perché ogni pagina viene archiviata come una fotografia ad
              alta risoluzione, di solito con molti più DPI e profondità di colore di quanto il contenuto
              richieda. Per sistemare una scansione che hai già, passala attraverso un{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link> per sottocampionare e
              ricodificare le immagini delle pagine &mdash; spesso riducendo il file dell'80% senza
              alcuna perdita di leggibilità. Per evitare il problema la prossima volta, scansiona a 300&nbsp;DPI
              in bianco e nero o scala di grigi per i documenti di testo. In entrambi i casi, le tue
              pagine restano leggibili e la tua casella di posta resta felice.
            </p>
            <p>
              Hai una scansione sovradimensionata proprio ora? Rilasciala nel{" "}
              <Link href="/it/pdf-compressor">compressore PDF</Link> e guardala rimpicciolirsi
              &mdash; interamente nel tuo browser, senza nulla caricato e senza bisogno di account.
            </p>
    </>
  );
}
