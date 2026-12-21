import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Pourquoi mon document scanné est-il si volumineux (et comment y remédier)",
  description: "Les scans gonflent jusqu'à des dizaines de mégaoctets parce que chaque page est stockée comme une image haute résolution. Voici pourquoi cela se produit et comment réduire les scans sans perdre en lisibilité.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "Tutoriel", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Vous scannez une lettre de trois pages et vous obtenez un fichier de
              25&nbsp;Mo. Vous scannez un reçu et il pèse étrangement 8&nbsp;Mo.
              Pendant ce temps, les mêmes documents tapés en texte brut pèseraient
              quelques kilo-octets. Si les PDF scannés vous semblent toujours
              absurdement lourds par rapport aux documents &ldquo;normaux&rdquo;, vous
              ne l'imaginez pas &mdash; et la raison tient à un simple fait sur la
              manière dont fonctionnent les scanners. Cet article explique ce qui se
              trouve réellement dans un scan, pourquoi il devient si volumineux, et
              comment le ramener à une taille raisonnable tout en gardant chaque mot
              lisible.
            </p>

            <h2 id="scans-are-images">Un scan est une pile de photographies, pas du texte</h2>
            <p>
              Ce qu'il est crucial de comprendre, c'est qu'un scanner ne lit pas votre
              document &mdash; il le <strong>photographie</strong>. Chaque page devient
              une image matricielle en couleurs, exactement comme une photo, et ces
              images sont enveloppées dans un conteneur PDF. Ainsi, même une page
              composée à 99% d'espace blanc avec quelques lignes de texte noir est
              stockée comme des millions de pixels individuels, la plupart décrivant le
              papier vierge dans les moindres détails.
            </p>
            <p>
              C'est pourquoi un PDF tapé exporté depuis un traitement de texte peut
              être minuscule tandis qu'un scan de la <em>même</em> page est énorme. La
              version tapée stocke les lettres réelles sous forme de texte compact et
              d'instructions de police ; le scan stocke une image des lettres. Une fois
              que vous savez qu'un scan est en réalité un album photo déguisé, toutes
              les autres causes de surcharge prennent leur sens.
            </p>

            <h2 id="dpi">Le piège du DPI : une résolution que vous ne verrez jamais</h2>
            <p>
              Le plus grand facteur de taille d'un scan est le <strong>DPI</strong>
              &mdash; les points par pouce, la résolution à laquelle le scanner
              capture. De nombreux scanners et applications de scan utilisent par défaut
              600&nbsp;DPI, et certains vont plus haut. Cela semble être une bonne chose
              &mdash; plus de détails ! &mdash; mais c'est bien plus que ce dont vous
              avez besoin pour un document texte.
            </p>
            <p>
              Comme la résolution est bidimensionnelle, doubler le DPI{" "}
              <strong>quadruple</strong> à peu près le nombre de pixels, et donc la
              taille du fichier. Une page scannée à 600&nbsp;DPI contient quatre fois
              plus de données que la même page à 300&nbsp;DPI, et seize fois plus qu'un
              scan à 150&nbsp;DPI. Pourtant, pour lire du texte à l'écran ou l'imprimer
              sur une imprimante de bureau ordinaire :
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> est parfaitement lisible pour la plupart
                des documents texte consultés à l'écran.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> est la norme pour une impression nette et
                est amplement suffisant pour pratiquement tout document du quotidien, y
                compris ceux en petits caractères.
              </li>
              <li>
                <strong>600&nbsp;DPI et au-delà</strong> n'est réellement nécessaire
                que pour le travail d'archivage, le dessin au trait fin, ou l'OCR sur
                de très petits caractères &mdash; et cela vous coûte très cher en
                taille de fichier.
              </li>
            </ul>
            <p>
              Pour la grande majorité des scans, passer de 600 à 300&nbsp;DPI réduit la
              taille d'environ trois quarts sans différence visible lorsque vous lisez
              ou imprimez réellement le document.
            </p>

            <h2 id="color-mode">Le mode couleur : scanner du papier blanc en couleurs</h2>
            <p>
              Le deuxième grand coupable est la <strong>profondeur de couleur</strong>.
              De nombreux scanners capturent tout en couleurs 24 bits par défaut, ce qui
              signifie que chaque pixel &mdash; y compris la vaste étendue de fond blanc
              &mdash; est décrit avec trois canaux de couleur. Pour une lettre en noir
              et blanc, c'est une énorme quantité de données consacrée à enregistrer le
              fait que le papier est, en effet, blanc.
            </p>
            <ul>
              <li>
                <strong>Noir et blanc (bitonal)</strong> est idéal pour les documents
                texte sans photos ni éléments colorés. Il est nettement plus petit et
                garde le texte net.
              </li>
              <li>
                <strong>Niveaux de gris</strong> est un bon compromis pour les
                documents avec des ombrages, des traits de crayon ou une écriture
                manuscrite légère que vous souhaitez préserver.
              </li>
              <li>
                <strong>Couleur complète</strong> devrait être réservée aux documents
                où la couleur compte vraiment &mdash; sections surlignées, photos en
                couleur, ou formulaires où la couleur de l'encre est significative.
              </li>
            </ul>
            <p>
              Adapter le mode couleur au contenu peut réduire un scan de plusieurs fois
              sa taille avant même de toucher à quoi que ce soit d'autre.
            </p>

            <h2 id="wrong-format">Le mauvais format à l'intérieur du conteneur</h2>
            <p>
              Il existe aussi une source de surcharge plus discrète : <em>la
              manière</em> dont chaque image de page est compressée à l'intérieur du
              PDF. Certains logiciels de scan stockent les pages comme des images sans
              perte ou légèrement compressées, ce qui convient pour une seule photo mais
              est extrêmement gaspilleur sur des dizaines de pages. Le choix de
              l'encodeur compte autant que la résolution. C'est l'une des nombreuses
              raisons pour lesquelles les PDF gonflent en général &mdash; notre article
              complémentaire sur{" "}
              <Link href="/fr/blog/why-is-my-pdf-so-big">pourquoi les PDF deviennent si volumineux</Link>{" "}
              détaille les autres coupables courants, comme les polices dupliquées et
              les vignettes intégrées.
            </p>

            <h2 id="fix-existing">Comment réduire un scan que vous avez déjà réalisé</h2>
            <p>
              La plupart du temps, vous découvrez le problème <em>après</em> que le scan
              existe &mdash; il est déjà sur votre disque à 25&nbsp;Mo et le formulaire
              d'e-mail ne l'acceptera pas. Vous n'avez pas besoin de rescanner. La
              solution consiste à rééchantillonner les images à l'intérieur du PDF et à
              les recompresser avec un encodeur plus efficace, ce qui est exactement ce
              que fait un{" "}
              <Link href="/fr/pdf-compressor">compresseur PDF</Link>. Faire passer un
              scan surchargé à travers lui réduit généralement le fichier de
              70&ndash;90% parce qu'il s'attaque précisément aux deux problèmes
              ci-dessus &mdash; un DPI excessif et une compression d'image inefficace
              &mdash; tout en laissant le texte parfaitement lisible.
            </p>
            <p>
              Comme FileShrinking traite tout{" "}
              <strong>dans votre navigateur</strong>, cela compte particulièrement pour
              les scans : les documents que les gens scannent &mdash; contrats, pièces
              d'identité, formulaires médicaux, papiers fiscaux &mdash; sont souvent
              profondément personnels, et ils ne quittent jamais votre appareil ni ne
              sont téléversés sur un serveur. Vous pouvez réduire un passeport ou un
              relevé bancaire scanné sans qu'il touche internet du tout.
            </p>

            <h2 id="scan-better">Comment scanner plus petit dès le départ</h2>
            <p>
              Si le scan n'existe pas encore, quelques choix évitent entièrement le
              problème :
            </p>
            <ul>
              <li>
                <strong>Réglez la résolution sur 300&nbsp;DPI</strong> (ou 150 pour les
                documents uniquement destinés à l'écran) au lieu de la laisser au
                600&nbsp;DPI par défaut.
              </li>
              <li>
                <strong>Choisissez le noir et blanc ou les niveaux de gris</strong>
                pour les documents texte, en réservant la couleur complète aux pages qui
                en ont vraiment besoin.
              </li>
              <li>
                <strong>Scannez directement en PDF</strong> plutôt que d'enregistrer
                chaque page comme une image séparée en pleine résolution et de les
                assembler plus tard.
              </li>
              <li>
                <strong>Utilisez le scanner de documents de votre téléphone</strong> si
                vous en avez un &mdash; les applications de scan modernes recadrent,
                aplatissent et compressent les pages bien plus intelligemment que de
                nombreux réglages par défaut des scanners à plat.
              </li>
            </ul>

            <h2 id="legibility">La compression rendra-t-elle mon scan illisible ?</h2>
            <p>
              C'est la crainte qui pousse les gens à envoyer des fichiers de 25&nbsp;Mo,
              et elle est en grande partie infondée. La raison est la même que celle qui
              fait que la compression d'image avec perte fonctionne si bien : vous
              supprimez des détails que l'œil et l'imprimante n'allaient de toute façon
              jamais distinguer. Un scan réduit de 600 à 300&nbsp;DPI a encore deux fois
              la résolution d'un écran typique et correspond exactement à une imprimante
              standard. Les économies viennent du fait de jeter l'excès invisible, pas
              de flouter votre texte. Si vous voulez le raisonnement plus approfondi,
              notre explication sur{" "}
              <Link href="/fr/blog/lossy-vs-lossless-compression">
                la compression avec perte par rapport à la compression sans perte
              </Link>{" "}
              explique où chacune a sa place &mdash; et pour les scans en texte seul, les
              modes sans perte ou bitonal peuvent garder chaque bord parfaitement net.
            </p>

            <h2 id="recap">La version courte</h2>
            <p>
              Les scans sont volumineux parce que chaque page est stockée comme une
              photographie haute résolution, généralement avec bien plus de DPI et de
              profondeur de couleur que le contenu n'en a besoin. Pour corriger un scan
              que vous avez déjà, faites-le passer à travers un{" "}
              <Link href="/fr/pdf-compressor">compresseur PDF</Link> pour
              rééchantillonner et réencoder les images de page &mdash; réduisant souvent
              le fichier de 80% sans perte de lisibilité. Pour éviter le problème la
              prochaine fois, scannez à 300&nbsp;DPI en noir et blanc ou en niveaux de
              gris pour les documents texte. Dans tous les cas, vos pages restent
              lisibles et votre boîte de réception reste contente.
            </p>
            <p>
              Vous avez un scan surdimensionné en ce moment ? Déposez-le dans le{" "}
              <Link href="/fr/pdf-compressor">compresseur PDF</Link> et regardez-le
              rétrécir &mdash; entièrement dans votre navigateur, sans rien téléverser
              et sans compte requis.
            </p>
    </>
  );
}
