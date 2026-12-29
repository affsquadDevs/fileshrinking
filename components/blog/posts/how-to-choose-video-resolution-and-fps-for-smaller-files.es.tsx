import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "Cómo elegir la resolución y la velocidad de fotogramas del vídeo para archivos más pequeños",
  description: "Cómo la resolución y la velocidad de fotogramas determinan el tamaño del archivo de vídeo, qué ajustes elegir para la web, la mensajería y los archivos, y cómo interactúan con el bitrate y los códecs.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Vídeo", "Tutorial", "Compresión"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Cuando un archivo de vídeo es demasiado grande, la mayoría de la gente va
              directa al control deslizante del bitrate &mdash; y el bitrate sí importa. Pero
              dos ajustes previos a él deciden discretamente cuánto trabajo tiene que hacer
              ese bitrate: la
              <strong> resolución</strong> (cuántos píxeles por fotograma) y la
              <strong> velocidad de fotogramas</strong> (cuántos fotogramas por segundo). Si aciertas con estos dos
              para tu caso de uso real, puedes reducir un archivo a la mitad antes de
              tocar cualquier otra cosa, a menudo sin pérdida visible. Si los eliges mal,
              estarás pagando por codificar píxeles y fotogramas que nadie va a notar jamás.
              Aquí tienes cómo pensar en ambos.
            </p>

            <h2 id="why-resolution-dominates">Por qué la resolución es la mayor palanca</h2>
            <p>
              La resolución se suele describir por su altura &mdash; 1080p, 720p, 480p
              &mdash; pero lo que determina el tamaño del archivo es el número total de píxeles,
              que escala con el <em>área</em>. Esto tiene una consecuencia sorprendente:
              pasar de 1080p (1920&times;1080) a 720p (1280&times;720) no
              elimina un tercio de los píxeles, elimina bastante más de la mitad. Un fotograma de 1080p
              contiene unos 2,07&nbsp;millones de píxeles; un fotograma de 720p contiene unos
              0,92&nbsp;millones. Por eso bajar un nivel de resolución produce tan a menudo
              una reducción de tamaño drástica mientras sigue viéndose nítido en un teléfono o en
              un reproductor web incrustado.
            </p>
            <p>
              El codificador tiene que describir cada uno de esos píxeles en cada
              fotograma, así que menos píxeles por fotograma significan menos bytes que gastar. Si tu
              vídeo se va a ver en una ventana pequeña &mdash; una demostración de producto en una
              página de destino, un clip en un hilo de Slack, un tutorial incrustado a 640px de ancho
              &mdash; codificarlo en 4K es puro desperdicio. La pantalla del espectador o el
              reproductor lo reducirán de todas formas, descartando el detalle que pagaste por
              almacenar.
            </p>

            <h2 id="pick-resolution">Elige una resolución según dónde se va a reproducir realmente</h2>
            <p>
              Ajusta la resolución al mayor tamaño al que el vídeo se mostrará de forma realista,
              no al tamaño con el que lo capturaste:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; solo merece la pena conservarlo para
                visualización en pantallas grandes, másteres de archivo o metraje que vayas a recortar y
                reeditar. Casi nunca es necesario para compartir o para la web.
              </li>
              <li>
                <strong>1080p</strong> &mdash; el valor predeterminado sensato para la mayoría del
                vídeo en línea: nítido en portátiles y televisores, y aún de tamaño razonable.
              </li>
              <li>
                <strong>720p</strong> &mdash; excelente para aplicaciones de mensajería, correo electrónico,
                grabaciones de pantalla y cualquier cosa que se reproduzca en una ventana de tamaño modesto.
                A menudo indistinguible de 1080p en un teléfono.
              </li>
              <li>
                <strong>480p e inferior</strong> &mdash; bien para miniaturas, vistas
                previas rápidas o para cumplir un límite estricto de tamaño cuando nada más encaja.
              </li>
            </ul>
            <p>
              Un buen hábito: antes de exportar, comprueba el ancho real en píxeles del
              contenedor en el que vivirá el vídeo. Si una página muestra tu clip a 800px
              de ancho, tiene poco sentido entregar 1920px de ancho &mdash; 1280px (720p)
              te cubren con margen para pantallas de alta densidad. Cuando necesites reducir
              un clip, el{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link> te permite cambiar
              la resolución y recodificar enteramente en tu navegador, para que puedas comparar el
              tamaño resultante con el original sin subir el archivo a ninguna parte.
            </p>

            <h2 id="frame-rate">Velocidad de fotogramas: una fluidez que quizá no necesites</h2>
            <p>
              La velocidad de fotogramas es la segunda palanca, y se malinterpreta mucho. Más
              fotogramas por segundo significan un movimiento más fluido, pero también significan más fotogramas que
              codificar &mdash; y la relación con el tamaño del archivo es aproximadamente lineal.
              Reducir a la mitad la velocidad de fotogramas elimina la mitad de los fotogramas que el codificador tiene que
              describir. La pregunta es si tu contenido se beneficia realmente de los
              fotogramas adicionales.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;fps</strong> &mdash; el rango estándar para
                vídeos de persona hablando, entrevistas, tutoriales y la mayoría del contenido en línea.
                24&nbsp;fps es el estándar cinematográfico; 30&nbsp;fps es común para
                la web y el metraje de teléfono. Ambos se ven perfectamente naturales.
              </li>
              <li>
                <strong>60&nbsp;fps</strong> &mdash; genuinamente útil para el movimiento rápido:
                deportes, capturas de videojuegos, metraje de acción o cualquier cosa que planees ralentizar.
                Para una grabación de pantalla estática o una persona hablando, en su mayoría
                simplemente duplica el tamaño del archivo sin ganancia perceptible.
              </li>
              <li>
                <strong>Por debajo de 24&nbsp;fps</strong> &mdash; el movimiento empieza a verse
                entrecortado. Bien para una captura de pantalla estilo presentación de diapositivas, pero evítalo para
                cualquier cosa con movimiento real.
              </li>
            </ul>
            <p>
              La regla práctica: si tu fuente se grabó a 60&nbsp;fps pero el
              contenido tiene poco movimiento, recodificar a 30&nbsp;fps puede eliminar una gran
              parte del archivo sin pérdida significativa. Sin embargo, no vayas en sentido contrario
              &mdash; interpolar hacia una velocidad de fotogramas mayor que la que capturaste
              añade bytes sin añadir fluidez real.
            </p>

            <h2 id="how-they-interact">Cómo interactúan la resolución, la velocidad de fotogramas y el bitrate</h2>
            <p>
              Estos tres ajustes no son independientes. El bitrate es el presupuesto de bytes
              por segundo que el codificador puede gastar; la resolución y la velocidad de fotogramas deciden
              cuántos píxeles tiene que cubrir ese presupuesto. Si mantienes una resolución
              y una velocidad de fotogramas altas pero recortas el bitrate para forzar un archivo más pequeño, el
              codificador se queda sin presupuesto y obtienes los resultados feos que todo el mundo
              reconoce: cielos con bloques, movimiento emborronado y detalle pastoso.
            </p>
            <p>
              El orden de operaciones más inteligente es <strong>reducir primero los píxeles y los fotogramas</strong>,
              y luego establecer un bitrate apropiado a lo que queda. Un clip de 720p
              a 30&nbsp;fps necesita mucho menos bitrate para verse limpio que uno de 1080p
              a 60&nbsp;fps, porque simplemente hay menos información que preservar por
              segundo. Si quieres profundizar en cómo el bitrate se relaciona con la calidad percibida
              y el tamaño del archivo, nuestra explicación sobre{" "}
              <Link href="/es/blog/what-is-bitrate-and-how-it-affects-file-size">qué
              es el bitrate y cómo afecta al tamaño del archivo</Link> cubre las concesiones en
              detalle.
            </p>

            <h2 id="codec-note">No olvides el códec</h2>
            <p>
              La resolución y la velocidad de fotogramas deciden cuánto hay que comprimir; el códec
              decide con qué eficiencia se comprime. Un códec antiguo como H.264
              producirá un archivo notablemente más grande que uno moderno como H.265 o
              VP9/AV1 a la misma resolución y calidad. Así que dos clips con ajustes idénticos
              de 720p a 30&nbsp;fps pueden diferir sustancialmente en tamaño según
              el códec y el contenedor. Si estás sopesando elecciones de contenedor y códec,
              la comparación en{" "}
              <Link href="/es/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> es un buen complemento a esta guía &mdash; elige aquí la resolución
              correcta, y luego elige allí el contenedor correcto.
            </p>

            <h2 id="audio-too">Una palabra rápida sobre la pista de audio</h2>
            <p>
              Es fácil obsesionarse con la imagen y olvidar que el flujo de audio
              también consume bytes. Para un vídeo de persona hablando o una grabación de pantalla, el audio
              mono o estéreo de bitrate moderado es más que suficiente; rara vez hay una razón para entregar
              audio de calidad de estudio dentro de un clip web. Si el audio es una parte significativa de
              tu archivo, comprimirlo por separado puede ayudar &mdash; el{" "}
              <Link href="/es/audio-compressor">compresor de audio</Link> es práctico cuando
              trabajas con una banda sonora o una voz en off independiente.
            </p>

            <h2 id="workflow">Un flujo de trabajo simple y repetible</h2>
            <p>
              Si lo juntas todo, la receta para un vídeo más pequeño que aún se vea
              bien es breve:
            </p>
            <ul>
              <li>
                <strong>Decide dónde se reproducirá</strong> y elige la menor
                resolución que aún se vea nítida allí &mdash; normalmente 1080p o 720p.
              </li>
              <li>
                <strong>Ajusta la velocidad de fotogramas al movimiento.</strong> 24&ndash;30&nbsp;fps
                para hablar y capturas de pantalla, 60&nbsp;fps solo para acción genuinamente
                rápida.
              </li>
              <li>
                <strong>Después establece el bitrate</strong> para ajustarse a la carga reducida de píxeles y
                fotogramas, bajándolo poco a poco hasta que veas artefactos, y luego subiéndolo un
                nivel.
              </li>
              <li>
                <strong>Trabaja siempre a partir del archivo original</strong> de alta calidad, no de un
                clip que ya ha sido recodificado, para evitar apilar artefactos de compresión.
              </li>
            </ul>
            <p>
              Cada uno de estos pasos se combina con los demás, y por eso suman
              ahorros tan grandes. Pruébalo con un archivo real: suelta un clip en el{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link>, reduce la
              resolución y la velocidad de fotogramas para que coincidan con dónde se verá realmente,
              y compara el resultado. Todo se ejecuta en tu navegador, así que el
              vídeo nunca sale de tu dispositivo y puedes experimentar libremente.
            </p>
    </>
  );
}
