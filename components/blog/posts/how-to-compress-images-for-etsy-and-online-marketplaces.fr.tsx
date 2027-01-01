import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "Comment compresser les photos de produits pour Etsy et les places de marché en ligne",
  description: "Respectez les règles d'images d'Etsy, eBay, Amazon et Shopify sans annonces floues : les bonnes dimensions, formats, limites de taille de fichier et un flux de préparation simple.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Images", "Tutoriel", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Si vous vendez en ligne, vos photos remplissent deux rôles à la fois :
              elles doivent être assez nettes pour convaincre un acheteur, et elles
              doivent respecter les règles de téléversement de la place de marché sur
              laquelle vous publiez. Ces deux objectifs tirent dans des directions
              opposées. Les acheteurs veulent des images grandes, zoomables et
              détaillées ; la plateforme veut des fichiers assez petits pour les servir
              rapidement à des millions de clients. La bonne nouvelle, c'est qu'avec un
              peu de préparation vous pouvez confortablement avoir les deux &mdash; des
              annonces nettes qui se téléversent sans erreur et se chargent vite sur un
              téléphone. Ce guide passe en revue les vraies exigences et un flux de
              travail reproductible.
            </p>

            <h2 id="why-marketplaces-are-picky">Pourquoi les places de marché sont exigeantes sur les images</h2>
            <p>
              Chaque grande place de marché retraite les images que vous téléversez.
              Lorsque vous ajoutez une photo à Etsy ou Amazon, la plateforme génère sa
              propre série de vignettes redimensionnées, de recadrages pour le zoom et
              de variantes mobiles à partir de votre original. Cela signifie deux
              choses. D'abord, il y a une taille <strong>minimale</strong> que vous
              devez atteindre pour que leur fonction de zoom dispose de suffisamment de
              pixels. Ensuite, il y a une taille de fichier et une dimension
              <strong>maximales</strong> pour que leur pipeline ne traite pas des
              téléversements inutilement énormes. Envoyez un fichier trop petit et le
              zoom paraît flou ; envoyez-en un énorme et vous obtenez un rejet ou un
              téléversement atrocement lent sur une connexion faible.
            </p>
            <p>
              Le point idéal est un fichier assez grand en dimensions pour satisfaire
              le zoom, mais compressé efficacement pour que le nombre d'octets reste
              modeste. C'est exactement cet écart que comble une bonne étape de
              préparation.
            </p>

            <h2 id="the-numbers">Les chiffres qui comptent vraiment</h2>
            <p>
              Les exigences évoluent avec le temps et diffèrent d'une plateforme à
              l'autre, alors vérifiez toujours auprès de la documentation actuelle.
              Comme ensemble d'objectifs pratiques qui fonctionne pour les principales
              places de marché en 2026 :
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> recommande que le côté le plus court fasse
                environ 2000&nbsp;pixels, avec des fichiers jusqu'à environ
                20&nbsp;Mo. En pratique, un bord le plus long de
                2000&ndash;3000&nbsp;pixels est amplement suffisant.
              </li>
              <li>
                <strong>eBay</strong> exige des photos d'au moins 500&nbsp;pixels sur
                le côté le plus long, mais récompense les images plus grandes avec une
                fonction de zoom ; visez 1600&nbsp;pixels ou plus.
              </li>
              <li>
                <strong>Amazon</strong> exige que le côté le plus long fasse au moins
                1000&nbsp;pixels pour activer le zoom, et recommande environ
                1600&nbsp;pixels ou plus pour l'image principale.
              </li>
              <li>
                <strong>Shopify</strong> et la plupart des boutiques autonomes sont
                flexibles, mais pour la vitesse vous voulez rarement servir plus
                d'environ 2048&nbsp;pixels.
              </li>
            </ul>
            <p>
              Remarquez la régularité : <strong>un bord le plus long d'environ
              2000&nbsp;pixels satisfait essentiellement l'exigence de zoom de chaque
              plateforme</strong> tout en gardant le fichier raisonnable. Cette unique
              dimension est le point d'ancrage de tout le flux de travail.
            </p>

            <h2 id="pick-a-format">Choisissez le bon format pour les photos de produits</h2>
            <p>
              La plupart des places de marché acceptent le JPEG et le PNG, et certaines
              acceptent désormais le WebP. Pour la grande majorité de la photographie
              de produits, <strong>le JPEG est le bon choix</strong> : il est pris en
              charge universellement, il gère bien les tons lisses et les textures des
              objets réels, et il se compresse à une fraction de la taille d'un PNG.
              Réservez le <strong>PNG</strong> aux cas où il aide réellement &mdash;
              graphiques avec du texte, étiquettes en aplat de couleur, ou images
              nécessitant un fond transparent (certaines plateformes exigent de toute
              façon un fond blanc pur pour l'image principale, auquel cas la
              transparence est sans objet).
            </p>
            <p>
              Si votre boutique est auto-hébergée et que vous contrôlez la façon dont
              les images sont servies, le WebP peut réduire encore de
              25&ndash;35&nbsp;% la taille du fichier sans différence visible. Consultez
              notre{" "}
              <Link href="/fr/blog/jpeg-vs-png-vs-webp-vs-avif">comparaison des formats</Link>{" "}
              pour une analyse plus approfondie de quand chacun l'emporte. Mais lorsque
              vous téléversez directement sur une place de marché, restez sur le JPEG
              à moins que leur documentation ne recommande explicitement le contraire.
            </p>

            <h2 id="the-workflow">Un flux de préparation simple en quatre étapes</h2>
            <p>
              Voici une routine que vous pouvez appliquer à chaque photo de produit
              avant sa mise en ligne. Elle prend moins d'une minute une fois que vous
              l'avez faite quelques fois, et elle produit des annonces cohérentes qui
              se chargent rapidement.
            </p>
            <h3 id="step-crop">1. Recadrez à une forme cohérente</h3>
            <p>
              Décidez d'un seul rapport d'aspect &mdash; le carré (1:1) est la valeur
              par défaut la plus sûre car il remplit proprement les vignettes de grille
              sur presque toutes les plateformes &mdash; et recadrez toutes vos photos
              en conséquence. Un cadrage cohérent donne à une boutique une allure
              professionnelle et empêche la plateforme d'ajouter de disgracieuses
              bandes noires.
            </p>
            <h3 id="step-resize">2. Redimensionnez le bord le plus long à ~2000&nbsp;px</h3>
            <p>
              C'est le plus grand levier unique sur la taille du fichier. Un appareil
              photo ou un téléphone moderne capture à 4000&nbsp;pixels ou plus, et la
              taille du fichier évolue avec la <em>surface</em> de l'image &mdash; donc
              diviser les dimensions par deux réduit le nombre d'octets à environ un
              quart. Ramenez le bord le plus long à environ 2000&nbsp;pixels avec
              l'{" "}
              <Link href="/fr/image-resizer">outil de redimensionnement d'images</Link> et vous
              ne perdez rien qu'un acheteur verra jamais, car la plateforme allait de
              toute façon le réduire.
            </p>
            <h3 id="step-compress">3. Compressez à une qualité de 80&ndash;85</h3>
            <p>
              Les photos de produits doivent résister au zoom, alors ne forcez pas trop
              la compression. Exportez à une <strong>qualité de 80 à 85</strong> &mdash;
              assez élevée pour conserver la texture du tissu, les reflets du métal et
              les fins contours nets, assez basse pour éliminer l'essentiel du poids.
              Passez le fichier dans le{" "}
              <Link href="/fr/image-compressor">compresseur d'images</Link>, vérifiez le
              résultat en taille réelle, et ne baissez la qualité que si vous avez
              encore besoin d'un fichier plus petit.
            </p>
            <h3 id="step-check">4. Vérifiez la taille finale et les métadonnées</h3>
            <p>
              Après redimensionnement puis compression, un JPEG de produit de
              2000&nbsp;pixels se situe généralement entre 300&nbsp;Ko et 1&nbsp;Mo
              &mdash; confortablement en dessous de chaque limite de place de marché.
              C'est aussi assez petit pour se téléverser de façon fiable depuis un
              téléphone en données mobiles, ce qui compte si vous publiez en
              déplacement.
            </p>

            <h2 id="batch-it">Traitez par lot quand vous avez toute une annonce à préparer</h2>
            <p>
              La plupart des annonces nécessitent cinq à dix photos, et une boutique
              peut avoir des dizaines d'annonces. Les traiter une par une est un
              calvaire. L'astuce est d'appliquer les mêmes réglages de
              redimensionnement et de compression à tout le lot d'un coup, pour que
              chaque image ressorte aux mêmes dimensions et à la même qualité. Notre{" "}
              <Link href="/fr/blog/how-to-batch-compress-many-images-at-once">guide pour
              compresser des images par lot</Link> explique comment faire cela
              efficacement sans rien téléverser &mdash; utile lorsque vous rafraîchissez
              tout un catalogue avant une promotion.
            </p>

            <h2 id="mistakes">Erreurs courantes qui nuisent aux annonces</h2>
            <ul>
              <li>
                <strong>Téléverser directement depuis l'appareil photo.</strong> Une
                photo brute de téléphone de 8&nbsp;Mo se téléverse lentement, échoue
                parfois, et se fait de toute façon recompresser par la plateforme
                &mdash; vous perdez donc de la qualité <em>deux fois</em>.
              </li>
              <li>
                <strong>Sur-compresser pour atteindre une taille minuscule.</strong> Le
                zoom est l'endroit où les acheteurs inspectent les coutures, le grain
                et les finitions. Une qualité de 60 économise un peu mais introduit des
                artefacts en blocs qui font paraître un article bon marché.
              </li>
              <li>
                <strong>Mélanger les formats et les formes.</strong> Une grille de
                rapports d'aspect disparates et d'arrière-plans aléatoires donne une
                impression d'amateurisme. Choisissez un recadrage et un style d'arrière-plan
                et tenez-vous-y.
              </li>
              <li>
                <strong>Réenregistrer une image déjà compressée.</strong> Éditer et
                réexporter un JPEG à plusieurs reprises accumule la perte de
                génération. Partez toujours de votre original de plus haute qualité et
                compressez une seule fois.
              </li>
            </ul>

            <h2 id="privacy">Une note sur la confidentialité</h2>
            <p>
              Les photos de produits portent souvent des métadonnées intégrées &mdash;
              coordonnées GPS de l'endroit où la photo a été prise (parfois votre
              studio à domicile), numéros de série de l'appareil et horodatages. Vous
              ne voulez généralement pas que cela soit attaché à une annonce publique.
              Compresser et réexporter une image supprime généralement la plupart de
              ces métadonnées comme effet secondaire, ce qui est un bonus discret. Et
              comme chaque outil sur FileShrinking s'exécute entièrement dans votre
              navigateur, vos photos ne sont jamais téléversées sur un serveur pendant
              la préparation &mdash; elles ne quittent votre appareil que lorsque
              <em>vous</em> choisissez de les publier.
            </p>

            <h2 id="recap">Le récapitulatif rapide</h2>
            <p>
              Pour des annonces de place de marché nettes, rapides et conformes aux
              règles : recadrez à une forme cohérente, redimensionnez le bord le plus
              long à environ 2000&nbsp;pixels, exportez en JPEG à une qualité de
              80&ndash;85, et confirmez que le fichier reste sous la limite de la
              plateforme. Travaillez à partir de votre original, traitez toute
              l'annonce en un seul lot, et conservez les fichiers maîtres pour pouvoir
              réexporter si une plateforme change ses règles. Essayez le flux de
              travail maintenant avec l'{" "}
              <Link href="/fr/image-resizer">outil de redimensionnement d'images</Link> et le{" "}
              <Link href="/fr/image-compressor">compresseur d'images</Link> &mdash; aucun
              téléversement, aucun compte, et rien ne quitte votre appareil.
            </p>
    </>
  );
}
