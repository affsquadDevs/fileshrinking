import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-email-newsletters",
  title: "Cómo comprimir imágenes para boletines por correo más rápidos",
  description: "Dimensiona, formatea y comprime las imágenes de tu boletín para que carguen rápido y se vean nítidas: límites de recorte de Gmail, JPEG vs PNG, alojamiento, texto alternativo y GIF.",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  authorId: "team",
  tags: ["Imágenes", "Tutorial", "Compresión"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Los boletines por correo viven o mueren según la velocidad con la que se
              muestran en la bandeja de entrada. Una imagen principal preciosa no vale
              nada si llega como un icono roto en una conexión móvil inestable, o si tu
              campaña se infla más allá del tamaño en el que Gmail empieza a{" "}
              <strong>recortar</strong> tu mensaje. La buena noticia es que las
              imágenes en el correo siguen las mismas reglas de compresión que las
              imágenes en la web &mdash; con algunas restricciones adicionales que vale
              la pena conocer. Esta guía recorre cómo dimensionar, formatear y
              comprimir las imágenes de tu boletín para que carguen rápido, se vean
              nítidas y no tropiecen con los clientes que realmente usan tus
              suscriptores.
            </p>

            <h2 id="why-email-is-different">Por qué el correo es más estricto que la web</h2>
            <p>
              Una página web puede cargar imágenes de forma diferida, servir formatos
              modernos con un elemento{" "}
              <code>&lt;picture&gt;</code> y apoyarse en una CDN rápida. El correo no
              tiene nada de esa flexibilidad. Los clientes de correo son un ecosistema
              fragmentado y conservador, y tres restricciones determinan cada decisión:
            </p>
            <ul>
              <li>
                <strong>El límite de recorte de Gmail.</strong> Gmail trunca un mensaje
                una vez que su HTML supera aproximadamente los <strong>102&nbsp;KB</strong>, ocultando el
                resto tras un enlace de &ldquo;Ver mensaje completo&rdquo;. Las imágenes suelen
                alojarse de forma externa, así que no cuentan para ese presupuesto de HTML, pero
                las imágenes pesadas incrustadas o codificadas en base64 sí que lo hacen &mdash; y
                harán que te recorten rápidamente.
              </li>
              <li>
                <strong>Soporte limitado de formatos.</strong> Los formatos modernos como AVIF y
                WebP siguen siendo poco fiables en los clientes de correo. Outlook en particular es
                famoso por sus peculiaridades de renderizado. Para el correo deberías ceñirte al
                trío universalmente compatible: <strong>JPEG</strong>,{" "}
                <strong>PNG</strong> y <strong>GIF</strong>.
              </li>
              <li>
                <strong>Lectores que priorizan el móvil.</strong> Más de la mitad de todos los correos
                se abren en un teléfono, a menudo con datos móviles. Cada kilobyte que reduzcas
                se traduce en una apertura más rápida y más barata.
              </li>
            </ul>

            <h2 id="size-to-display">Dimensiona las imágenes según cómo se muestran realmente</h2>
            <p>
              La mayor palanca en el correo, exactamente igual que en la web, son las dimensiones.
              La mayoría de las plantillas de boletines se muestran con un ancho de contenido de alrededor de{" "}
              <strong>600&nbsp;píxeles</strong>. Para mantenerse nítido en pantallas Retina
              de alta densidad, quieres que tu imagen de origen sea aproximadamente{" "}
              <strong>el doble</strong> de eso &mdash; así que una imagen principal a ancho completo debería
              exportarse a unos <strong>1200&nbsp;píxeles</strong> de ancho y luego
              mostrarse a 600 en tu HTML.
            </p>
            <p>
              Cualquier cosa más allá de eso son bytes desperdiciados. Meter una exportación de cámara de 4000 píxeles
              directamente en un boletín obliga a cada suscriptor a descargar varios
              megabytes para mostrar un banner de 600 píxeles. Como el tamaño del archivo escala con el
              <em> área</em> de la imagen, redimensionar es muchísimo más efectivo que
              mover un control deslizante de calidad. Ajusta primero el borde más largo a lo que tu plantilla
              necesita con el <Link href="/es/image-resizer">redimensionador de imágenes</Link>,
              y normalmente habrás resuelto la mayor parte del problema antes de comprimir siquiera.
            </p>

            <h2 id="pick-format">Elige JPEG o PNG según el tipo de contenido</h2>
            <p>
              Con los formatos modernos descartados para el correo, la elección se reduce a
              lo que cada imagen <em>es</em>:
            </p>
            <ul>
              <li>
                <strong>Fotografías, fotos de producto, imágenes de estilo de vida:</strong> usa
                JPEG. Comprime eficientemente las imágenes realistas de tono continuo y
                es compatible en todas partes.
              </li>
              <li>
                <strong>Logotipos, iconos, gráficos planos, banners con mucho texto:</strong> usa
                PNG. El JPEG con pérdida emborrona los bordes nítidos y el texto en halos difusos, mientras que un
                PNG sin pérdida los mantiene nítidos. Para gráficos sencillos de dos o tres colores,
                un PNG de 8 bits puede ser diminuto.
              </li>
              <li>
                <strong>Cualquier cosa que necesite transparencia:</strong> PNG, ya que JPEG no puede
                almacenar un canal alfa. Ten en cuenta que Outlook puede renderizar
                PNG transparentes sobre colores de fondo extraños, así que haz pruebas si el
                fondo importa.
              </li>
            </ul>
            <p>
              Si quieres conocer los matices más profundos entre los formatos de trama, nuestra{" "}
              <Link href="/es/blog/jpeg-vs-png-vs-webp-vs-avif">
                comparación JPEG vs PNG vs WebP vs AVIF
              </Link>{" "}
              desglosa dónde gana cada uno &mdash; solo recuerda que para
              el correo estás limitado a los dos primeros.
            </p>

            <h2 id="quality-settings">Comprime a un nivel de calidad razonable</h2>
            <p>
              Una vez que una imagen tiene el tamaño correcto, aplica compresión con pérdida a tus JPEG.
              Como con las imágenes web, la curva de calidad es fuertemente decreciente: bajar
              de calidad 100 al rango <strong>70&ndash;80</strong> a menudo elimina
              la mitad del tamaño del archivo sin diferencia visible, mientras que bajar de 60 empieza
              a introducir artefactos cuadriculados que lucen baratos en una campaña de marca.
            </p>
            <p>
              Un objetivo práctico para un boletín es mantener cada imagen por debajo de aproximadamente
              <strong> 100&nbsp;KB</strong>, y la carga total de imágenes del correo
              por debajo de <strong>1&nbsp;MB</strong> cuando puedas. Eso mantiene el tiempo de carga total
              ágil incluso con datos móviles. Como el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link> se ejecuta por completo en
              tu navegador, puedes reexportar una imagen principal con un par de niveles de calidad y
              evaluar los resultados al instante &mdash; sin subidas, sin cuenta, sin que nada se envíe
              a un servidor. Eso importa doblemente cuando las imágenes de tu campaña son productos
              sin lanzar o fotos de clientes.
            </p>

            <h2 id="host-dont-embed">Aloja tus imágenes, no las incrustes</h2>
            <p>
              Puede que te tiente incrustar las imágenes directamente en el HTML como URIs de datos
              base64 para que el correo sea &ldquo;autónomo&rdquo;. Resístete. La codificación
              base64 infla los datos de imagen en aproximadamente un <strong>33%</strong>, cuenta cada
              uno de esos bytes dentro del presupuesto de recorte de 102&nbsp;KB de Gmail, y
              de todos modos tiene mal soporte en Outlook. El enfoque estándar y fiable es
              <strong>alojar cada imagen en un servidor o CDN</strong> y referenciarla
              con una URL normal de <code>&lt;img src&gt;</code>.
            </p>
            <p>
              Alojar externamente también significa que los bytes de la imagen se cargan de forma diferida a medida que el cliente
              los obtiene, en lugar de inflar el cuerpo del mensaje. Solo asegúrate de que tus
              imágenes se sirvan por HTTPS y de que las URLs sigan activas &mdash;
              los suscriptores pueden abrir el correo meses después.
            </p>

            <h2 id="alt-text">Escribe siempre texto alternativo y define las dimensiones</h2>
            <p>
              Una gran parte de los clientes de correo bloquea las imágenes por defecto hasta que el lector
              hace clic en &ldquo;mostrar imágenes&rdquo;. Eso significa que una fracción significativa de tu
              audiencia ve tu boletín con <em>ninguna imagen en absoluto</em> en la primera
              apertura. Dos hábitos protegen esa experiencia:
            </p>
            <ul>
              <li>
                <strong>Escribe un texto <code>alt</code> descriptivo</strong> en cada
                imagen. Cuando las imágenes están bloqueadas, el texto alternativo es lo que ve el lector,
                así que debe transmitir el mensaje &mdash; &ldquo;Rebajas de primavera: 30% de descuento en todas
                las chaquetas&rdquo; es mucho mejor que &ldquo;hero-image-final-v2&rdquo;.
              </li>
              <li>
                <strong>Define atributos explícitos de <code>width</code> y <code>height</code></strong>{" "}
                para que el diseño reserve el espacio correcto y no se colapse
                ni salte cuando las imágenes están bloqueadas o aún cargando.
              </li>
            </ul>
            <p>
              Nunca pongas información crítica &mdash; tu titular, el código de descuento,
              la llamada a la acción &mdash; <em>únicamente</em> dentro de una imagen. Si las imágenes están
              bloqueadas, ese contenido desaparece. Las imágenes deben realzar un mensaje que
              ya funciona como texto.
            </p>

            <h2 id="animated-gifs">Unas palabras sobre los GIF animados</h2>
            <p>
              Los GIF animados son uno de los pocos formatos de movimiento que los clientes de correo renderizan
              de forma fiable, lo que los hace tentadores para demostraciones de producto o banners divertidos.
              El inconveniente es el peso: unos segundos de animación pueden dispararse a varios
              megabytes, porque el GIF almacena cada fotograma como una imagen completa con una paleta
              limitada de 256 colores.
            </p>
            <p>
              Si usas uno, mantenlo corto, recorta la tasa de fotogramas y reduce las
              dimensiones de forma agresiva. Un detalle de reserva importante: Outlook en
              Windows muestra <strong>solo el primer fotograma</strong> de un GIF, así que asegúrate
              de que ese primer fotograma se sostenga por sí solo y contenga tu mensaje clave.
              Para cualquier cosa más larga o detallada, considera enlazar a un vídeo alojado
              con una miniatura de imagen estática en su lugar &mdash; nuestra guía sobre{" "}
              <Link href="/es/blog/how-to-compress-gifs-and-when-to-use-video-instead">
                cuándo usar vídeo en lugar de GIF
              </Link>{" "}
              cubre los pros y los contras.
            </p>

            <h2 id="checklist">Una lista de comprobación rápida antes de enviar</h2>
            <p>Antes de darle a enviar, repasa esto:</p>
            <ul>
              <li>Imágenes principales exportadas a ~1200px de ancho, mostradas a ~600px.</li>
              <li>Fotos como JPEG a calidad 70&ndash;80; gráficos y logotipos como PNG.</li>
              <li>Cada imagen por debajo de ~100&nbsp;KB; carga total de imágenes en torno a 1&nbsp;MB o menos.</li>
              <li>Imágenes alojadas externamente, nunca incrustadas en base64.</li>
              <li>Cada imagen tiene texto alternativo descriptivo y dimensiones explícitas.</li>
              <li>Sin texto crítico ni llamada a la acción atrapados dentro de una imagen.</li>
              <li>GIF mantenidos cortos con un primer fotograma autosuficiente.</li>
            </ul>
            <p>
              La compresión es de donde provienen la mayoría de estas ventajas, y puedes hacerlo todo
              de forma privada, directamente en tu navegador. Redimensiona tus banners con el{" "}
              <Link href="/es/image-resizer">redimensionador de imágenes</Link>, y luego comprime cada uno
              con el <Link href="/es/image-compressor">compresor de imágenes</Link> &mdash;
              los recursos de tu campaña nunca salen de tu dispositivo, y tus suscriptores reciben un
              correo que carga en el momento en que lo abren.
            </p>
    </>
  );
}
