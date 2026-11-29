# Próximos passos

## Decisões pendentes (dependem de você)

1. **Data de lançamento real.** Hoje a data é provisória (fim do ano). Quando definida, substituir o corpo de `getTargetDate()` em `main.js`.
2. ~~Horas, minutos e segundos~~: resolvido. Todos os campos contam até o mesmo alvo.
3. **`dist/`:** manter versionado ou remover do git e deixar o Vercel construir a partir do código-fonte.

## Dívida técnica

- Avaliar se o vidro precisa de mais refração. Hoje é CSS puro (ver `docs/decisions.md`).

- Trocar `setTimeout` recursivo por cálculo baseado em `Date` com intervalo alinhado ao segundo.
- Corrigir CSS: `overflow: none` (inválido) e `letter-spacing: 0.1` sem unidade.
- Trocar o telefone de placeholder e o `href=""` pelos dados reais.
- Escrever um `README` com instruções de desenvolvimento (`npm install`, `npm run dev`, `npm run build`).
