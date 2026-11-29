# Cena completa: duelo na lua (design)

Status: **aprovado**. Aprovado: abordagem B (híbrido), luta na lua e final em que o dragão é vencido e a cena congela.

## Intenção e o porquê

A segunda cena (depois de 5 s) hoje é uma imagem achatada, com paralaxe por deslocamento. O objetivo é que ela tenha vida de verdade: o menino aparece em adesivos ao longo de um caminho, São Jorge e o dragão lutam na lua, e o dragão voa. A interação segue sendo só visual, sem backend.

## Metas

- Manter a cena aprovada (`public/scene.webp` e `scene-vertical.webp`) como fundo.
- Animar personagens recortados por cima do fundo, com Phaser.
- Funcionar em celular em pé, celular deitado e desktop.
- Manter `prefers-reduced-motion`: sem animação, a cena fica estática.

## Não-metas

- Não recompor a cena a partir das peças (isso é a opção A, descartada).
- Não há interação de toque ou clique nos personagens nesta etapa.
- Não há persistência nem estado entre visitas.

## Abordagem (aprovada)

**B. Híbrido.** Fundo = imagem da cena. Por cima, em camadas:

1. Fundo (a imagem da cena, já existente).
2. Estrelas (canvas atual, já existente).
3. Phaser, com os personagens animados.

O Phaser entra só depois dos 5 s, num canvas próprio, sobre o quadro (`.frame`), com a mesma proporção.

## Conteúdo

- **São Jorge:** poses da prancha 10/11 (em pé, espada, lança, escudo, de joelhos, sentado). Recortadas do fundo branco.
- **Dragão:** poses da prancha 10/11 (andando, fogo, sentado, asas abertas). Recortadas do fundo branco.
- **Menino:** poses da prancha 3 (caminhada de 8 frames, gestos), para os adesivos.

## Cenas dentro do Phaser

**Caminho do menino (adesivos).** Ao longo da parte de baixo da cena, o menino aparece em sequência: um adesivo por vez, com entrada em escala e depois um ciclo de caminhada parado. Cada adesivo some depois de alguns segundos.

**Duelo na lua.** Na área da lua, São Jorge e o dragão entram e lutam (uma vez, até o dragão ser vencido):
1. Aproximação: São Jorge avança com a lança.
2. Golpe: lança com pose de investida, dragão desvia.
3. Contra-ataque: dragão solta fogo, São Jorge se protege com o escudo.
4. Final: o dragão é vencido e cai na lua. A cena congela.

**Dragão voando.** Uma pose de asas abertas desliza por uma curva no céu, com um leve sobe e desce. Não há ciclo de bater de asas, porque a prancha não tem essa sequência.

## Posições

A lua e o caminho são medidos em fração da imagem, uma vez para a horizontal (`scene.webp`, 1672 × 941) e uma para a vertical (`scene-vertical.webp`, 1024 × 1536). As posições são guardadas em uma constante por orientação. A medição é feita na implementação.

## Desempenho e carregamento

- O Phaser é carregado só depois dos 5 s (import dinâmico). Não pesa na abertura.
- Sprites em PNG com fundo transparente, um arquivo por pose (sem atlas).

## Reduced-motion

Com `prefers-reduced-motion`, a cena entra com fade e fica parada. Não há Phaser, ou o Phaser é criado sem animações.

## Decisões que tomei (para revisão)

- Fundo: o mesmo da cena aprovada. Os personagens entram depois dos 5 s, junto com a cena.
- Adesivos: aparecem um por vez, em sequência, sem sobreposição forte.
- Dragão voando: deslizamento com sobe e desce, sem ciclo de asas.
- Phaser num canvas próprio, acima da imagem e abaixo das estrelas, ou acima das estrelas (a definir na implementação).

## Decisões de final

- O duelo termina com o dragão vencido e a cena congelada. Não repete.
- Ao girar o aparelho depois do congelamento, a cena volta na pose final, sem repetir o duelo.

## Riscos

- Recorte com fundo branco pode deixar bordas brancas. Mitigação: remoção de branco com tolerância e conferência visual.
- Phaser pesa cerca de 1 MB. Mitigação: carregamento depois dos 5 s.
- Posição da lua muda entre orientações. Mitigação: duas constantes medidas.

## Próximo passo

Depois da aprovação deste documento: recorte das poses (PNG transparente), medição da lua nas duas orientações, implementação em etapas (fundo + Phaser, adesivos, duelo, dragão voando), e testes no navegador em celular em pé, celular deitado e desktop.

## Versão aprovada (cena final)

1. O menino anda pelo caminho, para no meio da tela, senta e olha para a lua (frames de "olhar", voltados para cima e para a direita). Fica parado nessa pose.
2. O dragão voa até a lua.
3. São Jorge aparece na lua e luta com o dragão: investida, mordida, fogo, escudo.
4. O dragão é vencido e enrola-se sobre São Jorge, que está sentado. Essa é a pose final, e a cena congela.

## Versão atual (substitui a anterior)

1. Início: o menino anda pelo caminho (prancha 16), para no meio, senta e olha para a lua.
2. O dragão voa até a lua. São Jorge aparece e luta com o dragão: investida, mordida, fogo, escudo.
3. O dragão é vencido. Faísca dourada, e os dois somem. Fica só a lua.
4. O menino se levanta e sai andando pela direita.
5. A cena congela, só com a lua. Duração total: cerca de 15 segundos.

Tela de compra: quando o menino sai, entra a tela "Garanta seu exemplar" (`public/cta.webp` e `cta-vertical.webp`), com fade. O botão é a área sobre a pílula e abre https://www.record.com.br/products/o-cavaleiro-da-lua em nova aba. Com reduced-motion, a tela aparece junto com a cena.
