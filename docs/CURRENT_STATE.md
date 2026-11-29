# Estado atual

## Código

- `main.js`: contador em `updateElapsedTime()`, que atualiza o DOM a cada segundo. A data-alvo vem de `getTargetDate()`, que retorna o próximo 1º de janeiro (fim do ano corrente).
- `index.html`: layout com header (telefone de placeholder), bloco do contador e rodapé. Carrega Manrope e Unbounded do Google Fonts.
- `style.css`: visual liquid glass, tema claro (ver `docs/decisions.md`). Fundo em camadas: `public/background.webp` com véu claro e dois halos. Media query em 560px e `prefers-reduced-motion`.
- `public/background.webp`: imagem padrão do fundo, enviada pelo cliente. Sem hotlink externo.
- `dist/`: build do Vite, versionado no git. **Não foi regenerado** após as mudanças em `main.js`.
- Documentação técnica gerada pelo plugin Make Documentation: `README.md`, `docs/architecture.md`, `docs/structure.md`, `docs/installation.md`, `docs/decisions.md`.

## Comportamento conhecido

- **Data provisória:** fim do ano corrente. Ao virar o ano, o alvo avança sozinho, sem edição de código.
- **Dias, horas, minutos e segundos:** formam um único tempo restante até o alvo, sem valores negativos.
- **Timer:** `setTimeout` recursivo de 1 segundo, sujeito a acúmulo de atraso.

## Pendências de dados

- Data de lançamento real: não definida.
- Telefone no header: `(21) 9999-9999`, placeholder.
- Link do telefone: `href=""`.
