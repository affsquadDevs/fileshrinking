import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Por qué mi documento escaneado es tan grande (y cómo solucionarlo)",
  description: "Los escaneos se disparan hasta decenas de megabytes porque cada página se almacena como una imagen de alta resolución. Aquí explicamos por qué ocurre y cómo reducir escaneos sin perder legibilidad.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "Tutorial", "Compresión"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Escaneas una carta de tres páginas y acabas con un archivo de 25&nbsp;MB.
              Escaneas un recibo y de algún modo pesa 8&nbsp;MB. Mientras tanto, los
              mismos documentos escritos como texto plano pesarían unos pocos
              kilobytes. Si los PDF escaneados siempre parecen absurdamente pesados en
              comparación con los documentos &ldquo;normales&rdquo;, no te lo estás
              imaginando &mdash; y la razón se reduce a un simple hecho sobre cómo
              funcionan los escáneres. Este artículo explica qué hay realmente dentro de
              un escaneo, por qué se vuelve tan grande y cómo devolverlo a un tamaño
              sensato manteniendo cada palabra legible.
            </p>

            <h2 id="scans-are-images">Un escaneo es una pila de fotografías, no texto</h2>
            <p>
              Lo crucial que hay que entender es que un escáner no lee tu documento
              &mdash; lo <strong>fotografía</strong>. Cada página se convierte en una
              imagen ráster a todo color, exactamente como una foto, y esas imágenes se
              envuelven dentro de un contenedor PDF. Así que incluso una página que es
              99% espacio en blanco con unas pocas líneas de texto negro se almacena
              como millones de píxeles individuales, la mayoría de ellos describiendo el
              papel en blanco con todo lujo de detalles.
            </p>
            <p>
              Por eso un PDF escrito y exportado desde un procesador de textos puede ser
              diminuto mientras que un escaneo de la <em>misma</em> página es enorme. La
              versión escrita almacena las letras reales como texto compacto e
              instrucciones de fuente; el escaneo almacena una imagen de las letras.
              Una vez que sabes que un escaneo es en realidad un álbum de fotos
              disfrazado, todas las demás causas del exceso de peso cobran sentido.
            </p>

            <h2 id="dpi">La trampa del DPI: resolución que nunca verás</h2>
            <p>
              El factor individual más importante del tamaño de un escaneo es el
              <strong>DPI</strong> &mdash; puntos por pulgada, la resolución a la que
              captura el escáner. Muchos escáneres y aplicaciones de escaneo tienen por
              defecto 600&nbsp;DPI, y algunos van más allá. Eso suena a algo bueno
              &mdash; ¡más detalle! &mdash; pero es muchísimo más de lo que necesitas
              para un documento de texto.
            </p>
            <p>
              Como la resolución es bidimensional, duplicar el DPI aproximadamente{" "}
              <strong>cuadruplica</strong> la cantidad de píxeles y, por tanto, el
              tamaño del archivo. Una página escaneada a 600&nbsp;DPI contiene cuatro
              veces los datos de la misma página a 300&nbsp;DPI, y dieciséis veces los
              de un escaneo a 150&nbsp;DPI. Sin embargo, para leer texto en pantalla o
              imprimir en una impresora de oficina normal:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> es perfectamente legible para la mayoría
                de los documentos de texto vistos en pantalla.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> es el estándar para una impresión nítida y
                es más que suficiente para prácticamente cualquier documento cotidiano,
                incluidos los de letra pequeña.
              </li>
              <li>
                <strong>600&nbsp;DPI y más</strong> solo se necesita realmente para
                trabajo de archivo, dibujo lineal fino u OCR de letra muy pequeña
                &mdash; y te cuesta caro en tamaño de archivo.
              </li>
            </ul>
            <p>
              Para la gran mayoría de los escaneos, pasar de 600 a 300&nbsp;DPI reduce
              el tamaño en unas tres cuartas partes sin diferencia visible cuando
              realmente lees o imprimes el documento.
            </p>

            <h2 id="color-mode">Modo de color: escanear papel blanco a todo color</h2>
            <p>
              El segundo gran culpable es la <strong>profundidad de color</strong>.
              Muchos escáneres capturan todo en color completo de 24 bits por defecto,
              lo que significa que cada píxel &mdash; incluido el vasto mar de fondo
              blanco &mdash; se describe con tres canales de color. Para una carta en
              blanco y negro, es una enorme cantidad de datos gastados en registrar el
              hecho de que el papel es, en efecto, blanco.
            </p>
            <ul>
              <li>
                <strong>Blanco y negro (bitonal)</strong> es ideal para documentos de
                texto plano sin fotos ni elementos de color. Es drásticamente más
                pequeño y mantiene el texto nítido.
              </li>
              <li>
                <strong>Escala de grises</strong> es un buen término medio para
                documentos con sombreado, marcas de lápiz o escritura ligera a mano que
                quieras conservar.
              </li>
              <li>
                <strong>Color completo</strong> debería reservarse para documentos
                donde el color importa de verdad &mdash; secciones resaltadas, fotos a
                color o formularios donde el color de la tinta es significativo.
              </li>
            </ul>
            <p>
              Hacer coincidir el modo de color con el contenido puede reducir un
              escaneo varias veces antes de tocar cualquier otra cosa.
            </p>

            <h2 id="wrong-format">El formato equivocado dentro del contenedor</h2>
            <p>
              También hay una fuente de exceso de peso más silenciosa: <em>cómo</em> se
              comprime la imagen de cada página dentro del PDF. Algún software de
              escaneo almacena las páginas como imágenes sin pérdida o con poca
              compresión, lo cual está bien para una sola foto pero es enormemente
              derrochador a lo largo de docenas de páginas. La elección del codificador
              importa tanto como la resolución. Esta es una de las varias razones por
              las que los PDF se disparan en general &mdash; nuestro artículo
              complementario sobre{" "}
              <Link href="/es/blog/why-is-my-pdf-so-big">por qué los PDF se vuelven tan grandes</Link>{" "}
              desglosa los otros culpables habituales, como las fuentes duplicadas y las
              miniaturas incrustadas.
            </p>

            <h2 id="fix-existing">Cómo reducir un escaneo que ya has hecho</h2>
            <p>
              La mayoría de las veces descubres el problema <em>después</em> de que el
              escaneo exista &mdash; ya está en tu disco a 25&nbsp;MB y el formulario de
              correo no lo acepta. No necesitas volver a escanear. La solución es
              reducir la resolución de las imágenes dentro del PDF y volver a
              comprimirlas con un codificador más eficiente, que es exactamente lo que
              hace un{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link>. Pasar un escaneo
              abultado por él normalmente reduce el archivo en un 70&ndash;90% porque
              ataca los dos problemas exactos de arriba &mdash; DPI excesivo y
              compresión de imagen ineficiente &mdash; mientras deja el texto
              perfectamente legible.
            </p>
            <p>
              Como FileShrinking procesa todo{" "}
              <strong>en tu navegador</strong>, esto importa especialmente para los
              escaneos: los documentos que la gente escanea &mdash; contratos,
              identificaciones, formularios médicos, papeles de impuestos &mdash;
              suelen ser profundamente personales, y nunca salen de tu dispositivo ni
              se suben a un servidor. Puedes reducir un pasaporte o un extracto bancario
              escaneado sin que toque internet en absoluto.
            </p>

            <h2 id="scan-better">Cómo escanear más pequeño desde el principio</h2>
            <p>
              Si el escaneo aún no existe, unas pocas decisiones evitan el problema por
              completo:
            </p>
            <ul>
              <li>
                <strong>Pon la resolución en 300&nbsp;DPI</strong> (o 150 para
                documentos solo para pantalla) en lugar de dejarla en los 600&nbsp;DPI
                por defecto.
              </li>
              <li>
                <strong>Elige blanco y negro o escala de grises</strong> para
                documentos de texto, reservando el color completo para las páginas que
                de verdad lo necesiten.
              </li>
              <li>
                <strong>Escanea directamente a PDF</strong> en lugar de guardar cada
                página como una imagen separada a resolución completa y unirlas
                después.
              </li>
              <li>
                <strong>Usa el escáner de documentos de tu teléfono</strong> si tienes
                uno &mdash; las aplicaciones de escaneo modernas recortan, aplanan y
                comprimen páginas de forma mucho más inteligente que muchos valores por
                defecto de escáneres planos.
              </li>
            </ul>

            <h2 id="legibility">¿Hará la compresión que mi escaneo sea ilegible?</h2>
            <p>
              Este es el miedo que hace que la gente siga enviando archivos de
              25&nbsp;MB, y en gran parte es infundado. La razón es la misma que hace
              que la compresión de imágenes con pérdida funcione tan bien: estás
              eliminando detalle que el ojo y la impresora nunca iban a resolver de
              todos modos. Un escaneo reducido de 600 a 300&nbsp;DPI aún tiene el doble
              de resolución que una pantalla típica y coincide exactamente con una
              impresora estándar. El ahorro viene de descartar el exceso invisible, no
              de difuminar tu texto. Si quieres el razonamiento más profundo, nuestra
              explicación sobre{" "}
              <Link href="/es/blog/lossy-vs-lossless-compression">
                compresión con pérdida frente a sin pérdida
              </Link>{" "}
              explica dónde encaja cada una &mdash; y para escaneos solo de texto, los
              modos sin pérdida o bitonales pueden mantener cada borde perfectamente
              nítido.
            </p>

            <h2 id="recap">La versión corta</h2>
            <p>
              Los escaneos son grandes porque cada página se almacena como una
              fotografía de alta resolución, normalmente con mucho más DPI y
              profundidad de color de lo que el contenido necesita. Para arreglar un
              escaneo que ya tienes, pásalo por un{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link> para reducir la
              resolución y recodificar las imágenes de las páginas &mdash; a menudo
              recortando el archivo en un 80% sin pérdida de legibilidad. Para evitar el
              problema la próxima vez, escanea a 300&nbsp;DPI en blanco y negro o escala
              de grises para documentos de texto. En cualquier caso, tus páginas siguen
              siendo legibles y tu bandeja de entrada sigue contenta.
            </p>
            <p>
              ¿Tienes un escaneo sobredimensionado ahora mismo? Déjalo en el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link> y míralo encogerse
              &mdash; íntegramente en tu navegador, sin subir nada y sin necesidad de
              cuenta.
            </p>
    </>
  );
}
