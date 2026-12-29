import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "Comment choisir la résolution et la fréquence d'images d'une vidéo pour des fichiers plus légers",
  description: "Comment la résolution et la fréquence d'images déterminent la taille d'un fichier vidéo, quels réglages choisir pour le web, la messagerie et l'archivage, et comment ils interagissent avec le débit et les codecs.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Vidéo", "Tutoriel", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Lorsqu'un fichier vidéo est trop volumineux, la plupart des gens se jettent
              directement sur le curseur du débit &mdash; et le débit a bien son importance.
              Mais deux réglages en amont décident discrètement de la charge de travail
              imposée à ce débit&nbsp;: la
              <strong> résolution</strong> (le nombre de pixels par image) et la
              <strong> fréquence d'images</strong> (le nombre d'images par seconde). Réglez
              bien ces deux paramètres pour votre cas d'usage réel et vous pouvez diviser
              un fichier par deux avant même de toucher à quoi que ce soit d'autre, souvent
              sans perte visible. Réglez-les mal et vous payez pour encoder des pixels et
              des images que personne ne remarquera jamais.
              Voici comment réfléchir à ces deux aspects.
            </p>

            <h2 id="why-resolution-dominates">Pourquoi la résolution est le plus grand levier</h2>
            <p>
              La résolution est généralement décrite par sa hauteur &mdash; 1080p, 720p, 480p
              &mdash; mais ce qui détermine la taille du fichier, c'est le nombre total de pixels,
              qui évolue avec la <em>surface</em>. Cela a une conséquence surprenante&nbsp;:
              passer de 1080p (1920&times;1080) à 720p (1280&times;720) ne
              supprime pas un tiers des pixels, mais bien plus de la moitié. Une image 1080p
              contient environ 2,07&nbsp;millions de pixels&nbsp;; une image 720p en contient environ
              0,92&nbsp;million. C'est pourquoi descendre d'un cran de résolution produit si souvent
              une réduction spectaculaire de la taille tout en restant net sur un téléphone ou dans
              un lecteur web intégré.
            </p>
            <p>
              L'encodeur doit décrire chacun de ces pixels sur chaque
              image, donc moins de pixels par image signifie moins d'octets à dépenser. Si votre
              vidéo sera regardée dans une petite fenêtre &mdash; une démo produit sur une
              page d'accueil, un clip dans un fil Slack, un tutoriel intégré à 640&nbsp;px de large
              &mdash; l'encoder en 4K est du pur gaspillage. L'écran du spectateur ou le
              lecteur la redimensionnera de toute façon, jetant le détail que vous avez payé pour
              stocker.
            </p>

            <h2 id="pick-resolution">Choisissez une résolution adaptée à l'endroit où elle sera réellement lue</h2>
            <p>
              Adaptez la résolution à la plus grande taille à laquelle la vidéo sera
              réellement affichée, pas à la taille à laquelle vous l'avez capturée&nbsp;:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; cela ne vaut la peine d'être conservé que pour
                le visionnage sur grand écran, les masters d'archivage ou les séquences que vous allez recadrer et
                remonter. Presque jamais nécessaire pour le partage ou le web.
              </li>
              <li>
                <strong>1080p</strong> &mdash; le choix par défaut raisonnable pour la plupart des
                vidéos en ligne&nbsp;: net sur les ordinateurs portables et les téléviseurs, tout en restant d'une taille raisonnable.
              </li>
              <li>
                <strong>720p</strong> &mdash; excellent pour les applications de messagerie, les e-mails,
                les captures d'écran et tout ce qui se lit dans une fenêtre de taille modeste.
                Souvent indiscernable du 1080p sur un téléphone.
              </li>
              <li>
                <strong>480p et en dessous</strong> &mdash; convient aux vignettes, aux aperçus
                rapides ou pour respecter une limite de taille stricte quand rien d'autre ne passe.
              </li>
            </ul>
            <p>
              Une bonne habitude&nbsp;: avant d'exporter, vérifiez la largeur réelle en pixels du
              conteneur dans lequel la vidéo vivra. Si une page affiche votre clip à 800&nbsp;px
              de large, il est inutile de livrer 1920&nbsp;px de largeur &mdash; 1280&nbsp;px (720p)
              vous couvre avec une marge pour les écrans haute densité. Lorsque vous devez réduire
              un clip, le{" "}
              <Link href="/fr/video-compressor">compresseur vidéo</Link> vous permet de modifier
              la résolution et de réencoder entièrement dans votre navigateur, afin de comparer la
              taille de sortie à celle de l'original sans téléverser le fichier où que ce soit.
            </p>

            <h2 id="frame-rate">Fréquence d'images&nbsp;: une fluidité dont vous n'avez peut-être pas besoin</h2>
            <p>
              La fréquence d'images est le deuxième levier, et elle est largement mal comprise. Plus
              d'images par seconde signifie un mouvement plus fluide, mais cela signifie aussi plus d'images à
              encoder &mdash; et la relation avec la taille du fichier est à peu près linéaire.
              Diviser par deux la fréquence d'images supprime la moitié des images que l'encodeur doit
              décrire. La question est de savoir si votre contenu bénéficie réellement des
              images supplémentaires.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;ips</strong> &mdash; la plage standard pour
                les vidéos de type interview, les tutoriels et la plupart des contenus en ligne.
                24&nbsp;ips est le standard cinématographique&nbsp;; 30&nbsp;ips est courant pour le web
                et les séquences filmées au téléphone. Les deux semblent parfaitement naturels.
              </li>
              <li>
                <strong>60&nbsp;ips</strong> &mdash; réellement utile pour les mouvements rapides&nbsp;:
                le sport, les captures de jeux, les séquences d'action ou tout ce que vous prévoyez de ralentir.
                Pour une capture d'écran statique ou une personne qui parle, cela ne fait généralement
                que doubler la taille de votre fichier sans gain perceptible.
              </li>
              <li>
                <strong>En dessous de 24&nbsp;ips</strong> &mdash; le mouvement commence à paraître
                saccadé. Convient pour une capture d'écran de type diaporama, mais à éviter pour
                tout ce qui comporte un mouvement réel.
              </li>
            </ul>
            <p>
              La règle pratique&nbsp;: si votre source a été enregistrée à 60&nbsp;ips mais que le
              contenu comporte peu de mouvement, réencoder à 30&nbsp;ips peut faire perdre une grande
              partie du fichier sans perte significative. N'allez pas dans l'autre sens, toutefois
              &mdash; interpoler vers une fréquence d'images supérieure à celle que vous avez capturée
              ajoute des octets sans ajouter de fluidité réelle.
            </p>

            <h2 id="how-they-interact">Comment la résolution, la fréquence d'images et le débit interagissent</h2>
            <p>
              Ces trois réglages ne sont pas indépendants. Le débit est le budget d'octets
              par seconde que l'encodeur peut dépenser&nbsp;; la résolution et la fréquence d'images décident
              du nombre de pixels que ce budget doit couvrir. Si vous conservez une haute résolution
              et une fréquence d'images élevée mais que vous réduisez drastiquement le débit pour forcer un fichier plus petit, l'encodeur
              manque de budget et vous obtenez les résultats laids que tout le monde
              reconnaît&nbsp;: ciels pixélisés, mouvements flous et détails pâteux.
            </p>
            <p>
              L'ordre d'opérations le plus judicieux est de <strong>réduire d'abord les pixels et les images</strong>, puis de régler un débit adapté à ce qui reste. Un clip 720p
              à 30&nbsp;ips nécessite bien moins de débit pour paraître net qu'un 1080p
              à 60&nbsp;ips, car il y a tout simplement moins d'informations à préserver par
              seconde. Si vous voulez un regard plus approfondi sur la façon dont le débit est lié à la qualité
              perçue et à la taille du fichier, notre explication sur{" "}
              <Link href="/fr/blog/what-is-bitrate-and-how-it-affects-file-size">ce
              qu'est le débit et comment il affecte la taille du fichier</Link> couvre les compromis en
              détail.
            </p>

            <h2 id="codec-note">N'oubliez pas le codec</h2>
            <p>
              La résolution et la fréquence d'images décident de la quantité à compresser&nbsp;; le codec
              décide de l'efficacité de la compression. Un codec plus ancien comme le H.264
              produira un fichier nettement plus volumineux qu'un codec moderne comme le H.265 ou
              le VP9/AV1 à résolution et qualité égales. Ainsi, deux clips avec des réglages
              720p 30&nbsp;ips identiques peuvent différer sensiblement en taille selon
              le codec et le conteneur. Si vous pesez vos choix de conteneur et de codec,
              la comparaison dans{" "}
              <Link href="/fr/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> est un bon complément à ce guide &mdash; choisissez la bonne
              résolution ici, puis le bon conteneur là-bas.
            </p>

            <h2 id="audio-too">Un mot rapide sur la piste audio</h2>
            <p>
              Il est facile de se focaliser sur l'image et d'oublier que le flux audio
              consomme aussi des octets. Pour une vidéo parlée ou une capture d'écran, un son mono ou
              stéréo à débit modéré suffit amplement&nbsp;; il est rarement justifié de livrer
              un son de qualité studio dans un clip web. Si l'audio représente une part significative de
              votre fichier, le compresser séparément peut aider &mdash; le{" "}
              <Link href="/fr/audio-compressor">compresseur audio</Link> est pratique lorsque vous
              travaillez avec une bande-son ou une voix off autonome.
            </p>

            <h2 id="workflow">Un flux de travail simple et reproductible</h2>
            <p>
              En rassemblant tout cela, la recette d'une vidéo plus petite qui reste
              de bonne qualité est courte&nbsp;:
            </p>
            <ul>
              <li>
                <strong>Déterminez où elle sera lue</strong> et choisissez la plus petite
                résolution qui y reste nette &mdash; généralement 1080p ou 720p.
              </li>
              <li>
                <strong>Adaptez la fréquence d'images au mouvement.</strong> 24&ndash;30&nbsp;ips
                pour la parole et la capture d'écran, 60&nbsp;ips uniquement pour une action
                réellement rapide.
              </li>
              <li>
                <strong>Réglez ensuite le débit</strong> pour correspondre à la charge réduite en pixels
                et en images, en le baissant jusqu'à voir des artefacts, puis en remontant d'un
                cran.
              </li>
              <li>
                <strong>Travaillez toujours à partir du fichier d'origine</strong> de haute qualité, et non d'un
                clip qui a déjà été réencodé, pour éviter d'empiler les artefacts de compression.
              </li>
            </ul>
            <p>
              Chacune de ces étapes se cumule avec les autres, ce qui explique qu'elles aboutissent
              à des économies si importantes. Essayez sur un vrai fichier&nbsp;: déposez un clip dans le{" "}
              <Link href="/fr/video-compressor">compresseur vidéo</Link>, réduisez la
              résolution et la fréquence d'images pour correspondre à l'endroit où elle sera réellement
              regardée, et comparez le résultat. Tout s'exécute dans votre navigateur, de sorte que la
              vidéo ne quitte jamais votre appareil et vous pouvez expérimenter librement.
            </p>
    </>
  );
}
