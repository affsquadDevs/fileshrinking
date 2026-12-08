import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-bitrate-and-how-it-affects-file-size",
  title: "Cos'è il bitrate e come influisce su dimensioni del file e qualità",
  description: "Una guida in parole semplici al bitrate per audio e video: costante vs variabile, come determina le dimensioni del file, i valori target che suonano e appaiono bene e gli errori comuni.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["Audio", "Video", "Fondamenti", "Compressione"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Se ti sei mai chiesto perché una canzone di tre minuti pesa 3&nbsp;MB e
              un'altra 30&nbsp;MB, o perché due video della stessa durata possono
              differire di dieci volte in dimensione, la risposta è quasi sempre il
              <strong>bitrate</strong>. È il numero più importante in assoluto nella
              compressione audio e video, e comprenderlo elimina le congetture dalla
              riduzione dei file multimediali. Questa guida spiega cos'è il bitrate,
              come si bilancia con la qualità e quali valori puntare davvero.
            </p>

            <h2 id="what-is-bitrate">Cos'è davvero il bitrate</h2>
            <p>
              Il bitrate è semplicemente la quantità di dati usati per rappresentare{" "}
              <strong>un secondo</strong> di audio o video. Si misura in bit al secondo,
              di solito scritto come <strong>kbps</strong> (migliaia di bit al secondo)
              per l'audio e <strong>Mbps</strong> (milioni) per il video. Un MP3 a
              128&nbsp;kbps usa 128.000 bit &mdash; circa 16 kilobyte &mdash; per ogni
              secondo di suono.
            </p>
            <p>
              Quella definizione porta direttamente al modello mentale più utile in
              tutta la compressione multimediale: la dimensione del file è semplicemente
              il bitrate moltiplicato per la durata. Più bit al secondo significano più
              dettaglio preservato, ma anche un file più grande. Tutto il resto è un
              affinamento di questo unico compromesso.
            </p>

            <h2 id="the-size-formula">La formula delle dimensioni del file</h2>
            <p>
              Poiché il bitrate è dati al secondo, puoi stimare la dimensione di un file
              ancora prima di esportarlo. La formula approssimativa è:
            </p>
            <p>
              <code>dimensione file = bitrate &times; durata</code>
            </p>
            <p>
              Per esempio, una canzone di 4 minuti a 320&nbsp;kbps risulta
              approssimativamente 320&nbsp;kbps &times; 240&nbsp;secondi = 76.800
              kilobit, ovvero circa 9,6&nbsp;megabyte. Abbassala a 128&nbsp;kbps e la
              stessa canzone è intorno ai 3,8&nbsp;MB. Per il video aggiungi il bitrate
              audio sopra quello video, ma il principio è identico: per prevedere la
              dimensione, moltiplica il bitrate totale per la durata. Ecco perché
              ridurre il bitrate è il modo più diretto per centrare un obiettivo di
              dimensione &mdash; stai girando l'unica manopola che si collega
              direttamente ai megabyte.
            </p>

            <h2 id="cbr-vs-vbr">Bitrate costante vs variabile (CBR vs VBR)</h2>
            <p>
              Non tutti i secondi di un file sono ugualmente complessi. Una pausa
              silenziosa o un'inquadratura statica richiedono molti meno bit di un
              piatto che si infrange o di una scena d'azione veloce. Gli encoder
              gestiscono questo in uno di due modi:
            </p>
            <ul>
              <li>
                <strong>Bitrate costante (CBR)</strong> spende lo stesso numero di bit
                su ogni secondo indipendentemente dalla complessità. È prevedibile e
                adatto allo streaming, ma spreca bit sui passaggi semplici e può
                affamare quelli complessi.
              </li>
              <li>
                <strong>Bitrate variabile (VBR)</strong> permette all'encoder di
                spendere più bit sui momenti difficili e meno su quelli facili,
                puntando a una <em>qualità</em> costante anziché a una dimensione
                costante. A parità di dimensione media del file, il VBR quasi sempre
                appare e suona meglio.
              </li>
            </ul>
            <p>
              Per la maggior parte degli scopi il VBR è la scelta migliore. L'unica
              volta in cui il CBR vince ancora è quando qualcosa a valle necessita di un
              flusso di dati prevedibile e costante &mdash; certe dirette streaming e
              vecchi lettori hardware, per esempio.
            </p>

            <h2 id="audio-targets">Valori di bitrate audio che suonano bene</h2>
            <p>
              Per i formati audio con perdita come MP3 e AAC, i benefici diminuiscono
              bruscamente oltre un certo punto &mdash; la maggior parte degli
              ascoltatori non distingue i 256&nbsp;kbps da un originale senza perdita su
              apparecchiature ordinarie. Valori pratici:
            </p>
            <ul>
              <li>
                <strong>Parlato, podcast, audiolibri:</strong> 64&ndash;96&nbsp;kbps
                sono più che sufficienti. La voce è semplice e i bitrate più bassi
                mantengono piccole le dimensioni di download.
              </li>
              <li>
                <strong>Musica per l'ascolto casuale:</strong> 128&ndash;192&nbsp;kbps
                offrono un buon equilibrio tra dimensione e qualità per la maggior parte
                delle persone.
              </li>
              <li>
                <strong>Musica di alta qualità:</strong> 256&ndash;320&nbsp;kbps per
                l'ascolto critico o quando vuoi un margine.
              </li>
            </ul>
            <p>
              Anche i codec moderni contano qui: AAC e Opus offrono una qualità
              nettamente migliore di MP3 a parità di bitrate, quindi un file Opus a
              96&nbsp;kbps può rivaleggiare con un MP3 a 128&nbsp;kbps. La nostra guida
              su{" "}
              <Link href="/it/blog/how-to-compress-audio-files">come comprimere i file
              audio</Link> approfondisce la scelta di un codec, e puoi provare diversi
              bitrate nel browser con il{" "}
              <Link href="/it/audio-compressor">compressore audio</Link>.
            </p>

            <h2 id="video-targets">Valori di bitrate video per risoluzione</h2>
            <p>
              Il video è più complicato perché il bitrate giusto dipende dalla
              risoluzione, dal frame rate e da quanto movimento c'è sullo schermo. Come
              punto di partenza per codec moderni ed efficienti come H.264:
            </p>
            <ul>
              <li>
                <strong>720p:</strong> circa 2&ndash;4&nbsp;Mbps per contenuti tipici.
              </li>
              <li>
                <strong>1080p:</strong> circa 4&ndash;8&nbsp;Mbps, tendendo verso l'alto
                per movimenti veloci come sport o gameplay.
              </li>
              <li>
                <strong>4K:</strong> circa 15&ndash;25&nbsp;Mbps con H.264, anche se
                codec più recenti come H.265 e AV1 raggiungono la stessa qualità a
                valori sostanzialmente più bassi.
              </li>
            </ul>
            <p>
              Risoluzione e bitrate devono muoversi insieme. Spingere un bitrate enorme
              a bassa risoluzione spreca spazio, mentre un'alta risoluzione affamata di
              bitrate produce risultati a blocchi e sbavati che appaiono peggio di
              quanto apparirebbe una risoluzione più bassa. Se un video deve rispettare
              un limite di dimensione, abbassare insieme la risoluzione <em>e</em> il
              bitrate è di solito più intelligente che schiacciare solo il bitrate. Il{" "}
              <Link href="/it/video-compressor">compressore video</Link> ti permette di
              regolare entrambi e vedere l'anteprima del risultato.
            </p>

            <h2 id="two-pass">Perché la codifica a due passaggi aiuta</h2>
            <p>
              Quando devi centrare una dimensione target specifica &mdash; diciamo, un
              video sotto i 25&nbsp;MB per email &mdash; vale la pena conoscere la{" "}
              <strong>codifica a due passaggi</strong>. Nel primo passaggio l'encoder
              analizza l'intero file per vedere quali sezioni sono complesse, e nel
              secondo passaggio distribuisce il tuo budget di bit in modo intelligente,
              spendendo di più dove conta. Richiede più tempo di un singolo passaggio ma
              produce una qualità migliore a una dimensione target fissa, che è
              esattamente ciò che vuoi quando la dimensione non è negoziabile.
            </p>

            <h2 id="mistakes">Errori comuni sul bitrate</h2>
            <p>
              Alcune trappole colgono ripetutamente le persone:
            </p>
            <ul>
              <li>
                <strong>Aumentare il bitrate oltre quello della fonte.</strong> Ricodificare
                un MP3 a 128&nbsp;kbps a 320&nbsp;kbps non ripristina il dettaglio perso
                &mdash; crea solo un file più grande che contiene lo stesso audio
                degradato. Non puoi mai aggiungere di nuovo una qualità che era già
                stata scartata.
              </li>
              <li>
                <strong>Inseguire i numeri invece di ascoltare o guardare.</strong>
                Il bitrate interagisce con il codec, il contenuto e le impostazioni
                dell'encoder. Fidati dei tuoi occhi e delle tue orecchie più che di un
                valore target.
              </li>
              <li>
                <strong>Ignorare il codec.</strong> Un codec moderno a un bitrate più
                basso spesso batte uno vecchio a un bitrate più alto, quindi confrontare
                i bitrate tra formati è di per sé privo di senso.
              </li>
              <li>
                <strong>Dimenticare la traccia audio nel video.</strong> Un flusso
                audio gonfiato può aggiungere silenziosamente megabyte; impostalo a un
                ragionevole 128&nbsp;kbps o giù di lì a meno che tu non abbia un motivo
                per non farlo.
              </li>
            </ul>

            <h2 id="recap">Mettendo tutto insieme</h2>
            <p>
              Il bitrate è la quantità di dati spesi al secondo, ed è la leva che
              collega la qualità alla dimensione del file. Usa il bitrate variabile per
              risultati migliori a una data dimensione, abbina sensatamente risoluzione
              e bitrate, scegli valori appropriati al contenuto e non provare mai a
              gonfiare la qualità alzando il bitrate oltre la fonte. Una volta che pensi
              in bit al secondo, centrare un limite di dimensione smette di essere
              tentativi ed errori. Provalo tu stesso con il{" "}
              <Link href="/it/audio-compressor">compressore audio</Link> e il{" "}
              <Link href="/it/video-compressor">compressore video</Link> &mdash;
              entrambi girano interamente nel tuo browser, quindi i tuoi file non
              vengono mai caricati da nessuna parte.
            </p>
    </>
  );
}
