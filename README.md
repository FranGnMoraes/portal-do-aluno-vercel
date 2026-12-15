# Portal do Aluno

Aplicação didática em React para acompanhar redações, visualizar notas e praticar componentes, rotas, integração com API e deploy de uma SPA.

## Requisitos

- Node.js 20 ou superior (exigido pelo React Router 7).
- npm 9 ou superior, para o `package-lock.json` versão 3.
- Dois terminais para desenvolvimento local: um para o front-end e outro para a API JSON.

## Executar localmente

Na raiz deste projeto:

```bash
npm ci
```

Terminal 1 — API de demonstração em `http://localhost:3001`:

```bash
npm run api
```

Terminal 2 — aplicação em `http://localhost:5173`:

```bash
npm run dev
```

Credenciais fictícias de teste:

- E-mail: `aluno@portal.com`
- Senha: `1234`

Não use dados ou senhas reais. A senha está em texto no `db.json` apenas para fins didáticos.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite. |
| `npm run api` | Inicia o JSON Server local na porta 3001. |
| `npm run build` | Gera o build de produção na pasta `dist/`. |
| `npm run preview` | Permite conferir o build localmente. |

## O que foi feito

- Portal com total de redações, total corrigido e média das notas.
- Gráfico de notas, filtros por status, busca por tema e inclusão de redação na API local.
- Login didático, rota do portal protegida no cliente, botão para mostrar/ocultar senha e mensagens de erro específicas.
- Temas claro/escuro persistidos no navegador, layout responsivo e identidade visual em roxo.
- Logotipos diferentes para fundos claros e escuros, com painel de contraste atrás do logo no banner apenas no tema claro.
- Ilustração de fundo original, foco de teclado, rótulos acessíveis e texto alternativo para o logotipo.
- Rewrite da SPA em `vercel.json`, para permitir abrir diretamente as rotas do React Router.

## Estrutura principal

- `src/App.jsx`, `src/main.jsx`: rotas, inicialização do React Router e tema.
- `src/paginas/Login.jsx`, `src/paginas/Portal.jsx`: telas de login e acompanhamento.
- `src/services/auth.js`, `src/components/RotaProtegida.jsx`: sessão de demonstração e rota protegida.
- `src/services/api.js`: usa `VITE_API_URL` como API principal e o `db.json` público do GitHub como reserva de leitura.
- `src/components/Resumo.jsx`, `GraficoNotas.jsx`, `RedacaoCard.jsx`: métricas, gráfico e cartões de redação.
- `src/components/AlternarTema.jsx`, `Header.jsx`, `LogoPortal.jsx`: controle visual e marca.
- `src/styles/estilo.css`: temas, responsividade, contraste e identidade visual.
- `src/assets/`: ilustração SVG e os dois arquivos PNG do logotipo.
- `src/data/dados.js`, `db.json`: dados de exemplo e banco do JSON Server local.
- `package.json`, `package-lock.json`: dependências e scripts.
- `vercel.json`, `vite.config.js`: fallback de rotas e configuração do build.
- `.gitignore`: exclui dependências, build e arquivos locais `.env`.

## API e publicação

O `src/services/api.js` tenta primeiro o endereço-base de `VITE_API_URL`. Para a API principal:

- `GET /usuarios`: dados da conta demonstrativa (`id`, `nome`, `email`, `senha`).
- `GET /redacoes`: redações com `id`, `tema`, `status` e `nota` quando corrigidas.
- `POST /redacoes`: gravação de uma nova redação; também é necessário permitir CORS para o domínio publicado.

Se a API principal falhar ao consultar `GET /usuarios` ou `GET /redacoes`, o portal busca as mesmas listas no [db.json público do repositório de deploy](https://raw.githubusercontent.com/FranGnMoraes/portal-do-aluno-vercel/main/db.json). A reserva é somente para leitura; quando a API principal estiver indisponível, não será possível salvar redações. O portal informa quando está usando essa reserva.

Para publicar o front-end no Vercel, conecte este repositório separado com:

- Root Directory: raiz do repositório.
- Build command: `npm run build`.
- Output directory: `dist`.
- Environment variables: configure `VITE_API_URL` nos ambientes de produção e preview, apontando para uma API pública funcional.

`VITE_API_URL` é incluída no código do navegador; não coloque tokens ou segredos em variáveis com prefixo `VITE_`. O JSON Server é local e o My JSON Server é somente leitura; a gravação nesse serviço é simulada. Se `VITE_API_URL` não estiver configurada, a aplicação tenta `http://localhost:3001` como API principal e usa o `db.json` público do GitHub como reserva para leituras.

### Limites de segurança

Este projeto é um protótipo didático, não um sistema de autenticação de produção: a comparação de senha é feita no cliente com dados em texto e a sessão fica no `localStorage`. Uma aplicação real deve validar credenciais e armazenar senhas com hash no servidor, além de usar uma API com persistência adequada.

## Conceitos praticados

- Componentes React, props, estado, efeitos e renderização condicional.
- React Router, rotas de cliente e proteção básica de navegação.
- Requisições HTTP, dados derivados e integração com API mock.
- Variáveis de ambiente e configuração do build.
- Temas com CSS, responsividade, acessibilidade básica e estado persistido no navegador.
- Build de produção de uma SPA e fallback de rotas para hospedagem.

## Verificação

- `npm run build` passou após a atualização do React Router para 7.18.7 e do Vite para 6.4.6.
- `npm audit` e `npm audit --omit=dev` reportaram zero vulnerabilidades após as atualizações.
- Login de demonstração, alternância de tema e seleção de logotipo foram conferidos no navegador.
- Não há scripts de testes automatizados ou lint configurados no `package.json`.
- O código desta pasta é a cópia de portfólio no Bolsa Futuro Digital; atualize também o repositório `portal-do-aluno-vercel` antes de uma nova publicação.
