# Decisões técnicas

## Site estático, sem backend

**Decisão:** entregar a página como arquivos estáticos gerados pelo Vite.

**Motivo:** a página só exibe um contador. Não há dados a buscar, formulários a processar nem autenticação. Um servidor adicionaria custo e pontos de falha sem ganho.

## JavaScript puro, sem framework

**Decisão:** manipular o DOM diretamente em `main.js`.

**Motivo:** a interface tem quatro campos de texto atualizados a cada segundo. Um framework resolveria um problema que não existe aqui e aumentaria o bundle.

## Vite como ferramenta de build

**Decisão:** usar Vite 3 para desenvolvimento e build (`package.json`).

**Motivo:** importar CSS a partir do JavaScript e gerar arquivos com hash sem configuração manual. O Vite também serve o `index.html` de desenvolvimento.

## Tempo calculado a partir da data, não acumulado

**Decisão:** a cada tick, `updateElapsedTime()` recalcula o tempo restante a partir de `new Date()`.

**Motivo:** um contador que soma segundos acumula atraso e desvia do relógio real. Calcular a partir da data mantém o valor correto mesmo que um tick seja atrasado.

**Trade-off:** o `setTimeout` de 1 segundo ainda pode atrasar, então um campo pode ficar até um tick defasado. Está registrado como dívida em `docs/NEXT_STEPS.md`.

## Alvo provisório: fim do ano, calculado pela função

**Decisão:** `getTargetDate()` retorna o próximo 1º de janeiro, recalculado a cada chamada.

**Motivo:** a data real de lançamento ainda não foi definida. Uma data fixa no código exigiria edição e novo build a cada troca. Calcular pela regra do ano mantém a página coerente até lá.

**Trade-off:** a regra é provisória. Quando a data real for definida, `getTargetDate()` deve ser substituída, e o comportamento anual deixa de valer.

## Visual liquid glass em tema claro, com imagem padrão

> **Substituída** pela decisão "Imagem de lançamento como layout" abaixo. Mantida como histórico.

**Decisão:** painéis de vidro fosco (`backdrop-filter` com blur e saturação, borda clara, brilho interno) sobre a imagem padrão `public/background.webp`. Tema claro, com texto azul-noite.

**Motivo:** a imagem de fundo escolhida pelo cliente é clara, lilás e pastel. Sobre ela, um véu escuro deixaria o visual turvo. O tema claro segue a paleta da imagem. Vidro precisa de variação de fundo para aparecer, e a imagem dá isso. O acento coral vem do ponteiro do relógio original e fica só nos segundos, em tom mais escuro para manter o contraste sobre fundo claro.

**Revisão:** a versão anterior era escura, com foto do Unsplash por hotlink. Foi substituída pela imagem do cliente, que agora é um asset do próprio repo, sem dependência externa.

**Tipografia:** Unbounded para números, Manrope para o texto e o chip de título. Escolhas próprias do projeto, não as famílias padrão de template.

**Trade-off:** o efeito é CSS puro, sem a refração de borda de um filtro SVG (`feDisplacementMap`). Esse filtro não tem suporte consistente em `backdrop-filter`, e a versão CSS é previsível em todos os navegadores. Sem `backdrop-filter`, o vidro cai para uma superfície escura quase opaca, via `@supports`.

**Trade-off 2:** o vidro depende de um fundo com variação de cor. Se a imagem for trocada por algo uniforme, o efeito perde força e o `body::after` (halos) passa a ser a única variação.

## Imagem de lançamento como layout

**Decisão:** a imagem `public/hero.webp` é o conteúdo principal. O contador fica numa camada por cima da pílula "EM BREVE", com posição e tamanho em percentual da imagem (1672 x 941).

**Motivo:** a imagem já traz título, personagem e a pílula. Recriar isso em HTML não teria ganho e perderia a identidade visual do cliente.

**Como o texto original é coberto:** o "EM BREVE" está gravado na imagem. Para ele sumir ao mostrar o contador, o rótulo tem fundo sólido com as cores do vidro, amostradas da própria imagem. Um fundo translúcido deixaria o texto aparecer.

**Trade-off:** a posição depende da proporção da imagem. Se ela for trocada, as porcentagens em `style.css` (`.hero-pill`) precisam ser recalculadas.

**Trade-off 2:** em celular estreito a pílula fica pequena (ver `docs/NEXT_STEPS.md`).

**Acesso (superada):** esta nota vale só para a versão anterior ao celular. Com mouse, o contador aparece no hover. Em toque, aparece por 4 segundos ao tocar na pílula (ver "Celular sem mouse" acima).

## Cena com paralaxe após 5 segundos

