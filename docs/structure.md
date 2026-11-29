# Estrutura

## Árvore

```
Comming-soon/
├── .gitignore            # logs, node_modules, arquivos de editor (dist/ não está ignorado)
├── LICENSE               # MIT
├── README.md             # entrada da documentação
├── index.html            # página única
├── main.js               # lógica do contador
├── style.css             # estilos
├── javascript.svg        # não referenciado no código
├── package.json          # scripts e dependência de build
├── package-lock.json     # versões travadas
├── public/
│   └── favicon.ico       # copiado como estático pelo Vite
├── dist/                 # saída do build (versionada)
│   ├── index.html
│   ├── favicon.ico
│   └── assets/           # JS e CSS com hash no nome
└── docs/
    ├── architecture.md
    ├── structure.md
    ├── installation.md
    ├── decisions.md
    ├── PROJECT_CONTEXT.md
    ├── CURRENT_STATE.md
    ├── NEXT_STEPS.md
    └── CHANGELOG.md
```

## Responsabilidades

- **Raiz:** código-fonte da página e arquivos de configuração do projeto. Não há pasta `src/`: o código fica na raiz, e o Vite lê `index.html` e `main.js` a partir dela.
- **`public/`:** arquivos estáticos copiados sem processamento. Hoje, só o favicon.
- **`dist/`:** resultado de `npm run build`. Não deve ser editado à mão.
- **`docs/`:** documentação. Os arquivos em maiúsculas são a memória operacional do projeto (contexto, estado, próximos passos, changelog). Os em minúsculas são a documentação técnica gerada.

## O que não deve ir em cada pasta

- **Raiz:** arquivos de build gerados ou dependências instaladas (`node_modules`).
- **`dist/`:** edições manuais. Qualquer mudança deve vir do código-fonte seguido de novo build.
- **`public/`:** código que precisa ser processado pelo Vite. Use importações a partir de `main.js` para isso.
