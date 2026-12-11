import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-phone-video-so-large",
  title: "Por qué el vídeo de mi móvil es tan grande (y cómo reducirlo)",
  description: "Por qué los vídeos del móvil se inflan hasta gigabytes: resolución, velocidad de fotogramas, tasa de bits, HDR y ProRes explicados, además de cómo reducir un clip sin que se vea mal.",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  authorId: "team",
  tags: ["Vídeo", "Tutorial", "Compresión"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Grabas un clip de dos minutos en tu móvil, vas a compartirlo y descubres
              que ocupa <strong>900&nbsp;megabytes</strong>. No se adjunta a un
              correo electrónico, atasca tu subida y no tienes ni idea de por qué un vídeo
              corto pesa más que mil fotos. La buena noticia es que el tamaño del vídeo
              del móvil viene determinado por un puñado de ajustes muy comprensibles &mdash; y
              una vez que sabes qué perillas importan, reducir un clip sin estropearlo es
              sencillo.
            </p>

            <h2 id="four-multipliers">El tamaño del vídeo son cuatro números multiplicados entre sí</h2>
            <p>
              Un archivo de vídeo es, a grandes rasgos, un folioscopio muy rápido. Su tamaño proviene de cuántos
              píxeles contiene cada fotograma, cuántos fotogramas por segundo hay, y
              cuántos bits gasta el codificador en describirlo todo. Cuatro factores
              se multiplican entre sí:
            </p>
            <ul>
              <li>
                <strong>Resolución</strong> &mdash; las dimensiones en píxeles de cada fotograma.
                El 4K es 3840&times;2160, que es <em>cuatro veces</em> más píxeles que
                el 1080p. Más píxeles, más datos.
              </li>
              <li>
                <strong>Velocidad de fotogramas</strong> &mdash; fotogramas por segundo. Saltar de
                30&nbsp;fps a 60&nbsp;fps duplica el número de fotogramas que el codificador tiene
                que almacenar.
              </li>
              <li>
                <strong>Tasa de bits</strong> &mdash; cuántos bits por segundo gasta realmente
                el codificador. Esta es la palanca más importante y la que los móviles
                suben al máximo para mantener el material impecable.
              </li>
              <li>
                <strong>Duración</strong> &mdash; la obvia. El doble de largo es
                el doble de grande.
              </li>
            </ul>
            <p>
              Tu móvil ajusta todos estos valores por defecto hacia la <em>máxima calidad</em>,
              porque el almacenamiento es barato en el dispositivo y nadie quiere volver a grabar un
              recuerdo. El resultado es material que se ve precioso y está enormemente
              sobredimensionado para cualquier cosa que enviarías por correo o publicarías. Si quieres la historia
              completa sobre el más importante de estos números, la explicación sobre{" "}
              <Link href="/es/blog/what-is-bitrate-and-how-it-affects-file-size">
                qué es la tasa de bits y cómo afecta al tamaño del archivo
              </Link>{" "}
              profundiza más.
            </p>

            <h2 id="hdr-and-prores">HDR, 4K y ProRes: los multiplicadores de tamaño ocultos</h2>
            <p>
              Más allá de los cuatro números básicos, los móviles recientes incluyen funciones que silenciosamente
              multiplican aún más el tamaño del archivo:
            </p>
            <ul>
              <li>
                <strong>4K a 60&nbsp;fps</strong> &mdash; combina alta resolución y
                alta velocidad de fotogramas y puedes alcanzar fácilmente los 400&nbsp;Mbps de tasa de bits.
                Eso son aproximadamente <strong>3&nbsp;GB por diez minutos</strong>.
              </li>
              <li>
                <strong>HDR / Dolby Vision</strong> &mdash; grabar con un rango más amplio
                de brillo y color usa 10 bits por canal en lugar de 8,
                añadiendo más datos por fotograma y metadatos adicionales encima.
              </li>
              <li>
                <strong>ProRes</strong> &mdash; algunos modos profesionales del móvil graban en este
                formato de edición ligeramente comprimido, que puede consumir{" "}
                <strong>varios gigabytes por minuto</strong>. Es fantástico para
                editar y absurdo para compartir.
              </li>
            </ul>
            <p>
              Nada de esto es un defecto &mdash; es tu móvil capturando el mejor
              material que puede. El desajuste solo aparece cuando intentas mover ese
              material a un lugar con límites del mundo real, como un tope de 25&nbsp;MB para
              adjuntos de correo electrónico.
            </p>

            <h2 id="codec">El códec también importa: H.264 vs HEVC vs AV1</h2>
            <p>
              El mismo vídeo puede almacenarse de forma mucho más eficiente dependiendo del
              <strong> códec</strong> &mdash; el algoritmo que empaqueta los fotogramas. Los
              tres con los que te encontrarás:
            </p>
            <ul>
              <li>
                <strong>H.264 (AVC)</strong> &mdash; el antiguo estándar universal. Se reproduce
                en todas partes, pero es el menos eficiente, así que los archivos son más grandes para la
                misma calidad.
              </li>
              <li>
                <strong>HEVC (H.265)</strong> &mdash; en el que graban la mayoría de los móviles modernos
                por defecto. Aproximadamente <strong>un 40&ndash;50% más pequeño</strong> que H.264 con la
                misma calidad. Por eso tu material del móvil, a pesar de ser enorme,
                ya está bastante bien comprimido.
              </li>
              <li>
                <strong>AV1</strong> &mdash; la opción más nueva y eficiente, más pequeña
                aún que HEVC, cada vez más compatible con la reproducción web.
              </li>
            </ul>
            <p>
              La conclusión práctica: un archivo grabado en el antiguo H.264 tiene mucho
              desperdicio que puedes recuperar simplemente recodificándolo a un códec moderno, a menudo
              sin pérdida de calidad visible. Para saber cómo difieren los formatos contenedores alrededor de estos
              códecs, consulta el desglose de{" "}
              <Link href="/es/blog/mp4-vs-webm-vs-mov-vs-mkv">
                MP4 vs WebM vs MOV vs MKV
              </Link>.
            </p>

            <h2 id="what-to-change">Qué cambiar realmente para reducir un clip</h2>
            <p>
              Rara vez necesitas tocar los cuatro factores. Apunta a los que coincidan
              con el uso que se le dará al vídeo:
            </p>
            <ul>
              <li>
                <strong>Baja la tasa de bits primero.</strong> Aquí es donde están las victorias
                fáciles. El material del móvil se codifica con muchos más bits de los que necesita para
                la visualización casual; bajar la tasa de bits suele ser invisible hasta que la
                llevas bastante lejos.
              </li>
              <li>
                <strong>Reduce la resolución para que coincida con la pantalla.</strong> Si el
                vídeo se verá en un móvil o en un reproductor web, 1080p &mdash; o
                incluso 720p &mdash; se ve bien y es una fracción del tamaño del 4K. Nadie
                que vea una app de mensajería puede notar la diferencia entre 4K y
                1080p en una pantalla de 6 pulgadas.
              </li>
              <li>
                <strong>Baja de 60&nbsp;fps a 30&nbsp;fps</strong> para material de entrevistas o
                general. Mantén la alta velocidad de fotogramas solo para cámara lenta genuina
                o acción rápida.
              </li>
              <li>
                <strong>Recorta el tiempo muerto.</strong> El byte más barato es el que
                eliminas &mdash; cortar los titubeos al principio y al final de un clip
                quita peso sin coste de calidad alguno.
              </li>
            </ul>
            <p>
              Un clip que ocupaba 900&nbsp;MB a 4K/60 con una tasa de bits impecable puede convertirse cómodamente
              en <strong>30&ndash;60&nbsp;MB</strong> a 1080p/30 con una tasa de bits
              sensata &mdash; lo bastante pequeño para compartir, y aún perfectamente visible.
            </p>

            <h2 id="email-and-web">Objetivos para el correo electrónico y la web</h2>
            <p>
              Ajusta tus configuraciones al destino:
            </p>
            <ul>
              <li>
                <strong>Los adjuntos de correo electrónico</strong> suelen limitarse a unos 25&nbsp;MB.
                Apunta a 1080p o 720p, una tasa de bits modesta, y recorta de forma agresiva. Para un
                recorrido completo, la guía sobre{" "}
                <Link href="/es/blog/how-to-compress-video-for-email-and-web">
                  comprimir vídeo para el correo electrónico y la web
                </Link>{" "}
                cubre objetivos concretos.
              </li>
              <li>
                <strong>Las páginas web y las redes sociales</strong> pueden admitir más, pero más pequeño sigue
                significando una carga más rápida y una reproducción más fluida en conexiones lentas. 1080p
                a una tasa de bits razonable es un valor por defecto seguro.
              </li>
              <li>
                <strong>Archivar</strong> es el único caso en el que conviene conservar el original grande
                &mdash; guarda el máster, comparte una copia comprimida.
              </li>
            </ul>

            <h2 id="privacy">Hazlo sin subir el archivo</h2>
            <p>
              La mayoría de los compresores de vídeo en línea te piden subir el clip a sus
              servidores, esperar en una cola y descargarlo de vuelta. Para un vídeo grande eso
              es lento, y significa que tu material &mdash; que puede ser personal o
              confidencial &mdash; queda en la máquina de otra persona. Comprimir
              <strong> en el navegador</strong> evita todo eso: el vídeo nunca
              sale de tu dispositivo, no hay subida que esperar, y nada se almacena
              en ningún sitio. Conservas tanto la velocidad como la privacidad.
            </p>
            <p>
              Para reducir un clip ahora mismo, suéltalo en el{" "}
              <Link href="/es/video-compressor">compresor de vídeo</Link>, elige una
              resolución y un objetivo de calidad, y deja que lo procese localmente. Conserva tu
              máster original, comparte la copia más ligera, y el almacenamiento de tu móvil
              &mdash; y tu bandeja de entrada &mdash; te lo agradecerán.
            </p>
    </>
  );
}
