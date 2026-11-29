# Instalação

## Pré-requisitos

- **Node.js e npm.** O repo não fixa a versão do Node. O Vite 3 exige Node 14.18+ ou 16+; use uma versão LTS atual.
- **Nenhum serviço externo** é necessário para rodar localmente.

## Passos

1. Clone o repositório:

   ```bash
   git clone https://github.com/maiam/Comming-soon.git
   cd Comming-soon
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Para gerar o build de produção:

   ```bash
   npm run build
   ```

5. Para visualizar o build localmente:

   ```bash
   npm run preview
   ```

## Variáveis de ambiente

Nenhuma. O projeto não lê variáveis de ambiente.

## Configuração

A data-alvo do contador é definida na função `getTargetDate()` em `main.js`. Hoje ela retorna o próximo 1º de janeiro. Para trocar, edite essa função e rode `npm run build` para atualizar `dist/`.

## Verificação

- Com `npm run dev`, a página abre no endereço mostrado pelo Vite, com o contador atualizando a cada segundo.
- Com `npm run build`, a pasta `dist/` é recriada com `index.html` e os arquivos em `assets/`.

## Deploy

A produção está em https://comming-soon-one-hazel.vercel.app. O repo não contém configuração de deploy (`vercel.json`). A forma como a Vercel constrói o projeto não está documentada aqui.
