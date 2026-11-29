# Próximos passos

## Decisões pendentes (dependem de você)

1. **Data de lançamento real** para `LAUNCH_DATE` em `main.js`.
2. **Horas, minutos e segundos:** contar até `LAUNCH_DATE` (exige calcular o tempo restante completo) ou manter contagem até o fim do dia e ajustar os rótulos.
3. **`dist/`:** manter versionado ou remover do git e deixar o Vercel construir a partir do código-fonte.

## Dívida técnica

- Trocar `setTimeout` recursivo por cálculo baseado em `Date` com intervalo alinhado ao segundo.
- Corrigir CSS: `overflow: none` (inválido) e `letter-spacing: 0.1` sem unidade.
- Trocar o telefone de placeholder e o `href=""` pelos dados reais.
- Avaliar hospedar a imagem de fundo do Unsplash no próprio repo, para não depender de hotlink.
- Escrever um `README` com instruções de desenvolvimento (`npm install`, `npm run dev`, `npm run build`).
