# Próximos passos

## Decisões pendentes (dependem de você)

1. **Data de lançamento real.** Hoje a data é provisória (fim do ano). Quando definida, substituir o corpo de `getTargetDate()` em `main.js`.
2. ~~Horas, minutos e segundos~~: resolvido. Todos os campos contam até o mesmo alvo.
3. **Vercel:** confirmar que o deploy constrói a partir do código-fonte, já que `dist/` saiu do git.

## Dívida técnica

- Avaliar se o vidro precisa de mais refração. Hoje é CSS puro (ver `docs/decisions.md`).
- **Cutout 2D (B):** depende dos arquivos em camadas da ilustração (menino, capa, dragão, lua, nuvens, cidade), em PNG transparente. Sem eles, não é possível. Pedir ao cliente.
- Celular: faixa escura acima e abaixo da imagem vertical. Opção: ajustar o fundo do `body` ao tom da imagem.
- Paralaxe por rolagem: só faz efeito se a página tiver conteúdo abaixo da imagem. Decidir se haverá.
- **Cena (decisões a confirmar):** se a troca deve ser só de ida; se a cena deve ter alguma ação (por exemplo, voltar à abertura); e se o contador deve aparecer também na cena.
- **Paralaxe real da cena:** hoje mexe a imagem inteira. Para profundidade de verdade, precisa do cutout por camadas.
- **Inclinação do aparelho (C):** adiada. Pede permissão no iPhone e gasta bateria.
- **Peças da prancha 4:** cidade, plantas, nuvens, planetas, estrelas, partículas e vento estão separados em fundo branco. Ainda não estão em uso. Servem para o cutout (B).
- Celular (versão antiga): o contador fica com ~8 px de fonte e a pílula com ~133 px, porque a imagem inteira cabe na largura. Opções: (a) recortar a imagem em torno da pílula em telas estreitas; (b) aceitar como está; (c) revelar o contador com toque na pílula.
- Confirmar com o cliente: o título da página (`<title>` ainda diz "Comming Soon", mas a imagem é o lançamento de "O cavaleiro da lua") e se o contador deve aparecer também em toque.

- Trocar `setTimeout` recursivo por cálculo baseado em `Date` com intervalo alinhado ao segundo.
- Corrigir CSS: `overflow: none` (inválido) e `letter-spacing: 0.1` sem unidade.
- Escrever um `README` com instruções de desenvolvimento (`npm install`, `npm run dev`, `npm run build`).

## Cena do duelo (pendências do WIP)

- Trocar os marcadores de caminhada pelo menino transparente (a folha dele tem fundo escuro e precisa de recorte).
- Aumentar os personagens em relação à lua.
- Tornar o efeito de dano (tinta vermelha no dragão) visível.
