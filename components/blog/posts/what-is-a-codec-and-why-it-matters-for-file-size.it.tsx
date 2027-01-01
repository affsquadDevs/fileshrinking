import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-a-codec-and-why-it-matters-for-file-size",
  title: "Cos'è un codec e perché conta più dell'estensione del file",
  description: "La differenza tra un contenitore e un codec, perché H.264, HEVC, AV1, AAC e Opus cambiano così tanto la dimensione del file e come scegliere quello giusto.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Video", "Audio", "Fondamenti"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Due file video possono entrambi terminare in <code>.mp4</code>, avere la stessa durata e
              risoluzione, eppure uno è tre volte più grande dell'altro. Due file
              audio possono entrambi essere <code>.m4a</code> e suonare in modo sensibilmente diverso alla
              stessa dimensione. Il motivo in entrambi i casi è lo stesso, ed è l'idea più
              fraintesa nei file multimediali: l'estensione non ti dice quasi nulla
              su come il file è stato effettivamente codificato. Ciò che conta è il{" "}
              <strong>codec</strong>. Comprendere la differenza tra un codec e un
              contenitore è la chiave per prevedere &mdash; e controllare &mdash; la dimensione
              e la qualità del file.
            </p>

            <h2 id="container-vs-codec">Contenitore vs. codec: la scatola e ciò che c'è dentro</h2>
            <p>
              Un file multimediale ha due livelli separati, e le persone li confondono costantemente.
            </p>
            <ul>
              <li>
                <strong>Il contenitore</strong> è l'involucro &mdash; la parte che
                determina l'estensione del file. <code>.mp4</code>, <code>.mkv</code>,{" "}
                <code>.mov</code> e <code>.webm</code> sono contenitori. Il compito di un contenitore
                è raggruppare insieme lo stream video, lo stream audio,
                i sottotitoli, i capitoli e i metadati, e mantenerli sincronizzati. Pensalo come
                una scatola con scomparti etichettati.
              </li>
              <li>
                <strong>Il codec</strong> è il metodo di compressione vero e proprio usato
                <em>dentro</em> la scatola per trasformare pixel grezzi o onde sonore in un
                numero gestibile di byte. <code>H.264</code>, <code>HEVC</code>
                (H.265), <code>AV1</code> e <code>VP9</code> sono codec video;{" "}
                <code>AAC</code>, <code>MP3</code> e <code>Opus</code> sono codec
                audio. Il codec è dove avviene il vero lavoro sul rapporto dimensione-qualità.
              </li>
            </ul>
            <p>
              La parola &ldquo;codec&rdquo; è l'abbreviazione di{" "}
              <strong>co</strong>der&ndash;<strong>dec</strong>oder: l'algoritmo che
              codifica il contenuto multimediale quando lo salvi e lo decodifica quando lo riproduci.
              Un contenitore può contenere molti codec diversi &mdash; un MP4 potrebbe contenere
              video H.264 o HEVC o AV1 &mdash; il che è esattamente il motivo per cui l'estensione
              da sola non può prevedere la dimensione del file. Per il lato contenitore di questa
              storia, la nostra{" "}
              <Link href="/it/blog/mp4-vs-webm-vs-mov-vs-mkv">guida a MP4 vs. WebM vs.
              MOV vs. MKV</Link> approfondisce.
            </p>

            <h2 id="why-codec-drives-size">Perché il codec determina la dimensione del file</h2>
            <p>
              Il video grezzo e non compresso è enorme &mdash; un singolo minuto di filmato a 1080p
              può arrivare a gigabyte. I codec rendono il video utilizzabile scartando
              informazioni che è improbabile tu noti e descrivendo il resto in modo molto più
              efficiente. Più intelligente è l'algoritmo del codec, più può
              comprimere a parità di qualità visiva. È tutto qui il gioco.
            </p>
            <p>
              Un codec più recente è essenzialmente un migliore insieme di trucchi: previsione del
              movimento più sofisticata (descrivere un fotogramma come &ldquo;per lo più come l'ultimo,
              ma questa regione si è spostata a sinistra&rdquo;), modi più intelligenti di codificare le aree piatte e
              un controllo più fine su dove spendere i byte. Questi miglioramenti sono il motivo per cui un clip
              codificato in AV1 può essere drasticamente più piccolo dello stesso clip in H.264
              pur apparendo identico. Il compromesso è che i codec più astuti richiedono più
              potenza di calcolo per codificare e, a volte, per riprodurre.
            </p>

            <h2 id="video-codecs">I codec video che incontrerai</h2>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; il vecchio affidabile. Si riproduce su
                essenzialmente ogni dispositivo, browser e TV prodotto negli ultimi 15 anni.
                Non è il più efficiente, ma la sua compatibilità universale lo rende
                il valore predefinito sicuro quando non sei sicuro di dove verrà aperto un file.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; all'incirca il 40&ndash;50% più piccolo di
                H.264 a parità di qualità. È quello in cui registra la maggior parte dei telefoni moderni. Il
                problema è la licenza dei brevetti, che significa che il supporto dei browser è irregolare
                &mdash; ottimo all'interno dell'ecosistema Apple, meno affidabile sul
                web aperto.
              </li>
              <li>
                <strong>VP9</strong> &mdash; il codec esente da royalty di Google, simile
                in efficienza a HEVC, ampiamente usato da YouTube e ben supportato nei
                browser tramite WebM.
              </li>
              <li>
                <strong>AV1</strong> &mdash; l'attuale stato dell'arte ed
                esente da royalty. Batte HEVC e VP9 sulla compressione, risparmiando spesso
                un ulteriore 20&ndash;30%, e il supporto dei browser è ora ampio. Il costo è la
                codifica lenta, quindi brilla soprattutto per i contenuti codificati una volta e
                guardati molte volte.
              </li>
            </ul>
            <p>
              Puoi leggere di più su come la risoluzione e il frame rate interagiscono con questi
              codec nella nostra{" "}
              <Link href="/it/blog/how-to-choose-video-resolution-and-fps-for-smaller-files">
              guida alla risoluzione video e agli FPS</Link>.
            </p>

            <h2 id="audio-codecs">I codec audio che incontrerai</h2>
            <ul>
              <li>
                <strong>MP3</strong> &mdash; antico e riproducibile universalmente. Non il
                più efficiente, ma si apre ovunque, il che lo tiene in circolazione.
              </li>
              <li>
                <strong>AAC</strong> &mdash; il valore predefinito moderno all'interno dei file MP4 e M4A.
                Suono migliore dell'MP3 allo stesso bitrate, e supportato
                ovunque conti. Questa è la scelta sensata per la maggior parte delle persone.
              </li>
              <li>
                <strong>Opus</strong> &mdash; il codec audio aperto più efficiente,
                eccellente sia per la voce che per la musica, e lo standard all'interno di WebM. A
                bitrate bassi è notevolmente buono, motivo per cui domina lo streaming
                e le chiamate. Il supporto al di fuori dei browser è più ristretto rispetto all'AAC.
              </li>
            </ul>
            <p>
              Si applica la stessa logica contenitore-contro-codec: un file <code>.m4a</code>
              è un contenitore che ospita audio AAC, mentre la qualità e la dimensione derivano dalla
              codifica AAC e dal suo bitrate. Per il quadro completo di come il bitrate governi
              l'equilibrio dimensione-qualità, consulta{" "}
              <Link href="/it/blog/what-is-bitrate-and-how-it-affects-file-size">il nostro
              approfondimento sul bitrate</Link>.
            </p>

            <h2 id="how-to-choose">Come scegliere un codec nella pratica</h2>
            <p>
              Raramente scegli un codec nel vuoto; lo scegli in base a dove va a finire il
              file. Alcune regole empiriche:
            </p>
            <ul>
              <li>
                <strong>Massima compatibilità</strong> &mdash; stai inviando un video a
                qualcuno e non hai idea di cosa userà per aprirlo? Scegli
                <strong>video H.264 con audio AAC in un MP4</strong>. Niente è più
                universalmente riproducibile.
              </li>
              <li>
                <strong>File più piccolo per il web moderno</strong> &mdash; pubblichi su
                un sito che controlli, dove la maggior parte dei visitatori usa un browser attuale? Propendi
                per <strong>AV1 o VP9 in WebM</strong> per il miglior
                rapporto dimensione-qualità.
              </li>
              <li>
                <strong>Ecosistema Apple</strong> &mdash; resti all'interno di iPhone, iPad
                e Mac? <strong>HEVC</strong> ti offre file piccoli con accelerazione
                hardware ovunque.
              </li>
              <li>
                <strong>Audio per il parlato</strong> &mdash; i podcast e le note vocali
                si comprimono estremamente bene in <strong>Opus</strong> o AAC a basso bitrate,
                poiché il parlato ha bisogno di molti meno byte rispetto alla musica.
              </li>
            </ul>

            <h2 id="recompression-warning">Un avvertimento sulla ricodifica</h2>
            <p>
              Ogni volta che ricodifichi un file con perdita con un codec con perdita, perdi un
              po' di qualità &mdash; la stessa perdita di generazione che colpisce i JPEG. Quindi
              resisti alla tentazione di far rimbalzare un clip da un codec all'altro. Parti dalla
              sorgente della massima qualità che hai, decidi il codec di destinazione una sola volta e
              codifica direttamente in esso. Cambiare solo il contenitore (per esempio, re-incapsulare
              lo stesso stream H.264 da MOV in MP4) è diverso: poiché il codec
              rimane intatto, spesso si può fare senza ricodificare e quindi
              senza alcuna perdita di qualità.
            </p>

            <h2 id="takeaway">La conclusione</h2>
            <p>
              L'estensione è la scatola; il codec è ciò che c'è dentro, e il codec
              è ciò che effettivamente determina quanto è grande il tuo file e quanto appare buono.
              Quando la compatibilità è la priorità, H.264 e AAC in un MP4 sono la coppia
              universale sicura. Quando la dimensione del file è la priorità e controlli la riproduzione,
              codec più recenti come AV1 e Opus offrono molto di più con molti meno byte. Una volta
              che sai quale livello stai davvero regolando, puoi smettere di indovinare perché un
              file è risultato della dimensione che è.
            </p>
            <p>
              Pronto a metterlo in pratica? Riduci un clip con il{" "}
              <Link href="/it/video-compressor">compressore video</Link> o rifila una
              traccia con il{" "}
              <Link href="/it/audio-compressor">compressore audio</Link> &mdash; entrambi funzionano
              interamente nel tuo browser, quindi i tuoi file non vengono mai caricati da nessuna parte.
            </p>
    </>
  );
}
