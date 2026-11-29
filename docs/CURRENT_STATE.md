# Estado atual

## Código

- `main.js`: contador em `updateElapsedTime()`, que atualiza o DOM a cada segundo. A data-alvo fica na constante `LAUNCH_DATE`.
- `index.html`: layout com header (telefone de placeholder), bloco do contador e rodapé.
- `style.css`: efeito de vidro, fundo por hotlink do Unsplash, media queries em 680px e 400px.
- `dist/`: build do Vite, versionado no git. **Não foi regenerado** após as mudanças em `main.js`.

## Comportamento conhecido

- **Dias:** mostram 0 enquanto `LAUNCH_DATE` estiver no passado. A data atual (`12/20/22`) é um valor de placeholder.
- **Horas, minutos e segundos:** contam até o fim do dia (`24 - getHours()` etc.), não até `LAUNCH_DATE`. Isso é inconsistente com o campo de dias.
- **Timer:** `setTimeout` recursivo de 1 segundo, sujeito a acúmulo de atraso.

## Pendências de dados

- Data de lançamento real: não definida.
- Telefone no header: `(21) 9999-9999`, placeholder.
- Link do telefone: `href=""`.
