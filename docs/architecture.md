# Arquitetura

## Visão geral

Site estático de uma única página, sem backend. O código é servido como arquivos pré-construídos pelo Vite e não depende de nenhum serviço externo para funcionar. A imagem de fundo é um asset local em `public/`.

## Componentes

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da página: chip de título, bloco do contador (4 campos com `data-*`), rodapé. Carrega `main.js` como módulo. |
| `main.js` | Lógica do contador, que calcula o tempo restante e escreve nos elementos do DOM. Também o efeito de cursor: cria pontos de rastro e mostra a frase escondida ao passar sobre o contador. |
| `style.css` | Tema claro com tokens em `:root`. Painéis de vidro via `backdrop-filter`, fundo em camadas sobre `public/background.webp`, animação de entrada única e regras responsivas (560px). Importado por `main.js`, por isso o Vite o incorpora ao build. |

## Fluxo

1. O navegador carrega `index.html`.
2. `main.js` é executado como módulo e importa `style.css`.
3. `updateElapsedTime()` lê a hora atual, calcula o tempo restante até `getTargetDate()` e escreve dias, horas, minutos e segundos nos elementos `[data-day]`, `[data-hour]`, `[data-minute]` e `[data-second]`.
4. A função agenda a si mesma com `setTimeout` de 1 segundo.

## Padrões

- **Cálculo a partir da data:** o tempo é derivado de `new Date()` a cada tick, sem contador acumulado. Isso evita que o valor dependa de quantas vezes a função rodou.
- **Alvo recalculado:** `getTargetDate(now)` retorna o próximo 1º de janeiro. Não há data fixa no código além da regra do ano.
- **Seletores por atributo de dados:** os campos são localizados por `data-day`, `data-hour` etc., não por classe ou id.
- **Sem framework:** a manipulação do DOM é direta, com `innerText`.

## Dados e persistência

Não há banco de dados, armazenamento local nem estado persistido.

## Justificativa

Site de espera não precisa de servidor nem de framework. Um build estático do Vite é suficiente, e a hospedagem na Vercel serve os arquivos diretamente. A escolha por JavaScript puro mantém o bundle mínimo e elimina dependências de runtime.
