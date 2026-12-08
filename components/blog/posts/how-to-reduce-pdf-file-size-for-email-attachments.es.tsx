import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-reduce-pdf-file-size-for-email-attachments",
  title: "Cómo reducir el tamaño de un archivo PDF para adjuntos de correo electrónico",
  description: "Por qué los PDF superan los límites de tamaño del correo, qué los hace pesados en realidad y cómo reducirlos por debajo de 10 MB o 25 MB sin estropear el texto ni los escaneos.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["PDF", "Tutorial", "Compresión"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Terminas un contrato, un portafolio o un formulario escaneado, pulsas{" "}
              <strong>adjuntar</strong> en tu correo y te rebota con el temido mensaje
              de &ldquo;adjunto demasiado grande&rdquo;. Los PDF suelen ser los
              culpables, y la razón casi nunca es el texto &mdash; son las imágenes
              enterradas en su interior. La buena noticia es que la mayoría de los PDF
              sobredimensionados se pueden reducir a la mitad o más mientras el
              documento sigue viéndose limpio. Esta guía explica de dónde viene el peso
              y cómo mantenerte por debajo de los límites habituales del correo sin
              convertir tu archivo en una papilla.
            </p>

            <h2 id="email-limits">Los límites de tamaño contra los que luchas</h2>
            <p>
              Todos los proveedores de correo limitan el tamaño de los adjuntos, y las
              cifras son más pequeñas de lo que la gente espera. Gmail y Outlook
              permiten hasta{" "}
              <strong>25&nbsp;MB</strong> por mensaje, pero ese límite se aplica al
              mensaje <em>codificado</em> &mdash; los adjuntos se inflan en
              aproximadamente un 33% cuando se codifican en MIME, así que un límite de
              25&nbsp;MB significa en realidad unos 20&nbsp;MB de archivo real. Muchos
              servidores de correo corporativos son aún más estrictos y rechazan
              cualquier cosa de más de <strong>10&nbsp;MB</strong>. Si envías a un
              destinatario desconocido, apuntar a menos de <strong>10&nbsp;MB</strong>
              es el objetivo seguro que pasa casi en cualquier lado.
            </p>
            <p>
              Los portales y los formularios de carga gubernamentales son aún más
              estrictos &mdash; muchos limitan cada PDF a entre 2 y 4&nbsp;MB. Si esa
              es tu situación, nuestra guía dedicada sobre{" "}
              <Link href="/es/blog/compress-pdf-for-ircc">comprimir un PDF para IRCC</Link>{" "}
              explica cómo alcanzar un límite estricto sin perder legibilidad.
            </p>

            <h2 id="what-makes-pdfs-big">Qué hace grande a un PDF en realidad</h2>
            <p>
              Un PDF lleno de texto normal es diminuto &mdash; un documento de texto de
              40 páginas puede pesar muy por debajo de un megabyte. Cuando un PDF se
              hincha hasta 20, 50 o 100&nbsp;MB, el peso casi siempre proviene de una
              de unas pocas fuentes:
            </p>
            <ul>
              <li>
                <strong>Páginas escaneadas.</strong> Un escáner guarda cada página como
                una fotografía a resolución completa. Un solo escaneo en color a
                600&nbsp;DPI puede ocupar varios megabytes por sí solo, así que un
                documento escaneado de 20 páginas supera con facilidad los
                40&nbsp;MB.
              </li>
              <li>
                <strong>Imágenes incrustadas de alta resolución.</strong> Las fotos
                arrastradas directamente desde una cámara o un teléfono conservan sus
                dimensiones completas en píxeles incluso cuando se muestran pequeñas en
                la página.
              </li>
              <li>
                <strong>Fuentes incrustadas.</strong> Los archivos de fuentes completos
                integrados en el documento añaden sobrecarga, sobre todo cuando se
                incrustan varias fuentes enteras en lugar de limitarlas a los
                caracteres realmente usados.
              </li>
              <li>
                <strong>Exceso oculto.</strong> Miniaturas, historial de revisiones,
                datos de formularios y metadatos que deja la herramienta de autoría.
              </li>
            </ul>
            <p>
              Profundizamos en esto con más detalle en{" "}
              <Link href="/es/blog/why-is-my-pdf-so-big">por qué mi PDF es tan grande</Link>, pero
              el titular es sencillo: si tu PDF es pesado, mira primero las imágenes.
            </p>

            <h2 id="the-fastest-fix">La solución más rápida: pásalo por un compresor</h2>
            <p>
              Antes de empezar a reexportar nada manualmente, prueba el enfoque de un
              solo paso. Un compresor de PDF vuelve a codificar las imágenes
              incrustadas a una resolución y calidad razonables, reduce las fuentes a
              sus subconjuntos y elimina los metadatos sobrantes &mdash; todo en una
              sola pasada. Para la mayoría de los documentos, esto por sí solo te deja
              cómodamente por debajo de 10&nbsp;MB.
            </p>
            <p>
              Suelta tu archivo en el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link> y se procesa
              enteramente en tu navegador &mdash; nada se sube a un servidor, lo cual
              importa muchísimo cuando el documento es un contrato firmado, un
              formulario de impuestos o cualquier cosa con información personal. Ves el
              nuevo tamaño de inmediato y puedes subir o bajar el ajuste hasta que
              encaje.
            </p>

            <h2 id="downsample-scans">Submuestreo: la gran victoria para los escaneos</h2>
            <p>
              La palanca más eficaz para un PDF escaneado es el{" "}
              <strong>submuestreo</strong> de las imágenes de las páginas. Los escáneres
              a menudo capturan a 300 o 600&nbsp;DPI, pero un documento que solo se
              leerá en pantalla o se imprimirá en una impresora de oficina corriente se
              ve perfectamente nítido a{" "}
              <strong>150&nbsp;DPI</strong>. Como los datos de imagen escalan con el
              cuadrado de la resolución, pasar de 600 a 150&nbsp;DPI puede reducir el
              peso de la imagen a una decimosexta parte de su tamaño original.
            </p>
            <p>
              Una regla general sensata:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> &mdash; ideal para lectura en pantalla y
                correo cotidiano. Este es el ajuste al que recurrir primero.
              </li>
              <li>
                <strong>200&ndash;300&nbsp;DPI</strong> &mdash; úsalo cuando el
                destinatario vaya a imprimir el documento o necesite ampliar la letra
                pequeña.
              </li>
              <li>
                <strong>Conserva el original</strong> &mdash; para copias legales o de
                archivo donde cada detalle debe preservarse, guarda el maestro a
                resolución completa y envía solo la versión comprimida.
              </li>
            </ul>

            <h2 id="color-vs-grayscale">Convierte los escaneos en color a escala de grises</h2>
            <p>
              Si escaneaste un documento en blanco y negro en modo color &mdash; lo
              que los escáneres hacen por defecto con frecuencia &mdash; cada página
              está almacenando tres canales de color que no necesita. Convertir esos
              escaneos a{" "}
              <strong>escala de grises</strong>, o incluso a blanco y negro puro para
              páginas de solo texto, elimina de golpe dos tercios de los datos de
              color. Para un formulario firmado o una carta impresa esto suele ser
              invisible para el lector mientras recorta el tamaño del archivo. Reserva
              el color completo para las páginas que genuinamente lo contengan, como
              fotos, gráficas o diagramas codificados por color.
            </p>

            <h2 id="export-settings">Exporta más pequeño desde el origen cuando puedas</h2>
            <p>
              Si eres tú quien crea el PDF &mdash; desde Word, Google Docs, InDesign o
              una presentación de diapositivas &mdash; puedes evitar el exceso antes de
              que ocurra. Unos cuantos hábitos ayudan:
            </p>
            <ul>
              <li>
                <strong>Redimensiona las imágenes antes de colocarlas.</strong> Reducir
                una foto de 4000 píxeles al tamaño en que realmente aparece en la
                página, usando primero el{" "}
                <Link href="/es/image-compressor">compresor de imágenes</Link>, mantiene
                el PDF ligero desde el principio.
              </li>
              <li>
                <strong>Elige un ajuste de exportación de &ldquo;tamaño de archivo más
                pequeño&rdquo; o &ldquo;web&rdquo;</strong> en lugar de
                &ldquo;impresión de alta calidad&rdquo; cuando el documento sea para
                uso en pantalla.
              </li>
              <li>
                <strong>Reduce las fuentes a sus subconjuntos.</strong> La mayoría de
                los diálogos de exportación tienen una opción para incrustar solo los
                caracteres usados, que es mucho más pequeña que incrustar la tipografía
                entera.
              </li>
              <li>
                <strong>Aplana antes de exportar</strong> si tu herramienta conservó
                capas, comentarios o campos de formulario que ya no necesitas.
              </li>
            </ul>

            <h2 id="split-the-file">Divide o enlaza en lugar de forzar la reducción</h2>
            <p>
              A veces un documento genuinamente tiene que seguir siendo grande &mdash;
              un portafolio de gran detalle o un informe técnico lleno de figuras. En
              lugar de comprimirlo hasta la borrosidad, considera dos alternativas.
              Puedes{" "}
              <strong>dividir el PDF</strong> en partes lógicas y enviarlas en un par de
              correos, manteniendo cada uno por debajo del límite. O puedes subir el
              archivo a un servicio de almacenamiento y enviar un <strong>enlace</strong>
              en su lugar; de todos modos, todos los grandes proveedores de correo te
              empujan hacia esto con los adjuntos sobredimensionados. La compresión y la
              división no son excluyentes &mdash; comprime primero, y divide solo si
              aún lo necesitas.
            </p>

            <h2 id="privacy">Una nota sobre la privacidad</h2>
            <p>
              Muchos sitios web gratuitos de &ldquo;comprimir PDF&rdquo; funcionan
              subiendo tu documento a sus servidores, procesándolo allí y devolviendo
              un enlace. Para un folleto desechable eso está bien, pero para cualquier
              cosa que contenga una firma, una dirección, cifras financieras o
              información médica, le estás entregando al servidor de un extraño una
              copia de un archivo sensible. Las herramientas basadas en el navegador
              evitan esto por completo porque la compresión se ejecuta en tu propia
              máquina. Si quieres entender la mecánica, lo cubrimos en{" "}
              <Link href="/es/blog/how-client-side-file-compression-works">cómo funciona la
              compresión de archivos del lado del cliente</Link>.
            </p>

            <h2 id="recap">La versión corta</h2>
            <p>
              Para dejar un PDF por debajo del límite de un correo: pásalo primero por
              el{" "}
              <Link href="/es/pdf-compressor">compresor de PDF</Link>, submuestrea las
              páginas escaneadas a unos 150&nbsp;DPI, convierte los escaneos en color a
              escala de grises cuando no haya color real que conservar, y redimensiona
              las imágenes antes de construir el documento. Apunta a menos de
              10&nbsp;MB para superar casi cualquier bandeja de entrada, y si el
              archivo aún no se reduce lo suficiente, divídelo o comparte un enlace en
              lugar de destruir la calidad. Todo lo que necesitas se ejecuta en tu
              navegador, así que el documento nunca sale de tu dispositivo por el
              camino.
            </p>
    </>
  );
}
