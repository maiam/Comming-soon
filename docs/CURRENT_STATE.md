# Estado atual

## Código

- `main.js`: contador em `updateCountdown()`, que atualiza `[data-countdown]` a cada segundo. A data-alvo vem de `getTargetDate()`, que retorna o próximo 1º de janeiro (fim do ano corrente).
- `index.html`: imagem `public/hero.webp` (título, personagem e pílula "EM BREVE" já estão na imagem) e um rótulo sobre a pílula com o contador. Rodapé com `@maiamapps`. Carrega Manrope e Unbounded do Google Fonts.
- `style.css`: posição da pílula em percentual da imagem (1672 x 941), rótulo com fundo sólido que cobre o "EM BREVE" original, e rastro do cursor.
- `public/hero.webp`: imagem de lançamento enviada pelo cliente (130 KB).
- `dist/`: build do Vite, gerado localmente e ignorado pelo git. Não é versionado.
- Documentação técnica gerada pelo plugin Make Documentation: `README.md`, `docs/architecture.md`, `docs/structure.md`, `docs/installation.md`, `docs/decisions.md`.

## Comportamento conhecido

- **Data provisória:** fim do ano corrente. Ao virar o ano, o alvo avança sozinho, sem edição de código.
- **Dias, horas, minutos e segundos:** formam um único tempo restante até o alvo, sem valores negativos.
- **Timer:** `setTimeout` recursivo de 1 segundo, sujeito a acúmulo de atraso.
- **Contador na pílula:** com mouse de precisão, aparece ao passar o mouse sobre a pílula. Em toque, aparece por 4 segundos ao tocar na pílula. Depois volta o "EM BREVE" original da imagem.
- **Cena após 5 s:** a abertura faz fade e entra a cena (`public/scene.webp` ou `scene-vertical.webp`). A troca é só de ida. Com `reduced-motion`, a cena fica estática (ver `docs/decisions.md`).
- **Paralaxe da cena:** o fundo anda devagar e as estrelas andam mais, sozinhas e seguindo o ponteiro.
- **Imagem por orientação:** em tela em pé usa `public/hero-vertical.webp` (1024 x 1536). Em tela deitada usa `public/hero.webp` (1672 x 941).
- **Toque nas estrelas:** o dedo na imagem faz o mesmo que o cursor. A reação some 0,7 s depois de soltar.
- **Paralaxe na rolagem:** a camada de estrelas anda a 10% da rolagem. Não aparece hoje, porque a página não rola (ver `docs/decisions.md`).
- **Estrelas:** 28 estrelas douradas no canvas sobre a imagem, posições fixas em fração da imagem, fora da pílula. Piscam continuamente. Perto do mouse (raio de 120 px) acendem e se afastam até 14 px. Com `reduced-motion`, desenham uma vez e não reagem.
- **Rastro do cursor:** pontos dourados deixados onde o mouse passou (criados em `main.js`, removidos após 0,8 s, no máximo ~22 por segundo). Só com mouse de precisão; com `prefers-reduced-motion`, desligado.
- **Rastro em toque:** não há. O rastro só existe com mouse de precisão.
- **Tamanho em celular:** em tela em pé, a pílula tem ~261 px e o contador ~13 px de fonte. Em tela deitada, a pílula tem ~133 px e o contador ~8 px (ver `docs/NEXT_STEPS.md`).

## Pendências de dados

- Data de lançamento real: não definida.
