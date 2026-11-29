# Comming-soon

Página de espera de uma única tela, com a imagem de lançamento de "O cavaleiro da lua". Ao passar o mouse sobre a pílula "EM BREVE" da imagem, aparece um contador regressivo (dias, horas, minutos e segundos) até a data de lançamento.

## 📚 Documentação
| | |
|---|---|
| [⚙️ Arquitetura](docs/architecture.md) | Componentes, fluxo e integração com o build |
| [📁 Estrutura](docs/structure.md) | Organização de pastas e responsabilidades |
| [🚀 Instalação](docs/installation.md) | Requisitos e passos para rodar o projeto |
| [🧠 Decisões técnicas](docs/decisions.md) | Trade-offs e justificativas de design |
| [📋 Contexto](docs/PROJECT_CONTEXT.md) | Escopo, produção e restrições do projeto |
| [📌 Estado atual](docs/CURRENT_STATE.md) | Comportamento atual e pendências de dados |
| [🗺️ Próximos passos](docs/NEXT_STEPS.md) | Decisões pendentes e dívida técnica |
| [📝 Changelog](docs/CHANGELOG.md) | Histórico de mudanças |

## Descrição

- **O que faz:** mostra o tempo restante até uma data-alvo, atualizado a cada segundo.
- **Problema que resolve:** dá visibilidade de que o novo site está a caminho enquanto o lançamento não acontece.
- **Data-alvo:** provisória. Vale o próximo 1º de janeiro, recalculado automaticamente a cada ano (`getTargetDate()` em `main.js`).

## Quick start

```bash
npm install
npm run dev
```

## Tecnologias usadas

- **Build:** Vite 3
- **Frontend:** HTML, CSS e JavaScript puro, sem framework
- **Hospedagem:** Vercel (https://comming-soon-one-hazel.vercel.app)

## Instalação rápida

Requer Node.js e npm. Veja [docs/installation.md](docs/installation.md).

## Arquitetura (resumo)

Site estático de uma página. `index.html` carrega `main.js` como módulo; `main.js` importa `style.css` e atualiza o DOM a cada segundo. Não há backend, banco de dados nem chamadas de rede. Detalhes em [docs/architecture.md](docs/architecture.md).

## Estrutura do projeto

```
.
├── index.html      # layout da página
├── main.js         # contador
├── style.css       # estilos
├── public/         # favicon
├── dist/           # build gerado pelo Vite (ignorado pelo git)
└── docs/           # documentação
```

Detalhes em [docs/structure.md](docs/structure.md).

## Produção

- URL: https://comming-soon-one-hazel.vercel.app

## Licença

MIT. Ver [LICENSE](LICENSE).
