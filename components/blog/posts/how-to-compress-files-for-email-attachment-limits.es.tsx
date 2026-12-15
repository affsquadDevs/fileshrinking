import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-files-for-email-attachment-limits",
  title: "Cómo comprimir archivos para ajustarse a los límites de adjuntos de correo",
  description: "Los límites de adjuntos de Gmail, Outlook e iCloud explicados, por qué tu archivo es realmente demasiado grande y cómo reducir PDF, fotos y vídeo para quedar por debajo del tope.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  authorId: "team",
  tags: ["Tutorial", "Compresión", "PDF"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Pocos errores son tan silenciosamente frustrantes como darle a enviar y
              ver tu correo rebotar con &laquo;adjunto demasiado grande&raquo;. Lo
              comprimiste, piensas &mdash; o no te diste cuenta de que debías hacerlo.
              El correo electrónico nunca se diseñó para mover archivos grandes, y cada
              proveedor impone un límite de tamaño. La buena noticia es que casi
              cualquier adjunto puede ajustarse con unos minutos de trabajo. Esta guía
              cubre los límites reales, por qué tu archivo es más grande de lo que
              esperas y cómo reducir cada tipo común para colarlo bajo el tope.
            </p>

            <h2 id="the-limits">Cuáles son los límites reales de los adjuntos</h2>
            <p>
              La cifra que necesitas superar depende de tu proveedor, y hay una
              trampa importante: el límite se aplica al mensaje <em>codificado</em>, no
              al archivo en bruto. Los adjuntos de correo se envuelven en una
              codificación de texto llamada Base64 que infla los datos binarios en
              aproximadamente un <strong>33%</strong>. Así que un límite de
              &laquo;25&nbsp;MB&raquo; realmente significa que tu archivo necesita
              rondar los <strong>18&ndash;20&nbsp;MB</strong> antes de codificarse para
              ir seguro.
            </p>
            <ul>
              <li>
                <strong>Gmail</strong> &mdash; 25&nbsp;MB por mensaje. Adjunta algo más
                grande y ofrece automáticamente un enlace de Google Drive en su lugar.
              </li>
              <li>
                <strong>Outlook / Microsoft 365</strong> &mdash; 20&nbsp;MB para
                Outlook.com, a menudo 25&nbsp;MB para Microsoft 365, aunque las
                organizaciones pueden establecer sus propios límites más bajos.
              </li>
              <li>
                <strong>iCloud Mail</strong> &mdash; 20&nbsp;MB, con Mail Drop
                interviniendo para archivos más grandes mediante un enlace de iCloud.
              </li>
              <li>
                <strong>Yahoo</strong> &mdash; 25&nbsp;MB por mensaje.
              </li>
            </ul>
            <p>
              Igual de importante: el servidor del destinatario también tiene su
              propio límite, y gana el <strong>menor de los dos</strong>. Un servidor
              de correo corporativo podría rechazar cualquier cosa por encima de
              10&nbsp;MB sin importar lo que permita tu proveedor. En caso de duda,
              apuntar a menos de 10&nbsp;MB te mantiene seguro en casi todas partes.
            </p>

            <h2 id="why-too-big">Por qué tu archivo es más grande de lo que crees</h2>
            <p>
              Antes de reducir nada, ayuda saber de dónde viene el peso, porque la
              solución es diferente para cada caso:
            </p>
            <ul>
              <li>
                <strong>Los PDF</strong> suelen estar hinchados por imágenes de alta
                resolución incrustadas dentro de ellos &mdash; especialmente los
                documentos escaneados, donde cada página es una fotografía completa.
                Nuestro desglose de{" "}
                <Link href="/es/blog/why-is-my-pdf-so-big">por qué los PDF se hacen tan grandes</Link>{" "}
                profundiza aquí.
              </li>
              <li>
                <strong>Las fotos</strong> de un teléfono moderno tienen más de 4000
                píxeles de ancho y varios megabytes cada una; adjunta un puñado y
                superas el límite al instante.
              </li>
              <li>
                <strong>El vídeo</strong> es el peor infractor. Un minuto de vídeo de
                teléfono puede ocupar 100&nbsp;MB o más, muy por encima de cualquier
                tope de correo. Consulta{" "}
                <Link href="/es/blog/why-is-my-phone-video-so-large">por qué el vídeo
                del teléfono es tan grande</Link>{" "}
                para conocer las razones.
              </li>
            </ul>
            <p>
              Saber con cuál de estos estás lidiando te dice qué palanca tirar.
              Vámoslos viendo de uno en uno.
            </p>

            <h2 id="pdfs">Reducir PDF para correo</h2>
            <p>
              Para la mayoría de los PDF, el tamaño está dominado por las imágenes, así
              que comprimir esas es el camino más rápido para quedar bajo el tope. Un
              documento que es principalmente texto apenas se moverá &mdash; el texto
              ya es diminuto &mdash; pero un contrato escaneado o un informe cargado de
              imágenes a menudo puede reducirse a la mitad o más.
            </p>
            <p>
              Pasa el archivo por el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link>, que reduce la
              resolución y recodifica las imágenes incrustadas dejando el texto y el
              diseño intactos. Para documentos escaneados, bajar la resolución de la
              imagen a alrededor de 150&nbsp;DPI es más que suficiente para la lectura
              en pantalla y el correo, y reduce drásticamente el tamaño. Si tu PDF es
              una pila de fotos, el recorrido más profundo en{" "}
              <Link href="/es/blog/how-to-reduce-pdf-file-size-for-email-attachments">cómo
              reducir el tamaño de archivo PDF para adjuntos de correo</Link>{" "}
              cubre los detalles. Considera también si necesitas el documento entero
              &mdash; enviar solo las páginas relevantes es la reducción más sencilla
              de todas.
            </p>

            <h2 id="photos">Reducir fotos para correo</h2>
            <p>
              Las fotos son la victoria más fácil porque casi siempre son mucho más
              grandes de lo que el destinatario llegará a ver. Dos movimientos
              resuelven casi todos los casos:
            </p>
            <ul>
              <li>
                <strong>Redimensiona las dimensiones.</strong> Nadie lee un adjunto de
                correo a 4000 píxeles. Redimensionar el lado más largo a
                1600&ndash;2000 píxeles lo mantiene nítido en cualquier pantalla
                mientras reduce el archivo a una fracción del original.
              </li>
              <li>
                <strong>Reexporta a calidad 75&ndash;85.</strong> En ese rango la
                imagen se ve idéntica al ojo pero suelta la mayor parte de su peso.
              </li>
            </ul>
            <p>
              El <Link href="/es/image-compressor">compresor de imágenes</Link> hace
              ambas cosas a la vez, y como se ejecuta en tu navegador puedes comparar
              ajustes al instante. Si vas a adjuntar muchas fotos, no las comprimas una
              por una &mdash; nuestra guía sobre{" "}
              <Link href="/es/blog/how-to-batch-compress-many-images-at-once">comprimir
              muchas imágenes por lotes</Link>{" "}
              muestra cómo procesar una carpeta entera a la vez. Y si el problema es la
              pura cantidad, comprimir las imágenes ya reducidas en un solo archivo zip
              mantiene el mensaje ordenado, aunque no reducirá mucho más los JPEG ya
              comprimidos.
            </p>

            <h2 id="video">Reducir vídeo para correo</h2>
            <p>
              El vídeo es el único tipo que a menudo no puede caber, por mucho que lo
              comprimas &mdash; y está bien saberlo de antemano. Un clip corto puede
              exprimirse bajo el tope; uno de varios minutos normalmente no, sin
              destruirlo.
            </p>
            <p>
              Para los clips que <em>sí</em> puedes reducir, las mayores palancas son
              la resolución y la tasa de bits. Bajar un clip 4K o 1080p a
              <strong>720p</strong> y reducir la tasa de bits puede recortar el tamaño
              en un 80% o más, lo que a menudo es suficiente para que un clip de 30
              segundos quepa. El{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link> gestiona esto
              en el navegador, y{" "}
              <Link href="/es/blog/what-is-bitrate-and-how-it-affects-file-size">nuestra
              explicación sobre la tasa de bits</Link>{" "}
              explica exactamente por qué funciona. Para cualquier cosa más larga,
              acepta la realidad y envía un enlace en su lugar &mdash; que es la
              siguiente sección.
            </p>

            <h2 id="when-not-to-attach">Cuándo enviar un enlace en su lugar</h2>
            <p>
              A veces lo correcto es no adjuntar el archivo en absoluto. Si tu
              resultado comprimido sigue estando por encima del límite, o estás
              enviando un vídeo grande o un lote grande de archivos, un enlace
              compartido es más limpio y más fiable:
            </p>
            <ul>
              <li>
                <strong>Enlaces de almacenamiento en la nube</strong> &mdash; Google
                Drive, OneDrive, Dropbox o iCloud te permiten compartir un archivo de
                cualquier tamaño y dejar que el destinatario lo descargue bajo demanda.
                Gmail e iCloud hacen esto automáticamente cuando superas el tope.
              </li>
              <li>
                <strong>Sobrevive al reenvío.</strong> Un adjunto de 20&nbsp;MB
                reenviado a cinco personas se convierte en 100&nbsp;MB de
                almacenamiento de buzón; un enlace sigue siendo un enlace.
              </li>
              <li>
                <strong>Mantienes el control.</strong> Puedes revocar el acceso,
                actualizar el archivo o ver que se descargó &mdash; nada de lo cual
                permite un adjunto.
              </li>
            </ul>
            <p>
              Una regla general sensata: comprime y adjunta cualquier cosa que quepa
              cómodamente por debajo de 10&nbsp;MB, y comparte un enlace para cualquier
              cosa más grande.
            </p>

            <h2 id="privacy">Una nota sobre la privacidad</h2>
            <p>
              Muchos sitios de &laquo;compresor en línea gratuito&raquo; suben tu
              archivo a sus servidores para hacer el trabajo &mdash; lo que significa
              que tu contrato, tu escáner médico o tu vídeo familiar pasa por el
              ordenador de un desconocido. Cada herramienta de FileShrinking se ejecuta
              <strong>enteramente en tu navegador</strong>, así que el archivo que
              intentas enviar por correo nunca sale de tu dispositivo. Si tienes
              curiosidad por saber cómo es posible, nuestra publicación sobre{" "}
              <Link href="/es/blog/is-it-safe-to-compress-files-online">si es seguro
              comprimir archivos en línea</Link>{" "}
              explica la diferencia.
            </p>

            <h2 id="recap">Juntándolo todo</h2>
            <p>
              Los límites del correo son reales pero rara vez un callejón sin salida.
              Recuerda que la codificación Base64 añade alrededor de un tercio, así que
              apunta a unos pocos megabytes por debajo del tope indicado &mdash; y por
              debajo de 10&nbsp;MB para ir seguro con cualquier destinatario. Comprime
              de la forma correcta para el tipo de archivo: exprime las imágenes
              incrustadas en los PDF, redimensiona y reexporta las fotos, y baja la
              resolución de los vídeos cortos. Cuando el resultado siga sin caber,
              envía un enlace de la nube en su lugar. Redúcelo en tu navegador con los
              compresores de{" "}
              <Link href="/es/pdf-compressor">PDF</Link>,{" "}
              <Link href="/es/image-compressor">imágenes</Link> y{" "}
              <Link href="/es/video-compressor">vídeo</Link> &mdash; sin subidas, sin
              cuentas y sin que nada salga de tu dispositivo.
            </p>
    </>
  );
}
