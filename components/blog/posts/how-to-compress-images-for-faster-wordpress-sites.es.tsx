import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-faster-wordpress-sites",
  title: "Cómo comprimir imágenes para un sitio de WordPress más rápido",
  description: "Las imágenes son la causa número uno de las páginas lentas en WordPress. Aquí te explicamos cómo redimensionar, comprimir y servir los formatos correctos para que tu sitio cargue rápido.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  authorId: "team",
  tags: ["Imágenes", "Rendimiento web", "Tutorial"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Si tu sitio de WordPress se siente lento, hay muchas probabilidades de que
              tus imágenes sean las culpables. En una página típica de WordPress, las
              imágenes representan más bytes transferidos que todo lo demás junto
              &mdash; incluidos el código del tema, los plugins, las fuentes y los
              scripts de seguimiento. La buena noticia es que también es el problema
              más fácil de solucionar, y la mayor parte del trabajo ocurre{" "}
              <strong>antes</strong> de que una imagen llegue a tu biblioteca de
              medios. Esta guía recorre un flujo de trabajo práctico y honesto para
              mantener las imágenes ligeras sin arruinar su aspecto.
            </p>

            <h2 id="why-wordpress-images-get-heavy">Por qué las imágenes de WordPress se vuelven tan pesadas</h2>
            <p>
              WordPress hace peligrosamente fácil subir una foto directamente desde tu
              teléfono o cámara. Esos archivos son enormes &mdash; a menudo de
              4000&nbsp;píxeles de ancho y varios megabytes cada uno &mdash; porque
              están pensados para imprimir y editar, no para un navegador. WordPress sí
              genera automáticamente tamaños más pequeños de &ldquo;miniatura&rdquo;,
              pero aun así hay algunas cosas que salen mal:
            </p>
            <ul>
              <li>
                <strong>El original se conserva y a menudo se sirve.</strong> Los temas
                y los constructores de páginas suelen referenciar el archivo de tamaño
                completo para las imágenes principales y las galerías, así que ese
                enorme original llega a los visitantes de todos modos.
              </li>
              <li>
                <strong>Los tamaños autogenerados no se comprimen de forma agresiva.</strong>{" "}
                WordPress vuelve a codificar los JPEG con una calidad intermedia por
                defecto, lo cual es un compromiso más que un óptimo.
              </li>
              <li>
                <strong>Cada subida se multiplica.</strong> Una sola foto puede generar
                cinco o seis archivos derivados, así que subir originales sin comprimir
                también infla tu almacenamiento y tus copias de seguridad.
              </li>
            </ul>
            <p>
              La solución es tratar la compresión como un paso del que te encargas tú,
              no como algo que esperas que la plataforma resuelva por ti.
            </p>

            <h2 id="resize-before-upload">Redimensiona antes de subir &mdash; la mayor ganancia</h2>
            <p>
              Lo más efectivo que puedes hacer es{" "}
              <strong>redimensionar las imágenes a las dimensiones con las que
              realmente se mostrarán</strong> antes de subirlas. La mayoría de las
              áreas de contenido en un tema de WordPress tienen entre 700 y
              1200&nbsp;píxeles de ancho. Las imágenes principales a ancho completo rara
              vez necesitan más de unos 2000&nbsp;píxeles, incluso en pantallas
              grandes. Por tanto, un original de 4000 píxeles lleva de dos a cuatro
              veces más píxeles de los que cualquier visitante llegará a ver.
            </p>
            <p>
              Como el peso del archivo escala con el <em>área</em> de una imagen,
              reducir a la mitad tanto el ancho como el alto recorta la cantidad de
              píxeles &mdash; y aproximadamente el tamaño del archivo &mdash; a una
              cuarta parte. Ajustar el lado más largo a lo que necesita tu diseño suele
              encoger un archivo más que cualquier control deslizante de calidad, sin
              pérdida visible al tamaño de visualización. Pasa tus fotos primero por
              el{" "}
              <Link href="/es/image-resizer">redimensionador de imágenes</Link>, y el
              resto del proceso se vuelve más fácil.
            </p>

            <h2 id="compress-to-the-right-quality">Comprime a un nivel de calidad inteligente</h2>
            <p>
              Después de redimensionar, comprime cada imagen en lugar de subirla a
              máxima calidad. Para contenido fotográfico, un ajuste de calidad de
              aproximadamente{" "}
              <strong>70 a 85</strong> elimina la mayor parte del peso del archivo
              manteniendo limpios los tonos de piel, los degradados y los bordes. El
              salto de calidad 100 a 85 a menudo elimina la mitad de los bytes sin
              ninguna diferencia que puedas apreciar a un tamaño de visualización
              normal, mientras que bajar de alrededor de 60 empieza a introducir
              artefactos de bloques visibles.
            </p>
            <p>
              Como el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link> se ejecuta
              por completo en tu navegador, puedes exportar una foto con un par de
              ajustes y compararlos lado a lado antes de que nada toque tu sitio. Para
              profundizar en la elección de niveles de calidad y evitar la
              sobrecompresión, nuestra guía sobre cómo{" "}
              <Link href="/es/blog/compress-images-without-losing-quality">
                comprimir imágenes sin perder calidad
              </Link>{" "}
              cubre las concesiones en detalle.
            </p>

            <h2 id="use-modern-formats">Sirve formatos modernos como WebP</h2>
            <p>
              La elección del formato cambia el cálculo por completo.{" "}
              <strong>WebP</strong> normalmente produce archivos un 25&ndash;35% más
              pequeños que JPEG con la misma calidad visual, y es compatible con todos
              los navegadores actuales. Para la mayoría de los sitios de WordPress,
              convertir las fotos a WebP antes de subirlas &mdash; o dejar que un plugin
              sirva versiones WebP &mdash; es una de las ganancias de rendimiento más
              limpias disponibles.
            </p>
            <ul>
              <li>
                <strong>Fotografías:</strong> JPEG funciona, pero{" "}
                <Link href="/es/compress-webp">WebP</Link> es más pequeño con la misma
                calidad.
              </li>
              <li>
                <strong>Logotipos, iconos y capturas de pantalla con texto nítido:</strong>{" "}
                mantenlos como PNG para que los bordes sigan nítidos, o usa SVG para
                logotipos vectoriales.
              </li>
              <li>
                <strong>Imágenes que necesitan transparencia:</strong> PNG o WebP, ya
                que JPEG no puede almacenar un canal alfa.
              </li>
            </ul>
            <p>
              Si quieres los archivos absolutamente más pequeños y tu audiencia usa
              navegadores actuales, AVIF va aún más lejos &mdash; a menudo un
              30&ndash;50% más pequeño que JPEG. Nuestro desglose de los{" "}
              <Link href="/es/blog/best-image-formats-for-the-web-2026">
                mejores formatos de imagen para la web
              </Link>{" "}
              explica cuándo cada uno es la opción correcta.
            </p>

            <h2 id="plugins-vs-manual">Plugins frente a hacerlo tú mismo</h2>
            <p>
              WordPress tiene todo un ecosistema de plugins de optimización de
              imágenes, y pueden ser genuinamente útiles &mdash; pero ayuda entender lo
              que realmente hacen y dónde están las concesiones.
            </p>
            <ul>
              <li>
                <strong>Optimizadores basados en la nube</strong> suben cada imagen a
                un servicio remoto, la comprimen allí y la devuelven. Funcionan bien
                pero significa que tus imágenes salen de tu servidor, a menudo con
                límites o costos mensuales una vez que superas un nivel gratuito.
              </li>
              <li>
                <strong>Optimizadores locales</strong> comprimen en tu propio servidor
                usando bibliotecas incluidas con el plugin. Evitan las preocupaciones
                de privacidad y costo pero pueden sobrecargar un hosting compartido
                barato.
              </li>
              <li>
                <strong>Compresión previa a la subida</strong> &mdash; encoger las
                imágenes antes de que entren a la biblioteca de medios &mdash; evita
                todo eso. Tus originales ya son pequeños, así que los plugins tienen
                menos que hacer y tus copias de seguridad se mantienen ligeras.
              </li>
            </ul>
            <p>
              Un buen camino intermedio es comprimir y redimensionar de antemano con
              una herramienta como FileShrinking, donde todo ocurre en tu navegador y
              nada se sube, y luego dejar que un plugin ligero se encargue de la
              entrega del formato y la carga diferida. Obtienes archivos pequeños sin
              entregar tus medios a un tercero.
            </p>

            <h2 id="core-web-vitals">Las imágenes y los Core Web Vitals</h2>
            <p>
              Las imágenes más rápidas no son solo un detalle agradable; alimentan
              directamente los Core Web Vitals de Google, que afectan tanto a la
              experiencia del usuario como al posicionamiento en buscadores. La métrica
              más ligada a las imágenes es el{" "}
              <strong>Largest Contentful Paint (LCP)</strong> &mdash; en la mayoría de
              las páginas, el elemento más grande es la imagen principal, así que la
              rapidez con la que llega determina en gran medida la puntuación. El
              objetivo de Google es un LCP por debajo de{" "}
              <strong>2,5 segundos</strong> para la mayoría de tus visitas. Aquí ayudan
              algunos detalles específicos de WordPress:
            </p>
            <ul>
              <li>
                <strong>No apliques carga diferida a la imagen principal.</strong>{" "}
                WordPress aplica carga diferida a las imágenes por defecto, lo cual es
                genial por debajo del pliegue, pero retrasa tu elemento LCP si se aplica
                a la imagen principal. Marca la imagen principal para que cargue de
                inmediato.
              </li>
              <li>
                <strong>Deja que WordPress establezca el ancho y el alto.</strong> Esto
                reserva el espacio del diseño y evita que la página dé saltos a medida
                que las imágenes cargan, lo que protege tu puntuación de Cumulative
                Layout Shift.
              </li>
              <li>
                <strong>Reduce primero los bytes.</strong> Una imagen LCP más pequeña
                simplemente llega antes &mdash; ninguna cantidad de caché supera a
                enviar menos bytes.
              </li>
            </ul>
            <p>
              La{" "}
              <a
                href="https://web.dev/articles/optimize-lcp"
                target="_blank"
                rel="noopener noreferrer"
              >
                guía de web.dev para optimizar el LCP
              </a>{" "}
              es una referencia sólida si quieres medir y afinar esto correctamente.
            </p>

            <h2 id="a-simple-workflow">Un flujo de trabajo simple y repetible</h2>
            <p>
              No necesitas un proceso complicado para mantener un sitio de WordPress
              rápido. Una rutina fiable se ve así:
            </p>
            <ul>
              <li>
                <strong>Redimensiona</strong> cada imagen para que su lado más largo
                coincida con lo que muestra el diseño &mdash; alrededor de
                1200&nbsp;píxeles para contenido, hasta unos 2000 para imágenes
                principales a ancho completo.
              </li>
              <li>
                <strong>Convierte</strong> las fotos a WebP (o AVIF) y mantén los
                gráficos nítidos como PNG o SVG.
              </li>
              <li>
                <strong>Comprime</strong> con una calidad de 70&ndash;85 y revisa el
                resultado a tamaño completo.
              </li>
              <li>
                <strong>Sube</strong> el archivo terminado y ligero &mdash; y guarda tu
                original de alta resolución en un lugar seguro para que puedas volver a
                exportarlo más adelante sin pérdida de generación.
              </li>
            </ul>
            <p>
              Haz esto de forma constante y tus páginas cargarán más rápido, tu
              almacenamiento y tus copias de seguridad se reducirán, y tus Core Web
              Vitals mejorarán por sí solos. Cada paso anterior puede hacerse ahora
              mismo en tu navegador con FileShrinking &mdash; arrastra una foto al{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link>,
              redimensiónala, elige un formato y compara el resultado. Nada se sube, y
              tus archivos nunca salen de tu dispositivo.
            </p>
    </>
  );
}
