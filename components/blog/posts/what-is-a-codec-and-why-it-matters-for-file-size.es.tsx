import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-a-codec-and-why-it-matters-for-file-size",
  title: "Qué es un códec y por qué importa más que la extensión del archivo",
  description: "La diferencia entre un contenedor y un códec, por qué H.264, HEVC, AV1, AAC y Opus cambian tanto el tamaño del archivo, y cómo elegir el correcto.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Vídeo", "Audio", "Fundamentos"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Dos archivos de vídeo pueden terminar ambos en <code>.mp4</code>, tener la misma duración y
              resolución, y sin embargo uno es tres veces más grande que el otro. Dos archivos de
              audio pueden ser ambos <code>.m4a</code> y sonar notablemente diferentes al
              mismo tamaño. La razón en ambos casos es la misma, y es la idea peor
              comprendida en los archivos multimedia: la extensión no te dice casi nada
              sobre cómo se codificó realmente el archivo. Lo que importa es el{" "}
              <strong>códec</strong>. Entender la diferencia entre un códec y un
              contenedor es la clave para predecir &mdash; y controlar &mdash; el tamaño
              del archivo y la calidad.
            </p>

            <h2 id="container-vs-codec">Contenedor vs. códec: la caja y lo que hay dentro</h2>
            <p>
              Un archivo multimedia tiene dos capas separadas, y la gente las confunde constantemente.
            </p>
            <ul>
              <li>
                <strong>El contenedor</strong> es el envoltorio &mdash; la parte que
                determina la extensión del archivo. <code>.mp4</code>, <code>.mkv</code>,{" "}
                <code>.mov</code> y <code>.webm</code> son contenedores. El trabajo de un contenedor
                es agrupar el flujo de vídeo, el flujo de audio,
                los subtítulos, los capítulos y los metadatos, y mantenerlos sincronizados. Piénsalo como
                una caja con compartimentos etiquetados.
              </li>
              <li>
                <strong>El códec</strong> es el método de compresión real usado
                <em>dentro</em> de la caja para convertir píxeles en bruto u ondas sonoras en un
                número manejable de bytes. <code>H.264</code>, <code>HEVC</code>
                (H.265), <code>AV1</code> y <code>VP9</code> son códecs de vídeo;{" "}
                <code>AAC</code>, <code>MP3</code> y <code>Opus</code> son códecs de
                audio. El códec es donde ocurre el trabajo real de tamaño frente a calidad.
              </li>
            </ul>
            <p>
              La palabra «códec» es la abreviatura de{" "}
              <strong>co</strong>dificador&ndash;<strong>dec</strong>odificador: el algoritmo que
              codifica el medio cuando lo guardas y lo decodifica cuando lo reproduces.
              Un contenedor puede albergar muchos códecs diferentes &mdash; un MP4 podría contener
              vídeo H.264 o HEVC o AV1 &mdash; que es exactamente por lo que la extensión
              por sí sola no puede predecir el tamaño del archivo. Para el lado del contenedor de esta
              historia, nuestra{" "}
              <Link href="/es/blog/mp4-vs-webm-vs-mov-vs-mkv">guía de MP4 vs. WebM vs.
              MOV vs. MKV</Link> profundiza más.
            </p>

            <h2 id="why-codec-drives-size">Por qué el códec determina el tamaño del archivo</h2>
            <p>
              El vídeo en bruto, sin comprimir, es enorme &mdash; un solo minuto de metraje
              en 1080p puede alcanzar gigabytes. Los códecs hacen que el vídeo sea utilizable descartando
              información que es poco probable que notes y describiendo el resto de forma mucho más
              eficiente. Cuanto más inteligente sea el algoritmo del códec, más podrá
              comprimir con la misma calidad visual. Ese es todo el juego.
            </p>
            <p>
              Un códec más nuevo es esencialmente un mejor conjunto de trucos: predicción de
              movimiento más sofisticada (describir un fotograma como «en su mayoría como el anterior,
              pero esta región se movió a la izquierda»), formas más inteligentes de codificar áreas planas, y
              un control más fino de dónde gastar bytes. Esas mejoras son la razón por la que un clip
              codificado en AV1 puede ser drásticamente más pequeño que el mismo clip en H.264
              mientras se ve idéntico. La contrapartida es que los códecs más ingeniosos requieren más
              potencia de cómputo para codificar y, a veces, para reproducir.
            </p>

            <h2 id="video-codecs">Los códecs de vídeo que encontrarás</h2>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; el viejo confiable. Se reproduce en
                prácticamente todos los dispositivos, navegadores y televisores fabricados en los últimos 15 años.
                No es el más eficiente, pero su compatibilidad universal lo convierte en
                la opción segura por defecto cuando no estás seguro de dónde se abrirá un archivo.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; aproximadamente un 40&ndash;50% más pequeño que
                H.264 con la misma calidad. Es lo que graban la mayoría de los teléfonos modernos. El
                problema es la licencia de patentes, lo que significa que el soporte en navegadores es irregular
                &mdash; estupendo dentro del ecosistema de Apple, menos fiable en la
                web abierta.
              </li>
              <li>
                <strong>VP9</strong> &mdash; el códec libre de regalías de Google, similar
                en eficiencia a HEVC, ampliamente usado por YouTube y bien soportado en
                los navegadores a través de WebM.
              </li>
              <li>
                <strong>AV1</strong> &mdash; lo último en tecnología y
                libre de regalías. Supera a HEVC y VP9 en compresión, a menudo ahorrando
                otro 20&ndash;30%, y el soporte en navegadores ahora es amplio. El coste es una
                codificación lenta, por lo que brilla más para contenido que se codifica una vez y
                se ve muchas veces.
              </li>
            </ul>
            <p>
              Puedes leer más sobre cómo la resolución y la velocidad de fotogramas interactúan con estos
              códecs en nuestra{" "}
              <Link href="/es/blog/how-to-choose-video-resolution-and-fps-for-smaller-files">
              guía de resolución de vídeo y FPS</Link>.
            </p>

            <h2 id="audio-codecs">Los códecs de audio que encontrarás</h2>
            <ul>
              <li>
                <strong>MP3</strong> &mdash; antiguo y reproducible universalmente. No el
                más eficiente, pero se abrirá en cualquier parte, lo que lo mantiene vigente.
              </li>
              <li>
                <strong>AAC</strong> &mdash; el valor predeterminado moderno dentro de los archivos MP4 y M4A.
                Mejor sonido que MP3 a la misma tasa de bits, y compatible
                en todas partes que importan. Esta es la opción sensata para la mayoría de la gente.
              </li>
              <li>
                <strong>Opus</strong> &mdash; el códec de audio abierto más eficiente,
                excelente tanto para voz como para música, y el estándar dentro de WebM. A
                tasas de bits bajas es notablemente bueno, razón por la que domina el streaming
                y las llamadas. El soporte fuera de los navegadores es más limitado que el de AAC.
              </li>
            </ul>
            <p>
              Se aplica la misma lógica de contenedor frente a códec: un archivo <code>.m4a</code>
              es un contenedor que alberga audio AAC, mientras que la calidad y el tamaño provienen de la
              codificación AAC y su tasa de bits. Para el panorama completo de cómo la tasa de bits gobierna
              el equilibrio entre tamaño y calidad, consulta{" "}
              <Link href="/es/blog/what-is-bitrate-and-how-it-affects-file-size">nuestra
              explicación sobre la tasa de bits</Link>.
            </p>

            <h2 id="how-to-choose">Cómo elegir un códec en la práctica</h2>
            <p>
              Rara vez eliges un códec en el vacío; lo eliges para que coincida con el lugar al que va el archivo.
              Algunas reglas prácticas:
            </p>
            <ul>
              <li>
                <strong>Máxima compatibilidad</strong> &mdash; ¿envías un vídeo a
                alguien y no tienes idea de qué usará para abrirlo? Elige
                <strong>vídeo H.264 con audio AAC en un MP4</strong>. Nada es más
                universalmente reproducible.
              </li>
              <li>
                <strong>Archivo más pequeño para la web moderna</strong> &mdash; ¿publicas en
                un sitio que controlas, donde la mayoría de los visitantes usan un navegador actual? Inclínate
                hacia <strong>AV1 o VP9 en WebM</strong> para la mejor
                relación tamaño-calidad.
              </li>
              <li>
                <strong>Ecosistema Apple</strong> &mdash; ¿te mantienes dentro de iPhones, iPads
                y Macs? <strong>HEVC</strong> te da archivos pequeños con aceleración
                por hardware en todas partes.
              </li>
              <li>
                <strong>Audio para voz</strong> &mdash; los pódcasts y las notas de voz
                se comprimen extremadamente bien en <strong>Opus</strong> o AAC de baja tasa de bits,
                ya que la voz necesita muchos menos bytes que la música.
              </li>
            </ul>

            <h2 id="recompression-warning">Una advertencia sobre la recodificación</h2>
            <p>
              Cada vez que recodificas un archivo con pérdida usando un códec con pérdida, pierdes un
              poco de calidad &mdash; la misma pérdida de generación que afecta a los JPEG. Así que
              resiste la tentación de pasar un clip de códec en códec. Empieza desde la
              fuente de mayor calidad que tengas, decide el códec de destino una sola vez, y
              codifica directamente a él. Cambiar solo el contenedor (por ejemplo, reenvolver
              el mismo flujo H.264 de MOV a MP4) es diferente: como el códec
              no se toca, eso a menudo se puede hacer sin recodificar y, por tanto,
              sin ninguna pérdida de calidad en absoluto.
            </p>

            <h2 id="takeaway">La conclusión</h2>
            <p>
              La extensión es la caja; el códec es lo que hay dentro, y el códec
              es lo que realmente determina lo grande que es tu archivo y lo bien que se ve.
              Cuando la compatibilidad es la prioridad, H.264 y AAC en un MP4 son la pareja
              universal segura. Cuando el tamaño del archivo es la prioridad y controlas la reproducción,
              códecs más nuevos como AV1 y Opus ofrecen mucho más con muchos menos bytes. Una vez
              que sabes qué capa estás ajustando realmente, puedes dejar de adivinar por qué un
              archivo resultó del tamaño que resultó.
            </p>
            <p>
              ¿Listo para ponerlo en práctica? Reduce un clip con el{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link> o recorta una
              pista con el{" "}
              <Link href="/es/audio-compressor">compresor de audio</Link> &mdash; ambos se ejecutan
              enteramente en tu navegador, así que tus archivos nunca se suben a ningún sitio.
            </p>
    </>
  );
}
