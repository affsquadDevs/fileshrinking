import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "Come scegliere risoluzione e frame rate del video per file più piccoli",
  description: "Come risoluzione e frame rate influenzano le dimensioni di un file video, quali impostazioni scegliere per il web, la messaggistica e gli archivi, e come interagiscono con bitrate e codec.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Video", "Guida", "Compressione"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Quando un file video è troppo grande, la maggior parte delle persone si
              getta subito sul cursore del bitrate &mdash; e il bitrate conta davvero. Ma
              due impostazioni a monte di esso decidono silenziosamente quanto lavoro
              quel bitrate deve svolgere: la
              <strong> risoluzione</strong> (quanti pixel per fotogramma) e il
              <strong> frame rate</strong> (quanti fotogrammi al secondo). Se imposti
              bene questi due parametri per il tuo caso d'uso reale, puoi dimezzare un
              file prima ancora di toccare qualsiasi altra cosa, spesso senza alcuna
              perdita visibile. Se li sbagli, stai pagando per codificare pixel e
              fotogrammi che nessuno noterà mai.
              Ecco come ragionare su entrambi.
            </p>

            <h2 id="why-resolution-dominates">Perché la risoluzione è la leva più importante</h2>
            <p>
              La risoluzione viene solitamente descritta in base alla sua altezza &mdash; 1080p, 720p, 480p
              &mdash; ma ciò che determina le dimensioni del file è il numero totale di pixel,
              che cresce con l'<em>area</em>. Questo ha una conseguenza sorprendente:
              passare dal 1080p (1920&times;1080) al 720p (1280&times;720) non
              elimina un terzo dei pixel, ne elimina ben oltre la metà. Un fotogramma 1080p
              contiene circa 2,07&nbsp;milioni di pixel; un fotogramma 720p ne contiene circa
              0,92&nbsp;milioni. Ecco perché scendere di un livello di risoluzione
              produce così spesso un drastico calo delle dimensioni pur restando nitido su un telefono o in
              un player web incorporato.
            </p>
            <p>
              L'encoder deve descrivere ciascuno di quei pixel per ogni
              fotogramma, quindi meno pixel per fotogramma significano meno byte da spendere. Se il tuo
              video verrà guardato in una piccola finestra &mdash; la demo di un prodotto su una
              landing page, una clip in un thread di Slack, un tutorial incorporato a 640px di larghezza
              &mdash; codificarlo in 4K è puro spreco. Lo schermo di chi guarda o il
              player lo ridimensioneranno comunque, buttando via il dettaglio che hai pagato per
              memorizzare.
            </p>

            <h2 id="pick-resolution">Scegli una risoluzione in base a dove verrà effettivamente riprodotto</h2>
            <p>
              Adatta la risoluzione alla dimensione massima in cui il video verrà realisticamente
              visualizzato, non alla dimensione con cui l'hai registrato:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; vale la pena mantenerlo solo per
                la visione su grandi schermi, i master d'archivio o i filmati che ritaglierai e
                rimonterai. Quasi mai necessario per la condivisione o il web.
              </li>
              <li>
                <strong>1080p</strong> &mdash; l'impostazione predefinita sensata per la maggior parte dei
                video online: nitido su laptop e TV, e con dimensioni ancora ragionevoli.
              </li>
              <li>
                <strong>720p</strong> &mdash; eccellente per app di messaggistica, e-mail,
                registrazioni dello schermo e tutto ciò che viene riprodotto in una finestra di dimensioni modeste.
                Spesso indistinguibile dal 1080p su un telefono.
              </li>
              <li>
                <strong>480p e inferiori</strong> &mdash; vanno bene per miniature, anteprime
                rapide o per rispettare un limite di dimensione rigido quando nient'altro rientra.
              </li>
            </ul>
            <p>
              Una buona abitudine: prima di esportare, controlla la larghezza effettiva in pixel del
              contenitore in cui vivrà il video. Se una pagina mostra la tua clip a 800px
              di larghezza, ha poco senso spedire 1920px di larghezza &mdash; 1280px (720p)
              ti copre con un margine per i display ad alta densità. Quando devi ridurre
              una clip, il{" "}
              <Link href="/it/video-compressor">compressore video</Link> ti permette di cambiare
              la risoluzione e ricodificare interamente nel browser, così puoi confrontare la
              dimensione in uscita con l'originale senza caricare il file da nessuna parte.
            </p>

            <h2 id="frame-rate">Frame rate: una fluidità di cui potresti non avere bisogno</h2>
            <p>
              Il frame rate è la seconda leva ed è ampiamente frainteso. Più
              fotogrammi al secondo significano un movimento più fluido, ma significano anche più fotogrammi da
              codificare &mdash; e la relazione con le dimensioni del file è all'incirca lineare.
              Dimezzare il frame rate rimuove metà dei fotogrammi che l'encoder deve
              descrivere. La domanda è se i tuoi contenuti traggano davvero vantaggio dai
              fotogrammi extra.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;fps</strong> &mdash; l'intervallo standard per
                video con una persona che parla, interviste, tutorial e la maggior parte dei contenuti online.
                24&nbsp;fps è lo standard cinematografico; 30&nbsp;fps è comune per il web
                e i filmati da telefono. Entrambi appaiono perfettamente naturali.
              </li>
              <li>
                <strong>60&nbsp;fps</strong> &mdash; davvero utile per il movimento rapido:
                sport, catture di gameplay, filmati d'azione o qualsiasi cosa tu voglia rallentare.
                Per una registrazione statica dello schermo o una persona che parla, per lo più
                raddoppia solo le dimensioni del file senza alcun guadagno percepibile.
              </li>
              <li>
                <strong>Sotto i 24&nbsp;fps</strong> &mdash; il movimento inizia ad apparire
                a scatti. Va bene per una cattura dello schermo in stile presentazione, ma evitalo per
                qualsiasi cosa con un movimento reale.
              </li>
            </ul>
            <p>
              La regola pratica: se la tua sorgente è stata registrata a 60&nbsp;fps ma il
              contenuto ha poco movimento, ricodificare a 30&nbsp;fps può eliminare una gran
              parte del file senza perdite significative. Non fare però il contrario
              &mdash; interpolare fino a un frame rate più alto di quello catturato
              aggiunge byte senza aggiungere vera fluidità.
            </p>

            <h2 id="how-they-interact">Come interagiscono risoluzione, frame rate e bitrate</h2>
            <p>
              Queste tre impostazioni non sono indipendenti. Il bitrate è il budget di byte
              al secondo che l'encoder può spendere; risoluzione e frame rate decidono
              quanti pixel quel budget deve coprire. Se mantieni una risoluzione e un
              frame rate elevati ma tagli il bitrate per forzare il file a essere più piccolo, l'encoder
              esaurisce il budget e ottieni i brutti risultati che tutti
              riconoscono: cieli a blocchi, movimenti sbavati e dettagli poltigliosi.
            </p>
            <p>
              L'ordine di operazioni più intelligente è <strong>ridurre prima pixel e fotogrammi</strong>,
              poi impostare un bitrate adeguato a ciò che rimane. Una clip a 720p
              30&nbsp;fps ha bisogno di molto meno bitrate per apparire nitida rispetto a una a 1080p
              60&nbsp;fps, perché c'è semplicemente meno informazione da preservare al
              secondo. Se vuoi approfondire come il bitrate si lega alla qualità
              percepita e alle dimensioni del file, la nostra spiegazione su{" "}
              <Link href="/it/blog/what-is-bitrate-and-how-it-affects-file-size">cos'è
              il bitrate e come influisce sulle dimensioni del file</Link> copre i compromessi nel
              dettaglio.
            </p>

            <h2 id="codec-note">Non dimenticare il codec</h2>
            <p>
              Risoluzione e frame rate decidono quanto c'è da comprimere; il codec
              decide con quale efficienza viene compresso. Un codec più vecchio come l'H.264
              produrrà un file notevolmente più grande rispetto a uno moderno come l'H.265 o
              VP9/AV1 a parità di risoluzione e qualità. Quindi due clip con identiche
              impostazioni 720p 30&nbsp;fps possono differire sostanzialmente nelle dimensioni a seconda
              del codec e del contenitore. Se stai valutando le scelte di contenitore e codec,
              il confronto in{" "}
              <Link href="/it/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> è un buon complemento a questa guida &mdash; scegli la risoluzione
              giusta qui, poi scegli il contenitore giusto lì.
            </p>

            <h2 id="audio-too">Due parole sulla traccia audio</h2>
            <p>
              È facile fissarsi sull'immagine e dimenticare che anche il flusso audio
              consuma byte. Per un video parlato o una registrazione dello schermo, un audio
              mono o stereo a bitrate moderato è più che sufficiente; raramente c'è un motivo per spedire
              un audio di qualità da studio dentro una clip web. Se l'audio costituisce una parte
              significativa del tuo file, comprimerlo separatamente può aiutare &mdash; il{" "}
              <Link href="/it/audio-compressor">compressore audio</Link> è comodo quando
              lavori con una colonna sonora o un voiceover autonomo.
            </p>

            <h2 id="workflow">Un flusso di lavoro semplice e ripetibile</h2>
            <p>
              Mettendo tutto insieme, la ricetta per un video più piccolo che appaia comunque
              bene è breve:
            </p>
            <ul>
              <li>
                <strong>Decidi dove verrà riprodotto</strong> e scegli la risoluzione
                più piccola che appaia ancora nitida lì &mdash; di solito 1080p o 720p.
              </li>
              <li>
                <strong>Adatta il frame rate al movimento.</strong> 24&ndash;30&nbsp;fps
                per video parlati e cattura dello schermo, 60&nbsp;fps solo per azioni
                davvero veloci.
              </li>
              <li>
                <strong>Poi imposta il bitrate</strong> in base al carico ridotto di pixel e
                fotogrammi, abbassandolo finché non vedi artefatti, poi risalendo di una
                tacca.
              </li>
              <li>
                <strong>Lavora sempre dal file originale</strong> di alta qualità, non da una
                clip già ricodificata, per evitare di accumulare artefatti di compressione.
              </li>
            </ul>
            <p>
              Ciascuno di questi passaggi si combina con gli altri, ed è per questo che insieme danno
              risparmi così notevoli. Provalo su un file reale: trascina una clip nel{" "}
              <Link href="/it/video-compressor">compressore video</Link>, abbassa la
              risoluzione e il frame rate per adattarli a dove verrà effettivamente
              guardato e confronta il risultato. Tutto gira nel tuo browser, quindi il
              video non lascia mai il tuo dispositivo e puoi sperimentare liberamente.
            </p>
    </>
  );
}
