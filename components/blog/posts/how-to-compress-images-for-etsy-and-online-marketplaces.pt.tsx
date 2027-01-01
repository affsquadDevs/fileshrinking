import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "Como Comprimir Fotos de Produtos para o Etsy e Marketplaces Online",
  description: "Atenda às regras de imagem do Etsy, eBay, Amazon e Shopify sem anúncios desfocados: as dimensões certas, formatos, limites de tamanho de arquivo e um fluxo de preparação simples.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Imagens", "Tutorial", "Compressão"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              Se você vende online, suas fotos cumprem duas funções ao mesmo tempo: elas
              precisam parecer nítidas o suficiente para convencer um comprador, e
              precisam satisfazer as regras de upload do marketplace onde você está
              anunciando. Esses dois objetivos puxam em direções opostas. Compradores
              querem imagens grandes, ampliáveis e detalhadas; a plataforma quer arquivos
              pequenos o bastante para serem servidos rapidamente a milhões de
              consumidores. A boa notícia é que, com um pouco de preparação, você pode
              ter confortavelmente os dois &mdash; anúncios nítidos que fazem upload sem
              erros e carregam rapidamente no celular. Este guia percorre os requisitos
              reais e um fluxo de trabalho repetível.
            </p>

            <h2 id="why-marketplaces-are-picky">Por que os marketplaces são exigentes com imagens</h2>
            <p>
              Todo marketplace grande reprocessa as imagens que você faz upload. Quando
              você adiciona uma foto ao Etsy ou à Amazon, a plataforma gera seu próprio
              conjunto de miniaturas redimensionadas, recortes de zoom e variantes para
              celular a partir do seu original. Isso significa duas coisas. Primeiro, há
              um tamanho <strong>mínimo</strong> que você deve atingir para que o recurso
              de zoom tenha pixels suficientes para trabalhar. Segundo, há um tamanho de
              arquivo e dimensão <strong>máximos</strong> para que o pipeline deles não
              fique processando uploads desnecessariamente enormes. Envie um arquivo
              pequeno demais e o zoom parecerá borrado; envie um gigantesco e você
              receberá uma rejeição ou um upload dolorosamente lento em uma conexão
              fraca.
            </p>
            <p>
              O ponto ideal é um arquivo grande o suficiente em dimensões para satisfazer
              o zoom, mas comprimido de forma eficiente para que a contagem de bytes
              permaneça modesta. É exatamente essa lacuna que uma boa etapa de preparação
              preenche.
            </p>

            <h2 id="the-numbers">Os números que realmente importam</h2>
            <p>
              Os requisitos mudam com o tempo e diferem por plataforma, então sempre
              confirme com a documentação atual. Como um conjunto prático de metas que
              funciona nos principais marketplaces em 2026:
            </p>
            <ul>
              <li>
                O <strong>Etsy</strong> recomenda que o lado mais curto tenha cerca de
                2000&nbsp;pixels, com arquivos de até aproximadamente 20&nbsp;MB. Na
                prática, uma borda mais longa de 2000&ndash;3000&nbsp;pixels é
                suficiente.
              </li>
              <li>
                O <strong>eBay</strong> quer fotos com pelo menos 500&nbsp;pixels no
                lado mais longo, mas recompensa imagens maiores com um recurso de zoom;
                mire em 1600&nbsp;pixels ou mais.
              </li>
              <li>
                A <strong>Amazon</strong> exige que o lado mais longo tenha pelo menos
                1000&nbsp;pixels para habilitar o zoom, e recomenda cerca de
                1600&nbsp;pixels ou mais para a imagem principal.
              </li>
              <li>
                O <strong>Shopify</strong> e a maioria das lojas independentes são
                flexíveis, mas por questões de velocidade você raramente vai querer
                servir mais do que cerca de 2048&nbsp;pixels.
              </li>
            </ul>
            <p>
              Note o padrão: <strong>uma borda mais longa de aproximadamente
              2000&nbsp;pixels satisfaz essencialmente o requisito de zoom de todas as
              plataformas</strong> enquanto mantém o arquivo razoável. Essa única
              dimensão é a âncora de todo o fluxo de trabalho.
            </p>

            <h2 id="pick-a-format">Escolha o formato certo para fotos de produtos</h2>
            <p>
              A maioria dos marketplaces aceita JPEG e PNG, e alguns agora aceitam WebP.
              Para a grande maioria da fotografia de produtos, <strong>JPEG é a escolha
              correta</strong>: é universalmente suportado, lida bem com os tons suaves
              e texturas de objetos reais, e comprime para uma fração do tamanho de um
              PNG. Reserve o <strong>PNG</strong> para os casos em que ele realmente
              ajuda &mdash; gráficos com texto, etiquetas de cor sólida, ou imagens que
              precisam de fundo transparente (algumas plataformas exigem um fundo branco
              puro para a imagem principal de qualquer forma, caso em que a transparência
              é irrelevante).
            </p>
            <p>
              Se a sua loja é auto-hospedada e você controla como as imagens são
              servidas, o WebP pode reduzir mais 25&ndash;35% do tamanho do arquivo sem
              diferença visível. Veja nossa{" "}
              <Link href="/pt/blog/jpeg-vs-png-vs-webp-vs-avif">comparação de formatos</Link>{" "}
              para uma análise mais profunda de quando cada um vence. Mas quando você
              está fazendo upload diretamente para um marketplace, fique com o JPEG a
              menos que a documentação deles recomende explicitamente o contrário.
            </p>

            <h2 id="the-workflow">Um fluxo de preparação simples em quatro etapas</h2>
            <p>
              Aqui está uma rotina que você pode executar em cada foto de produto antes
              de colocá-la no ar. Leva menos de um minuto depois que você a faz algumas
              vezes, e produz anúncios consistentes e de carregamento rápido.
            </p>
            <h3 id="step-crop">1. Recorte para uma forma consistente</h3>
            <p>
              Decida por uma única proporção &mdash; quadrada (1:1) é o padrão mais
              seguro porque preenche miniaturas em grade de forma limpa em quase todas
              as plataformas &mdash; e recorte todas as suas fotos para combinar. Um
              enquadramento consistente faz uma loja parecer profissional e evita que a
              plataforma adicione barras de letterbox estranhas.
            </p>
            <h3 id="step-resize">2. Redimensione a borda mais longa para ~2000&nbsp;px</h3>
            <p>
              Esta é a maior alavanca individual sobre o tamanho do arquivo. Uma câmera
              ou celular moderno captura em 4000&nbsp;pixels ou mais, e o tamanho do
              arquivo escala com a <em>área</em> da imagem &mdash; então reduzir as
              dimensões pela metade corta a contagem de bytes para cerca de um quarto.
              Reduza a borda mais longa para cerca de 2000&nbsp;pixels com o{" "}
              <Link href="/pt/image-resizer">redimensionador de imagens</Link> e você
              não perde nada que um comprador algum dia verá, porque a plataforma iria
              reduzir a escala de qualquer forma.
            </p>
            <h3 id="step-compress">3. Comprima com qualidade 80&ndash;85</h3>
            <p>
              Fotos de produtos precisam aguentar o zoom, então não force demais a
              compressão. Exporte com <strong>qualidade 80 a 85</strong> &mdash; alta o
              suficiente para manter a textura do tecido, os reflexos metálicos e as
              bordas finas limpas, baixa o suficiente para eliminar a maior parte do
              peso. Passe o arquivo pelo{" "}
              <Link href="/pt/image-compressor">compressor de imagens</Link>, verifique o
              resultado em tamanho real, e só reduza a qualidade se ainda precisar de um
              arquivo menor.
            </p>
            <h3 id="step-check">4. Verifique o tamanho final e os metadados</h3>
            <p>
              Após o redimensionamento mais a compressão, um JPEG de produto de 2000
              pixels normalmente fica entre 300&nbsp;KB e 1&nbsp;MB &mdash;
              confortavelmente abaixo de todos os limites de marketplace. Isso também é
              pequeno o suficiente para fazer upload de forma confiável de um celular em
              dados móveis, o que importa se você anuncia em trânsito.
            </p>

            <h2 id="batch-it">Faça em lote quando tiver um anúncio inteiro para preparar</h2>
            <p>
              A maioria dos anúncios precisa de cinco a dez fotos, e uma loja pode ter
              dezenas de anúncios. Processá-las uma por uma é cansativo. O truque é
              aplicar as mesmas configurações de redimensionamento e compressão a todo o
              lote de uma vez, para que cada imagem saia nas mesmas dimensões e
              qualidade. Nosso{" "}
              <Link href="/pt/blog/how-to-batch-compress-many-images-at-once">guia para
              comprimir imagens em lote</Link> cobre como fazer isso de forma eficiente
              sem fazer upload de nada &mdash; útil quando você está atualizando um
              catálogo inteiro antes de uma promoção.
            </p>

            <h2 id="mistakes">Erros comuns que prejudicam os anúncios</h2>
            <ul>
              <li>
                <strong>Fazer upload direto da câmera.</strong> Uma foto de celular bruta
                de 8&nbsp;MB faz upload lentamente, às vezes falha, e é recomprimida pela
                plataforma de qualquer forma &mdash; então você perde qualidade
                <em>duas vezes</em>.
              </li>
              <li>
                <strong>Comprimir demais para atingir um tamanho minúsculo.</strong> O
                zoom é onde os compradores inspecionam costuras, granulação e acabamento.
                A qualidade 60 economiza um pouco mas introduz artefatos quadriculados
                que fazem um item parecer barato.
              </li>
              <li>
                <strong>Misturar formatos e formas.</strong> Uma grade de proporções
                incompatíveis e fundos aleatórios parece amadora. Escolha um recorte e
                um estilo de fundo e mantenha-os.
              </li>
              <li>
                <strong>Regravar uma imagem já comprimida.</strong> Editar e reexportar
                um JPEG repetidamente acumula perda de geração. Sempre comece do seu
                original de maior qualidade e comprima uma vez.
              </li>
            </ul>

            <h2 id="privacy">Uma nota sobre privacidade</h2>
            <p>
              Fotos de produtos frequentemente carregam metadados incorporados &mdash;
              coordenadas GPS de onde a foto foi tirada (às vezes seu estúdio em casa),
              números de série da câmera e carimbos de data/hora. Você geralmente não
              quer isso anexado a um anúncio público. Comprimir e reexportar uma imagem
              normalmente remove a maior parte desses metadados como efeito colateral, o
              que é um bônus discreto. E porque toda ferramenta no FileShrinking roda
              inteiramente no seu navegador, suas fotos nunca são enviadas a um servidor
              durante a preparação &mdash; elas só saem do seu dispositivo quando
              <em>você</em> escolhe publicá-las.
            </p>

            <h2 id="recap">O resumo rápido</h2>
            <p>
              Para anúncios de marketplace limpos, rápidos e em conformidade com as
              políticas: recorte para uma forma consistente, redimensione a borda mais
              longa para cerca de 2000&nbsp;pixels, exporte como JPEG com qualidade
              80&ndash;85, e confirme que o arquivo fica abaixo do limite da plataforma.
              Trabalhe a partir do seu original, faça o anúncio inteiro em lote de uma
              vez, e mantenha os arquivos-mestre para que possa reexportar se uma
              plataforma mudar suas regras. Experimente o fluxo agora com o{" "}
              <Link href="/pt/image-resizer">redimensionador de imagens</Link> e o{" "}
              <Link href="/pt/image-compressor">compressor de imagens</Link> &mdash; sem
              uploads, sem contas, e nada sai do seu dispositivo.
            </p>
    </>
  );
}
