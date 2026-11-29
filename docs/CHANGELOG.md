# Changelog

## Não publicado

### Adicionado
- Efeito de cursor: pontos coralinos deixados onde o mouse passa, e frase escondida que aparece ao passar sobre o contador (`main.js`, `style.css`, `index.html`). Com `prefers-reduced-motion`, o rastro é desligado e a frase continua, sem transição.
- `.gitignore` ignora `.superpowers/`, usado pelo brainstorm visual companion.

### Alterado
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
