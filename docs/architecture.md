# Arquitetura

## Visão geral

Site estático de uma única página, sem backend. O código é servido como arquivos pré-construídos pelo Vite e não depende de nenhum serviço externo para funcionar. A imagem de fundo é um asset local em `public/`.

## Componentes

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Um `.frame` de proporção fixa com três camadas: `.hero` (abertura, `public/hero.webp` ou `hero-vertical.webp`, com a pílula `.hero-pill` e `[data-countdown]`), `.scene` (cena, `public/scene.webp` ou `scene-vertical.webp`, entra após 5 s) e `<canvas class="sparkles">` por cima das duas. Rodapé. Carrega `main.js` como módulo. |
| `cena.js` | Cena do duelo com Phaser, carregada depois dos 5 s. Adesivos, dragão voando, duelo e congelamento. Congela em 6,5 s de sequência. |
| `main.js` | Lógica do contador (`updateCountdown()` escreve em `[data-countdown]`), o rastro do cursor (só com mouse de precisão) e as estrelas no canvas (piscam sempre; reagem ao mouse só com mouse de precisão; com `reduced-motion`, desenham uma vez). |
| `style.css` | Posição da pílula em percentual da imagem (`.hero-pill`), rótulo sólido que cobre o texto original (`.face`), revelação por hover (mouse) ou por `.show` (toque), bloco `(orientation: portrait)` com a imagem vertical, canvas `.sparkles` sem eventos, rastro. Importado por `main.js`, por isso o Vite o incorpora ao build. |

## Fluxo

1. O navegador carrega `index.html`.
2. `main.js` é executado como módulo e importa `style.css`.
3. `updateCountdown()` lê a hora atual, calcula o tempo restante até `getTargetDate()` e escreve um único texto (`Nd HHh MMm SSs`) em `[data-countdown]`.
4. A função agenda a si mesma com `setTimeout` de 1 segundo.

## Padrões

- **Cálculo a partir da data:** o tempo é derivado de `new Date()` a cada tick, sem contador acumulado. Isso evita que o valor dependa de quantas vezes a função rodou.
- **Alvo recalculado:** `getTargetDate(now)` retorna o próximo 1º de janeiro. Não há data fixa no código além da regra do ano.
- **Seletores por atributo de dados:** o contador é localizado por `data-countdown`, não por classe ou id.
- **Sem framework:** a manipulação do DOM é direta, com `textContent`.

## Dados e persistência

Não há banco de dados, armazenamento local nem estado persistido.

## Justificativa

Site de espera não precisa de servidor nem de framework. Um build estático do Vite é suficiente, e a hospedagem na Vercel serve os arquivos diretamente. A escolha por JavaScript puro mantém o bundle mínimo e elimina dependências de runtime.
