import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-powerpoint-and-slide-decks",
  title: "Cómo comprimir presentaciones de PowerPoint y diapositivas demasiado grandes",
  description: "Por qué los archivos de PowerPoint y Keynote crecen tanto, y cómo reducirlos para el correo y el uso compartido domando las imágenes, los medios y las fuentes incrustadas.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  authorId: "team",
  tags: ["Compresión", "Tutorial", "Imágenes"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Terminas una presentación, vas a enviarla por correo y te la rebotan: el
              archivo es demasiado grande. Las presentaciones tienen una forma
              sigilosa de inflarse hasta los 50, 100, incluso 200&nbsp;megabytes
              &mdash; muy por encima de los límites que imponen la mayoría de los
              proveedores de correo. El culpable casi nunca son las diapositivas en sí;
              es lo que arrastraste sobre ellas. Esta guía explica por qué las
              presentaciones se vuelven tan pesadas y cómo reducir una a un tamaño
              sensato sin rediseñar nada.
            </p>

            <h2 id="why-decks-get-big">Por qué las presentaciones se vuelven tan grandes</h2>
            <p>
              Un archivo <code>.pptx</code> de PowerPoint o <code>.key</code> de
              Keynote es en realidad un conjunto de recursos comprimidos juntos. El
              texto y el diseño de las diapositivas pesan casi nada. El peso proviene
              de los medios que incrustas:
            </p>
            <ul>
              <li>
                <strong>Imágenes a resolución completa.</strong> Arrastra una foto
                directamente desde tu teléfono a una diapositiva y habrás incrustado un
                archivo de 4000 píxeles y varios megabytes &mdash; aunque la
                diapositiva solo la muestre a una fracción de ese tamaño. Diez fotos
                así y tu presentación ya es enorme.
              </li>
              <li>
                <strong>Video y audio incrustados.</strong> Un solo clip corto puede
                empequeñecer todo lo demás en el archivo. El software de presentaciones
                incrusta gustosamente el medio original sin comprimir.
              </li>
              <li>
                <strong>Capturas de pantalla pegadas.</strong> Las capturas de
                pantalla a menudo se pegan como PNG sin pérdida, que son mucho más
                grandes que un JPEG comprimido de la misma imagen.
              </li>
              <li>
                <strong>Fuentes incrustadas y sobras.</strong> Incrustar fuentes para
                la portabilidad añade peso, y las imágenes recortadas a veces conservan
                sus píxeles originales ocultos.
              </li>
            </ul>
            <p>
              Una vez que sabes dónde viven los bytes, reducir la presentación es
              principalmente cuestión de comprimir esos recursos &mdash; idealmente
              antes de que entren, o después del hecho si el archivo ya existe.
            </p>

            <h2 id="compress-images-first">Empieza con las imágenes &mdash; suelen ser el problema</h2>
            <p>
              En la gran mayoría de las presentaciones sobredimensionadas, las imágenes
              son el costo dominante. La mejor solución es redimensionar y comprimir
              cada foto{" "}
              <strong>antes</strong> de colocarla en una diapositiva. Una diapositiva
              16:9 solo tiene unos 1920&nbsp;píxeles de ancho en Full HD, así que no hay
              razón para incrustar nada más grande que eso, y a menudo mucho menos para
              imágenes que solo llenan parte de una diapositiva.
            </p>
            <p>
              Pasa tus fotos por el{" "}
              <Link href="/es/image-resizer">redimensionador de imágenes</Link> para
              bajar el lado más largo a aproximadamente 1600&ndash;2000&nbsp;píxeles, y
              luego por el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link> con una
              calidad de alrededor de 75&ndash;85. Una foto que ocupaba 4&nbsp;MB puede
              convertirse fácilmente en 300&nbsp;KB sin diferencia visible en un
              proyector o pantalla. Como todo se ejecuta en tu navegador, puedes
              preparar una carpeta de imágenes en minutos sin subir nada.
            </p>
            <p>
              Si la presentación ya existe y está inflada, tanto PowerPoint como
              Keynote incluyen una opción integrada de &ldquo;comprimir medios&rdquo; o
              &ldquo;reducir tamaño de archivo&rdquo; que reduce la resolución de las
              imágenes incrustadas en una sola pasada. Es tosca pero efectiva, y un
              buen primer movimiento antes de empezar a reemplazar recursos a mano.
            </p>

            <h2 id="screenshots-and-png">Capturas de pantalla, PNG y elección de formatos</h2>
            <p>
              Las capturas de pantalla merecen atención especial porque a menudo se
              pegan como PNG, que son sin pérdida y, por tanto, grandes para contenido
              fotográfico. El formato correcto depende de lo que la imagen sea
              realmente:
            </p>
            <ul>
              <li>
                <strong>Fotografías e imágenes realistas:</strong> usa JPEG o WebP, que
                son mucho más pequeños que PNG con la misma calidad visual.
              </li>
              <li>
                <strong>Capturas de texto, diagramas y UI:</strong> PNG mantiene los
                bordes nítidos, pero recorta de forma ajustada y redimensiona a lo que
                muestra la diapositiva para no almacenar píxeles desperdiciados.
              </li>
              <li>
                <strong>Gráficos y logotipos:</strong> si puedes, pégalos como formas
                vectoriales en lugar de imágenes &mdash; los vectores se mantienen
                nítidos y pesan casi nada.
              </li>
            </ul>
            <p>
              Si tienes una presentación con muchas capturas de pantalla, convertir
              esos PNG a JPEG comprimidos donde el contenido sea fotográfico puede
              recuperar una cantidad sorprendente de espacio. Para una comparación más
              completa de cuándo gana cada formato, nuestra guía sobre los{" "}
              <Link href="/es/blog/best-image-formats-for-the-web-2026">
                mejores formatos de imagen
              </Link>{" "}
              es una referencia útil incluso para documentos sin conexión.
            </p>

            <h2 id="handle-video">Gestiona el video incrustado por separado</h2>
            <p>
              Un solo video incrustado puede ser más grande que todos los demás
              recursos de tu presentación juntos, así que merece su propio tratamiento.
              Tienes dos opciones amplias:
            </p>
            <ul>
              <li>
                <strong>Comprime el clip y mantenlo incrustado.</strong> Reducir la
                tasa de bits y la resolución de un video antes de incrustarlo puede
                recortar su tamaño drásticamente sin dejar de verse bien en una
                pantalla. Pásalo primero por el{" "}
                <Link href="/es/video-compressor">compresor de video</Link>, luego
                inserta el archivo más pequeño.
              </li>
              <li>
                <strong>Enlázalo en lugar de incrustarlo.</strong> Si la presentación
                se mostrará desde una máquina con acceso a internet, enlazar a un video
                alojado mantiene el archivo diminuto &mdash; aunque pierdes
                portabilidad si la conexión falla.
              </li>
            </ul>
            <p>
              Para la mayoría de las situaciones, comprimir e incrustar es la apuesta
              más segura porque la presentación se mantiene autónoma. Si quieres
              entender qué impulsa realmente el tamaño de archivo de un video antes de
              comprimir, nuestra explicación sobre{" "}
              <Link href="/es/blog/what-is-bitrate-and-how-it-affects-file-size">
                la tasa de bits y el tamaño del archivo
              </Link>{" "}
              deja claras las concesiones.
            </p>

            <h2 id="export-to-pdf">Cuándo exportar a PDF es la respuesta correcta</h2>
            <p>
              Aquí va una verdad honesta: muchas veces, la persona que recibe tu
              presentación no necesita editarla &mdash; solo necesita leerla. En ese
              caso, exportar a <strong>PDF</strong> suele ser la forma más sencilla de
              obtener un archivo pequeño y de apertura universal. Un PDF aplana tus
              diapositivas, incrusta solo las fuentes que necesita y elimina la
              maquinaria editable que infla el archivo de origen.
            </p>
            <p>
              Si el PDF exportado sigue siendo más grande de lo que te gustaría &mdash;
              normalmente debido a imágenes de alta resolución incrustadas en las
              diapositivas &mdash; puedes reducirlo más con el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link>, que reduce la
              resolución de las imágenes incrustadas sin tocar el texto. Enviar un PDF
              ordenado en lugar de un archivo de presentación de 120&nbsp;MB es con
              frecuencia el camino más rápido para sortear un límite de tamaño de
              correo.
            </p>

            <h2 id="get-under-email-limits">Mantenerse por debajo de los límites de tamaño del correo</h2>
            <p>
              La mayoría de los proveedores de correo limitan los adjuntos a alrededor
              de 20&ndash;25&nbsp;MB, y algunos sistemas de correo corporativos son más
              estrictos. Si tu presentación sigue siendo demasiado grande después de
              comprimir los medios, algunas alternativas ayudan:
            </p>
            <ul>
              <li>
                <strong>Elimina las diapositivas sin usar y los medios ocultos.</strong>{" "}
                Los borradores antiguos y los datos de imagen recortados añaden peso en
                silencio.
              </li>
              <li>
                <strong>Evita incrustar fuentes que no necesitas.</strong> Incrusta
                solo las fuentes que la presentación realmente usa, no toda la familia.
              </li>
              <li>
                <strong>Comparte un enlace para archivos genuinamente grandes.</strong>{" "}
                Si una presentación está repleta de video de alta calidad legítimo, un
                enlace de descarga compartido es más fiable que pelear con los límites
                de adjuntos.
              </li>
            </ul>
            <p>
              Para una mirada más amplia sobre cómo ajustar archivos por debajo de esos
              umbrales, consulta nuestra guía sobre cómo{" "}
              <Link href="/es/blog/how-to-compress-files-for-email-attachment-limits">
                comprimir archivos para los límites de adjuntos de correo
              </Link>.
            </p>

            <h2 id="recap">La versión corta</h2>
            <p>
              Las presentaciones son pesadas por los medios que contienen, no por las
              diapositivas. Redimensiona y comprime las imágenes antes de colocarlas,
              mantén las capturas de pantalla en el formato correcto, comprime el video
              incrustado y exporta a PDF cuando el destinatario solo necesita leerla.
              Haz eso y un monstruo de 150&nbsp;MB cae rutinariamente a unos pocos
              megabytes sin pérdida visible. Cada herramienta que necesitas &mdash;
              el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link>, el{" "}
              <Link href="/es/video-compressor">compresor de video</Link> y el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link> &mdash; se ejecuta
              por completo en tu navegador, así que tu presentación nunca sale de tu
              dispositivo.
            </p>
    </>
  );
}
