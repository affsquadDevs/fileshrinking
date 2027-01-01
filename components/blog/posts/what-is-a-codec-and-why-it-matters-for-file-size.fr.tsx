import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-a-codec-and-why-it-matters-for-file-size",
  title: "Qu'est-ce qu'un codec, et pourquoi il compte plus que l'extension du fichier",
  description: "La différence entre un conteneur et un codec, pourquoi H.264, HEVC, AV1, AAC et Opus changent tant la taille du fichier, et comment choisir le bon.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Vidéo", "Audio", "Fondamentaux"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Deux fichiers vidéo peuvent tous deux se terminer par <code>.mp4</code>,
              avoir la même durée et la même résolution, et pourtant l'un est trois fois
              plus volumineux que l'autre. Deux fichiers audio peuvent tous deux être
              en <code>.m4a</code> et sonner nettement différemment à taille égale. La
              raison est la même dans les deux cas, et c'est l'idée la plus mal comprise
              des fichiers multimédias : l'extension ne vous dit presque rien sur la
              façon dont le fichier a réellement été encodé. Ce qui compte, c'est le{" "}
              <strong>codec</strong>. Comprendre la différence entre un codec et un
              conteneur est la clé pour prédire &mdash; et contrôler &mdash; la taille
              et la qualité du fichier.
            </p>

            <h2 id="container-vs-codec">Conteneur vs codec : la boîte et ce qu'il y a à l'intérieur</h2>
            <p>
              Un fichier multimédia a deux couches distinctes, et les gens les
              confondent constamment.
            </p>
            <ul>
              <li>
                <strong>Le conteneur</strong> est l'enveloppe &mdash; la partie qui
                détermine l'extension du fichier. <code>.mp4</code>, <code>.mkv</code>,{" "}
                <code>.mov</code> et <code>.webm</code> sont des conteneurs. Le rôle
                d'un conteneur est de regrouper le flux vidéo, le flux audio, les
                sous-titres, les chapitres et les métadonnées, et de les maintenir
                synchronisés. Voyez-le comme une boîte à compartiments étiquetés.
              </li>
              <li>
                <strong>Le codec</strong> est la méthode de compression réelle utilisée
                <em>à l'intérieur</em> de la boîte pour transformer les pixels bruts ou
                les ondes sonores en un nombre gérable d'octets. <code>H.264</code>,
                <code>HEVC</code> (H.265), <code>AV1</code> et <code>VP9</code> sont des
                codecs vidéo ;{" "}
                <code>AAC</code>, <code>MP3</code> et <code>Opus</code> sont des codecs
                audio. C'est dans le codec que se fait le vrai travail de taille contre
                qualité.
              </li>
            </ul>
            <p>
              Le mot « codec » est l'abréviation de{" "}
              <strong>co</strong>deur&ndash;<strong>déc</strong>odeur : l'algorithme qui
              encode le média lorsque vous l'enregistrez et le décode lorsque vous le
              lisez. Un conteneur peut contenir de nombreux codecs différents &mdash;
              un MP4 peut contenir de la vidéo H.264, HEVC ou AV1 &mdash; ce qui
              explique précisément pourquoi l'extension seule ne peut pas prédire la
              taille du fichier. Pour le côté conteneur de cette histoire, notre{" "}
              <Link href="/fr/blog/mp4-vs-webm-vs-mov-vs-mkv">guide MP4 vs WebM vs
              MOV vs MKV</Link> va plus loin.
            </p>

            <h2 id="why-codec-drives-size">Pourquoi le codec détermine la taille du fichier</h2>
            <p>
              La vidéo brute et non compressée est énorme &mdash; une seule minute de
              séquence en 1080p peut atteindre plusieurs gigaoctets. Les codecs rendent
              la vidéo utilisable en jetant les informations que vous ne risquez pas de
              remarquer et en décrivant le reste bien plus efficacement. Plus
              l'algorithme du codec est intelligent, plus il peut compresser à qualité
              visuelle égale. C'est tout l'enjeu.
            </p>
            <p>
              Un codec plus récent est essentiellement un meilleur ensemble d'astuces :
              une prédiction de mouvement plus sophistiquée (décrire une image comme
              « essentiellement comme la précédente, mais cette région s'est déplacée
              vers la gauche »), des manières plus intelligentes d'encoder les zones
              uniformes, et un contrôle plus fin de l'endroit où dépenser les octets.
              Ces améliorations expliquent pourquoi un clip encodé en AV1 peut être
              considérablement plus petit que le même clip en H.264 tout en paraissant
              identique. Le compromis est que les codecs plus ingénieux nécessitent plus
              de puissance de calcul pour encoder et, parfois, pour lire.
            </p>

            <h2 id="video-codecs">Les codecs vidéo que vous rencontrerez</h2>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; le vieux fidèle. Il se lit sur
                pratiquement tous les appareils, navigateurs et téléviseurs fabriqués
                au cours des 15 dernières années. Il n'est pas le plus efficace, mais
                sa compatibilité universelle en fait la valeur par défaut sûre quand
                vous ne savez pas où un fichier sera ouvert.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; environ 40&ndash;50&nbsp;% plus
                petit que le H.264 à qualité égale. C'est ce dans quoi la plupart des
                téléphones modernes enregistrent. Le hic est la licence de brevets, ce
                qui signifie que la prise en charge des navigateurs est inégale &mdash;
                excellente dans l'écosystème d'Apple, moins fiable sur le web ouvert.
              </li>
              <li>
                <strong>VP9</strong> &mdash; le codec libre de redevances de Google,
                d'une efficacité similaire au HEVC, largement utilisé par YouTube et
                bien pris en charge dans les navigateurs via WebM.
              </li>
              <li>
                <strong>AV1</strong> &mdash; l'état de l'art actuel et libre de
                redevances. Il surpasse le HEVC et le VP9 en compression, économisant
                souvent 20&ndash;30&nbsp;% de plus, et la prise en charge des
                navigateurs est maintenant large. Le coût est un encodage lent, donc il
                brille le plus pour le contenu encodé une fois et regardé de nombreuses
                fois.
              </li>
            </ul>
            <p>
              Vous pouvez en lire davantage sur la façon dont la résolution et la
              fréquence d'images interagissent avec ces codecs dans notre{" "}
              <Link href="/fr/blog/how-to-choose-video-resolution-and-fps-for-smaller-files">
              guide sur la résolution vidéo et les FPS</Link>.
            </p>

            <h2 id="audio-codecs">Les codecs audio que vous rencontrerez</h2>
            <ul>
              <li>
                <strong>MP3</strong> &mdash; ancien et lisible universellement. Pas le
                plus efficace, mais il s'ouvre partout, ce qui le maintient en vie.
              </li>
              <li>
                <strong>AAC</strong> &mdash; la valeur par défaut moderne dans les
                fichiers MP4 et M4A. Meilleur son que le MP3 au même débit, et pris en
                charge partout où cela compte. C'est le choix raisonnable pour la
                plupart des gens.
              </li>
              <li>
                <strong>Opus</strong> &mdash; le codec audio ouvert le plus efficace,
                excellent à la fois pour la voix et la musique, et le standard dans
                WebM. À bas débit, il est remarquablement bon, ce qui explique sa
                domination du streaming et des appels. La prise en charge en dehors des
                navigateurs est plus restreinte que celle de l'AAC.
              </li>
            </ul>
            <p>
              La même logique conteneur contre codec s'applique : un fichier
              <code>.m4a</code> est un conteneur contenant de l'audio AAC, tandis que la
              qualité et la taille proviennent de l'encodage AAC et de son débit. Pour
              un tableau complet de la façon dont le débit régit l'équilibre
              taille-qualité, consultez{" "}
              <Link href="/fr/blog/what-is-bitrate-and-how-it-affects-file-size">notre
              explication sur le débit</Link>.
            </p>

            <h2 id="how-to-choose">Comment choisir un codec en pratique</h2>
            <p>
              Vous choisissez rarement un codec dans le vide ; vous le choisissez pour
              correspondre à la destination du fichier. Quelques règles empiriques :
            </p>
            <ul>
              <li>
                <strong>Compatibilité maximale</strong> &mdash; vous envoyez une vidéo
                à quelqu'un et vous n'avez aucune idée de ce qu'il utilisera pour
                l'ouvrir ? Choisissez <strong>de la vidéo H.264 avec de l'audio AAC
                dans un MP4</strong>. Rien n'est plus universellement lisible.
              </li>
              <li>
                <strong>Fichier le plus petit pour le web moderne</strong> &mdash; vous
                publiez sur un site que vous contrôlez, où la plupart des visiteurs
                utilisent un navigateur actuel ? Penchez vers
                <strong>l'AV1 ou le VP9 dans WebM</strong> pour le meilleur rapport
                taille/qualité.
              </li>
              <li>
                <strong>Écosystème Apple</strong> &mdash; vous restez dans l'univers
                des iPhone, iPad et Mac ? Le <strong>HEVC</strong> vous offre de petits
                fichiers avec une accélération matérielle partout.
              </li>
              <li>
                <strong>Audio pour la parole</strong> &mdash; les podcasts et les notes
                vocales se compressent extrêmement bien en <strong>Opus</strong> ou en
                AAC à bas débit, puisque la parole nécessite bien moins d'octets que la
                musique.
              </li>
            </ul>

            <h2 id="recompression-warning">Un avertissement sur le réencodage</h2>
            <p>
              Chaque fois que vous réencodez un fichier à perte avec un codec à perte,
              vous perdez un peu de qualité &mdash; la même perte de génération qui
              affecte les JPEG. Résistez donc à l'envie de faire passer un clip de codec
              en codec. Partez de la source de plus haute qualité dont vous disposez,
              décidez du codec cible une seule fois, et encodez directement vers lui.
              Changer uniquement le conteneur (par exemple, réencapsuler le même flux
              H.264 de MOV vers MP4) est différent : parce que le codec reste intact,
              cela peut souvent se faire sans réencodage et donc sans aucune perte de
              qualité.
            </p>

            <h2 id="takeaway">À retenir</h2>
            <p>
              L'extension est la boîte ; le codec est ce qu'il y a à l'intérieur, et le
              codec est ce qui détermine réellement la taille de votre fichier et son
              apparence. Quand la compatibilité est la priorité, le H.264 et l'AAC dans
              un MP4 sont le duo universel sûr. Quand la taille du fichier est la
              priorité et que vous contrôlez la lecture, des codecs plus récents comme
              l'AV1 et l'Opus offrent bien plus avec bien moins d'octets. Une fois que
              vous savez quelle couche vous réglez réellement, vous pouvez arrêter de
              deviner pourquoi un fichier a eu la taille qu'il a eue.
            </p>
            <p>
              Prêt à le mettre en pratique ? Réduisez un clip avec le{" "}
              <Link href="/fr/video-compressor">compresseur vidéo</Link> ou allégez une
              piste avec le{" "}
              <Link href="/fr/audio-compressor">compresseur audio</Link> &mdash; les
              deux s'exécutent entièrement dans votre navigateur, donc vos fichiers ne
              sont jamais téléversés nulle part.
            </p>
    </>
  );
}
