# Atlas de Estudos

O Atlas ajuda quem está se preparando para vestibulares a escolher o que estudar e acompanhar o próprio progresso. Consulte os conteúdos por matéria, veja os recortes de provas e marque os tópicos que já estudou.

[**Abrir o Atlas no GitHub Pages**](https://gabrielherzer.github.io/atlas-de-estudos/)

## Estado do projeto em 1º de dezembro de 2026

| Onde encontrar | O que já funciona |
| --- | --- |
| Versão principal (`main`) | Catálogo por matéria e vestibular, incidência por assunto, checklist de estudo, avaliação de domínio e registro de exercícios e acertos. O calendário permite planejar tópicos por dia. |
| [Árvore de habilidades por matéria](https://github.com/GabrielHerzer/atlas-de-estudos/tree/feature/arvore-de-habilidades) | Mapa arrastável com pré-requisitos e caminhos que continuam abertos depois de desmarcar um tópico. Os filtros de ENEM, Fuvest e Unesp usam as matérias e as marcações do Espaço de estudo de cada prova. |
| [Livrinho do tópico](https://github.com/GabrielHerzer/atlas-de-estudos/commit/cccd2c7) na branch da árvore | Permite ajustar o domínio, registrar questões feitas e acertos, abrir os conteúdos do tópico na Visão geral e escolher um dia no calendário para estudá-lo. |
| Protótipo local | O mapa de um vestibular inteiro reúne as matérias ao redor da prova, com zoom e navegação por ramos. A versão para avaliação ainda está restrita à prévia local. |

Para experimentar a árvore por matéria, abra `index.html` em uma cópia da branch `feature/arvore-de-habilidades`, escolha **Árvore de habilidades** no menu lateral e selecione o vestibular. O livrinho no canto do balão abre os detalhes.

## Ferramentas utilizadas

| Ferramenta | Papel no Atlas |
| --- | --- |
| HTML | Estrutura as páginas, os formulários e a navegação. |
| CSS | Define a aparência e adapta a interface ao tamanho da tela. |
| JavaScript | Controla o calendário, os filtros, as marcações e a sincronização do progresso. |
| localStorage | Guarda preferências e progresso no navegador. |
| IndexedDB | Armazena os anexos no navegador. |
| JSON | Permite exportar e restaurar o backup do progresso. |
| SVG | Representa o símbolo do Atlas no cabeçalho e na aba do navegador. |
| Python | Implementa o servidor, o registro de sessões e os scripts de verificação. |
| Flask | Define as rotas de conta, progresso e sessões de estudo. |
| Jinja | Renderiza os modelos HTML de cadastro e listagem no servidor. |
| Gunicorn | Executa a aplicação Flask no contêiner. |
| PostgreSQL | Persiste os dados de contas, progresso e sessões. |
| SQL | Define as tabelas e consulta ou atualiza os registros. |
| Psycopg | Conecta o código Python ao PostgreSQL. |
| python-dotenv | Carrega a configuração local a partir do arquivo `.env`. |
| pip | Instala as dependências Python listadas em `requirements.txt`. |
| Docker | Empacota a aplicação com suas dependências. |
| Docker Compose | Inicia o servidor e o banco juntos e configura o volume de dados. |
| Shell (`sh`) | Executa o script de preparação do banco. |
| unittest | Executa os testes de integração do servidor. |
| Git | Versiona as alterações em branches e commits. |
| GitHub Actions | Verifica o padrão de branches e commits em pull requests. |
| GitHub Pages | Publica a versão estática do Atlas. |

## Como usar

Para estudar com o progresso salvo no navegador, acesse a versão do GitHub Pages ou abra `index.html` com a pasta `dados/` ao lado. O catálogo local funciona offline. As fontes e provas externas precisam de internet.

A versão com servidor também permite registrar sessões com matéria, tópico e minutos estudados. Em **Sessões de estudo**, escolha **Cadastrar sessão**. A listagem fica em `/listar`.

## Onde editar

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| [index.html](index.html) e [estilos.css](estilos.css) | Estrutura da interface, navegação e aparência em telas de diferentes tamanhos. |
| [aplicativo.js](aplicativo.js) | Interações do catálogo, calendário e progresso no navegador. |
| [dados/conteudos.js](dados/conteudos.js) | Matérias, tópicos e conteúdos do guia. |
| [dados/vestibulares.js](dados/vestibulares.js) | Recortes de provas, contagens e fontes. |
| [experimentos/login](experimentos/login/) | Aplicação Flask, integração com PostgreSQL, configuração dos contêineres e testes do servidor. |
| [atlas.py](atlas.py) | Registro de sessões e tempo de estudo por matéria em Python. |
| [simbolo.svg](simbolo.svg) | Símbolo do cabeçalho e da aba do navegador. |

## Como preservar o progresso local

Antes de trocar de navegador ou mudar a pasta do Atlas, use **Salvar backup**. Abra o Atlas no novo local e escolha **Restaurar backup**. O arquivo JSON guarda as marcações. PDFs e imagens anexados ficam no armazenamento do navegador e precisam ser copiados separadamente.

Ao editar o catálogo, preserve o `id` dos tópicos existentes. O Atlas usa esse identificador para associar cada tópico às marcações já salvas.

Para trabalhar em uma mudança, consulte o [guia de contribuição](CONTRIBUTING.md).

## Backlog e prioridades

As tabelas registram o trabalho pendente. Quando uma primeira versão já existe, a ação descreve o aprimoramento que falta. As fases indicam a ordem de entrega. **P0** é essencial para o piloto, **P1** vem logo após o piloto, **P2** depende dos resultados ou da infraestrutura e **P3** fica para expansão.

**Pontos** estimam esforço relativo de implementação, curadoria e validação. A escala é 1 e 2 para dificuldade baixa, 3 e 5 para média, 8 para alta e 13 para muito alta. Itens de 13 pontos devem ser divididos antes da execução.

Consulte o [roteiro semanal](Roteiro.md) para acompanhar as próximas entregas.

### Produto e experiência de estudo

| Funcionalidade | Impacto | Dificuldade | Próxima entrega | Pontos | Prioridade |
| --- | --- | --- | --- | ---: | --- |
| Catálogo e filtros por vestibular | Alto | Média | MVP. Revisar o recorte de Matemática para ENEM e Fuvest e testar filtros e busca. | 5 | P0 |
| Progresso por tópico | Alto | Baixa | MVP. Conferir persistência no navegador e preservar marcações ao trocar de prova. | 2 | P0 |
| Incidência com fontes | Alto | Alta | MVP. Mostrar edição, fase, fonte e cobertura da amostra para um recorte pequeno. | 8 | P0 |
| Piloto e feedback | Alto | Baixa | Fechamento do MVP. Testar com cinco estudantes durante sete dias. | 2 | P0 |
| Árvore de pré-requisitos | Alto | Média | Primeira versão na branch de funcionalidade. Concluir os ajustes finais e validar a navegação antes do merge na main. | 5 | P1 |
| Calendário de estudos | Alto | A estimar | Redesenhar o calendário para facilitar a leitura do mês, do dia selecionado e dos tópicos agendados no celular e no computador. Preservar o agendamento pelo livrinho. | — | A definir |
| Mapa de todas as matérias por vestibular | A avaliar | A estimar | Avaliar na prévia local se o estudante encontra uma matéria, acompanha um ramo e retorna ao centro com facilidade. Decidir sobre a integração após o teste. | — | A definir |
| Revisões e estimativa de retenção | Médio | Média | Testar a barra de revisão descrita no roteiro semanal. | 5 | P1 |
| Planejador de estudos por regras | Alto | Média | Após validar prioridades e pré-requisitos. Gerar uma agenda editável que caiba no tempo disponível. | 5 | P1 |
| Conta e sincronização de progresso | Alto | Alta | Beta online. Validar o fluxo de conta e sincronização de ponta a ponta. Preservar os registros locais na primeira sincronização. | 8 | P2 |
| Planejador de estudos com IA | Alto potencial | Alta | Após validar o plano por regras. Oferecer ajustes sob demanda e conferir se cabem na agenda. | 8 | P2 |
| Banco de questões | Alto potencial | Muito alta | Expansão. O registro manual de exercícios e acertos já existe. Planejar a aplicação de exercícios e o acesso ao banco por tópico. | 13 | P3 |
| Simulados cronometrados | Médio | Alta | Expansão, após organizar questões e gabaritos do primeiro vestibular. | 8 | P3 |
| Resumos e materiais por tópico | Médio | Média | Expansão. Ampliar os materiais vinculados aos tópicos e avaliar o backup de anexos locais. | 5 | P3 |

### Infraestrutura e operação

| Funcionalidade | Impacto | Dificuldade | Próxima entrega | Pontos | Prioridade |
| --- | --- | --- | --- | ---: | --- |
| Hospedagem da versão estática | Alto | Baixa | MVP. Manter o GitHub Pages e conferir o acesso no celular e os caminhos dos arquivos. | 2 | P0 |
| CI e publicação | Alto | Média | MVP. Ampliar as verificações para validar dados do catálogo e links internos antes de publicar. | 3 | P0 |
| Servidor e API | Alto | Alta | Beta online. Validar as rotas Flask em homologação. | 8 | P2 |
| Banco de dados relacional | Alto | Alta | Beta online, junto com a API. Versionar o esquema e testar a migração dos registros existentes. | 8 | P2 |
| Autenticação e controle de acesso | Alto | Alta | Beta online, antes de sincronizar dados reais. Verificar o isolamento dos dados por conta. | 8 | P2 |
| Docker e Docker Compose | Médio | Média | Beta online. Validar a inicialização da aplicação e a persistência do banco ao recriar os contêineres. | 5 | P2 |
| Backups e restauração | Alto | Média | Beta online, antes de receber dados reais. Testar restauração do banco em homologação. | 5 | P2 |
| Logs e monitoramento | Médio | Média | Beta online, junto com a publicação da API. Acompanhar disponibilidade e erros. | 3 | P2 |
| Domínio próprio, DNS e HTTPS | Médio | Baixa | Beta público. Configurar o endereço quando a publicação estiver estável e o domínio for escolhido. | 2 | P2 |
