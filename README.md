# Atlas de Estudos

O Atlas ajuda quem está se preparando para vestibulares a escolher o que estudar e acompanhar o próprio progresso. Consulte os conteúdos por matéria, veja os recortes de provas e marque os tópicos que já estudou.

[**Abrir o Atlas no GitHub Pages**](https://gabrielherzer.github.io/atlas-de-estudos/)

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

## Funcionalidades e prioridades

Roteiro proposto para evoluir o Atlas a partir do catálogo, do progresso local e da hospedagem estática já existentes. As fases indicam a ordem de entrega. **P0** é essencial para o piloto, **P1** vem logo após o piloto, **P2** depende dos resultados ou da infraestrutura e **P3** fica para expansão.

**Pontos** estimam esforço relativo de implementação, curadoria e validação. A escala é 1 e 2 para dificuldade baixa, 3 e 5 para média, 8 para alta e 13 para muito alta. Itens de 13 pontos devem ser divididos antes da execução.

### Produto e experiência de estudo

| Funcionalidade | Impacto | Dificuldade | Quando entregar | Pontos | Prioridade |
| --- | --- | --- | --- | ---: | --- |
| Catálogo e filtros por vestibular | Alto | Média | MVP. Revisar o recorte de Matemática para ENEM e Fuvest e testar filtros e busca. | 5 | P0 |
| Progresso por tópico | Alto | Baixa | MVP. Conferir persistência no navegador e preservar marcações ao trocar de prova. | 2 | P0 |
| Incidência com fontes | Alto | Alta | MVP. Mostrar edição, fase, fonte e cobertura da amostra para um recorte pequeno. | 8 | P0 |
| Piloto e feedback | Alto | Baixa | Fechamento do MVP. Testar com cinco estudantes durante sete dias. | 2 | P0 |
| Árvore de pré-requisitos | Alto | Média | Após o piloto. Validar um ramo na ficha do tópico e depois criar a visualização. | 5 | P1 |
| Revisões e estimativa de retenção | Médio | Média | Após registrar revisões e acertos. Começar com intervalos simples e faixas de revisão. | 5 | P1 |
| Planejador de estudos por regras | Alto | Média | Após validar prioridades e pré-requisitos. Gerar uma agenda editável que caiba no tempo disponível. | 5 | P1 |
| Conta e sincronização de progresso | Alto | Alta | Beta online. Validar o fluxo de conta e sincronização de ponta a ponta. Preservar os registros locais na primeira sincronização. | 8 | P2 |
| Planejador de estudos com IA | Alto potencial | Alta | Após validar o plano por regras. Oferecer ajustes sob demanda e conferir se cabem na agenda. | 8 | P2 |
| Banco de questões | Alto potencial | Muito alta | Expansão. Começar com links e gabaritos verificados e ampliar a classificação por tópico. | 13 | P3 |
| Simulados cronometrados | Médio | Alta | Expansão, após organizar questões e gabaritos do primeiro vestibular. | 8 | P3 |
| Resumos e materiais por tópico | Médio | Média | Expansão. Associar links e resumos aos tópicos antes de testar armazenamento de anexos. | 5 | P3 |

### Infraestrutura e operação

| Funcionalidade | Impacto | Dificuldade | Quando entregar | Pontos | Prioridade |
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
