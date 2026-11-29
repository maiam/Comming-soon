# Changelog

## Não publicado

### Alterado
- Imagens da cena trocadas por versões com terreno plano (`public/scene.webp`, `public/scene-vertical.webp`). Posições da lua e do chão recalculadas em `cena.js`.

### Adicionado
- Setas de navegação em liquid glass, nas laterais, para voltar e avançar entre as telas (abertura, cena e compra). Também funcionam com as setas do teclado.
- Dragão com ciclo de voo de 8 frames (`public/sprites/dragao_voar_*.png`) na chegada à lua.
- Tela de compra "Garanta seu exemplar": entra quando o menino sai da cena, com botão para a página do livro na Record (`index.html`, `style.css`, `main.js`, `cena.js`).
- Cena do duelo na lua com Phaser (WIP): adesivos no caminho, dragão voando, duelo com São Jorge, dragão vencido e cena congelada no fim (`cena.js`, `public/sprites/`).
- Efeito de cursor: pontos coralinos deixados onde o mouse passa, e frase escondida que aparece ao passar sobre o contador (`main.js`, `style.css`, `index.html`). Com `prefers-reduced-motion`, o rastro é desligado e a frase continua, sem transição.
- `.gitignore` ignora `.superpowers/`, usado pelo brainstorm visual companion.
- Cena de paralaxe (`public/scene.webp` e `scene-vertical.webp`) que entra com fade 5 s após a carga. O fundo e as estrelas se movem em velocidades diferentes, sozinhos e seguindo o ponteiro (`index.html`, `style.css`, `main.js`).
- Versão vertical da imagem para celular (`public/hero-vertical.webp`), com posição própria da pílula e contador maior.
- Celular sem mouse: tocar na pílula mostra o contador por 4 segundos; o toque nas estrelas as acende.
- Paralaxe leve das estrelas na rolagem (sem efeito enquanto a página não rola).
- Estrelas no canvas sobre a imagem: piscam continuamente e reagem ao mouse com mouse de precisão. Com `reduced-motion`, desenham uma vez (`index.html`, `style.css`, `main.js`).

### Removido
- `dist/` deixa de ser versionado e passa a ser ignorado pelo `.gitignore`. Era build defasado do código.
- `javascript.svg`, arquivo não referenciado.

### Alterado
- Página passa a usar a imagem de lançamento `public/hero.webp` como layout. O contador aparece ao passar o mouse sobre a pílula "EM BREVE" da imagem e volta o texto original ao sair (`index.html`, `style.css`, `main.js`).
- Removidos o painel de contador de quatro campos, o chip, a frase escondida e o título em HTML, substituídos pela imagem. O rastro do cursor passa a ser dourado.
- `updateElapsedTime()` renomeada para `updateCountdown()`.
- Removido `public/background.webp`, sem uso desde a troca para a imagem de lançamento.
- Removidos o header com texto e telefone de placeholder e o título "Novo website está a caminho!". O chip agora diz "Comming Soon" (`index.html`, `style.css`).
- Rodapé alterado para `Copyright: @maiamapps` (`index.html`).
- Visual redesenhado com estilo liquid glass: painéis de vidro para o contador e o header, tipografia Unbounded e Manrope, acento coral nos segundos (`style.css`, `index.html`).
- Tema passou de escuro para claro, seguindo a imagem padrão enviada pelo cliente (`public/background.webp`). A foto do Unsplash por hotlink foi removida.
- Layout de página ajustado para ocupar exatamente a altura da tela, sem faixa extra ao rolar.
- Chip "EM BREVE" trocado por "Em breve", sem caixa-alta (`index.html`).
- Animação de entrada única na primeira carga, desativada com `prefers-reduced-motion`.
- Contador passa a usar data provisória de fim de ano, calculada por `getTargetDate()`. Dias, horas, minutos e segundos contam até o mesmo alvo (`main.js`).

### Corrigido
- Contador não exibe mais valores negativos quando a data já passou (`main.js`).

### Adicionado
- Base de documentação em `docs/`: contexto, estado atual, próximos passos e changelog.
