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

## Visual liquid glass em tema escuro único

**Decisão:** painéis de vidro (`backdrop-filter` com blur e saturação, borda clara, brilho interno) sobre um fundo escuro com halos coloridos. Sem tema claro.

**Motivo:** vidro só se lê sobre fundo com contraste. Um fundo claro ou uniforme deixa o efeito invisível. Os halos dão ao vidro algo para refratar. O acento coral vem do ponteiro do relógio original e fica só nos segundos.

**Tipografia:** Unbounded para números e título, Manrope para o texto. Escolhas próprias do projeto, não as famílias padrão de template.

**Trade-off:** o efeito é CSS puro, sem a refração de borda de um filtro SVG (`feDisplacementMap`). Esse filtro não tem suporte consistente em `backdrop-filter`, e a versão CSS é previsível em todos os navegadores. Sem `backdrop-filter`, o vidro cai para uma superfície escura quase opaca, via `@supports`.

**Trade-off 2:** a foto do Unsplash segue como hotlink. Quando ela não carrega, a página continua legível, mas o vidro perde parte do efeito.

## `dist/` versionado no git

**Decisão:** manter o build no repositório, sem entrada no `.gitignore`.

**Motivo:** a presença de `dist/` no git não foi justificada no código. O `.gitignore` tem `#dist` comentado, o que indica uma escolha deliberada ou um esquecimento.

**Consequência:** `dist/` pode ficar defasado em relação ao código-fonte. Este ponto está em aberto em `docs/NEXT_STEPS.md`.
