# CifraWealth

Aplicação de controle financeiro com React, TypeScript e Tailwind. Usa a API Express + Prisma + MySQL do diretório vizinho CifraWealth_BackEnd.

## Documentação e validação final

A [documentação consolidada do CifraWealth](https://github.com/devEduLucas/CifraWealth_BackEnd/blob/main/docs/CifraWealth_Documentacao.docx) fica no repositório do backend, com escopo, requisitos, arquitetura e matriz de implementação/validação na seção 19. A versão 1.2 considera as atualizações de 29/11/2026 e distingue o núcleo web do suporte da API a outros clientes.

O símbolo da marca é definido em `src/assets/brandMark.ts` e usado tanto pelo componente `Logo` quanto pelo PDF. Os arquivos `public/logo-symbol.svg` e `public/favicon.svg` acompanham esse desenho; ao mudar a geometria, mantenha os dois SVGs sincronizados. A marca do PDF permanece vetorial e usa branco sobre o cabeçalho escuro.

## Carregamento e histórico

As páginas são carregadas sob demanda. Durante a troca de rota há uma indicação de carregamento; se o arquivo da página falhar, uma tela permite recarregar. O tour acompanha o conteúdo que termina de carregar e mantém seu foco por teclado.

Transações usa páginas de 20 registros e os totais completos calculados pela API, incluindo a prévia de contagem no modal de filtros. Categorias recebe os valores e contagens já agrupados, sem baixar o histórico de transações. A API nova é descrita no README do backend. Enquanto um backend antigo ainda retornar arrays, o site mantém o comportamento anterior; o modo de demonstração continua local. Publique também o backend para ativar a melhoria de consultas em produção.

Em telas grandes a Ajuda mantém o botão no canto com uma faixa reservada fora dos dados. Em telas menores ele fica no cabeçalho, preservando a largura do conteúdo e a navegação por teclado.

## Executar

1. Configure e inicie o backend conforme o README dele.
2. Neste diretório, copie .env.example para .env e execute npm install e npm run dev.
3. Abra http://localhost:5173, cadastre uma conta e faça login.

A variável VITE_API_URL define a URL da API: http://localhost:3000/api no desenvolvimento local. A aplicação usa a API real por padrão, inclusive quando essa variável não foi preenchida (fallback local em desenvolvimento e /api na origem atual em produção). A ausência de configuração nunca ativa uma simulação. Em produção, configure a URL pública da API e reinicie/recompile após alterar variáveis VITE_.

Configure VITE_GOOGLE_CLIENT_ID com o mesmo identificador público usado pelo backend. Sem ele, o botão Google fica indisponível e o usuário pode entrar por e-mail/senha. Nunca coloque BREVO_API_KEY, JWT_SECRET ou EMAIL_VERIFICATION_SECRET no frontend: variáveis VITE_ são públicas no bundle.

## Apresentação pela Vercel

O site publicado e o ambiente local só compartilham os dados quando usam o mesmo backend. Para apresentar com persistência real, configure `VITE_API_URL` com a URL pública da API, mantenha `VITE_DEMO_MODE=false` e use uma conta demonstrativa confirmada nesse servidor. O backend oferece `npm run demo:seed` para adicionar seis meses de histórico fictício à própria conta, sem copiar o banco inteiro. Consulte `docs/demonstracao.md` no repositório do backend. Alterações no código e nas variáveis `VITE_` precisam de um novo deployment para aparecer no site publicado.

## Cadastro por e-mail

O backend precisa ter a Brevo e os segredos configurados. Depois de cadastrar nome/e-mail/senha, abra o link recebido e informe a senha daquela tentativa para confirmar. Repetir um cadastro pendente após um minuto altera a senha e invalida os links anteriores; os links da versão antiga precisam ser reenviados. A página de confirmação permite solicitar outro link. Sem o provedor, cadastro e recuperação de senha informam indisponibilidade, inclusive em desenvolvimento. Consulte o README do backend para as variáveis necessárias.

Em Esqueceu a senha?, solicite o link e defina uma nova senha pela mensagem recebida. O link dura uma hora e só pode ser utilizado uma vez; trocar a senha também encerra as sessões anteriores. O texto da solicitação não revela se um e-mail possui conta. As rotas de termos e privacidade ficam disponíveis no cadastro e na página inicial.

## Tour e central de Ajuda

No primeiro login de cada conta neste navegador, um convite opcional apresenta o tour guiado. A pessoa pode pular, sair com Escape ou avançar por oito etapas nas telas reais. O guia somente navega e explica: não abre formulários de criação, registra dinheiro, exporta arquivos ou muda as preferências de privacidade. Ao terminar ou sair, retorna ao ponto de partida. Voltar pelo navegador encerra o tour e respeita o destino escolhido.

Em Ajuda, use **Iniciar tour guiado** para repetir a apresentação ou **Ver tour desta área** para conhecer um único assunto. O botão de interrogação no canto também oferece a ajuda e o tour da tela atual. A central reúne nove assuntos e 41 respostas, incluindo conta, acessibilidade e solução de problemas. A busca ignora acentos e abre a resposta selecionada; assunto, pesquisa e pergunta podem ser compartilhados pela URL.

A preferência do convite fica separada por conta no navegador; ela não é sincronizada entre dispositivos. Se o armazenamento estiver indisponível, a dispensa funciona enquanto o aplicativo permanece aberto. Não é preciso alterar o backend, schema ou migrations para habilitar o guia. Veja [a implementação e os testes do tour](docs/tour-e-ajuda.md).

## Navegação e aparência

O cabeçalho permanece visível ao rolar as abas autenticadas e reúne a seção atual, perfil, notificações, tema e acessibilidade. O ícone ao lado da logo recolhe o menu mantendo seus ícones; a preferência persiste no navegador. O avatar do rodapé abre o perfil. “Visão geral” é o nome apresentado para a rota `/dashboard`, com saldo acumulado, atalhos compactos para receita/despesa e resumo mensal. A conta sem registros recebe orientação para sua primeira movimentação. No celular, a navegação fica na barra inferior.

Na primeira visita, o tema acompanha o dispositivo e responde às mudanças do sistema. Escolher claro ou escuro salva uma preferência neste navegador, que persiste após recarregar e sincroniza entre abas abertas. Em Perfil → Aparência, escolha Usar tema do dispositivo para voltar ao automático. As cores também se aplicam aos formulários, modais e gráficos. O sino consulta os dados atuais ao abrir: mostra metas em andamento vencidas ou com prazo nos próximos sete dias, além de transações pendentes. São lembretes na aplicação, sem envio de notificações externas.

As cores são definidas em src/styles/global.css: azul identifica ações e seleção; turquesa acompanha o progresso das metas; verde indica receitas e sucesso; vermelho/coral identifica despesas e erros; âmbar indica avisos. Os botões usam texto e hover próprios para cada tema, mantendo a logo original. Os campos têm uma cor de contorno separada das bordas decorativas. As legendas dos gráficos acompanham suas séries, com traços diferentes nas curvas e rótulos legíveis também nos períodos sem dados.

O atalho flutuante de ajuda abre orientações sobre a página atual e permite consultar o guia em `/help`. O link Sobre o projeto abre a landing em outra aba, preservando a tarefa original. A landing mantém acesso ao resumo para usuários autenticados.

## Demonstração explícita

Para apresentar a interface sem backend, configure VITE_DEMO_MODE=true e reinicie o Vite. Um aviso visível identifica dados fictícios e login/e-mail simulados. Esses dados ficam no navegador, não são contas reais e não migram para o banco. Para voltar ao sistema real, use VITE_DEMO_MODE=false. Não use a demonstração para validar autenticação, isolamento de contas ou persistência no MySQL.

## Sprint 5 — Metas e Relatórios (05/10/2026 a 25/10/2026)

- Metas: criar, editar, excluir e registrar valores já guardados. O progresso persiste no banco e a meta é concluída quando o valor guardado alcança o objetivo. Aumentar o objetivo reabre a meta quando necessário. Datas e descrição opcionais podem ser removidas na edição.
- Registrar valor guardado acompanha uma reserva que o usuário já fez em sua conta ou investimento. Não realiza transferências bancárias, não debita o saldo e não cria receita ou despesa automaticamente.
- Relatórios: receitas, despesas, saldo, taxa de economia, evolução mensal, distribuição de despesas, comparativos e transações detalhadas. Somente transações confirmadas são incluídas. Datas inicial e final são inclusivas; intervalos inválidos e maiores que cinco anos são rejeitados.
- O relatório começa em Este mês. Presets de 3, 6 e 12 meses incluem o mês atual até hoje. Personalizado permite selecionar e aplicar datas exatas. As variações comparam o intervalo anterior de mesma duração; base zero não gera percentual. Histórico e transações ficam em Detalhamento, com PDF e CSV completos em qualquer visualização.
- Baixar PDF gera um relatório A4 com identificação, período aplicado, resumo, gráfico de evolução, detalhamento mensal, categorias, observações, metas atuais e todas as transações confirmadas. O arquivo tem texto selecionável, acentos preservados, cabeçalhos repetidos e páginas numeradas. O botão CSV continua disponível para planilhas.
- A busca, o tipo e a paginação na tabela filtram somente a tela; PDF e CSV incluem todas as transações do período aplicado. Datas personalizadas precisam ser aplicadas antes de baixar. Metas representam a posição atual, independente dessas datas.
- Todas as categorias pertencem ao usuário. Cada nova conta recebe suas próprias categorias iniciais; categorias com transações não podem ser excluídas nem mudar de tipo.
- Metas nos relatórios mostram o progresso acumulado atual, independente das datas selecionadas.

## Roteiro de teste manual

1. Em Metas, crie Reserva com objetivo de R$ 1.000,00 e prazo 25/10/2026.
2. Use Registrar valor guardado e informe R$ 250,00. Confira 25% e recarregue a página para verificar persistência.
3. Registre o restante com Completar meta. Confira 100% e o filtro Concluídas.
4. Em Categorias, crie uma receita Salário e uma despesa Mercado. Em Transações, registre receita de R$ 2.000,00 em 05/10/2026 e despesa de R$ 350,00 em 25/10/2026.
5. Em Relatórios, escolha Personalizado, aplique 05/10/2026 a 25/10/2026 e confira saldo de R$ 1.650,00, detalhes, gráficos, PDF e CSV.
6. Selecione somente 25/10/2026 para conferir saldo negativo; selecione um período sem transações para conferir o estado vazio. Inverta as datas para conferir a validação.

## Verificação automatizada

- npm run build: TypeScript e build de produção.
- npm run lint: ESLint.
- npm run test:ux: testes de experiência no Chrome em desktop e celular, com respostas fixas da API e dados fictícios. Roda somente com o frontend, sem baixar/iniciar o backend, sem banco nem envio real de e-mails. As regras de cálculo são testadas no backend. Veja [o roteiro e o escopo da revisão](docs/experiencia-primeiro-acesso.md).
- npm test: configuração de API/demonstração, regras dos lembretes, validações de datas, períodos, CSV e agrupamento do gráfico do PDF sem perder centavos. Não depende do backend. Requer Node.js 22.18 ou superior.
- npm run test:e2e: Playwright no Chrome instalado, em desktop e celular. A configuração inicia instâncias exclusivas de API (3101) e Vite (5174), com modo demonstração desligado, além de uma instância de demonstração (5175) para validar seu isolamento. Os testes usam somente MySQL local com migrations aplicadas, criam contas temporárias verificadas e removem seus dados ao terminar. Cobrem menu, temas, atalhos, landing, informações e recuperação. O fluxo de envio é coberto por um servidor HTTP local na integração do backend; os testes de interface da recuperação interceptam a API. Não há envio externo de e-mails.
- Testes de cálculos, validações e integração da API ficam no backend.
## Correções de usabilidade

Transações podem ser criadas, editadas, pesquisadas, filtradas por tipo/situação/categoria/data e paginadas. A exclusão exige confirmação. Pendências podem ser confirmadas quando sua data não for futura. Os valores aceitam o padrão brasileiro (`1.000`, `1.234,56`, `0,01`) e decimais com ponto de até duas casas; o formulário normaliza a apresentação ao sair do campo.

A lista agrupa movimentações por dia e diferencia receitas/despesas com fundos suaves, sinais, ícones e textos. Compacta mostra linhas com descrição, categoria, valor e pendências; toque no lançamento para abrir seus detalhes e as ações de editar, confirmar ou excluir. Detalhada mostra cartões com as informações e ações expostas. A preferência é preservada neste navegador. A busca por descrição ou categoria ignora acentos. O botão Filtros abre um modal com prévia de quantidade, períodos rápidos, tipo, situação, categoria e ordenação por data. Aplicar confirma a seleção; Cancelar ou Escape descartam o rascunho. Etiquetas removem critérios individualmente e Limpar filtros restaura o histórico completo.

O resumo acompanha todos os resultados filtrados, inclusive os que estão em outras páginas. Valores são somados em centavos; pendências e datas futuras aparecem separadamente e não compõem os totais confirmados. A privacidade de valores é compartilhada com dashboard/perfil e também oculta quantias nesta lista e no resumo. `transactions.spec.ts` verifica filtros, teclado, paginação, falha e nova tentativa, privacidade e telas pequenas; os testes unitários cobrem seleção, datas, ordenação e totais.

Metas diferenciam novos aportes, correção do total e retirada. O valor posterior é apresentado antes de salvar. É possível cancelar/reativar a meta, consultar detalhes sem edição e ver o dia exato do prazo. O acompanhamento continua manual e não movimenta dinheiro. O histórico individual de aportes/retiradas e o saldo inicial permanecem fora da entrega atual. O tour e a edição de nome, avatar e capa do perfil já estão disponíveis, conforme as seções próprias deste README.

O dashboard mostra lançamentos confirmados até hoje e conserva os blocos disponíveis em caso de falha parcial. Documentos do cadastro abrem em outra aba para preservar o formulário; o perfil continua acessível pelo avatar, com cinco destinos no menu móvel.

O React Router foi atualizado para a linha 7 corrigida, mantendo a aplicação React 18. Use Node 20 ou superior. `npm test` inclui regressões de valores monetários; `npm run test:e2e` cobre também edição, previsões, confirmação, exclusões, correção/retirada das metas, falhas parciais e textos no limite permitido.

## Relatório em PDF

Em Relatórios, escolha 3, 6 ou 12 meses, ou selecione Personalizado e aplique as datas. Depois, use **Baixar PDF**. O nome do arquivo inclui as datas do período aplicado. Durante a geração, filtros e downloads ficam desabilitados; uma falha permite tentar novamente sem perder o relatório carregado.

A geração ocorre no navegador, com jsPDF, AutoTable e Noto Sans incorporada sob licença OFL. Bibliotecas e fontes são carregadas apenas ao pedir o PDF; nenhum dado financeiro é enviado a um serviço de conversão. A aparência de impressão é clara e permanece igual independentemente do tema da interface. Períodos longos usam trimestres ou anos no gráfico para preservar a leitura; as tabelas continuam mostrando cada mês e todos os registros.

Os testes Playwright de exportação verificam os três presets, datas personalizadas, PDF válido, CSV completo e nova tentativa após falha das fontes em desktop e celular. Os testes reais da Sprint 5 também cobrem o download a partir da API e do MySQL local.

## Análise de categorias

Categorias começa em Minhas categorias, com duas coleções: Despesas e Receitas. A escolha do tipo fica na URL e continua válida ao recarregar; Todas as categorias volta à seleção. Análise compara receitas e despesas do mesmo período, mostra o resultado e os dois rankings. O seletor permite focar em apenas um tipo, e Período altera as datas. O padrão da análise é o mês atual até hoje. Somente confirmações até hoje entram nos totais; pendências e datas futuras ficam de fora. Percentuais consideram todas as categorias daquele tipo, incluindo as que ficam fora das cinco primeiras.

A lista de gerenciamento permite buscar sem acentos e ordenar por nome ou frequência no histórico, incluindo categorias sem uso. Seu atalho de transações abre o histórico completo daquela categoria; os links dos rankings preservam o período e a situação confirmada da análise. Cadastro e edição oferecem ícones e cores com prévia. Categorias vinculadas conservam o tipo e continuam protegidas contra exclusão no servidor. Uma falha nas transações mantém o gerenciamento disponível.

Os links dos rankings abrem as transações com categoria, tipo, situação confirmada e período selecionados. Esses filtros ficam na URL, persistem na recarga e são atualizados ao remover critérios. A busca textual permanece somente na tela. Os atalhos de criação do dashboard continuam selecionando o tipo do formulário sem filtrar o histórico. O controle de privacidade oculta quantias e o gráfico, preservando a preferência compartilhada com o restante da aplicação.

`categories.spec.ts` verifica rankings, período, navegação, privacidade, personalização persistida na API, proteção de categorias e falhas parciais em desktop/celular. Os testes unitários incluem centavos, critérios do ranking, participação percentual e filtros da URL.

## Perfil e acessibilidade

O perfil permite alterar o nome, a foto do avatar e a capa. O e-mail de acesso é somente para consulta. A edição é salva na API e as alterações aparecem no cabeçalho e no menu lateral. Imagens JPG, PNG ou WebP de até 5 MB são recortadas e reduzidas no navegador antes de enviar; o servidor limita cada imagem a 200 KB. Remover uma imagem restaura as iniciais ou a capa padrão.

Seu momento financeiro destaca o resultado do mês, compara receitas e despesas em barras e mostra a reserva atual das metas separadamente. O mês identifica o intervalo do resumo; o atalho de relatório preserva suas datas. Ocultar valores também remove as barras proporcionais.

Excluir minha conta pede a senha atual e apaga a conta, transações, categorias e metas somente depois da confirmação no servidor. Senha incorreta mantém os dados e a sessão. Contas que usam apenas Google confirmam a identidade novamente com o Google e depois acionam o botão de exclusão. Não é necessário fornecer uma senha do Google à aplicação. No modo demonstração, a confirmação é `excluir` e remove apenas os dados fictícios do navegador.

Na área logada, o botão Acessibilidade fica no header; nas páginas públicas, continua disponível como atalho flutuante. As opções abrem em uma janela com foco contido, Escape, retorno ao botão de origem e rolagem interna em telas pequenas. Preferências de leitura e tema continuam salvas neste navegador. A marcação do VLibras é criada pelo script oficial, sem duplicar uma estrutura antiga.

Os testes `profile-accessibility.spec.ts` cobrem persistência real de nome e imagens, falha ao salvar e nova tentativa, remoção de imagens, exclusão com senha, teclado e alto contraste em desktop e celular. `npm test` também verifica notificações da sessão, estabilidade dos snapshots e descarte dos dados ao sair. Ao instalar esta versão em outro ambiente, atualize o backend e aplique a migração de imagens antes de usar o novo perfil.