**Decisão:** 5 s depois da carga, a abertura (com a pílula) faz fade e a cena entra, com fade de 1 s. A cena tem duas camadas em paralaxe: o fundo (a própria imagem da cena) anda devagar, e as estrelas, à frente, andam mais. Os dois se movem sozinhos e também seguem o ponteiro (mouse ou toque).

**Decisões tomadas por mim, para revisão:**
- A troca é só de ida. Não volta para a abertura.
- A cena não tem contador nem pílula. Ela substitui a abertura.
- As estrelas ficam sobre as duas telas, com as mesmas posições.
- Com `reduced-motion`, a troca acontece com fade, mas a cena fica estática. Não há deriva nem reação ao ponteiro.

**Estrutura:** abertura, cena e estrelas ficam dentro de um mesmo `.frame` de proporção fixa. Assim, a posição da pílula continua valendo, e as duas telas têm o mesmo tamanho.

**Limitação:** a cena é uma imagem achatada. O paralaxe mexe a imagem inteira, então não há separação real de profundidade. Para isso, seria preciso o cutout por camadas (ver `docs/NEXT_STEPS.md`).

## Celular sem mouse: toque e vida automática

**Decisão (aprovada):** em celular, (A) as estrelas piscam o tempo todo, reagem ao toque e têm paralaxe leve na rolagem; (B) tocar na pílula mostra o contador por 4 segundos e depois volta o "EM BREVE". A inclinação do aparelho (C) ficou de fora.

**Vertical:** `public/hero-vertical.webp` (1024 x 1536) é usada em telas em pé, via `<picture>`. A pílula tem posição própria nessa imagem (`left 16.41%`, `top 53.78%`, `width 67.38%`, `height 7.81%`), e o contador fica maior.

**Motivo:** celular não tem hover. Toque e movimento automático funcionam sem pedir permissão, e não dependem de sensores.

**Trade-off:** a rolagem não existe hoje. A composição cabe na tela em 360, 390 e 430 px de largura, então o paralaxe por rolagem está no código, mas não aparece até a página ter mais conteúdo.

## Interatividade em duas etapas: estrelas agora, cutout depois

**Decisão:** primeiro (A), estrelas e brilhos no canvas sobre a imagem atual, que reagem ao mouse. Depois (B), cutout 2D por camadas: menino, capa, dragão, lua e nuvens animados em paralaxe.

**Motivo:** a página usa uma imagem achatada, com as camadas fundidas. B só é possível com os arquivos separados por elemento. A já entrega interatividade sem assets novos.

**Trade-off:** as estrelas ficam em posições fixas, definidas na carga da página e relativas à imagem. Elas não são elementos da ilustração, então não se movem com ela.

## Efeito de cursor com descoberta (opção C)

> **Parcialmente substituída:** a frase escondida foi removida com a nova página. O rastro do cursor continua, em dourado.

**Decisão:** pontos coralinos são deixados onde o mouse passa, e uma frase escondida aparece ao passar sobre o contador.

**Motivo:** o pedido era que o visitante, ao mexer o mouse, sentisse algo e ficasse curioso. A descoberta dá um motivo para explorar, e o rastro dá resposta imediata ao movimento.

**Desvios do mockup aprovado:** no mockup, a frase aparecia sobre o centro do quadro. Na página ela fica abaixo do contador, para não cobrir os números. A ativação usa hover no contador inteiro, em vez de uma zona central.

**Trade-off:** o efeito só ativa com `(hover: hover) and (pointer: fine)`. Em toque, nada acontece. Em toque não há equivalente ainda (ver `docs/NEXT_STEPS.md`).

**Acessibilidade:** a frase fica com `visibility: hidden` enquanto oculta, então leitores de tela não a leem. Não há `aria-live`, porque nada anuncia mudança de texto.

## `dist/` fora do git

> **Substituída:** antes, `dist/` era versionado. Foi removido, e agora é ignorado pelo `.gitignore`.

**Decisão:** `dist/` não é versionado. O build é gerado localmente com `npm run build`.

**Motivo:** o `dist/` versionado ficava defasado em relação ao código-fonte e podia mostrar uma versão antiga da página. Isso já tinha acontecido.

**Consequência:** o deploy precisa construir a partir do código-fonte. Confirmar na Vercel (ver `docs/NEXT_STEPS.md`).

## `dist/` versionado no git (histórico)

**Decisão:** manter o build no repositório, sem entrada no `.gitignore`.

**Motivo:** a presença de `dist/` no git não foi justificada no código. O `.gitignore` tem `#dist` comentado, o que indica uma escolha deliberada ou um esquecimento.

**Consequência:** `dist/` pode ficar defasado em relação ao código-fonte. Este ponto está em aberto em `docs/NEXT_STEPS.md`.
