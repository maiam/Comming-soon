# Changelog

## Não publicado

### Alterado
- Visual redesenhado com estilo liquid glass: tema escuro único, painéis de vidro para o contador e o header, tipografia Unbounded e Manrope, acento coral nos segundos (`style.css`, `index.html`).
- Chip "EM BREVE" trocado por "Em breve", sem caixa-alta (`index.html`).
- Animação de entrada única na primeira carga, desativada com `prefers-reduced-motion`.
- Contador passa a usar data provisória de fim de ano, calculada por `getTargetDate()`. Dias, horas, minutos e segundos contam até o mesmo alvo (`main.js`).

### Corrigido
- Contador não exibe mais valores negativos quando a data já passou (`main.js`).

### Adicionado
- Base de documentação em `docs/`: contexto, estado atual, próximos passos e changelog.
