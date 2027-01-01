import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "Cómo comprimir fotos de producto para Etsy y mercados en línea",
  description: "Cumple las normas de imagen de Etsy, eBay, Amazon y Shopify sin anuncios borrosos: las dimensiones, formatos y límites de tamaño correctos, y un flujo de preparación sencillo.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Imágenes", "Tutorial", "Compresión"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Si vendes en línea, tus fotos cumplen dos funciones a la vez: tienen que
              verse lo bastante nítidas para convencer a un comprador, y tienen que
              satisfacer las reglas de subida del mercado donde publicas. Esos dos
              objetivos tiran en direcciones opuestas. Los compradores quieren imágenes
              grandes, ampliables y detalladas; la plataforma quiere archivos lo bastante
              pequeños para servirlos rápido a millones de compradores. La buena noticia
              es que, con un poco de preparación, puedes tener cómodamente ambas cosas
              &mdash; anuncios nítidos que se suben sin errores y cargan rápido en un
              teléfono. Esta guía recorre los requisitos reales y un flujo de trabajo
              repetible.
            </p>

            <h2 id="why-marketplaces-are-picky">Por qué los mercados son exigentes con las imágenes</h2>
            <p>
              Cada mercado grande reprocesa las imágenes que subes. Cuando añades
              una foto a Etsy o Amazon, la plataforma genera su propio conjunto de
              miniaturas redimensionadas, recortes de zoom y variantes móviles a partir de
              tu original. Eso significa dos cosas. Primero, hay un tamaño
              <strong>mínimo</strong> que debes alcanzar para que su función de zoom
              tenga suficientes píxeles con los que trabajar. Segundo, hay un
              <strong>máximo</strong> de tamaño de archivo y dimensión para que su canal no
              esté procesando subidas innecesariamente enormes. Envía un archivo demasiado pequeño y
              el zoom se verá blando; envía uno enorme y obtienes un rechazo o una
              subida dolorosamente lenta en una conexión débil.
            </p>
            <p>
              El punto ideal es un archivo lo bastante grande en dimensiones para satisfacer
              el zoom, pero comprimido de forma eficiente para que el recuento de bytes se mantenga modesto. Eso es
              exactamente el hueco que cubre un buen paso de preparación.
            </p>

            <h2 id="the-numbers">Las cifras que realmente importan</h2>
            <p>
              Los requisitos cambian con el tiempo y difieren según la plataforma, así que confirma siempre
              con la documentación actual. Como conjunto práctico de objetivos que funciona
              en los principales mercados en 2026:
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> recomienda que el lado más corto sea de alrededor de
                2000&nbsp;píxeles, con archivos de hasta unos 20&nbsp;MB. En la práctica, un
                borde más largo de 2000&ndash;3000&nbsp;píxeles es más que suficiente.
              </li>
              <li>
                <strong>eBay</strong> quiere fotos de al menos 500&nbsp;píxeles en el
                lado más largo, pero premia las imágenes más grandes con una función de zoom; apunta a
                1600&nbsp;píxeles o más.
              </li>
              <li>
                <strong>Amazon</strong> exige que el lado más largo tenga al menos
                1000&nbsp;píxeles para habilitar el zoom, y recomienda alrededor de
                1600&nbsp;píxeles o más para la imagen principal.
              </li>
              <li>
                <strong>Shopify</strong> y la mayoría de las tiendas independientes son flexibles, pero
                por velocidad rara vez querrás servir más de unos 2048&nbsp;píxeles.
              </li>
            </ul>
            <p>
              Fíjate en el patrón: <strong>un borde más largo de aproximadamente 2000&nbsp;píxeles
              satisface esencialmente el requisito de zoom de todas las plataformas</strong>
              mientras mantiene el archivo razonable. Esa única dimensión es el ancla de
              todo el flujo de trabajo.
            </p>

            <h2 id="pick-a-format">Elige el formato correcto para fotos de producto</h2>
            <p>
              La mayoría de los mercados aceptan JPEG y PNG, y algunos ahora aceptan WebP. Para la
              gran mayoría de la fotografía de producto, <strong>JPEG es la opción
              correcta</strong>: es universalmente compatible, maneja bien los tonos
              suaves y las texturas de los objetos reales, y se comprime a una fracción del
              tamaño de un PNG. Reserva <strong>PNG</strong> para los casos en los que
              realmente ayude &mdash; gráficos con texto, etiquetas de color plano o imágenes
              que necesitan un fondo transparente (de todos modos, algunas plataformas exigen un fondo blanco
              puro para la imagen principal, en cuyo caso la transparencia es irrelevante).
            </p>
            <p>
              Si tu tienda está autoalojada y controlas cómo se sirven las imágenes, WebP
              puede quitar otro 25&ndash;35% del tamaño del archivo sin diferencia
              visible. Consulta nuestra{" "}
              <Link href="/es/blog/jpeg-vs-png-vs-webp-vs-avif">comparación de formatos</Link>{" "}
              para un desglose más profundo de cuándo gana cada uno. Pero cuando estás subiendo
              directamente a un mercado, quédate con JPEG a menos que su documentación
              recomiende explícitamente lo contrario.
            </p>

            <h2 id="the-workflow">Un sencillo flujo de preparación en cuatro pasos</h2>
            <p>
              Aquí tienes una rutina que puedes ejecutar en cada foto de producto antes de que salga en vivo.
              Toma menos de un minuto una vez que la has hecho un par de veces, y
              produce anuncios consistentes y de carga rápida.
            </p>
            <h3 id="step-crop">1. Recorta a una forma consistente</h3>
            <p>
              Decide una única relación de aspecto &mdash; el cuadrado (1:1) es el valor predeterminado más seguro
              porque llena las miniaturas de la cuadrícula de forma limpia en casi todas las plataformas &mdash;
              y recorta todas tus fotos para que coincidan. Un encuadre consistente hace que una tienda se vea
              profesional y evita que la plataforma añada barras de letterbox incómodas.
            </p>
            <h3 id="step-resize">2. Redimensiona el borde más largo a ~2000&nbsp;px</h3>
            <p>
              Esta es la mayor palanca individual sobre el tamaño del archivo. Una cámara o teléfono moderno
              dispara a 4000&nbsp;píxeles o más, y el tamaño del archivo escala con el
              <em>área</em> de la imagen &mdash; así que reducir a la mitad las dimensiones reduce el recuento de bytes
              a aproximadamente una cuarta parte. Baja el borde más largo a unos
              2000&nbsp;píxeles con el{" "}
              <Link href="/es/image-resizer">redimensionador de imágenes</Link> y no pierdes nada que
              un comprador vaya a ver jamás, porque la plataforma iba a reducir su escala
              de todos modos.
            </p>
            <h3 id="step-compress">3. Comprime con calidad 80&ndash;85</h3>
            <p>
              Las fotos de producto necesitan aguantar el zoom, así que no fuerces la compresión
              demasiado. Exporta con <strong>calidad 80 a 85</strong> &mdash; lo bastante alta
              para mantener limpia la textura de la tela, los brillos del metal y los bordes finos, lo bastante baja
              para quitar la mayor parte del peso. Pasa el archivo por el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link>, comprueba el resultado
              a tamaño completo y solo baja la calidad si aún necesitas un archivo más pequeño.
            </p>
            <h3 id="step-check">4. Comprueba el tamaño final y los metadatos</h3>
            <p>
              Tras redimensionar más comprimir, un JPEG de producto de 2000 píxeles suele quedar
              entre 300&nbsp;KB y 1&nbsp;MB &mdash; cómodamente por debajo de todos los
              límites de los mercados. Eso también es lo bastante pequeño para subir de forma fiable desde un
              teléfono con datos móviles, lo que importa si publicas sobre la marcha.
            </p>

            <h2 id="batch-it">Hazlo por lotes cuando tengas un anuncio entero que preparar</h2>
            <p>
              La mayoría de los anuncios necesitan de cinco a diez fotos, y una tienda puede tener docenas de
              anuncios. Procesarlos de uno en uno es un suplicio. El truco es aplicar
              la misma configuración de redimensionar y comprimir a todo el lote a la vez, para que
              cada imagen salga con las mismas dimensiones y calidad. Nuestra{" "}
              <Link href="/es/blog/how-to-batch-compress-many-images-at-once">guía para
              comprimir imágenes por lotes</Link> explica cómo hacerlo de forma eficiente sin
              subir nada &mdash; útil cuando estás actualizando un catálogo entero
              antes de una venta.
            </p>

            <h2 id="mistakes">Errores comunes que perjudican los anuncios</h2>
            <ul>
              <li>
                <strong>Subir directamente desde la cámara.</strong> Una foto de teléfono en bruto de 8&nbsp;MB
                se sube lentamente, a veces falla, y la plataforma la recomprime
                de todos modos &mdash; así que pierdes calidad <em>dos veces</em>.
              </li>
              <li>
                <strong>Sobrecomprimir para alcanzar un tamaño diminuto.</strong> El zoom es donde
                los compradores inspeccionan las costuras, el grano y el acabado. La calidad 60 ahorra un poco
                pero introduce artefactos en bloques que hacen que un artículo se vea barato.
              </li>
              <li>
                <strong>Mezclar formatos y formas.</strong> Una cuadrícula de relaciones de aspecto
                dispares y fondos aleatorios se lee como amateur. Elige un recorte
                y un estilo de fondo y mantenlos.
              </li>
              <li>
                <strong>Volver a guardar una imagen ya comprimida.</strong> Editar y
                reexportar un JPEG repetidamente acumula pérdida de generación. Empieza siempre
                desde tu original de máxima calidad y comprime una sola vez.
              </li>
            </ul>

            <h2 id="privacy">Una nota sobre la privacidad</h2>
            <p>
              Las fotos de producto a menudo llevan metadatos incrustados &mdash; coordenadas GPS de
              dónde se tomó la foto (a veces tu estudio en casa), números de serie
              de la cámara y marcas de tiempo. Normalmente no quieres eso adjunto a un anuncio
              público. Comprimir y reexportar una imagen suele eliminar la mayor parte de
              estos metadatos como efecto secundario, lo cual es un bonus discreto. Y como cada
              herramienta de FileShrinking se ejecuta enteramente en tu navegador, tus fotos nunca
              se suben a un servidor durante la preparación &mdash; solo salen de tu dispositivo cuando
              <em>tú</em> eliges publicarlas.
            </p>

            <h2 id="recap">El resumen rápido</h2>
            <p>
              Para anuncios de mercado limpios, rápidos y que cumplan las políticas: recorta a una
              forma consistente, redimensiona el borde más largo a alrededor de 2000&nbsp;píxeles,
              exporta como JPEG con calidad 80&ndash;85, y confirma que el archivo queda por debajo
              del límite de la plataforma. Trabaja desde tu original, procesa el anuncio entero
              por lotes de una vez, y conserva los másteres para poder reexportar si una plataforma
              cambia sus reglas. Prueba el flujo de trabajo ahora con el{" "}
              <Link href="/es/image-resizer">redimensionador de imágenes</Link> y el{" "}
              <Link href="/es/image-compressor">compresor de imágenes</Link> &mdash; sin
              subidas, sin cuentas, y nada sale de tu dispositivo.
            </p>
    </>
  );
}
