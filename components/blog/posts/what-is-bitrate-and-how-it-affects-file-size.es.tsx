import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-bitrate-and-how-it-affects-file-size",
  title: "Qué es la tasa de bits y cómo afecta al tamaño del archivo y a la calidad",
  description: "Una guía en lenguaje sencillo sobre la tasa de bits para audio y vídeo: constante frente a variable, cómo determina el tamaño del archivo, cifras objetivo que suenan y se ven bien, y errores comunes.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["Audio", "Vídeo", "Fundamentos", "Compresión"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Si alguna vez te has preguntado por qué una canción de tres minutos pesa
              3&nbsp;MB y otra 30&nbsp;MB, o por qué dos vídeos de la misma duración
              pueden diferir diez veces en tamaño, la respuesta casi siempre es la
              <strong>tasa de bits</strong>. Es el número más importante en la
              compresión de audio y vídeo, y entenderlo elimina las conjeturas a la
              hora de reducir archivos multimedia. Esta guía explica qué es la tasa de
              bits, cómo se compensa con la calidad y qué cifras conviene buscar en
              realidad.
            </p>

            <h2 id="what-is-bitrate">Qué es realmente la tasa de bits</h2>
            <p>
              La tasa de bits es simplemente la cantidad de datos que se usan para
              representar{" "}
              <strong>un segundo</strong> de audio o vídeo. Se mide en bits por
              segundo, normalmente escrito como <strong>kbps</strong> (miles de bits
              por segundo) para el audio y <strong>Mbps</strong> (millones) para el
              vídeo. Un MP3 a 128&nbsp;kbps usa 128.000 bits &mdash; unos 16 kilobytes
              &mdash; por cada segundo de sonido.
            </p>
            <p>
              Esa definición conduce directamente al modelo mental más útil de toda la
              compresión multimedia: el tamaño del archivo es simplemente la tasa de
              bits multiplicada por la duración. Más bits por segundo significa más
              detalle preservado, pero también un archivo más grande. Todo lo demás es
              un refinamiento de ese único compromiso.
            </p>

            <h2 id="the-size-formula">La fórmula del tamaño de archivo</h2>
            <p>
              Como la tasa de bits son datos por segundo, puedes estimar el tamaño de
              un archivo incluso antes de exportarlo. La fórmula aproximada es:
            </p>
            <p>
              <code>tamaño de archivo = tasa de bits &times; duración</code>
            </p>
            <p>
              Por ejemplo, una canción de 4 minutos a 320&nbsp;kbps da aproximadamente
              320&nbsp;kbps &times; 240&nbsp;segundos = 76.800 kilobits, o unos
              9,6&nbsp;megabytes. Baja eso a 128&nbsp;kbps y la misma canción ronda los
              3,8&nbsp;MB. Para el vídeo sumas la tasa de bits del audio sobre la del
              vídeo, pero el principio es idéntico: para predecir el tamaño, multiplica
              la tasa de bits total por la duración. Por eso recortar la tasa de bits
              es la forma más directa de alcanzar un objetivo de tamaño &mdash; estás
              girando el único dial que se traduce directamente en megabytes.
            </p>

            <h2 id="cbr-vs-vbr">Tasa de bits constante frente a variable (CBR frente a VBR)</h2>
            <p>
              No todos los segundos de un archivo son igual de complejos. Una pausa en
              silencio o un plano fijo necesitan muchos menos bits que un platillo que
              se estrella o una escena de acción rápida. Los codificadores manejan esto
              de una de dos maneras:
            </p>
            <ul>
              <li>
                <strong>La tasa de bits constante (CBR)</strong> gasta el mismo número
                de bits en cada segundo sin importar la complejidad. Es predecible y
                buena para la transmisión, pero desperdicia bits en los pasajes simples
                y puede dejar sin recursos a los complejos.
              </li>
              <li>
                <strong>La tasa de bits variable (VBR)</strong> permite al codificador
                gastar más bits en los momentos difíciles y menos en los fáciles,
                buscando una <em>calidad</em> constante en lugar de un tamaño constante.
                Para un tamaño medio de archivo dado, la VBR casi siempre se ve y suena
                mejor.
              </li>
            </ul>
            <p>
              Para la mayoría de los casos la VBR es la mejor opción. La situación
              principal en la que la CBR aún gana es cuando algo más adelante necesita
              una tasa de datos predecible y estable &mdash; ciertas transmisiones en
              directo y reproductores de hardware antiguos, por ejemplo.
            </p>

            <h2 id="audio-targets">Tasas de bits de audio objetivo que suenan bien</h2>
            <p>
              Para formatos de audio con pérdida como MP3 y AAC, los beneficios
              disminuyen bruscamente pasado cierto punto &mdash; la mayoría de los
              oyentes no distinguen 256&nbsp;kbps de un original sin pérdida en equipos
              corrientes. Objetivos prácticos:
            </p>
            <ul>
              <li>
                <strong>Palabra hablada, pódcasts, audiolibros:</strong> 64&ndash;96&nbsp;kbps
                es más que suficiente. La voz es simple, y las tasas más bajas
                mantienen pequeños los tamaños de descarga.
              </li>
              <li>
                <strong>Música para escucha casual:</strong> 128&ndash;192&nbsp;kbps
                logra un buen equilibrio entre tamaño y calidad para la mayoría de la
                gente.
              </li>
              <li>
                <strong>Música de alta calidad:</strong> 256&ndash;320&nbsp;kbps para
                escucha crítica o cuando quieres margen.
              </li>
            </ul>
            <p>
              Los códecs modernos también importan aquí: AAC y Opus ofrecen una calidad
              notablemente mejor que el MP3 a la misma tasa de bits, así que un archivo
              Opus de 96&nbsp;kbps puede rivalizar con un MP3 de 128&nbsp;kbps. Nuestra
              guía sobre{" "}
              <Link href="/es/blog/how-to-compress-audio-files">cómo comprimir archivos de
              audio</Link> profundiza en la elección de un códec, y puedes probar
              distintas tasas de bits en el navegador con el{" "}
              <Link href="/es/audio-compressor">compresor de audio</Link>.
            </p>

            <h2 id="video-targets">Tasas de bits de vídeo objetivo por resolución</h2>
            <p>
              El vídeo es más complicado porque la tasa de bits correcta depende de la
              resolución, la frecuencia de fotogramas y cuánto movimiento hay en
              pantalla. Como punto de partida para códecs modernos eficientes como
              H.264:
            </p>
            <ul>
              <li>
                <strong>720p:</strong> aproximadamente 2&ndash;4&nbsp;Mbps para
                contenido típico.
              </li>
              <li>
                <strong>1080p:</strong> aproximadamente 4&ndash;8&nbsp;Mbps,
                inclinándose hacia lo más alto para movimiento rápido como deportes o
                videojuegos.
              </li>
              <li>
                <strong>4K:</strong> aproximadamente 15&ndash;25&nbsp;Mbps con H.264,
                aunque códecs más nuevos como H.265 y AV1 logran la misma calidad a
                tasas sustancialmente más bajas.
              </li>
            </ul>
            <p>
              La resolución y la tasa de bits tienen que moverse juntas. Forzar una
              tasa de bits enorme a baja resolución desperdicia espacio, mientras que
              una alta resolución sin tasa de bits suficiente produce resultados en
              bloques y borrosos que se ven peor de lo que se vería una resolución más
              baja. Si un vídeo debe cumplir un límite de tamaño, reducir la resolución
              <em>y</em> la tasa de bits juntas suele ser más inteligente que aplastar
              solo la tasa de bits. El{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link> te permite
              ajustar ambas y previsualizar el resultado.
            </p>

            <h2 id="two-pass">Por qué ayuda la codificación en dos pasadas</h2>
            <p>
              Cuando necesitas alcanzar un tamaño objetivo específico &mdash; digamos,
              un vídeo de menos de 25&nbsp;MB para el correo &mdash; vale la pena
              conocer la <strong>codificación en dos pasadas</strong>. En la primera
              pasada el codificador analiza todo el archivo para ver qué secciones son
              complejas, y en la segunda distribuye tu presupuesto de bits de forma
              inteligente, gastando más donde importa. Tarda más que una sola pasada
              pero produce mejor calidad a un tamaño objetivo fijo, que es exactamente
              lo que quieres cuando el tamaño es innegociable.
            </p>

            <h2 id="mistakes">Errores comunes con la tasa de bits</h2>
            <p>
              Unas cuantas trampas atrapan a la gente una y otra vez:
            </p>
            <ul>
              <li>
                <strong>Subir la tasa de bits por encima de la fuente.</strong> Volver
                a codificar un MP3 de 128&nbsp;kbps a 320&nbsp;kbps no restaura el
                detalle perdido &mdash; solo crea un archivo más grande que contiene el
                mismo audio degradado. Nunca puedes recuperar una calidad que ya se
                descartó.
              </li>
              <li>
                <strong>Perseguir cifras en lugar de escuchar o mirar.</strong> La tasa
                de bits interactúa con el códec, el contenido y los ajustes del
                codificador. Confía en tus ojos y oídos por encima de una cifra
                objetivo.
              </li>
              <li>
                <strong>Ignorar el códec.</strong> Un códec moderno a una tasa de bits
                más baja a menudo supera a uno antiguo a una tasa más alta, así que
                comparar tasas de bits entre formatos no tiene sentido por sí solo.
              </li>
              <li>
                <strong>Olvidar la pista de audio en el vídeo.</strong> Un flujo de
                audio inflado puede añadir megabytes en silencio; ajústalo a unos
                sensatos 128&nbsp;kbps a menos que tengas una razón para no hacerlo.
              </li>
            </ul>

            <h2 id="recap">Juntándolo todo</h2>
            <p>
              La tasa de bits es la cantidad de datos gastados por segundo, y es la
              palanca que conecta la calidad con el tamaño del archivo. Usa tasa de
              bits variable para mejores resultados a un tamaño dado, ajusta tu
              resolución y tu tasa de bits con sensatez, elige objetivos apropiados al
              contenido y nunca intentes inflar la calidad subiendo la tasa de bits por
              encima de la fuente. Una vez que piensas en bits por segundo, alcanzar un
              límite de tamaño deja de ser cuestión de ensayo y error. Pruébalo tú
              mismo con el{" "}
              <Link href="/es/audio-compressor">compresor de audio</Link> y el{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link> &mdash; ambos
              se ejecutan enteramente en tu navegador, así que tus archivos nunca se
              suben a ningún lado.
            </p>
    </>
  );
}
