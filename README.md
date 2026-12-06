<p align="center">
  <img src="public/logo-symbol.svg" alt="Símbolo do CifraWealth" width="96" />
</p>

<h1 align="center">CifraWealth · Frontend</h1>

<p align="center">
  Uma visão clara dos seus registros financeiros, objetivos e resultados.
</p>

<p align="center">
  <a href="https://cifrawealth.vercel.app/">Acessar o site</a> ·
  <a href="https://github.com/devEduLucas/CifraWealth_BackEnd">Backend</a> ·
  <a href="https://github.com/devEduLucas/CifraWealth_Mobile">Aplicativo</a> ·
  <a href="https://github.com/devEduLucas/CifraWealth_BackEnd/blob/main/docs/CifraWealth_Documentacao.docx">Documentação do projeto</a>
</p>

[![Frontend CI](https://github.com/devEduLucas/CifraWealth_FrontEnd/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/devEduLucas/CifraWealth_FrontEnd/actions/workflows/ci.yml)

Interface web do **CifraWealth**, projeto acadêmico de conclusão de curso desenvolvido no SENAI. A aplicação reúne receitas, despesas, categorias, metas e relatórios em uma experiência responsiva, com temas, recursos de acessibilidade e orientação de primeiro acesso.

## Navegação

- [Visão geral](#visão-geral)
- [Tecnologias e arquitetura](#tecnologias-e-arquitetura)
- [Executar localmente](#executar-localmente)
- [Configuração](#configuração)
- [Demonstração](#demonstração)
- [Como interpretar os dados](#como-interpretar-os-dados)
- [Comandos e testes](#comandos-e-testes)
- [Publicação](#publicação)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Solução de problemas](#solução-de-problemas)
- [Documentação e contribuição](#documentação-e-contribuição)

## Visão geral

| Área | O que oferece |
| --- | --- |
| Visão geral | Saldo acumulado dos registros, resumo mensal, atalhos e movimentações recentes. |
| Transações | Cadastro, edição, confirmação e exclusão; busca, filtros, paginação e visualizações compacta/detalhada. |
| Categorias | Coleções de receitas e despesas, personalização de nome/cor/ícone, rankings e comparação entre entradas e saídas. |
| Metas | Página individual, objetivo, prazo, progresso, aportes, ajustes, retiradas e cancelamento/reativação. |
| Relatórios | Períodos predefinidos ou personalizados, gráficos, detalhamento e exportação em PDF/CSV. |
| Perfil | Edição de nome, avatar e capa; consulta do e-mail e exclusão da conta com confirmação de identidade. |
| Aparência e acesso | Temas claro/escuro/do dispositivo, privacidade de valores, alto contraste, tamanho de texto e redução de movimentos. |
| Ajuda | Tour opcional, pesquisa de dúvidas e orientações contextualizadas por área. |

O controle financeiro é baseado nos registros da conta. A aplicação não movimenta dinheiro, executa pagamentos ou consulta automaticamente contas bancárias. As integrações adicionais da API, como importação manual de extratos e recursos do aplicativo, estão documentadas no [backend](https://github.com/devEduLucas/CifraWealth_BackEnd).

## Tecnologias e arquitetura

| Camada | Tecnologias |
| --- | --- |
| Interface | React 18, React DOM e TypeScript. |
| Navegação | React Router 7, páginas carregadas sob demanda e recuperação de falha de carregamento. |
| Estilos | Tailwind CSS 3, CSS, PostCSS, Autoprefixer e fonte Inter. |
| Desenvolvimento | Vite 5 e npm. |
| Gráficos e ícones | Componentes SVG, Lucide React e animações CSS/Web Animations API. |
| Exportação | jsPDF, AutoTable e Noto Sans incorporada ao PDF. |
| Qualidade | Node.js Test Runner, Playwright, ESLint e TypeScript. |
| Integrações | API HTTP/JSON, Google Identity Services e VLibras. |

As versões declaradas e os scripts estão no [package.json](package.json).

```mermaid
flowchart LR
    U["Usuário no navegador"] --> W["Frontend React"]
    W -->|"HTTP / JSON"| A["API Node.js / Express"]
    A --> P["Prisma"]
    P --> D[("MySQL")]
```

Este repositório contém a interface. O [backend](https://github.com/devEduLucas/CifraWealth_BackEnd) autentica a conta, aplica as regras e persiste os dados; o [mobile](https://github.com/devEduLucas/CifraWealth_Mobile) é um cliente separado.

## Executar localmente

### Pré-requisitos

- Node.js **22.18 ou superior**, com npm; a CI e os Dockerfiles utilizam a linha 22.
- Git.
- Backend configurado e disponível para usar os fluxos reais. Para conhecer apenas a interface, veja [Demonstração](#demonstração).

### Instalação

Os comandos abaixo podem ser executados no PowerShell ou em um terminal compatível com Bash.

```bash
git clone https://github.com/devEduLucas/CifraWealth_FrontEnd.git
cd CifraWealth_FrontEnd
cp .env.example .env
```

Edite o `.env` conforme a [configuração](#configuração). Em seguida:

```bash
npm ci
npm run dev
```

Acesse **http://localhost:5173**. A porta é fixa: se estiver ocupada, encerre o processo correspondente antes de iniciar novamente.

Para cadastro e recuperação reais, configure o envio pela Brevo no backend. O login por senha exige uma conta com e-mail confirmado; o acesso Google depende da configuração nos dois projetos.

## Configuração

Referência: [.env.example](.env.example).

| Variável | Finalidade | Exemplo / comportamento |
| --- | --- | --- |
| `VITE_API_URL` | URL base da API, incluindo `/api`. | `http://localhost:3000/api` local; URL pública do backend em produção. |
| `VITE_GOOGLE_CLIENT_ID` | ID público do cliente Google web, aceito pelo backend. | Vazio mantém a opção Google indisponível. |
| `VITE_DEMO_MODE` | Ativa a demonstração explícita. | Apenas `true` ativa; o padrão é `false`. |

Sem `VITE_API_URL`, o desenvolvimento usa `http://localhost:3000/api` e a produção usa `/api` na origem atual. Na Vercel, configure a URL pública completa da API, pois o [vercel.json](vercel.json) atual trata a navegação da SPA, não o encaminhamento para um backend externo.

**Variáveis `VITE_` são incorporadas ao código público do navegador.** Credenciais como `JWT_SECRET`, `EMAIL_VERIFICATION_SECRET` e `BREVO_API_KEY` pertencem exclusivamente ao servidor. Reinicie o Vite após editar o ambiente local e gere um novo build ao mudar a configuração de produção.

## Demonstração

Para explorar a interface sem depender do backend, altere no `.env`:

```dotenv
VITE_DEMO_MODE=true
```

Reinicie `npm run dev` e use **Entrar na demonstração** no login. Um aviso identifica os dados fictícios, que ficam no navegador. A demonstração não cria contas reais, envia e-mails ou comprova persistência no MySQL. Ela é ativada explicitamente, nunca como consequência de uma falha da API.

Para voltar ao sistema real, defina `VITE_DEMO_MODE=false` e reinicie o servidor.

Para uma apresentação com dados persistidos no ambiente publicado, utilize uma conta exclusiva e o [roteiro de demonstração do backend](https://github.com/devEduLucas/CifraWealth_BackEnd/blob/main/docs/demonstracao.md). Dados criados no banco local não aparecem automaticamente na Vercel.

## Como interpretar os dados

### Saldo, transações e categorias

- O **saldo acumulado** representa receitas menos despesas confirmadas até hoje; o **resultado do mês** utiliza o intervalo mensal apresentado.
- Pendências e datas futuras ficam separadas dos indicadores realizados.
- Transações são consultadas em páginas de 20 registros; os totais e a prévia dos filtros consideram toda a seleção.
- A busca ignora acentos. Filtros aplicados pela análise de categorias podem permanecer na URL e na recarga.
- Categorias pertencem à conta. Categorias vinculadas ao histórico têm proteção contra exclusão e mudança de tipo.
- Ocultar valores também oculta as representações proporcionais dos gráficos.

### Metas

Registrar um aporte acompanha dinheiro que a pessoa já separou por conta própria. A ação não debita o saldo nem cria uma despesa. Atingir o objetivo conclui a meta; alterações de objetivo ou retiradas podem reabri-la. O histórico individual de aportes/retiradas não faz parte da entrega atual.

### Relatórios e arquivos

- O padrão é **Este mês**. Os períodos de 3, 6 e 12 meses incluem o mês atual até hoje.
- Datas personalizadas devem ser aplicadas antes da exportação. Os limites são inclusivos e o intervalo máximo é de cinco anos.
- PDF e CSV incluem o período aplicado completo, independentemente de busca ou paginação do detalhamento.
- A ocultação de valores protege a visualização da tela; **os arquivos exportados contêm os valores completos**.
- As metas do relatório mostram a posição atual, não um extrato histórico da reserva.
- O PDF é gerado no navegador, com texto selecionável, acentos, cabeçalhos e numeração de páginas. Fontes e bibliotecas são carregadas quando necessárias.

### Primeiro acesso e preferências

O convite do tour é registrado por conta e navegador, pode ser dispensado e pode ser repetido pela Ajuda. Ele não é sincronizado entre dispositivos. As preferências de aparência e acessibilidade também são locais ao navegador; o tema inicialmente acompanha o dispositivo.

A exclusão de conta exige senha ou nova confirmação Google, conforme o tipo de acesso. O site não solicita a senha da conta Google. Recursos como VLibras dependem do serviço externo correspondente.

## Comandos e testes

| Comando | Finalidade / dependências |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento em `5173`. |
| `npm run build` | Verificação TypeScript e build em `dist/`. |
| `npm run preview` | Prévia local do build de produção. |
| `npm run lint` | Análise estática com ESLint. |
| `npm test` | Regras e utilitários isolados; não depende do backend. |
| `npm run test:ux` | Navegador com API simulada; não acessa MySQL nem envia e-mails. |
| `npm run test:e2e` | Jornadas com backend vizinho e MySQL local, além dos cenários com interceptação de API. |

Os testes Playwright utilizam **Google Chrome instalado** e avaliam larguras de computador e celular. Isso não equivale a homologar todos os navegadores ou aparelhos físicos.

Para `test:ux`, deixe livre a porta `5182`. Para `test:e2e`, mantenha os repositórios como pastas irmãs:

```text
projeto/
├── CifraWealth_FrontEnd/
└── CifraWealth_BackEnd/
```

Instale as dependências do backend e configure um banco MySQL local de testes com as migrações aplicadas. A suíte inicia instâncias próprias nas portas `3101`, `5174` e `5175`; as contas temporárias são removidas ao terminar e o envio externo de e-mail é simulado.

A [CI](.github/workflows/ci.yml) executa instalação reproduzível e build/TypeScript em pushes e PRs para `main`. As suítes completas de navegador são comandos separados.

### Conferência funcional rápida

Em uma conta de teste vazia, registre hoje uma receita de R$ 2.000,00 e uma despesa de R$ 350,00: o resultado realizado deve ser R$ 1.650,00. Crie uma meta de R$ 1.000,00 e registre R$ 250,00 guardados: o progresso deve ser 25%, mantendo o saldo dos registros. Confira os mesmos lançamentos no relatório do mês e nos arquivos exportados.

## Publicação

### Vercel

1. Conecte este repositório ao projeto e selecione o preset Vite.
2. Utilize `npm run build` como comando de build e `dist` como diretório de saída.
3. Configure `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID` quando utilizado e `VITE_DEMO_MODE=false` para o ambiente real.
4. No backend, alinhe `CORS_ORIGIN` e `FRONTEND_URL` com a origem pública do site.
5. Preserve as regras do [vercel.json](vercel.json): rotas da SPA e associação Android em `/.well-known/assetlinks.json`.
6. Após publicar, confira login, consulta de dados e exportação usando uma conta de teste.

A rota `/oauth/authorize` apresenta o consentimento da integração MCP. A configuração externa do Gemini/OAuth é descrita no [guia do backend](https://github.com/devEduLucas/CifraWealth_BackEnd/blob/main/docs/gemini-connected-app-mcp.md).

### Docker

O [Dockerfile](Dockerfile) compila com Node.js 22 e serve os arquivos com Nginx. O [nginx.conf](nginx.conf) encaminha `/api` para o serviço `backend:3000`; execute essa imagem em uma rede que contenha esse serviço. Os argumentos `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID` e `VITE_DEMO_MODE` são definidos no build. A configuração Docker é alternativa à hospedagem Vercel.

## Estrutura do repositório

```text
src/
├── assets/       # Identidade gráfica e fontes
├── components/   # Componentes reutilizáveis
├── hooks/        # Comportamento das telas
├── lib/          # API, sessão, temas e configuração
├── pages/        # Páginas e rotas
├── styles/       # Estilos globais e acessibilidade
├── types/        # Contratos TypeScript
└── utils/        # Regras auxiliares, relatórios e ajuda
public/           # Favicon, símbolo SVG e associação Android
test/             # Testes unitários
e2e/              # Testes de navegador
docs/             # Guias de experiência e tour
```

A geometria da marca está em `src/assets/brandMark.ts` e é compartilhada pelo componente `Logo` e pelo PDF. Ao alterá-la, mantenha `public/logo-symbol.svg` e `public/favicon.svg` sincronizados.

## Solução de problemas

| Sintoma | O que conferir |
| --- | --- |
| Falha de conexão com a API | Backend iniciado, `VITE_API_URL` com `/api` e origem liberada em `CORS_ORIGIN`. |
| Cadastro ou recuperação indisponível | Brevo, remetente e segredos de confirmação configurados no servidor. |
| E-mail não recebido | Caixa de entrada/spam e logs sanitizados do provedor; aceitação pela API não comprova entrega. |
| Alteração de `.env` sem efeito | Reinício do Vite ou novo deployment, conforme o ambiente. |
| Dados locais diferentes dos publicados | URL da API utilizada e conta preparada no backend correspondente. |
| Falha ao baixar PDF | Carregamento das fontes e nova tentativa; o relatório já consultado permanece disponível. |
| Porta de teste ocupada | Portas exclusivas indicadas nas configurações Playwright. |

## Documentação e contribuição

- [Experiência de primeiro acesso](docs/experiencia-primeiro-acesso.md).
- [Tour e central de Ajuda](docs/tour-e-ajuda.md).
- [Requisitos e documentação consolidada](https://github.com/devEduLucas/CifraWealth_BackEnd/blob/main/docs/CifraWealth_Documentacao.docx), com versão e matriz de validação próprias.
- [Backend e contratos da API](https://github.com/devEduLucas/CifraWealth_BackEnd).
- [Aplicativo mobile](https://github.com/devEduLucas/CifraWealth_Mobile).

Para contribuir, atualize `main`, abra uma branch, descreva a mudança e a verificação realizada e envie uma PR. Mantenha credenciais fora do versionamento e revise documentação e testes afetados pelo comportamento alterado.
