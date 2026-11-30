// Dados de matérias, tópicos e conteúdos do guia.
// Carregado antes de aplicativo.js. Os identificadores ligam os dados às marcações salvas.
window.atlasDados = window.atlasDados || {};
window.atlasDados.conteudos = [
  {
    id: "matematica",
    title: "Matemática",
    topics: [
      {
        id: "matematica--fundamentos-e-linguagem-matematica",
        title: "Fundamentos e linguagem matemática",
        text: "Conjuntos; pertinência e inclusão; união, interseção, diferença e complementar; diagramas de Venn; conjuntos numéricos; intervalos; módulo; reta real; proposições, negação, condições necessárias e suficientes; raciocínio lógico e demonstrações elementares.",
        level: 1,
        contents: [
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-conjuntos",
            title: "Conjuntos",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-pertinencia-e-inclusao",
            title: "pertinência e inclusão",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-uniao-intersecao-diferenca-e-complementar",
            title: "união, interseção, diferença e complementar",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-diagramas-de-venn",
            title: "diagramas de Venn",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-conjuntos-numericos",
            title: "conjuntos numéricos",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-intervalos",
            title: "intervalos",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-modulo",
            title: "módulo",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-reta-real",
            title: "reta real",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-proposicoes-negacao-condicoes-necessarias-e-suficientes",
            title: "proposições, negação, condições necessárias e suficientes",
          },
          {
            id: "matematica--fundamentos-e-linguagem-matematica--conteudo-raciocinio-logico-e-demonstracoes-elementares",
            title: "raciocínio lógico e demonstrações elementares",
          },
        ],
      },
      {
        id: "matematica--aritmetica-e-proporcionalidade",
        prerequisite: "matematica--fundamentos-e-linguagem-matematica",
        title: "Aritmética e proporcionalidade",
        text: "Operações; frações; decimais; divisibilidade; números primos; fatoração; MMC e MDC; razão e proporção; regra de três simples e composta; grandezas direta e inversamente proporcionais; escalas; porcentagens; estimativas; arredondamento; unidades e conversões.",
        level: 1,
        contents: [
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-operacoes",
            title: "Operações",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-fracoes",
            title: "frações",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-decimais",
            title: "decimais",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-divisibilidade",
            title: "divisibilidade",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-numeros-primos",
            title: "números primos",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-fatoracao",
            title: "fatoração",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-mmc-e-mdc",
            title: "MMC e MDC",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-razao-e-proporcao",
            title: "razão e proporção",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-regra-de-tres-simples-e-composta",
            title: "regra de três simples e composta",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-grandezas-direta-e-inversamente-proporcionais",
            title: "grandezas direta e inversamente proporcionais",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-escalas",
            title: "escalas",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-porcentagens",
            title: "porcentagens",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-estimativas",
            title: "estimativas",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-arredondamento",
            title: "arredondamento",
          },
          {
            id: "matematica--aritmetica-e-proporcionalidade--conteudo-unidades-e-conversoes",
            title: "unidades e conversões",
          },
        ],
      },
      {
        id: "matematica--algebra-e-equacoes",
        prerequisite: "matematica--aritmetica-e-proporcionalidade",
        title: "Álgebra e equações",
        text: "Expressões algébricas; produtos notáveis; fatoração; frações algébricas; potenciação e radiciação; equações e inequações de primeiro e segundo graus; sistemas; equações fracionárias, irracionais e modulares; discussão de soluções; parâmetros.",
        level: 2,
        contents: [
          {
            id: "matematica--algebra-e-equacoes--conteudo-expressoes-algebricas",
            title: "Expressões algébricas",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-produtos-notaveis",
            title: "produtos notáveis",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-fatoracao",
            title: "fatoração",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-fracoes-algebricas",
            title: "frações algébricas",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-potenciacao-e-radiciacao",
            title: "potenciação e radiciação",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-equacoes-e-inequacoes-de-primeiro-e-segundo-graus",
            title: "equações e inequações de primeiro e segundo graus",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-sistemas",
            title: "sistemas",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-equacoes-fracionarias-irracionais-e-modulares",
            title: "equações fracionárias, irracionais e modulares",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-discussao-de-solucoes",
            title: "discussão de soluções",
          },
          {
            id: "matematica--algebra-e-equacoes--conteudo-parametros",
            title: "parâmetros",
          },
        ],
      },
      {
        id: "matematica--funcoes",
        prerequisite: "matematica--algebra-e-equacoes",
        title: "Funções",
        text: "Domínio, contradomínio e imagem; zeros e sinais; crescimento e decrescimento; máximos e mínimos; paridade; injetividade, sobrejetividade e bijetividade; composição e inversa; translações, reflexões e escalas de gráficos; modelagem.",
        level: 2,
        contents: [
          {
            id: "matematica--funcoes--conteudo-dominio-contradominio-e-imagem",
            title: "Domínio, contradomínio e imagem",
          },
          {
            id: "matematica--funcoes--conteudo-zeros-e-sinais",
            title: "zeros e sinais",
          },
          {
            id: "matematica--funcoes--conteudo-crescimento-e-decrescimento",
            title: "crescimento e decrescimento",
          },
          {
            id: "matematica--funcoes--conteudo-maximos-e-minimos",
            title: "máximos e mínimos",
          },
          {
            id: "matematica--funcoes--conteudo-paridade",
            title: "paridade",
          },
          {
            id: "matematica--funcoes--conteudo-injetividade-sobrejetividade-e-bijetividade",
            title: "injetividade, sobrejetividade e bijetividade",
          },
          {
            id: "matematica--funcoes--conteudo-composicao-e-inversa",
            title: "composição e inversa",
          },
          {
            id: "matematica--funcoes--conteudo-translacoes-reflexoes-e-escalas-de-graficos",
            title: "translações, reflexões e escalas de gráficos",
          },
          {
            id: "matematica--funcoes--conteudo-modelagem",
            title: "modelagem",
          },
        ],
      },
      {
        id: "matematica--familias-de-funcoes",
        prerequisite: "matematica--funcoes",
        title: "Famílias de funções",
        text: "Funções afim, quadrática, modular, polinomial, racional, exponencial e logarítmica; propriedades dos logaritmos; equações e inequações exponenciais e logarítmicas; funções definidas por partes; funções potência e raiz.",
        level: 2,
        contents: [
          {
            id: "matematica--familias-de-funcoes--conteudo-funcoes-afim-quadratica-modular-polinomial-racional-exponencial-e-logaritmica",
            title:
              "Funções afim, quadrática, modular, polinomial, racional, exponencial e logarítmica",
          },
          {
            id: "matematica--familias-de-funcoes--conteudo-propriedades-dos-logaritmos",
            title: "propriedades dos logaritmos",
          },
          {
            id: "matematica--familias-de-funcoes--conteudo-equacoes-e-inequacoes-exponenciais-e-logaritmicas",
            title: "equações e inequações exponenciais e logarítmicas",
          },
          {
            id: "matematica--familias-de-funcoes--conteudo-funcoes-definidas-por-partes",
            title: "funções definidas por partes",
          },
          {
            id: "matematica--familias-de-funcoes--conteudo-funcoes-potencia-e-raiz",
            title: "funções potência e raiz",
          },
        ],
      },
      {
        id: "matematica--sequencias-e-matematica-financeira",
        prerequisite: "matematica--aritmetica-e-proporcionalidade",
        title: "Sequências e matemática financeira",
        text: "Sequências; padrões e recorrências; PA e PG; termo geral e somas; soma de PG infinita convergente; juros simples e compostos; descontos; aumentos sucessivos; inflação; equivalência de valores; financiamentos e amortização em problemas contextualizados.",
        level: 2,
        contents: [
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-sequencias",
            title: "Sequências",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-padroes-e-recorrencias",
            title: "padrões e recorrências",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-pa-e-pg",
            title: "PA e PG",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-termo-geral-e-somas",
            title: "termo geral e somas",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-soma-de-pg-infinita-convergente",
            title: "soma de PG infinita convergente",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-juros-simples-e-compostos",
            title: "juros simples e compostos",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-descontos",
            title: "descontos",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-aumentos-sucessivos",
            title: "aumentos sucessivos",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-inflacao",
            title: "inflação",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-equivalencia-de-valores",
            title: "equivalência de valores",
          },
          {
            id: "matematica--sequencias-e-matematica-financeira--conteudo-financiamentos-e-amortizacao-em-problemas-contextualizados",
            title: "financiamentos e amortização em problemas contextualizados",
          },
        ],
      },
      {
        id: "matematica--geometria-plana",
        prerequisite: "matematica--fundamentos-e-linguagem-matematica",
        title: "Geometria plana",
        text: "Pontos, retas e ângulos; paralelismo e perpendicularidade; triângulos; congruência e semelhança; pontos notáveis; Tales; Pitágoras; relações métricas; polígonos; quadriláteros; circunferência e círculo; tangências; arcos; ângulos inscritos; perímetros e áreas; ladrilhamentos; transformações e simetrias.",
        level: 2,
        contents: [
          {
            id: "matematica--geometria-plana--conteudo-pontos-retas-e-angulos",
            title: "Pontos, retas e ângulos",
          },
          {
            id: "matematica--geometria-plana--conteudo-paralelismo-e-perpendicularidade",
            title: "paralelismo e perpendicularidade",
          },
          {
            id: "matematica--geometria-plana--conteudo-triangulos",
            title: "triângulos",
          },
          {
            id: "matematica--geometria-plana--conteudo-congruencia-e-semelhanca",
            title: "congruência e semelhança",
          },
          {
            id: "matematica--geometria-plana--conteudo-pontos-notaveis",
            title: "pontos notáveis",
          },
          {
            id: "matematica--geometria-plana--conteudo-tales",
            title: "Tales",
          },
          {
            id: "matematica--geometria-plana--conteudo-pitagoras",
            title: "Pitágoras",
          },
          {
            id: "matematica--geometria-plana--conteudo-relacoes-metricas",
            title: "relações métricas",
          },
          {
            id: "matematica--geometria-plana--conteudo-poligonos",
            title: "polígonos",
          },
          {
            id: "matematica--geometria-plana--conteudo-quadrilateros",
            title: "quadriláteros",
          },
          {
            id: "matematica--geometria-plana--conteudo-circunferencia-e-circulo",
            title: "circunferência e círculo",
          },
          {
            id: "matematica--geometria-plana--conteudo-tangencias",
            title: "tangências",
          },
          {
            id: "matematica--geometria-plana--conteudo-arcos",
            title: "arcos",
          },
          {
            id: "matematica--geometria-plana--conteudo-angulos-inscritos",
            title: "ângulos inscritos",
          },
          {
            id: "matematica--geometria-plana--conteudo-perimetros-e-areas",
            title: "perímetros e áreas",
          },
          {
            id: "matematica--geometria-plana--conteudo-ladrilhamentos",
            title: "ladrilhamentos",
          },
          {
            id: "matematica--geometria-plana--conteudo-transformacoes-e-simetrias",
            title: "transformações e simetrias",
          },
        ],
      },
      {
        id: "matematica--trigonometria",
        prerequisite: "matematica--geometria-plana",
        title: "Trigonometria",
        text: "Seno, cosseno e tangente; relações no triângulo retângulo; leis dos senos e cossenos; graus e radianos; ciclo trigonométrico; identidades; soma, diferença e duplicação de arcos; equações e inequações; funções periódicas; amplitude, período e fase.",
        level: 3,
        contents: [
          {
            id: "matematica--trigonometria--conteudo-seno-cosseno-e-tangente",
            title: "Seno, cosseno e tangente",
          },
          {
            id: "matematica--trigonometria--conteudo-relacoes-no-triangulo-retangulo",
            title: "relações no triângulo retângulo",
          },
          {
            id: "matematica--trigonometria--conteudo-leis-dos-senos-e-cossenos",
            title: "leis dos senos e cossenos",
          },
          {
            id: "matematica--trigonometria--conteudo-graus-e-radianos",
            title: "graus e radianos",
          },
          {
            id: "matematica--trigonometria--conteudo-ciclo-trigonometrico",
            title: "ciclo trigonométrico",
          },
          {
            id: "matematica--trigonometria--conteudo-identidades",
            title: "identidades",
          },
          {
            id: "matematica--trigonometria--conteudo-soma-diferenca-e-duplicacao-de-arcos",
            title: "soma, diferença e duplicação de arcos",
          },
          {
            id: "matematica--trigonometria--conteudo-equacoes-e-inequacoes",
            title: "equações e inequações",
          },
          {
            id: "matematica--trigonometria--conteudo-funcoes-periodicas",
            title: "funções periódicas",
          },
          {
            id: "matematica--trigonometria--conteudo-amplitude-periodo-e-fase",
            title: "amplitude, período e fase",
          },
        ],
      },
      {
        id: "matematica--geometria-espacial",
        prerequisite: "matematica--geometria-plana",
        title: "Geometria espacial",
        text: "Posições relativas de retas e planos; projeções; distâncias e ângulos no espaço; poliedros e relação de Euler; prismas; pirâmides; cilindros; cones; esferas; troncos; planificações; seções; áreas e volumes; semelhança de sólidos; sólidos compostos e inscrição.",
        level: 3,
        contents: [
          {
            id: "matematica--geometria-espacial--conteudo-posicoes-relativas-de-retas-e-planos",
            title: "Posições relativas de retas e planos",
          },
          {
            id: "matematica--geometria-espacial--conteudo-projecoes",
            title: "projeções",
          },
          {
            id: "matematica--geometria-espacial--conteudo-distancias-e-angulos-no-espaco",
            title: "distâncias e ângulos no espaço",
          },
          {
            id: "matematica--geometria-espacial--conteudo-poliedros-e-relacao-de-euler",
            title: "poliedros e relação de Euler",
          },
          {
            id: "matematica--geometria-espacial--conteudo-prismas",
            title: "prismas",
          },
          {
            id: "matematica--geometria-espacial--conteudo-piramides",
            title: "pirâmides",
          },
          {
            id: "matematica--geometria-espacial--conteudo-cilindros",
            title: "cilindros",
          },
          {
            id: "matematica--geometria-espacial--conteudo-cones",
            title: "cones",
          },
          {
            id: "matematica--geometria-espacial--conteudo-esferas",
            title: "esferas",
          },
          {
            id: "matematica--geometria-espacial--conteudo-troncos",
            title: "troncos",
          },
          {
            id: "matematica--geometria-espacial--conteudo-planificacoes",
            title: "planificações",
          },
          {
            id: "matematica--geometria-espacial--conteudo-secoes",
            title: "seções",
          },
          {
            id: "matematica--geometria-espacial--conteudo-areas-e-volumes",
            title: "áreas e volumes",
          },
          {
            id: "matematica--geometria-espacial--conteudo-semelhanca-de-solidos",
            title: "semelhança de sólidos",
          },
          {
            id: "matematica--geometria-espacial--conteudo-solidos-compostos-e-inscricao",
            title: "sólidos compostos e inscrição",
          },
        ],
      },
      {
        id: "matematica--geometria-analitica",
        prerequisite: "matematica--algebra-e-equacoes",
        title: "Geometria analítica",
        text: "Plano cartesiano; distância; ponto médio e divisão de segmentos; alinhamento; reta e coeficiente angular; posições relativas; distância de ponto a reta; áreas em coordenadas; circunferências; tangências; parábola, elipse e hipérbole nos programas que as exigem.",
        level: 3,
        contents: [
          {
            id: "matematica--geometria-analitica--conteudo-plano-cartesiano",
            title: "Plano cartesiano",
          },
          {
            id: "matematica--geometria-analitica--conteudo-distancia",
            title: "distância",
          },
          {
            id: "matematica--geometria-analitica--conteudo-ponto-medio-e-divisao-de-segmentos",
            title: "ponto médio e divisão de segmentos",
          },
          {
            id: "matematica--geometria-analitica--conteudo-alinhamento",
            title: "alinhamento",
          },
          {
            id: "matematica--geometria-analitica--conteudo-reta-e-coeficiente-angular",
            title: "reta e coeficiente angular",
          },
          {
            id: "matematica--geometria-analitica--conteudo-posicoes-relativas",
            title: "posições relativas",
          },
          {
            id: "matematica--geometria-analitica--conteudo-distancia-de-ponto-a-reta",
            title: "distância de ponto a reta",
          },
          {
            id: "matematica--geometria-analitica--conteudo-areas-em-coordenadas",
            title: "áreas em coordenadas",
          },
          {
            id: "matematica--geometria-analitica--conteudo-circunferencias",
            title: "circunferências",
          },
          {
            id: "matematica--geometria-analitica--conteudo-tangencias",
            title: "tangências",
          },
          {
            id: "matematica--geometria-analitica--conteudo-parabola-elipse-e-hiperbole-nos-programas-que-as-exigem",
            title: "parábola, elipse e hipérbole nos programas que as exigem",
          },
        ],
      },
      {
        id: "matematica--combinatoria-e-probabilidade",
        prerequisite: "matematica--aritmetica-e-proporcionalidade",
        title: "Combinatória e probabilidade",
        text: "Princípios aditivo e multiplicativo; fatorial; permutações simples, com repetição e circulares; arranjos e combinações; binômio de Newton; triângulo de Pascal; espaço amostral; eventos; união e interseção; probabilidade condicional; independência; contagem por complemento; distribuição binomial.",
        level: 3,
        contents: [
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-principios-aditivo-e-multiplicativo",
            title: "Princípios aditivo e multiplicativo",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-fatorial",
            title: "fatorial",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-permutacoes-simples-com-repeticao-e-circulares",
            title: "permutações simples, com repetição e circulares",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-arranjos-e-combinacoes",
            title: "arranjos e combinações",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-binomio-de-newton",
            title: "binômio de Newton",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-triangulo-de-pascal",
            title: "triângulo de Pascal",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-espaco-amostral",
            title: "espaço amostral",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-eventos",
            title: "eventos",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-uniao-e-intersecao",
            title: "união e interseção",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-probabilidade-condicional",
            title: "probabilidade condicional",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-independencia",
            title: "independência",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-contagem-por-complemento",
            title: "contagem por complemento",
          },
          {
            id: "matematica--combinatoria-e-probabilidade--conteudo-distribuicao-binomial",
            title: "distribuição binomial",
          },
        ],
      },
      {
        id: "matematica--estatistica-e-leitura-de-dados",
        prerequisite: "matematica--aritmetica-e-proporcionalidade",
        title: "Estatística e leitura de dados",
        text: "População e amostra; variáveis; frequências; tabelas e gráficos; média simples e ponderada; mediana; moda; amplitude; variância e desvio padrão; quartis e percentis; interpretação de amostragem, correlação e vieses; gráficos enganosos.",
        level: 2,
        contents: [
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-populacao-e-amostra",
            title: "População e amostra",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-variaveis",
            title: "variáveis",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-frequencias",
            title: "frequências",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-tabelas-e-graficos",
            title: "tabelas e gráficos",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-media-simples-e-ponderada",
            title: "média simples e ponderada",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-mediana",
            title: "mediana",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-moda",
            title: "moda",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-amplitude",
            title: "amplitude",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-variancia-e-desvio-padrao",
            title: "variância e desvio padrão",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-quartis-e-percentis",
            title: "quartis e percentis",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-interpretacao-de-amostragem-correlacao-e-vieses",
            title: "interpretação de amostragem, correlação e vieses",
          },
          {
            id: "matematica--estatistica-e-leitura-de-dados--conteudo-graficos-enganosos",
            title: "gráficos enganosos",
          },
        ],
      },
      {
        id: "matematica--matrizes-sistemas-e-determinantes",
        prerequisite: "matematica--algebra-e-equacoes",
        title: "Matrizes, sistemas e determinantes",
        text: "Operações com matrizes; matriz inversa; determinantes e propriedades; sistemas lineares; escalonamento; classificação e discussão de sistemas; aplicações de matrizes em transformações e organização de dados.",
        level: 2,
        contents: [
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-operacoes-com-matrizes",
            title: "Operações com matrizes",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-matriz-inversa",
            title: "matriz inversa",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-determinantes-e-propriedades",
            title: "determinantes e propriedades",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-sistemas-lineares",
            title: "sistemas lineares",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-escalonamento",
            title: "escalonamento",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-classificacao-e-discussao-de-sistemas",
            title: "classificação e discussão de sistemas",
          },
          {
            id: "matematica--matrizes-sistemas-e-determinantes--conteudo-aplicacoes-de-matrizes-em-transformacoes-e-organizacao-de-dados",
            title: "aplicações de matrizes em transformações e organização de dados",
          },
        ],
      },
      {
        id: "matematica--polinomios-e-numeros-complexos",
        prerequisite: "matematica--algebra-e-equacoes",
        title: "Polinômios e números complexos",
        text: "Operações; divisão e teorema do resto; raízes; multiplicidade; fatoração; relações de Girard; raízes complexas; forma algébrica e trigonométrica; conjugado; módulo e argumento; potências e raízes de complexos; representação no plano.",
        level: 3,
        contents: [
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-operacoes",
            title: "Operações",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-divisao-e-teorema-do-resto",
            title: "divisão e teorema do resto",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-raizes",
            title: "raízes",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-multiplicidade",
            title: "multiplicidade",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-fatoracao",
            title: "fatoração",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-relacoes-de-girard",
            title: "relações de Girard",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-raizes-complexas",
            title: "raízes complexas",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-forma-algebrica-e-trigonometrica",
            title: "forma algébrica e trigonométrica",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-conjugado",
            title: "conjugado",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-modulo-e-argumento",
            title: "módulo e argumento",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-potencias-e-raizes-de-complexos",
            title: "potências e raízes de complexos",
          },
          {
            id: "matematica--polinomios-e-numeros-complexos--conteudo-representacao-no-plano",
            title: "representação no plano",
          },
        ],
      },
      {
        id: "matematica--aprofundamentos-seletivos",
        prerequisite: "matematica--familias-de-funcoes",
        title: "Aprofundamentos seletivos",
        text: "Para programas mais exigentes: desigualdades algébricas; indução; equações funcionais; divisibilidade e congruências; combinatória avançada; geometria de demonstração; polinômios e complexos em maior profundidade. Cálculo diferencial e integral não é um requisito geral do ensino médio ou dos vestibulares.",
        level: 3,
        contents: [
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-para-programas-mais-exigentes-desigualdades-algebricas",
            title: "Para programas mais exigentes: desigualdades algébricas",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-inducao",
            title: "indução",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-equacoes-funcionais",
            title: "equações funcionais",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-divisibilidade-e-congruencias",
            title: "divisibilidade e congruências",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-combinatoria-avancada",
            title: "combinatória avançada",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-geometria-de-demonstracao",
            title: "geometria de demonstração",
          },
          {
            id: "matematica--aprofundamentos-seletivos--conteudo-polinomios-e-complexos-em-maior-profundidade-calculo-diferencial-e-integral-nao-e-um-requisito-geral-do-ensino-medio-ou-dos-vestibulares",
            title:
              "polinômios e complexos em maior profundidade. Cálculo diferencial e integral não é um requisito geral do ensino médio ou dos vestibulares",
          },
        ],
      },
    ],
  },
  {
    id: "fisica",
    title: "Física",
    topics: [
      {
        id: "fisica--medidas-unidades-e-vetores",
        title: "Medidas, unidades e vetores",
        text: "Sistema Internacional; notação científica; ordem de grandeza; algarismos significativos; incertezas; análise dimensional; leitura de gráficos; escalares e vetores; soma, decomposição e produto escalar em aplicações elementares.",
        level: 1,
        contents: [
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-sistema-internacional",
            title: "Sistema Internacional",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-notacao-cientifica",
            title: "notação científica",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-ordem-de-grandeza",
            title: "ordem de grandeza",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-algarismos-significativos",
            title: "algarismos significativos",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-incertezas",
            title: "incertezas",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-analise-dimensional",
            title: "análise dimensional",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-leitura-de-graficos",
            title: "leitura de gráficos",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-escalares-e-vetores",
            title: "escalares e vetores",
          },
          {
            id: "fisica--medidas-unidades-e-vetores--conteudo-soma-decomposicao-e-produto-escalar-em-aplicacoes-elementares",
            title: "soma, decomposição e produto escalar em aplicações elementares",
          },
        ],
      },
      {
        id: "fisica--cinematica",
        prerequisite: "fisica--medidas-unidades-e-vetores",
        title: "Cinemática",
        text: "Referencial; posição; deslocamento; distância; velocidades média e instantânea; aceleração; movimentos uniforme e uniformemente variado; gráficos; queda livre; lançamentos vertical, horizontal e oblíquo; composição de movimentos; velocidade relativa; movimento circular.",
        level: 2,
        contents: [
          {
            id: "fisica--cinematica--conteudo-referencial",
            title: "Referencial",
          },
          {
            id: "fisica--cinematica--conteudo-posicao",
            title: "posição",
          },
          {
            id: "fisica--cinematica--conteudo-deslocamento",
            title: "deslocamento",
          },
          {
            id: "fisica--cinematica--conteudo-distancia",
            title: "distância",
          },
          {
            id: "fisica--cinematica--conteudo-velocidades-media-e-instantanea",
            title: "velocidades média e instantânea",
          },
          {
            id: "fisica--cinematica--conteudo-aceleracao",
            title: "aceleração",
          },
          {
            id: "fisica--cinematica--conteudo-movimentos-uniforme-e-uniformemente-variado",
            title: "movimentos uniforme e uniformemente variado",
          },
          {
            id: "fisica--cinematica--conteudo-graficos",
            title: "gráficos",
          },
          {
            id: "fisica--cinematica--conteudo-queda-livre",
            title: "queda livre",
          },
          {
            id: "fisica--cinematica--conteudo-lancamentos-vertical-horizontal-e-obliquo",
            title: "lançamentos vertical, horizontal e oblíquo",
          },
          {
            id: "fisica--cinematica--conteudo-composicao-de-movimentos",
            title: "composição de movimentos",
          },
          {
            id: "fisica--cinematica--conteudo-velocidade-relativa",
            title: "velocidade relativa",
          },
          {
            id: "fisica--cinematica--conteudo-movimento-circular",
            title: "movimento circular",
          },
        ],
      },
      {
        id: "fisica--dinamica",
        prerequisite: "fisica--cinematica",
        title: "Dinâmica",
        text: "Leis de Newton; peso; normal; tração; força elástica; atrito; planos inclinados; sistemas de corpos; elevadores; polias; força resultante centrípeta; curvas, lombadas e movimento circular vertical.",
        level: 3,
        contents: [
          {
            id: "fisica--dinamica--conteudo-leis-de-newton",
            title: "Leis de Newton",
          },
          {
            id: "fisica--dinamica--conteudo-peso",
            title: "peso",
          },
          {
            id: "fisica--dinamica--conteudo-normal",
            title: "normal",
          },
          {
            id: "fisica--dinamica--conteudo-tracao",
            title: "tração",
          },
          {
            id: "fisica--dinamica--conteudo-forca-elastica",
            title: "força elástica",
          },
          {
            id: "fisica--dinamica--conteudo-atrito",
            title: "atrito",
          },
          {
            id: "fisica--dinamica--conteudo-planos-inclinados",
            title: "planos inclinados",
          },
          {
            id: "fisica--dinamica--conteudo-sistemas-de-corpos",
            title: "sistemas de corpos",
          },
          {
            id: "fisica--dinamica--conteudo-elevadores",
            title: "elevadores",
          },
          {
            id: "fisica--dinamica--conteudo-polias",
            title: "polias",
          },
          {
            id: "fisica--dinamica--conteudo-forca-resultante-centripeta",
            title: "força resultante centrípeta",
          },
          {
            id: "fisica--dinamica--conteudo-curvas-lombadas-e-movimento-circular-vertical",
            title: "curvas, lombadas e movimento circular vertical",
          },
        ],
      },
      {
        id: "fisica--trabalho-energia-e-potencia",
        prerequisite: "fisica--dinamica",
        title: "Trabalho, energia e potência",
        text: "Trabalho de forças constantes e variáveis em gráficos; energia cinética; energias potenciais; conservação da energia; forças dissipativas; potência; rendimento; fontes de energia e conversões.",
        level: 2,
        contents: [
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-trabalho-de-forcas-constantes-e-variaveis-em-graficos",
            title: "Trabalho de forças constantes e variáveis em gráficos",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-energia-cinetica",
            title: "energia cinética",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-energias-potenciais",
            title: "energias potenciais",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-conservacao-da-energia",
            title: "conservação da energia",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-forcas-dissipativas",
            title: "forças dissipativas",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-potencia",
            title: "potência",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-rendimento",
            title: "rendimento",
          },
          {
            id: "fisica--trabalho-energia-e-potencia--conteudo-fontes-de-energia-e-conversoes",
            title: "fontes de energia e conversões",
          },
        ],
      },
      {
        id: "fisica--impulso-e-quantidade-de-movimento",
        prerequisite: "fisica--dinamica",
        title: "Impulso e quantidade de movimento",
        text: "Impulso; momento linear; conservação da quantidade de movimento; colisões elásticas e inelásticas; explosões; recuo; centro de massa; análise vetorial de interações.",
        level: 3,
        contents: [
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-impulso",
            title: "Impulso",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-momento-linear",
            title: "momento linear",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-conservacao-da-quantidade-de-movimento",
            title: "conservação da quantidade de movimento",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-colisoes-elasticas-e-inelasticas",
            title: "colisões elásticas e inelásticas",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-explosoes",
            title: "explosões",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-recuo",
            title: "recuo",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-centro-de-massa",
            title: "centro de massa",
          },
          {
            id: "fisica--impulso-e-quantidade-de-movimento--conteudo-analise-vetorial-de-interacoes",
            title: "análise vetorial de interações",
          },
        ],
      },
      {
        id: "fisica--estatica-e-gravitacao",
        prerequisite: "fisica--dinamica",
        title: "Estática e gravitação",
        text: "Equilíbrio de ponto material e corpo extenso; torque; alavancas; centro de gravidade; leis de Kepler; gravitação universal; campo gravitacional; órbitas; satélites; energia e velocidade de escape em programas mais aprofundados.",
        level: 3,
        contents: [
          {
            id: "fisica--estatica-e-gravitacao--conteudo-equilibrio-de-ponto-material-e-corpo-extenso",
            title: "Equilíbrio de ponto material e corpo extenso",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-torque",
            title: "torque",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-alavancas",
            title: "alavancas",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-centro-de-gravidade",
            title: "centro de gravidade",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-leis-de-kepler",
            title: "leis de Kepler",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-gravitacao-universal",
            title: "gravitação universal",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-campo-gravitacional",
            title: "campo gravitacional",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-orbitas",
            title: "órbitas",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-satelites",
            title: "satélites",
          },
          {
            id: "fisica--estatica-e-gravitacao--conteudo-energia-e-velocidade-de-escape-em-programas-mais-aprofundados",
            title: "energia e velocidade de escape em programas mais aprofundados",
          },
        ],
      },
      {
        id: "fisica--hidrostatica-e-fluidos",
        prerequisite: "fisica--dinamica",
        title: "Hidrostática e fluidos",
        text: "Massa específica e densidade; pressão; pressão atmosférica; Stevin; Pascal; vasos comunicantes; manômetros; Arquimedes; empuxo e flutuação; vazão e continuidade; Bernoulli em programas específicos.",
        level: 2,
        contents: [
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-massa-especifica-e-densidade",
            title: "Massa específica e densidade",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-pressao",
            title: "pressão",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-pressao-atmosferica",
            title: "pressão atmosférica",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-stevin",
            title: "Stevin",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-pascal",
            title: "Pascal",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-vasos-comunicantes",
            title: "vasos comunicantes",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-manometros",
            title: "manômetros",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-arquimedes",
            title: "Arquimedes",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-empuxo-e-flutuacao",
            title: "empuxo e flutuação",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-vazao-e-continuidade",
            title: "vazão e continuidade",
          },
          {
            id: "fisica--hidrostatica-e-fluidos--conteudo-bernoulli-em-programas-especificos",
            title: "Bernoulli em programas específicos",
          },
        ],
      },
      {
        id: "fisica--termologia-e-calorimetria",
        prerequisite: "fisica--medidas-unidades-e-vetores",
        title: "Termologia e calorimetria",
        text: "Temperatura e equilíbrio térmico; escalas; dilatação; calor sensível e latente; capacidade térmica e calor específico; mudanças de estado; diagramas de fase; trocas de calor; condução, convecção e radiação; isolamento térmico.",
        level: 2,
        contents: [
          {
            id: "fisica--termologia-e-calorimetria--conteudo-temperatura-e-equilibrio-termico",
            title: "Temperatura e equilíbrio térmico",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-escalas",
            title: "escalas",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-dilatacao",
            title: "dilatação",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-calor-sensivel-e-latente",
            title: "calor sensível e latente",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-capacidade-termica-e-calor-especifico",
            title: "capacidade térmica e calor específico",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-mudancas-de-estado",
            title: "mudanças de estado",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-diagramas-de-fase",
            title: "diagramas de fase",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-trocas-de-calor",
            title: "trocas de calor",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-conducao-conveccao-e-radiacao",
            title: "condução, convecção e radiação",
          },
          {
            id: "fisica--termologia-e-calorimetria--conteudo-isolamento-termico",
            title: "isolamento térmico",
          },
        ],
      },
      {
        id: "fisica--gases-e-termodinamica",
        prerequisite: "fisica--termologia-e-calorimetria",
        title: "Gases e termodinâmica",
        text: "Gás ideal; transformações isotérmica, isobárica, isovolumétrica e adiabática; teoria cinética; energia interna; trabalho em diagramas; leis da termodinâmica; máquinas térmicas; refrigeradores; ciclos; rendimento e entropia em abordagem introdutória.",
        level: 3,
        contents: [
          {
            id: "fisica--gases-e-termodinamica--conteudo-gas-ideal",
            title: "Gás ideal",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-transformacoes-isotermica-isobarica-isovolumetrica-e-adiabatica",
            title: "transformações isotérmica, isobárica, isovolumétrica e adiabática",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-teoria-cinetica",
            title: "teoria cinética",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-energia-interna",
            title: "energia interna",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-trabalho-em-diagramas",
            title: "trabalho em diagramas",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-leis-da-termodinamica",
            title: "leis da termodinâmica",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-maquinas-termicas",
            title: "máquinas térmicas",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-refrigeradores",
            title: "refrigeradores",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-ciclos",
            title: "ciclos",
          },
          {
            id: "fisica--gases-e-termodinamica--conteudo-rendimento-e-entropia-em-abordagem-introdutoria",
            title: "rendimento e entropia em abordagem introdutória",
          },
        ],
      },
      {
        id: "fisica--oscilacoes-ondas-e-acustica",
        prerequisite: "fisica--cinematica",
        title: "Oscilações, ondas e acústica",
        text: "Movimento harmônico simples; molas e pêndulos; período e frequência; ondas mecânicas e eletromagnéticas; velocidade, comprimento e amplitude; reflexão, refração, difração, interferência e polarização; ondas estacionárias; cordas e tubos; ressonância; batimentos; Doppler; intensidade e decibéis.",
        level: 3,
        contents: [
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-movimento-harmonico-simples",
            title: "Movimento harmônico simples",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-molas-e-pendulos",
            title: "molas e pêndulos",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-periodo-e-frequencia",
            title: "período e frequência",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-ondas-mecanicas-e-eletromagneticas",
            title: "ondas mecânicas e eletromagnéticas",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-velocidade-comprimento-e-amplitude",
            title: "velocidade, comprimento e amplitude",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-reflexao-refracao-difracao-interferencia-e-polarizacao",
            title: "reflexão, refração, difração, interferência e polarização",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-ondas-estacionarias",
            title: "ondas estacionárias",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-cordas-e-tubos",
            title: "cordas e tubos",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-ressonancia",
            title: "ressonância",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-batimentos",
            title: "batimentos",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-doppler",
            title: "Doppler",
          },
          {
            id: "fisica--oscilacoes-ondas-e-acustica--conteudo-intensidade-e-decibeis",
            title: "intensidade e decibéis",
          },
        ],
      },
      {
        id: "fisica--optica-geometrica",
        prerequisite: "fisica--medidas-unidades-e-vetores",
        title: "Óptica geométrica",
        text: "Propagação da luz; sombras; eclipses; câmara escura; reflexão; espelhos planos e esféricos; refração; Snell; reflexão total; prismas; dispersão; lentes; formação de imagens; instrumentos ópticos; olho humano e defeitos da visão.",
        level: 2,
        contents: [
          {
            id: "fisica--optica-geometrica--conteudo-propagacao-da-luz",
            title: "Propagação da luz",
          },
          {
            id: "fisica--optica-geometrica--conteudo-sombras",
            title: "sombras",
          },
          {
            id: "fisica--optica-geometrica--conteudo-eclipses",
            title: "eclipses",
          },
          {
            id: "fisica--optica-geometrica--conteudo-camara-escura",
            title: "câmara escura",
          },
          {
            id: "fisica--optica-geometrica--conteudo-reflexao",
            title: "reflexão",
          },
          {
            id: "fisica--optica-geometrica--conteudo-espelhos-planos-e-esfericos",
            title: "espelhos planos e esféricos",
          },
          {
            id: "fisica--optica-geometrica--conteudo-refracao",
            title: "refração",
          },
          {
            id: "fisica--optica-geometrica--conteudo-snell",
            title: "Snell",
          },
          {
            id: "fisica--optica-geometrica--conteudo-reflexao-total",
            title: "reflexão total",
          },
          {
            id: "fisica--optica-geometrica--conteudo-prismas",
            title: "prismas",
          },
          {
            id: "fisica--optica-geometrica--conteudo-dispersao",
            title: "dispersão",
          },
          {
            id: "fisica--optica-geometrica--conteudo-lentes",
            title: "lentes",
          },
          {
            id: "fisica--optica-geometrica--conteudo-formacao-de-imagens",
            title: "formação de imagens",
          },
          {
            id: "fisica--optica-geometrica--conteudo-instrumentos-opticos",
            title: "instrumentos ópticos",
          },
          {
            id: "fisica--optica-geometrica--conteudo-olho-humano-e-defeitos-da-visao",
            title: "olho humano e defeitos da visão",
          },
        ],
      },
      {
        id: "fisica--eletrostatica",
        prerequisite: "fisica--medidas-unidades-e-vetores",
        title: "Eletrostática",
        text: "Carga elétrica; eletrização; condutores e isolantes; lei de Coulomb; campo e potencial; trabalho e energia potencial elétrica; linhas de campo; equilíbrio eletrostático; blindagem; capacitores e associações.",
        level: 3,
        contents: [
          {
            id: "fisica--eletrostatica--conteudo-carga-eletrica",
            title: "Carga elétrica",
          },
          {
            id: "fisica--eletrostatica--conteudo-eletrizacao",
            title: "eletrização",
          },
          {
            id: "fisica--eletrostatica--conteudo-condutores-e-isolantes",
            title: "condutores e isolantes",
          },
          {
            id: "fisica--eletrostatica--conteudo-lei-de-coulomb",
            title: "lei de Coulomb",
          },
          {
            id: "fisica--eletrostatica--conteudo-campo-e-potencial",
            title: "campo e potencial",
          },
          {
            id: "fisica--eletrostatica--conteudo-trabalho-e-energia-potencial-eletrica",
            title: "trabalho e energia potencial elétrica",
          },
          {
            id: "fisica--eletrostatica--conteudo-linhas-de-campo",
            title: "linhas de campo",
          },
          {
            id: "fisica--eletrostatica--conteudo-equilibrio-eletrostatico",
            title: "equilíbrio eletrostático",
          },
          {
            id: "fisica--eletrostatica--conteudo-blindagem",
            title: "blindagem",
          },
          {
            id: "fisica--eletrostatica--conteudo-capacitores-e-associacoes",
            title: "capacitores e associações",
          },
        ],
      },
      {
        id: "fisica--eletrodinamica",
        prerequisite: "fisica--eletrostatica",
        title: "Eletrodinâmica",
        text: "Corrente; tensão; resistência; leis de Ohm; resistividade; associações; circuitos; leis de Kirchhoff; geradores e receptores; instrumentos de medida; efeito Joule; potência e consumo; instalações domésticas; fusíveis, disjuntores e segurança.",
        level: 2,
        contents: [
          {
            id: "fisica--eletrodinamica--conteudo-corrente",
            title: "Corrente",
          },
          {
            id: "fisica--eletrodinamica--conteudo-tensao",
            title: "tensão",
          },
          {
            id: "fisica--eletrodinamica--conteudo-resistencia",
            title: "resistência",
          },
          {
            id: "fisica--eletrodinamica--conteudo-leis-de-ohm",
            title: "leis de Ohm",
          },
          {
            id: "fisica--eletrodinamica--conteudo-resistividade",
            title: "resistividade",
          },
          {
            id: "fisica--eletrodinamica--conteudo-associacoes",
            title: "associações",
          },
          {
            id: "fisica--eletrodinamica--conteudo-circuitos",
            title: "circuitos",
          },
          {
            id: "fisica--eletrodinamica--conteudo-leis-de-kirchhoff",
            title: "leis de Kirchhoff",
          },
          {
            id: "fisica--eletrodinamica--conteudo-geradores-e-receptores",
            title: "geradores e receptores",
          },
          {
            id: "fisica--eletrodinamica--conteudo-instrumentos-de-medida",
            title: "instrumentos de medida",
          },
          {
            id: "fisica--eletrodinamica--conteudo-efeito-joule",
            title: "efeito Joule",
          },
          {
            id: "fisica--eletrodinamica--conteudo-potencia-e-consumo",
            title: "potência e consumo",
          },
          {
            id: "fisica--eletrodinamica--conteudo-instalacoes-domesticas",
            title: "instalações domésticas",
          },
          {
            id: "fisica--eletrodinamica--conteudo-fusiveis-disjuntores-e-seguranca",
            title: "fusíveis, disjuntores e segurança",
          },
        ],
      },
      {
        id: "fisica--magnetismo-e-inducao",
        prerequisite: "fisica--eletrodinamica",
        title: "Magnetismo e indução",
        text: "Ímãs; campo terrestre; campos de fios, espiras e solenoides; força sobre cargas e correntes; movimento de partículas; torque em espiras; fluxo; Faraday e Lenz; indução; motores, geradores e transformadores; corrente alternada introdutória.",
        level: 3,
        contents: [
          {
            id: "fisica--magnetismo-e-inducao--conteudo-imas",
            title: "Ímãs",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-campo-terrestre",
            title: "campo terrestre",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-campos-de-fios-espiras-e-solenoides",
            title: "campos de fios, espiras e solenoides",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-forca-sobre-cargas-e-correntes",
            title: "força sobre cargas e correntes",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-movimento-de-particulas",
            title: "movimento de partículas",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-torque-em-espiras",
            title: "torque em espiras",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-fluxo",
            title: "fluxo",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-faraday-e-lenz",
            title: "Faraday e Lenz",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-inducao",
            title: "indução",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-motores-geradores-e-transformadores",
            title: "motores, geradores e transformadores",
          },
          {
            id: "fisica--magnetismo-e-inducao--conteudo-corrente-alternada-introdutoria",
            title: "corrente alternada introdutória",
          },
        ],
      },
      {
        id: "fisica--fisica-moderna-e-aplicacoes",
        prerequisite: "fisica--oscilacoes-ondas-e-acustica",
        title: "Física moderna e aplicações",
        text: "Fótons; Planck; efeito fotoelétrico; dualidade onda-partícula; modelos atômicos; espectros; radioatividade; emissões alfa, beta e gama; meia-vida; fissão e fusão; energia nuclear; relatividade restrita introdutória; radiações médicas; semicondutores e tecnologias de comunicação.",
        level: 2,
        contents: [
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-fotons",
            title: "Fótons",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-planck",
            title: "Planck",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-efeito-fotoeletrico",
            title: "efeito fotoelétrico",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-dualidade-onda-particula",
            title: "dualidade onda-partícula",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-modelos-atomicos",
            title: "modelos atômicos",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-espectros",
            title: "espectros",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-radioatividade",
            title: "radioatividade",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-emissoes-alfa-beta-e-gama",
            title: "emissões alfa, beta e gama",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-meia-vida",
            title: "meia-vida",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-fissao-e-fusao",
            title: "fissão e fusão",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-energia-nuclear",
            title: "energia nuclear",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-relatividade-restrita-introdutoria",
            title: "relatividade restrita introdutória",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-radiacoes-medicas",
            title: "radiações médicas",
          },
          {
            id: "fisica--fisica-moderna-e-aplicacoes--conteudo-semicondutores-e-tecnologias-de-comunicacao",
            title: "semicondutores e tecnologias de comunicação",
          },
        ],
      },
    ],
  },
  {
    id: "quimica",
    title: "Química",
    topics: [
      {
        id: "quimica--materia-propriedades-e-separacao",
        title: "Matéria, propriedades e separação",
        text: "Substâncias e misturas; fases; sistemas homogêneos e heterogêneos; propriedades físicas e químicas; densidade; estados físicos; mudanças de estado; curvas de aquecimento; separação de misturas; tratamento de água; destilação e cromatografia.",
        level: 1,
        contents: [
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-substancias-e-misturas",
            title: "Substâncias e misturas",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-fases",
            title: "fases",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-sistemas-homogeneos-e-heterogeneos",
            title: "sistemas homogêneos e heterogêneos",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-propriedades-fisicas-e-quimicas",
            title: "propriedades físicas e químicas",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-densidade",
            title: "densidade",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-estados-fisicos",
            title: "estados físicos",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-mudancas-de-estado",
            title: "mudanças de estado",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-curvas-de-aquecimento",
            title: "curvas de aquecimento",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-separacao-de-misturas",
            title: "separação de misturas",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-tratamento-de-agua",
            title: "tratamento de água",
          },
          {
            id: "quimica--materia-propriedades-e-separacao--conteudo-destilacao-e-cromatografia",
            title: "destilação e cromatografia",
          },
        ],
      },
      {
        id: "quimica--estrutura-atomica-e-periodicidade",
        prerequisite: "quimica--materia-propriedades-e-separacao",
        title: "Estrutura atômica e periodicidade",
        text: "Modelos atômicos; prótons, nêutrons e elétrons; íons; isótopos, isóbaros e isótonos; distribuição eletrônica; níveis e subníveis; tabela periódica; raio, energia de ionização, afinidade eletrônica e eletronegatividade.",
        level: 2,
        contents: [
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-modelos-atomicos",
            title: "Modelos atômicos",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-protons-neutrons-e-eletrons",
            title: "prótons, nêutrons e elétrons",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-ions",
            title: "íons",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-isotopos-isobaros-e-isotonos",
            title: "isótopos, isóbaros e isótonos",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-distribuicao-eletronica",
            title: "distribuição eletrônica",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-niveis-e-subniveis",
            title: "níveis e subníveis",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-tabela-periodica",
            title: "tabela periódica",
          },
          {
            id: "quimica--estrutura-atomica-e-periodicidade--conteudo-raio-energia-de-ionizacao-afinidade-eletronica-e-eletronegatividade",
            title: "raio, energia de ionização, afinidade eletrônica e eletronegatividade",
          },
        ],
      },
      {
        id: "quimica--ligacoes-e-interacoes",
        prerequisite: "quimica--estrutura-atomica-e-periodicidade",
        title: "Ligações e interações",
        text: "Ligações iônica, covalente e metálica; estruturas de Lewis; regra do octeto e exceções; geometria molecular; polaridade; forças intermoleculares; ligações de hidrogênio; relação entre estrutura, solubilidade e temperaturas de fusão e ebulição.",
        level: 2,
        contents: [
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-ligacoes-ionica-covalente-e-metalica",
            title: "Ligações iônica, covalente e metálica",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-estruturas-de-lewis",
            title: "estruturas de Lewis",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-regra-do-octeto-e-excecoes",
            title: "regra do octeto e exceções",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-geometria-molecular",
            title: "geometria molecular",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-polaridade",
            title: "polaridade",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-forcas-intermoleculares",
            title: "forças intermoleculares",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-ligacoes-de-hidrogenio",
            title: "ligações de hidrogênio",
          },
          {
            id: "quimica--ligacoes-e-interacoes--conteudo-relacao-entre-estrutura-solubilidade-e-temperaturas-de-fusao-e-ebulicao",
            title: "relação entre estrutura, solubilidade e temperaturas de fusão e ebulição",
          },
        ],
      },
      {
        id: "quimica--funcoes-e-reacoes-inorganicas",
        prerequisite: "quimica--ligacoes-e-interacoes",
        title: "Funções e reações inorgânicas",
        text: "Ácidos, bases, sais e óxidos; identificação e nomenclatura; propriedades; neutralização; precipitação; síntese; decomposição; simples e dupla troca; combustão; balanceamento; equações iônicas; número de oxidação e reações redox.",
        level: 2,
        contents: [
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-acidos-bases-sais-e-oxidos",
            title: "Ácidos, bases, sais e óxidos",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-identificacao-e-nomenclatura",
            title: "identificação e nomenclatura",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-propriedades",
            title: "propriedades",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-neutralizacao",
            title: "neutralização",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-precipitacao",
            title: "precipitação",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-sintese",
            title: "síntese",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-decomposicao",
            title: "decomposição",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-simples-e-dupla-troca",
            title: "simples e dupla troca",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-combustao",
            title: "combustão",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-balanceamento",
            title: "balanceamento",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-equacoes-ionicas",
            title: "equações iônicas",
          },
          {
            id: "quimica--funcoes-e-reacoes-inorganicas--conteudo-numero-de-oxidacao-e-reacoes-redox",
            title: "número de oxidação e reações redox",
          },
        ],
      },
      {
        id: "quimica--quantificacao-e-estequiometria",
        prerequisite: "quimica--funcoes-e-reacoes-inorganicas",
        title: "Quantificação e estequiometria",
        text: "Massas atômica e molecular; mol; constante de Avogadro; massa molar; fórmulas percentual, mínima e molecular; leis ponderais; relações massa, mol e volume; reagente limitante; excesso; pureza; rendimento; misturas e reações sucessivas.",
        level: 3,
        contents: [
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-massas-atomica-e-molecular",
            title: "Massas atômica e molecular",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-mol",
            title: "mol",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-constante-de-avogadro",
            title: "constante de Avogadro",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-massa-molar",
            title: "massa molar",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-formulas-percentual-minima-e-molecular",
            title: "fórmulas percentual, mínima e molecular",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-leis-ponderais",
            title: "leis ponderais",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-relacoes-massa-mol-e-volume",
            title: "relações massa, mol e volume",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-reagente-limitante",
            title: "reagente limitante",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-excesso",
            title: "excesso",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-pureza",
            title: "pureza",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-rendimento",
            title: "rendimento",
          },
          {
            id: "quimica--quantificacao-e-estequiometria--conteudo-misturas-e-reacoes-sucessivas",
            title: "misturas e reações sucessivas",
          },
        ],
      },
      {
        id: "quimica--gases",
        prerequisite: "quimica--quantificacao-e-estequiometria",
        title: "Gases",
        text: "Pressão, volume e temperatura; leis dos gases; equação de estado; misturas; pressões parciais; volume molar; densidade gasosa; transformações e aplicações em reações químicas.",
        level: 2,
        contents: [
          {
            id: "quimica--gases--conteudo-pressao-volume-e-temperatura",
            title: "Pressão, volume e temperatura",
          },
          {
            id: "quimica--gases--conteudo-leis-dos-gases",
            title: "leis dos gases",
          },
          {
            id: "quimica--gases--conteudo-equacao-de-estado",
            title: "equação de estado",
          },
          {
            id: "quimica--gases--conteudo-misturas",
            title: "misturas",
          },
          {
            id: "quimica--gases--conteudo-pressoes-parciais",
            title: "pressões parciais",
          },
          {
            id: "quimica--gases--conteudo-volume-molar",
            title: "volume molar",
          },
          {
            id: "quimica--gases--conteudo-densidade-gasosa",
            title: "densidade gasosa",
          },
          {
            id: "quimica--gases--conteudo-transformacoes-e-aplicacoes-em-reacoes-quimicas",
            title: "transformações e aplicações em reações químicas",
          },
        ],
      },
      {
        id: "quimica--solucoes-e-propriedades-coligativas",
        prerequisite: "quimica--quantificacao-e-estequiometria",
        title: "Soluções e propriedades coligativas",
        text: "Solubilidade e curvas; concentrações comum, molar e percentual; título; ppm; diluição; mistura de soluções; titulação; eletrólitos; pressão de vapor; tonoscopia, ebulioscopia, crioscopia; osmose e pressão osmótica.",
        level: 2,
        contents: [
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-solubilidade-e-curvas",
            title: "Solubilidade e curvas",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-concentracoes-comum-molar-e-percentual",
            title: "concentrações comum, molar e percentual",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-titulo",
            title: "título",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-ppm",
            title: "ppm",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-diluicao",
            title: "diluição",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-mistura-de-solucoes",
            title: "mistura de soluções",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-titulacao",
            title: "titulação",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-eletrolitos",
            title: "eletrólitos",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-pressao-de-vapor",
            title: "pressão de vapor",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-tonoscopia-ebulioscopia-crioscopia",
            title: "tonoscopia, ebulioscopia, crioscopia",
          },
          {
            id: "quimica--solucoes-e-propriedades-coligativas--conteudo-osmose-e-pressao-osmotica",
            title: "osmose e pressão osmótica",
          },
        ],
      },
      {
        id: "quimica--termoquimica",
        prerequisite: "quimica--quantificacao-e-estequiometria",
        title: "Termoquímica",
        text: "Entalpia; processos exotérmicos e endotérmicos; equações termoquímicas; entalpias de formação e combustão; lei de Hess; energia de ligação; energia dos combustíveis; relação entre energia e quantidade de matéria.",
        level: 2,
        contents: [
          {
            id: "quimica--termoquimica--conteudo-entalpia",
            title: "Entalpia",
          },
          {
            id: "quimica--termoquimica--conteudo-processos-exotermicos-e-endotermicos",
            title: "processos exotérmicos e endotérmicos",
          },
          {
            id: "quimica--termoquimica--conteudo-equacoes-termoquimicas",
            title: "equações termoquímicas",
          },
          {
            id: "quimica--termoquimica--conteudo-entalpias-de-formacao-e-combustao",
            title: "entalpias de formação e combustão",
          },
          {
            id: "quimica--termoquimica--conteudo-lei-de-hess",
            title: "lei de Hess",
          },
          {
            id: "quimica--termoquimica--conteudo-energia-de-ligacao",
            title: "energia de ligação",
          },
          {
            id: "quimica--termoquimica--conteudo-energia-dos-combustiveis",
            title: "energia dos combustíveis",
          },
          {
            id: "quimica--termoquimica--conteudo-relacao-entre-energia-e-quantidade-de-materia",
            title: "relação entre energia e quantidade de matéria",
          },
        ],
      },
      {
        id: "quimica--cinetica-quimica",
        prerequisite: "quimica--funcoes-e-reacoes-inorganicas",
        title: "Cinética química",
        text: "Velocidade das reações; concentração e tempo; teoria das colisões; energia de ativação; temperatura; superfície; pressão; catalisadores; diagramas de energia; leis de velocidade e ordens de reação nos programas que exigem abordagem quantitativa.",
        level: 2,
        contents: [
          {
            id: "quimica--cinetica-quimica--conteudo-velocidade-das-reacoes",
            title: "Velocidade das reações",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-concentracao-e-tempo",
            title: "concentração e tempo",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-teoria-das-colisoes",
            title: "teoria das colisões",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-energia-de-ativacao",
            title: "energia de ativação",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-temperatura",
            title: "temperatura",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-superficie",
            title: "superfície",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-pressao",
            title: "pressão",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-catalisadores",
            title: "catalisadores",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-diagramas-de-energia",
            title: "diagramas de energia",
          },
          {
            id: "quimica--cinetica-quimica--conteudo-leis-de-velocidade-e-ordens-de-reacao-nos-programas-que-exigem-abordagem-quantitativa",
            title:
              "leis de velocidade e ordens de reação nos programas que exigem abordagem quantitativa",
          },
        ],
      },
      {
        id: "quimica--equilibrio-quimico",
        prerequisite: "quimica--cinetica-quimica",
        title: "Equilíbrio químico",
        text: "Equilíbrio dinâmico; constantes Kc e Kp; quociente de reação; deslocamentos e Le Chatelier; equilíbrios homogêneos e heterogêneos; dissociação e ionização; solubilidade e Kps; precipitação seletiva.",
        level: 3,
        contents: [
          {
            id: "quimica--equilibrio-quimico--conteudo-equilibrio-dinamico",
            title: "Equilíbrio dinâmico",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-constantes-kc-e-kp",
            title: "constantes Kc e Kp",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-quociente-de-reacao",
            title: "quociente de reação",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-deslocamentos-e-le-chatelier",
            title: "deslocamentos e Le Chatelier",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-equilibrios-homogeneos-e-heterogeneos",
            title: "equilíbrios homogêneos e heterogêneos",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-dissociacao-e-ionizacao",
            title: "dissociação e ionização",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-solubilidade-e-kps",
            title: "solubilidade e Kps",
          },
          {
            id: "quimica--equilibrio-quimico--conteudo-precipitacao-seletiva",
            title: "precipitação seletiva",
          },
        ],
      },
      {
        id: "quimica--equilibrio-acido-base",
        prerequisite: "quimica--equilibrio-quimico",
        title: "Equilíbrio ácido-base",
        text: "Teorias ácido-base; força dos ácidos e bases; Ka e Kb; produto iônico da água; pH e pOH; hidrólise de sais; soluções tampão; titulação e indicadores; efeitos de diluição e mistura.",
        level: 3,
        contents: [
          {
            id: "quimica--equilibrio-acido-base--conteudo-teorias-acido-base",
            title: "Teorias ácido-base",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-forca-dos-acidos-e-bases",
            title: "força dos ácidos e bases",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-ka-e-kb",
            title: "Ka e Kb",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-produto-ionico-da-agua",
            title: "produto iônico da água",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-ph-e-poh",
            title: "pH e pOH",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-hidrolise-de-sais",
            title: "hidrólise de sais",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-solucoes-tampao",
            title: "soluções tampão",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-titulacao-e-indicadores",
            title: "titulação e indicadores",
          },
          {
            id: "quimica--equilibrio-acido-base--conteudo-efeitos-de-diluicao-e-mistura",
            title: "efeitos de diluição e mistura",
          },
        ],
      },
      {
        id: "quimica--eletroquimica-e-quimica-nuclear",
        prerequisite: "quimica--funcoes-e-reacoes-inorganicas",
        title: "Eletroquímica e química nuclear",
        text: "Pilhas; ânodo e cátodo; potenciais; espontaneidade; corrosão e proteção; eletrólise ígnea e aquosa; leis de Faraday; baterias; radioatividade; meia-vida; transmutação; fissão e fusão; aplicações e resíduos nucleares.",
        level: 3,
        contents: [
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-pilhas",
            title: "Pilhas",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-anodo-e-catodo",
            title: "ânodo e cátodo",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-potenciais",
            title: "potenciais",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-espontaneidade",
            title: "espontaneidade",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-corrosao-e-protecao",
            title: "corrosão e proteção",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-eletrolise-ignea-e-aquosa",
            title: "eletrólise ígnea e aquosa",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-leis-de-faraday",
            title: "leis de Faraday",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-baterias",
            title: "baterias",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-radioatividade",
            title: "radioatividade",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-meia-vida",
            title: "meia-vida",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-transmutacao",
            title: "transmutação",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-fissao-e-fusao",
            title: "fissão e fusão",
          },
          {
            id: "quimica--eletroquimica-e-quimica-nuclear--conteudo-aplicacoes-e-residuos-nucleares",
            title: "aplicações e resíduos nucleares",
          },
        ],
      },
      {
        id: "quimica--fundamentos-de-quimica-organica",
        prerequisite: "quimica--ligacoes-e-interacoes",
        title: "Fundamentos de química orgânica",
        text: "Carbono; hibridização em abordagem escolar; cadeias; representações estruturais; nomenclatura; hidrocarbonetos; funções oxigenadas, nitrogenadas, sulfuradas e halogenadas; propriedades físicas; acidez e basicidade orgânicas.",
        level: 2,
        contents: [
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-carbono",
            title: "Carbono",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-hibridizacao-em-abordagem-escolar",
            title: "hibridização em abordagem escolar",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-cadeias",
            title: "cadeias",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-representacoes-estruturais",
            title: "representações estruturais",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-nomenclatura",
            title: "nomenclatura",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-hidrocarbonetos",
            title: "hidrocarbonetos",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-funcoes-oxigenadas-nitrogenadas-sulfuradas-e-halogenadas",
            title: "funções oxigenadas, nitrogenadas, sulfuradas e halogenadas",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-propriedades-fisicas",
            title: "propriedades físicas",
          },
          {
            id: "quimica--fundamentos-de-quimica-organica--conteudo-acidez-e-basicidade-organicas",
            title: "acidez e basicidade orgânicas",
          },
        ],
      },
      {
        id: "quimica--isomeria-e-reacoes-organicas",
        prerequisite: "quimica--fundamentos-de-quimica-organica",
        title: "Isomeria e reações orgânicas",
        text: "Isomeria constitucional; tautomeria; isomeria geométrica e óptica; quiralidade; adição; substituição; eliminação; oxidação e redução; esterificação; hidrólise; saponificação; combustão; polimerização.",
        level: 3,
        contents: [
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-isomeria-constitucional",
            title: "Isomeria constitucional",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-tautomeria",
            title: "tautomeria",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-isomeria-geometrica-e-optica",
            title: "isomeria geométrica e óptica",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-quiralidade",
            title: "quiralidade",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-adicao",
            title: "adição",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-substituicao",
            title: "substituição",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-eliminacao",
            title: "eliminação",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-oxidacao-e-reducao",
            title: "oxidação e redução",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-esterificacao",
            title: "esterificação",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-hidrolise",
            title: "hidrólise",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-saponificacao",
            title: "saponificação",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-combustao",
            title: "combustão",
          },
          {
            id: "quimica--isomeria-e-reacoes-organicas--conteudo-polimerizacao",
            title: "polimerização",
          },
        ],
      },
      {
        id: "quimica--biomoleculas-materiais-e-ambiente",
        prerequisite: "quimica--fundamentos-de-quimica-organica",
        title: "Biomoléculas, materiais e ambiente",
        text: "Carboidratos; lipídios; proteínas; aminoácidos; enzimas; ácidos nucleicos; sabões e detergentes; polímeros; petróleo e refino; biocombustíveis; metais, ligas, vidros e cerâmicas; reciclagem; chuva ácida; ozônio; efeito estufa; poluição e química verde.",
        level: 2,
        contents: [
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-carboidratos",
            title: "Carboidratos",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-lipidios",
            title: "lipídios",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-proteinas",
            title: "proteínas",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-aminoacidos",
            title: "aminoácidos",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-enzimas",
            title: "enzimas",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-acidos-nucleicos",
            title: "ácidos nucleicos",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-saboes-e-detergentes",
            title: "sabões e detergentes",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-polimeros",
            title: "polímeros",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-petroleo-e-refino",
            title: "petróleo e refino",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-biocombustiveis",
            title: "biocombustíveis",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-metais-ligas-vidros-e-ceramicas",
            title: "metais, ligas, vidros e cerâmicas",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-reciclagem",
            title: "reciclagem",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-chuva-acida",
            title: "chuva ácida",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-ozonio",
            title: "ozônio",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-efeito-estufa",
            title: "efeito estufa",
          },
          {
            id: "quimica--biomoleculas-materiais-e-ambiente--conteudo-poluicao-e-quimica-verde",
            title: "poluição e química verde",
          },
        ],
      },
    ],
  },
  {
    id: "biologia",
    title: "Biologia",
    topics: [
      {
        id: "biologia--ciencia-origem-da-vida-e-bioquimica",
        title: "Ciência, origem da vida e bioquímica",
        text: "Método científico; experimentos e controles; hipóteses sobre origem da vida; evolução química; água e sais; carboidratos; lipídios; proteínas; enzimas; vitaminas; DNA e RNA; organização dos seres vivos.",
        level: 1,
        contents: [
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-metodo-cientifico",
            title: "Método científico",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-experimentos-e-controles",
            title: "experimentos e controles",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-hipoteses-sobre-origem-da-vida",
            title: "hipóteses sobre origem da vida",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-evolucao-quimica",
            title: "evolução química",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-agua-e-sais",
            title: "água e sais",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-carboidratos",
            title: "carboidratos",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-lipidios",
            title: "lipídios",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-proteinas",
            title: "proteínas",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-enzimas",
            title: "enzimas",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-vitaminas",
            title: "vitaminas",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-dna-e-rna",
            title: "DNA e RNA",
          },
          {
            id: "biologia--ciencia-origem-da-vida-e-bioquimica--conteudo-organizacao-dos-seres-vivos",
            title: "organização dos seres vivos",
          },
        ],
      },
      {
        id: "biologia--citologia",
        prerequisite: "biologia--ciencia-origem-da-vida-e-bioquimica",
        title: "Citologia",
        text: "Procariontes e eucariontes; células animal e vegetal; membrana e transportes; difusão e osmose; organelas; citoesqueleto; núcleo; cromossomos; ciclo celular; mitose; meiose; diferenciação; apoptose; câncer; células-tronco.",
        level: 2,
        contents: [
          {
            id: "biologia--citologia--conteudo-procariontes-e-eucariontes",
            title: "Procariontes e eucariontes",
          },
          {
            id: "biologia--citologia--conteudo-celulas-animal-e-vegetal",
            title: "células animal e vegetal",
          },
          {
            id: "biologia--citologia--conteudo-membrana-e-transportes",
            title: "membrana e transportes",
          },
          {
            id: "biologia--citologia--conteudo-difusao-e-osmose",
            title: "difusão e osmose",
          },
          {
            id: "biologia--citologia--conteudo-organelas",
            title: "organelas",
          },
          {
            id: "biologia--citologia--conteudo-citoesqueleto",
            title: "citoesqueleto",
          },
          {
            id: "biologia--citologia--conteudo-nucleo",
            title: "núcleo",
          },
          {
            id: "biologia--citologia--conteudo-cromossomos",
            title: "cromossomos",
          },
          {
            id: "biologia--citologia--conteudo-ciclo-celular",
            title: "ciclo celular",
          },
          {
            id: "biologia--citologia--conteudo-mitose",
            title: "mitose",
          },
          {
            id: "biologia--citologia--conteudo-meiose",
            title: "meiose",
          },
          {
            id: "biologia--citologia--conteudo-diferenciacao",
            title: "diferenciação",
          },
          {
            id: "biologia--citologia--conteudo-apoptose",
            title: "apoptose",
          },
          {
            id: "biologia--citologia--conteudo-cancer",
            title: "câncer",
          },
          {
            id: "biologia--citologia--conteudo-celulas-tronco",
            title: "células-tronco",
          },
        ],
      },
      {
        id: "biologia--metabolismo-energetico",
        prerequisite: "biologia--citologia",
        title: "Metabolismo energético",
        text: "ATP; respiração celular; glicólise; ciclo de Krebs; cadeia respiratória; fermentações; fotossíntese; etapa fotoquímica e fixação de carbono; quimiossíntese; relação entre metabolismo e ambiente.",
        level: 3,
        contents: [
          {
            id: "biologia--metabolismo-energetico--conteudo-atp",
            title: "ATP",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-respiracao-celular",
            title: "respiração celular",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-glicolise",
            title: "glicólise",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-ciclo-de-krebs",
            title: "ciclo de Krebs",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-cadeia-respiratoria",
            title: "cadeia respiratória",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-fermentacoes",
            title: "fermentações",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-fotossintese",
            title: "fotossíntese",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-etapa-fotoquimica-e-fixacao-de-carbono",
            title: "etapa fotoquímica e fixação de carbono",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-quimiossintese",
            title: "quimiossíntese",
          },
          {
            id: "biologia--metabolismo-energetico--conteudo-relacao-entre-metabolismo-e-ambiente",
            title: "relação entre metabolismo e ambiente",
          },
        ],
      },
      {
        id: "biologia--genetica-molecular-e-biotecnologia",
        prerequisite: "biologia--citologia",
        title: "Genética molecular e biotecnologia",
        text: "Replicação; transcrição; tradução; código genético; expressão gênica; mutações; regulação e epigenética introdutória; DNA recombinante; transgênicos; clonagem; PCR; testes de DNA; sequenciamento; edição gênica; terapia gênica e bioética.",
        level: 3,
        contents: [
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-replicacao",
            title: "Replicação",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-transcricao",
            title: "transcrição",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-traducao",
            title: "tradução",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-codigo-genetico",
            title: "código genético",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-expressao-genica",
            title: "expressão gênica",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-mutacoes",
            title: "mutações",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-regulacao-e-epigenetica-introdutoria",
            title: "regulação e epigenética introdutória",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-dna-recombinante",
            title: "DNA recombinante",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-transgenicos",
            title: "transgênicos",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-clonagem",
            title: "clonagem",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-pcr",
            title: "PCR",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-testes-de-dna",
            title: "testes de DNA",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-sequenciamento",
            title: "sequenciamento",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-edicao-genica",
            title: "edição gênica",
          },
          {
            id: "biologia--genetica-molecular-e-biotecnologia--conteudo-terapia-genica-e-bioetica",
            title: "terapia gênica e bioética",
          },
        ],
      },
      {
        id: "biologia--genetica-classica-e-populacional",
        prerequisite: "biologia--genetica-molecular-e-biotecnologia",
        title: "Genética clássica e populacional",
        text: "Leis de Mendel; mono e di-hibridismo; dominância incompleta; codominância; alelos múltiplos; alelos letais; interação gênica; epistasia; herança quantitativa; sistemas sanguíneos; heredogramas; ligação gênica; crossing-over; heranças ligadas ao sexo e mitocondrial; Hardy-Weinberg.",
        level: 3,
        contents: [
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-leis-de-mendel",
            title: "Leis de Mendel",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-mono-e-di-hibridismo",
            title: "mono e di-hibridismo",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-dominancia-incompleta",
            title: "dominância incompleta",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-codominancia",
            title: "codominância",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-alelos-multiplos",
            title: "alelos múltiplos",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-alelos-letais",
            title: "alelos letais",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-interacao-genica",
            title: "interação gênica",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-epistasia",
            title: "epistasia",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-heranca-quantitativa",
            title: "herança quantitativa",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-sistemas-sanguineos",
            title: "sistemas sanguíneos",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-heredogramas",
            title: "heredogramas",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-ligacao-genica",
            title: "ligação gênica",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-crossing-over",
            title: "crossing-over",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-herancas-ligadas-ao-sexo-e-mitocondrial",
            title: "heranças ligadas ao sexo e mitocondrial",
          },
          {
            id: "biologia--genetica-classica-e-populacional--conteudo-hardy-weinberg",
            title: "Hardy-Weinberg",
          },
        ],
      },
      {
        id: "biologia--evolucao",
        prerequisite: "biologia--genetica-classica-e-populacional",
        title: "Evolução",
        text: "Lamarck e Darwin; teoria sintética; evidências evolutivas; variabilidade; seleção natural e sexual; deriva; fluxo gênico; adaptação; especiação; isolamento reprodutivo; homologia e analogia; convergência; evolução humana; resistência a antibióticos e inseticidas.",
        level: 2,
        contents: [
          {
            id: "biologia--evolucao--conteudo-lamarck-e-darwin",
            title: "Lamarck e Darwin",
          },
          {
            id: "biologia--evolucao--conteudo-teoria-sintetica",
            title: "teoria sintética",
          },
          {
            id: "biologia--evolucao--conteudo-evidencias-evolutivas",
            title: "evidências evolutivas",
          },
          {
            id: "biologia--evolucao--conteudo-variabilidade",
            title: "variabilidade",
          },
          {
            id: "biologia--evolucao--conteudo-selecao-natural-e-sexual",
            title: "seleção natural e sexual",
          },
          {
            id: "biologia--evolucao--conteudo-deriva",
            title: "deriva",
          },
          {
            id: "biologia--evolucao--conteudo-fluxo-genico",
            title: "fluxo gênico",
          },
          {
            id: "biologia--evolucao--conteudo-adaptacao",
            title: "adaptação",
          },
          {
            id: "biologia--evolucao--conteudo-especiacao",
            title: "especiação",
          },
          {
            id: "biologia--evolucao--conteudo-isolamento-reprodutivo",
            title: "isolamento reprodutivo",
          },
          {
            id: "biologia--evolucao--conteudo-homologia-e-analogia",
            title: "homologia e analogia",
          },
          {
            id: "biologia--evolucao--conteudo-convergencia",
            title: "convergência",
          },
          {
            id: "biologia--evolucao--conteudo-evolucao-humana",
            title: "evolução humana",
          },
          {
            id: "biologia--evolucao--conteudo-resistencia-a-antibioticos-e-inseticidas",
            title: "resistência a antibióticos e inseticidas",
          },
        ],
      },
      {
        id: "biologia--classificacao-e-microrganismos",
        prerequisite: "biologia--ciencia-origem-da-vida-e-bioquimica",
        title: "Classificação e microrganismos",
        text: "Taxonomia; nomenclatura; cladogramas; filogenia; domínios e grandes grupos; vírus; bactérias; arqueias; protozoários; algas; fungos; ciclos, reprodução, importância ecológica, econômica e sanitária.",
        level: 2,
        contents: [
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-taxonomia",
            title: "Taxonomia",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-nomenclatura",
            title: "nomenclatura",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-cladogramas",
            title: "cladogramas",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-filogenia",
            title: "filogenia",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-dominios-e-grandes-grupos",
            title: "domínios e grandes grupos",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-virus",
            title: "vírus",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-bacterias",
            title: "bactérias",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-arqueias",
            title: "arqueias",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-protozoarios",
            title: "protozoários",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-algas",
            title: "algas",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-fungos",
            title: "fungos",
          },
          {
            id: "biologia--classificacao-e-microrganismos--conteudo-ciclos-reproducao-importancia-ecologica-economica-e-sanitaria",
            title: "ciclos, reprodução, importância ecológica, econômica e sanitária",
          },
        ],
      },
      {
        id: "biologia--botanica-diversidade-e-reproducao",
        prerequisite: "biologia--classificacao-e-microrganismos",
        title: "Botânica: diversidade e reprodução",
        text: "Briófitas; pteridófitas; gimnospermas; angiospermas; alternância de gerações; flores; polinização; fecundação; sementes e frutos; dispersão; reprodução vegetativa; monocotiledôneas e eudicotiledôneas.",
        level: 2,
        contents: [
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-briofitas",
            title: "Briófitas",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-pteridofitas",
            title: "pteridófitas",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-gimnospermas",
            title: "gimnospermas",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-angiospermas",
            title: "angiospermas",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-alternancia-de-geracoes",
            title: "alternância de gerações",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-flores",
            title: "flores",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-polinizacao",
            title: "polinização",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-fecundacao",
            title: "fecundação",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-sementes-e-frutos",
            title: "sementes e frutos",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-dispersao",
            title: "dispersão",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-reproducao-vegetativa",
            title: "reprodução vegetativa",
          },
          {
            id: "biologia--botanica-diversidade-e-reproducao--conteudo-monocotiledoneas-e-eudicotiledoneas",
            title: "monocotiledôneas e eudicotiledôneas",
          },
        ],
      },
      {
        id: "biologia--botanica-estrutura-e-fisiologia",
        prerequisite: "biologia--botanica-diversidade-e-reproducao",
        title: "Botânica: estrutura e fisiologia",
        text: "Tecidos vegetais; raiz, caule e folha; absorção mineral; xilema e floema; seivas; transpiração; estômatos; nutrição; hormônios; tropismos e nastismos; germinação; fotoperiodismo; adaptações ambientais.",
        level: 3,
        contents: [
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-tecidos-vegetais",
            title: "Tecidos vegetais",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-raiz-caule-e-folha",
            title: "raiz, caule e folha",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-absorcao-mineral",
            title: "absorção mineral",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-xilema-e-floema",
            title: "xilema e floema",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-seivas",
            title: "seivas",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-transpiracao",
            title: "transpiração",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-estomatos",
            title: "estômatos",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-nutricao",
            title: "nutrição",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-hormonios",
            title: "hormônios",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-tropismos-e-nastismos",
            title: "tropismos e nastismos",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-germinacao",
            title: "germinação",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-fotoperiodismo",
            title: "fotoperiodismo",
          },
          {
            id: "biologia--botanica-estrutura-e-fisiologia--conteudo-adaptacoes-ambientais",
            title: "adaptações ambientais",
          },
        ],
      },
      {
        id: "biologia--zoologia-e-desenvolvimento",
        prerequisite: "biologia--classificacao-e-microrganismos",
        title: "Zoologia e desenvolvimento",
        text: "Poríferos; cnidários; platelmintos; nematódeos; anelídeos; moluscos; artrópodes; equinodermos; cordados; vertebrados; simetria; cavidades; segmentação; características e ciclos; embriologia; fecundação; segmentação; gastrulação; folhetos; anexos embrionários.",
        level: 2,
        contents: [
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-poriferos",
            title: "Poríferos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-cnidarios",
            title: "cnidários",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-platelmintos",
            title: "platelmintos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-nematodeos",
            title: "nematódeos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-anelideos",
            title: "anelídeos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-moluscos",
            title: "moluscos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-artropodes",
            title: "artrópodes",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-equinodermos",
            title: "equinodermos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-cordados",
            title: "cordados",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-vertebrados",
            title: "vertebrados",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-simetria",
            title: "simetria",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-cavidades",
            title: "cavidades",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-segmentacao",
            title: "segmentação",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-caracteristicas-e-ciclos",
            title: "características e ciclos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-embriologia",
            title: "embriologia",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-fecundacao",
            title: "fecundação",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-segmentacao-2",
            title: "segmentação",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-gastrulacao",
            title: "gastrulação",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-folhetos",
            title: "folhetos",
          },
          {
            id: "biologia--zoologia-e-desenvolvimento--conteudo-anexos-embrionarios",
            title: "anexos embrionários",
          },
        ],
      },
      {
        id: "biologia--histologia-e-fisiologia-humana",
        prerequisite: "biologia--citologia",
        title: "Histologia e fisiologia humana",
        text: "Tecidos epitelial, conjuntivo, muscular e nervoso; homeostase; sistemas digestório, respiratório, circulatório, linfático, excretor, nervoso, sensorial, endócrino, locomotor e tegumentar; integração entre órgãos; nutrição e exercício.",
        level: 3,
        contents: [
          {
            id: "biologia--histologia-e-fisiologia-humana--conteudo-tecidos-epitelial-conjuntivo-muscular-e-nervoso",
            title: "Tecidos epitelial, conjuntivo, muscular e nervoso",
          },
          {
            id: "biologia--histologia-e-fisiologia-humana--conteudo-homeostase",
            title: "homeostase",
          },
          {
            id: "biologia--histologia-e-fisiologia-humana--conteudo-sistemas-digestorio-respiratorio-circulatorio-linfatico-excretor-nervoso-sensorial-endocrino-locomotor-e-tegumentar",
            title:
              "sistemas digestório, respiratório, circulatório, linfático, excretor, nervoso, sensorial, endócrino, locomotor e tegumentar",
          },
          {
            id: "biologia--histologia-e-fisiologia-humana--conteudo-integracao-entre-orgaos",
            title: "integração entre órgãos",
          },
          {
            id: "biologia--histologia-e-fisiologia-humana--conteudo-nutricao-e-exercicio",
            title: "nutrição e exercício",
          },
        ],
      },
      {
        id: "biologia--reproducao-e-saude",
        prerequisite: "biologia--histologia-e-fisiologia-humana",
        title: "Reprodução e saúde",
        text: "Sistemas reprodutores; gametogênese; ciclos ovariano e uterino; fecundação; gestação; contracepção; infecções sexualmente transmissíveis; imunidade inata e adquirida; anticorpos; vacinas e soros; doenças infecciosas; parasitoses; vetores; prevenção e saneamento.",
        level: 2,
        contents: [
          {
            id: "biologia--reproducao-e-saude--conteudo-sistemas-reprodutores",
            title: "Sistemas reprodutores",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-gametogenese",
            title: "gametogênese",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-ciclos-ovariano-e-uterino",
            title: "ciclos ovariano e uterino",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-fecundacao",
            title: "fecundação",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-gestacao",
            title: "gestação",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-contracepcao",
            title: "contracepção",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-infeccoes-sexualmente-transmissiveis",
            title: "infecções sexualmente transmissíveis",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-imunidade-inata-e-adquirida",
            title: "imunidade inata e adquirida",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-anticorpos",
            title: "anticorpos",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-vacinas-e-soros",
            title: "vacinas e soros",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-doencas-infecciosas",
            title: "doenças infecciosas",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-parasitoses",
            title: "parasitoses",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-vetores",
            title: "vetores",
          },
          {
            id: "biologia--reproducao-e-saude--conteudo-prevencao-e-saneamento",
            title: "prevenção e saneamento",
          },
        ],
      },
      {
        id: "biologia--ecologia-de-organismos-e-populacoes",
        prerequisite: "biologia--ciencia-origem-da-vida-e-bioquimica",
        title: "Ecologia de organismos e populações",
        text: "Habitat e nicho; fatores bióticos e abióticos; cadeias e teias; níveis tróficos; fluxo de energia; produtividade; pirâmides; relações ecológicas; crescimento populacional; capacidade de suporte; competição; dinâmica de comunidades; sucessão ecológica.",
        level: 2,
        contents: [
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-habitat-e-nicho",
            title: "Habitat e nicho",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-fatores-bioticos-e-abioticos",
            title: "fatores bióticos e abióticos",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-cadeias-e-teias",
            title: "cadeias e teias",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-niveis-troficos",
            title: "níveis tróficos",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-fluxo-de-energia",
            title: "fluxo de energia",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-produtividade",
            title: "produtividade",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-piramides",
            title: "pirâmides",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-relacoes-ecologicas",
            title: "relações ecológicas",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-crescimento-populacional",
            title: "crescimento populacional",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-capacidade-de-suporte",
            title: "capacidade de suporte",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-competicao",
            title: "competição",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-dinamica-de-comunidades",
            title: "dinâmica de comunidades",
          },
          {
            id: "biologia--ecologia-de-organismos-e-populacoes--conteudo-sucessao-ecologica",
            title: "sucessão ecológica",
          },
        ],
      },
      {
        id: "biologia--ecossistemas-e-conservacao",
        prerequisite: "biologia--ecologia-de-organismos-e-populacoes",
        title: "Ecossistemas e conservação",
        text: "Ciclos da água, carbono, nitrogênio, oxigênio e fósforo; biomas brasileiros e mundiais; ecossistemas aquáticos; biodiversidade; serviços ecossistêmicos; conservação; unidades de proteção; desmatamento; queimadas; espécies invasoras; eutrofização; bioacumulação; mudanças climáticas e sustentabilidade.",
        level: 2,
        contents: [
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-ciclos-da-agua-carbono-nitrogenio-oxigenio-e-fosforo",
            title: "Ciclos da água, carbono, nitrogênio, oxigênio e fósforo",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-biomas-brasileiros-e-mundiais",
            title: "biomas brasileiros e mundiais",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-ecossistemas-aquaticos",
            title: "ecossistemas aquáticos",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-biodiversidade",
            title: "biodiversidade",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-servicos-ecossistemicos",
            title: "serviços ecossistêmicos",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-conservacao",
            title: "conservação",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-unidades-de-protecao",
            title: "unidades de proteção",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-desmatamento",
            title: "desmatamento",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-queimadas",
            title: "queimadas",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-especies-invasoras",
            title: "espécies invasoras",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-eutrofizacao",
            title: "eutrofização",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-bioacumulacao",
            title: "bioacumulação",
          },
          {
            id: "biologia--ecossistemas-e-conservacao--conteudo-mudancas-climaticas-e-sustentabilidade",
            title: "mudanças climáticas e sustentabilidade",
          },
        ],
      },
    ],
  },
  {
    id: "geografia",
    title: "Geografia",
    topics: [
      {
        id: "geografia--conceitos-e-cartografia",
        title: "Conceitos e cartografia",
        text: "Espaço geográfico; paisagem; lugar; território; região; redes; orientação; coordenadas; escalas; projeções; mapas temáticos; legendas; curvas de nível; cartogramas; sensoriamento remoto; GPS; geoprocessamento; cartografia crítica.",
        level: 2,
        contents: [
          {
            id: "geografia--conceitos-e-cartografia--conteudo-espaco-geografico",
            title: "Espaço geográfico",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-paisagem",
            title: "paisagem",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-lugar",
            title: "lugar",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-territorio",
            title: "território",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-regiao",
            title: "região",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-redes",
            title: "redes",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-orientacao",
            title: "orientação",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-coordenadas",
            title: "coordenadas",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-escalas",
            title: "escalas",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-projecoes",
            title: "projeções",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-mapas-tematicos",
            title: "mapas temáticos",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-legendas",
            title: "legendas",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-curvas-de-nivel",
            title: "curvas de nível",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-cartogramas",
            title: "cartogramas",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-sensoriamento-remoto",
            title: "sensoriamento remoto",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-gps",
            title: "GPS",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-geoprocessamento",
            title: "geoprocessamento",
          },
          {
            id: "geografia--conceitos-e-cartografia--conteudo-cartografia-critica",
            title: "cartografia crítica",
          },
        ],
      },
      {
        id: "geografia--terra-geologia-e-relevo",
        prerequisite: "geografia--conceitos-e-cartografia",
        title: "Terra, geologia e relevo",
        text: "Movimentos da Terra; estações; fusos; estrutura terrestre; tempo geológico; tectônica; vulcanismo; terremotos; rochas; agentes internos e externos; intemperismo; erosão; sedimentação; relevo brasileiro; riscos e movimentos de massa.",
        level: 2,
        contents: [
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-movimentos-da-terra",
            title: "Movimentos da Terra",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-estacoes",
            title: "estações",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-fusos",
            title: "fusos",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-estrutura-terrestre",
            title: "estrutura terrestre",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-tempo-geologico",
            title: "tempo geológico",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-tectonica",
            title: "tectônica",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-vulcanismo",
            title: "vulcanismo",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-terremotos",
            title: "terremotos",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-rochas",
            title: "rochas",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-agentes-internos-e-externos",
            title: "agentes internos e externos",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-intemperismo",
            title: "intemperismo",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-erosao",
            title: "erosão",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-sedimentacao",
            title: "sedimentação",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-relevo-brasileiro",
            title: "relevo brasileiro",
          },
          {
            id: "geografia--terra-geologia-e-relevo--conteudo-riscos-e-movimentos-de-massa",
            title: "riscos e movimentos de massa",
          },
        ],
      },
      {
        id: "geografia--climatologia-aguas-e-solos",
        prerequisite: "geografia--terra-geologia-e-relevo",
        title: "Climatologia, águas e solos",
        text: "Tempo e clima; elementos e fatores climáticos; circulação atmosférica; massas de ar; frentes; chuvas; tipos climáticos; El Niño e La Niña; eventos extremos; ciclo hidrológico; bacias; aquíferos; oceanos; formação e degradação dos solos.",
        level: 2,
        contents: [
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-tempo-e-clima",
            title: "Tempo e clima",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-elementos-e-fatores-climaticos",
            title: "elementos e fatores climáticos",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-circulacao-atmosferica",
            title: "circulação atmosférica",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-massas-de-ar",
            title: "massas de ar",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-frentes",
            title: "frentes",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-chuvas",
            title: "chuvas",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-tipos-climaticos",
            title: "tipos climáticos",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-el-nino-e-la-nina",
            title: "El Niño e La Niña",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-eventos-extremos",
            title: "eventos extremos",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-ciclo-hidrologico",
            title: "ciclo hidrológico",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-bacias",
            title: "bacias",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-aquiferos",
            title: "aquíferos",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-oceanos",
            title: "oceanos",
          },
          {
            id: "geografia--climatologia-aguas-e-solos--conteudo-formacao-e-degradacao-dos-solos",
            title: "formação e degradação dos solos",
          },
        ],
      },
      {
        id: "geografia--biogeografia-e-meio-ambiente",
        prerequisite: "geografia--climatologia-aguas-e-solos",
        title: "Biogeografia e meio ambiente",
        text: "Vegetação; biomas; domínios morfoclimáticos; biodiversidade; desmatamento; queimadas; desertificação e arenização; poluição; conservação; mudanças climáticas; acordos ambientais; sustentabilidade e justiça ambiental.",
        level: 2,
        contents: [
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-vegetacao",
            title: "Vegetação",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-biomas",
            title: "biomas",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-dominios-morfoclimaticos",
            title: "domínios morfoclimáticos",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-biodiversidade",
            title: "biodiversidade",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-desmatamento",
            title: "desmatamento",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-queimadas",
            title: "queimadas",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-desertificacao-e-arenizacao",
            title: "desertificação e arenização",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-poluicao",
            title: "poluição",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-conservacao",
            title: "conservação",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-mudancas-climaticas",
            title: "mudanças climáticas",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-acordos-ambientais",
            title: "acordos ambientais",
          },
          {
            id: "geografia--biogeografia-e-meio-ambiente--conteudo-sustentabilidade-e-justica-ambiental",
            title: "sustentabilidade e justiça ambiental",
          },
        ],
      },
      {
        id: "geografia--populacao",
        prerequisite: "geografia--conceitos-e-cartografia",
        title: "População",
        text: "Crescimento; transição demográfica; taxas; pirâmides etárias; envelhecimento; distribuição; indicadores sociais; renda; desigualdades raciais e de gênero; migrações internas e internacionais; refugiados; deslocamentos ambientais.",
        level: 1,
        contents: [
          {
            id: "geografia--populacao--conteudo-crescimento",
            title: "Crescimento",
          },
          {
            id: "geografia--populacao--conteudo-transicao-demografica",
            title: "transição demográfica",
          },
          {
            id: "geografia--populacao--conteudo-taxas",
            title: "taxas",
          },
          {
            id: "geografia--populacao--conteudo-piramides-etarias",
            title: "pirâmides etárias",
          },
          {
            id: "geografia--populacao--conteudo-envelhecimento",
            title: "envelhecimento",
          },
          {
            id: "geografia--populacao--conteudo-distribuicao",
            title: "distribuição",
          },
          {
            id: "geografia--populacao--conteudo-indicadores-sociais",
            title: "indicadores sociais",
          },
          {
            id: "geografia--populacao--conteudo-renda",
            title: "renda",
          },
          {
            id: "geografia--populacao--conteudo-desigualdades-raciais-e-de-genero",
            title: "desigualdades raciais e de gênero",
          },
          {
            id: "geografia--populacao--conteudo-migracoes-internas-e-internacionais",
            title: "migrações internas e internacionais",
          },
          {
            id: "geografia--populacao--conteudo-refugiados",
            title: "refugiados",
          },
          {
            id: "geografia--populacao--conteudo-deslocamentos-ambientais",
            title: "deslocamentos ambientais",
          },
        ],
      },
      {
        id: "geografia--urbanizacao",
        prerequisite: "geografia--populacao",
        title: "Urbanização",
        text: "Rede e hierarquia urbanas; metropolização; conurbação; megalópoles; cidades globais; segregação; habitação; mobilidade; saneamento; gentrificação; desigualdade; clima urbano; planejamento e direito à cidade.",
        level: 2,
        contents: [
          {
            id: "geografia--urbanizacao--conteudo-rede-e-hierarquia-urbanas",
            title: "Rede e hierarquia urbanas",
          },
          {
            id: "geografia--urbanizacao--conteudo-metropolizacao",
            title: "metropolização",
          },
          {
            id: "geografia--urbanizacao--conteudo-conurbacao",
            title: "conurbação",
          },
          {
            id: "geografia--urbanizacao--conteudo-megalopoles",
            title: "megalópoles",
          },
          {
            id: "geografia--urbanizacao--conteudo-cidades-globais",
            title: "cidades globais",
          },
          {
            id: "geografia--urbanizacao--conteudo-segregacao",
            title: "segregação",
          },
          {
            id: "geografia--urbanizacao--conteudo-habitacao",
            title: "habitação",
          },
          {
            id: "geografia--urbanizacao--conteudo-mobilidade",
            title: "mobilidade",
          },
          {
            id: "geografia--urbanizacao--conteudo-saneamento",
            title: "saneamento",
          },
          {
            id: "geografia--urbanizacao--conteudo-gentrificacao",
            title: "gentrificação",
          },
          {
            id: "geografia--urbanizacao--conteudo-desigualdade",
            title: "desigualdade",
          },
          {
            id: "geografia--urbanizacao--conteudo-clima-urbano",
            title: "clima urbano",
          },
          {
            id: "geografia--urbanizacao--conteudo-planejamento-e-direito-a-cidade",
            title: "planejamento e direito à cidade",
          },
        ],
      },
      {
        id: "geografia--espaco-agrario",
        prerequisite: "geografia--conceitos-e-cartografia",
        title: "Espaço agrário",
        text: "Estrutura fundiária; sistemas agrícolas; agricultura familiar e empresarial; agronegócio; cadeias produtivas; pecuária; agroindústria; modernização; Revolução Verde; fronteiras; conflitos; reforma agrária; povos tradicionais; segurança alimentar.",
        level: 2,
        contents: [
          {
            id: "geografia--espaco-agrario--conteudo-estrutura-fundiaria",
            title: "Estrutura fundiária",
          },
          {
            id: "geografia--espaco-agrario--conteudo-sistemas-agricolas",
            title: "sistemas agrícolas",
          },
          {
            id: "geografia--espaco-agrario--conteudo-agricultura-familiar-e-empresarial",
            title: "agricultura familiar e empresarial",
          },
          {
            id: "geografia--espaco-agrario--conteudo-agronegocio",
            title: "agronegócio",
          },
          {
            id: "geografia--espaco-agrario--conteudo-cadeias-produtivas",
            title: "cadeias produtivas",
          },
          {
            id: "geografia--espaco-agrario--conteudo-pecuaria",
            title: "pecuária",
          },
          {
            id: "geografia--espaco-agrario--conteudo-agroindustria",
            title: "agroindústria",
          },
          {
            id: "geografia--espaco-agrario--conteudo-modernizacao",
            title: "modernização",
          },
          {
            id: "geografia--espaco-agrario--conteudo-revolucao-verde",
            title: "Revolução Verde",
          },
          {
            id: "geografia--espaco-agrario--conteudo-fronteiras",
            title: "fronteiras",
          },
          {
            id: "geografia--espaco-agrario--conteudo-conflitos",
            title: "conflitos",
          },
          {
            id: "geografia--espaco-agrario--conteudo-reforma-agraria",
            title: "reforma agrária",
          },
          {
            id: "geografia--espaco-agrario--conteudo-povos-tradicionais",
            title: "povos tradicionais",
          },
          {
            id: "geografia--espaco-agrario--conteudo-seguranca-alimentar",
            title: "segurança alimentar",
          },
        ],
      },
      {
        id: "geografia--industria-trabalho-e-globalizacao",
        prerequisite: "geografia--urbanizacao",
        title: "Indústria, trabalho e globalização",
        text: "Revoluções industriais; modelos produtivos; fatores locacionais; industrialização brasileira; desconcentração; empresas transnacionais; divisão internacional do trabalho; finanças; comércio; blocos; plataformas digitais; precarização e cadeias globais.",
        level: 2,
        contents: [
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-revolucoes-industriais",
            title: "Revoluções industriais",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-modelos-produtivos",
            title: "modelos produtivos",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-fatores-locacionais",
            title: "fatores locacionais",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-industrializacao-brasileira",
            title: "industrialização brasileira",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-desconcentracao",
            title: "desconcentração",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-empresas-transnacionais",
            title: "empresas transnacionais",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-divisao-internacional-do-trabalho",
            title: "divisão internacional do trabalho",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-financas",
            title: "finanças",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-comercio",
            title: "comércio",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-blocos",
            title: "blocos",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-plataformas-digitais",
            title: "plataformas digitais",
          },
          {
            id: "geografia--industria-trabalho-e-globalizacao--conteudo-precarizacao-e-cadeias-globais",
            title: "precarização e cadeias globais",
          },
        ],
      },
      {
        id: "geografia--energia-recursos-e-infraestrutura",
        prerequisite: "geografia--industria-trabalho-e-globalizacao",
        title: "Energia, recursos e infraestrutura",
        text: "Fontes renováveis e não renováveis; matrizes elétrica e energética; petróleo; gás; carvão; hidrelétricas; nuclear; solar; eólica; biomassa; mineração; transição energética; transportes; logística; telecomunicações; redes e fluxos.",
        level: 2,
        contents: [
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-fontes-renovaveis-e-nao-renovaveis",
            title: "Fontes renováveis e não renováveis",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-matrizes-eletrica-e-energetica",
            title: "matrizes elétrica e energética",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-petroleo",
            title: "petróleo",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-gas",
            title: "gás",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-carvao",
            title: "carvão",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-hidreletricas",
            title: "hidrelétricas",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-nuclear",
            title: "nuclear",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-solar",
            title: "solar",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-eolica",
            title: "eólica",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-biomassa",
            title: "biomassa",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-mineracao",
            title: "mineração",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-transicao-energetica",
            title: "transição energética",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-transportes",
            title: "transportes",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-logistica",
            title: "logística",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-telecomunicacoes",
            title: "telecomunicações",
          },
          {
            id: "geografia--energia-recursos-e-infraestrutura--conteudo-redes-e-fluxos",
            title: "redes e fluxos",
          },
        ],
      },
      {
        id: "geografia--geopolitica-mundial",
        prerequisite: "geografia--industria-trabalho-e-globalizacao",
        title: "Geopolítica mundial",
        text: "Estado, nação e soberania; fronteiras; colonialismo; imperialismo; Guerra Fria; multipolaridade; organismos internacionais; conflitos territoriais; guerras; poder econômico e cultural; disputas por recursos e tecnologia.",
        level: 3,
        contents: [
          {
            id: "geografia--geopolitica-mundial--conteudo-estado-nacao-e-soberania",
            title: "Estado, nação e soberania",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-fronteiras",
            title: "fronteiras",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-colonialismo",
            title: "colonialismo",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-imperialismo",
            title: "imperialismo",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-guerra-fria",
            title: "Guerra Fria",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-multipolaridade",
            title: "multipolaridade",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-organismos-internacionais",
            title: "organismos internacionais",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-conflitos-territoriais",
            title: "conflitos territoriais",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-guerras",
            title: "guerras",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-poder-economico-e-cultural",
            title: "poder econômico e cultural",
          },
          {
            id: "geografia--geopolitica-mundial--conteudo-disputas-por-recursos-e-tecnologia",
            title: "disputas por recursos e tecnologia",
          },
        ],
      },
      {
        id: "geografia--brasil-e-regionalizacao-mundial",
        prerequisite: "geografia--conceitos-e-cartografia",
        title: "Brasil e regionalização mundial",
        text: "Formação territorial brasileira; regionalizações; Amazônia; Nordeste; Centro-Oeste; Sudeste e Sul; contrastes regionais; América; Europa; África; Ásia; Oriente Médio; Oceania; regiões polares; regionalização socioeconômica e cultural.",
        level: 2,
        contents: [
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-formacao-territorial-brasileira",
            title: "Formação territorial brasileira",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-regionalizacoes",
            title: "regionalizações",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-amazonia",
            title: "Amazônia",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-nordeste",
            title: "Nordeste",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-centro-oeste",
            title: "Centro-Oeste",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-sudeste-e-sul",
            title: "Sudeste e Sul",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-contrastes-regionais",
            title: "contrastes regionais",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-america",
            title: "América",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-europa",
            title: "Europa",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-africa",
            title: "África",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-asia",
            title: "Ásia",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-oriente-medio",
            title: "Oriente Médio",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-oceania",
            title: "Oceania",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-regioes-polares",
            title: "regiões polares",
          },
          {
            id: "geografia--brasil-e-regionalizacao-mundial--conteudo-regionalizacao-socioeconomica-e-cultural",
            title: "regionalização socioeconômica e cultural",
          },
        ],
      },
    ],
  },
  {
    id: "historia",
    title: "História",
    topics: [
      {
        id: "historia--conhecimento-historico",
        title: "Conhecimento histórico",
        text: "Fontes; documentos; memória; patrimônio; temporalidades; periodização; sujeitos históricos; narrativas; historiografia; etnocentrismo; eurocentrismo; análise de imagens, mapas e cultura material.",
        level: 1,
        contents: [
          {
            id: "historia--conhecimento-historico--conteudo-fontes",
            title: "Fontes",
          },
          {
            id: "historia--conhecimento-historico--conteudo-documentos",
            title: "documentos",
          },
          {
            id: "historia--conhecimento-historico--conteudo-memoria",
            title: "memória",
          },
          {
            id: "historia--conhecimento-historico--conteudo-patrimonio",
            title: "patrimônio",
          },
          {
            id: "historia--conhecimento-historico--conteudo-temporalidades",
            title: "temporalidades",
          },
          {
            id: "historia--conhecimento-historico--conteudo-periodizacao",
            title: "periodização",
          },
          {
            id: "historia--conhecimento-historico--conteudo-sujeitos-historicos",
            title: "sujeitos históricos",
          },
          {
            id: "historia--conhecimento-historico--conteudo-narrativas",
            title: "narrativas",
          },
          {
            id: "historia--conhecimento-historico--conteudo-historiografia",
            title: "historiografia",
          },
          {
            id: "historia--conhecimento-historico--conteudo-etnocentrismo",
            title: "etnocentrismo",
          },
          {
            id: "historia--conhecimento-historico--conteudo-eurocentrismo",
            title: "eurocentrismo",
          },
          {
            id: "historia--conhecimento-historico--conteudo-analise-de-imagens-mapas-e-cultura-material",
            title: "análise de imagens, mapas e cultura material",
          },
        ],
      },
      {
        id: "historia--pre-historia-e-primeiras-sociedades",
        prerequisite: "historia--conhecimento-historico",
        title: "Pré-história e primeiras sociedades",
        text: "Origem e dispersão humana; sociedades caçadoras e coletoras; agricultura; sedentarização; divisão do trabalho; cidades; Estado; escrita; povos originários das Américas e primeiros habitantes do atual Brasil.",
        level: 1,
        contents: [
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-origem-e-dispersao-humana",
            title: "Origem e dispersão humana",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-sociedades-cacadoras-e-coletoras",
            title: "sociedades caçadoras e coletoras",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-agricultura",
            title: "agricultura",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-sedentarizacao",
            title: "sedentarização",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-divisao-do-trabalho",
            title: "divisão do trabalho",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-cidades",
            title: "cidades",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-estado",
            title: "Estado",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-escrita",
            title: "escrita",
          },
          {
            id: "historia--pre-historia-e-primeiras-sociedades--conteudo-povos-originarios-das-americas-e-primeiros-habitantes-do-atual-brasil",
            title: "povos originários das Américas e primeiros habitantes do atual Brasil",
          },
        ],
      },
      {
        id: "historia--antiguidade",
        prerequisite: "historia--pre-historia-e-primeiras-sociedades",
        title: "Antiguidade",
        text: "Mesopotâmia; Egito; povos hebreus, fenícios e persas; sociedades africanas antigas; Grécia; pólis; democracia; escravidão; cultura helenística; Roma; República e Império; cidadania; expansão; cristianismo e crise romana.",
        level: 2,
        contents: [
          {
            id: "historia--antiguidade--conteudo-mesopotamia",
            title: "Mesopotâmia",
          },
          {
            id: "historia--antiguidade--conteudo-egito",
            title: "Egito",
          },
          {
            id: "historia--antiguidade--conteudo-povos-hebreus-fenicios-e-persas",
            title: "povos hebreus, fenícios e persas",
          },
          {
            id: "historia--antiguidade--conteudo-sociedades-africanas-antigas",
            title: "sociedades africanas antigas",
          },
          {
            id: "historia--antiguidade--conteudo-grecia",
            title: "Grécia",
          },
          {
            id: "historia--antiguidade--conteudo-polis",
            title: "pólis",
          },
          {
            id: "historia--antiguidade--conteudo-democracia",
            title: "democracia",
          },
          {
            id: "historia--antiguidade--conteudo-escravidao",
            title: "escravidão",
          },
          {
            id: "historia--antiguidade--conteudo-cultura-helenistica",
            title: "cultura helenística",
          },
          {
            id: "historia--antiguidade--conteudo-roma",
            title: "Roma",
          },
          {
            id: "historia--antiguidade--conteudo-republica-e-imperio",
            title: "República e Império",
          },
          {
            id: "historia--antiguidade--conteudo-cidadania",
            title: "cidadania",
          },
          {
            id: "historia--antiguidade--conteudo-expansao",
            title: "expansão",
          },
          {
            id: "historia--antiguidade--conteudo-cristianismo-e-crise-romana",
            title: "cristianismo e crise romana",
          },
        ],
      },
      {
        id: "historia--idade-media",
        prerequisite: "historia--antiguidade",
        title: "Idade Média",
        text: "Império Bizantino; Islã; expansão árabe; reinos africanos; formação da Europa feudal; Igreja; relações senhoriais; cidades e comércio; Cruzadas; universidades; crise do século XIV; centralização política.",
        level: 2,
        contents: [
          {
            id: "historia--idade-media--conteudo-imperio-bizantino",
            title: "Império Bizantino",
          },
          {
            id: "historia--idade-media--conteudo-isla",
            title: "Islã",
          },
          {
            id: "historia--idade-media--conteudo-expansao-arabe",
            title: "expansão árabe",
          },
          {
            id: "historia--idade-media--conteudo-reinos-africanos",
            title: "reinos africanos",
          },
          {
            id: "historia--idade-media--conteudo-formacao-da-europa-feudal",
            title: "formação da Europa feudal",
          },
          {
            id: "historia--idade-media--conteudo-igreja",
            title: "Igreja",
          },
          {
            id: "historia--idade-media--conteudo-relacoes-senhoriais",
            title: "relações senhoriais",
          },
          {
            id: "historia--idade-media--conteudo-cidades-e-comercio",
            title: "cidades e comércio",
          },
          {
            id: "historia--idade-media--conteudo-cruzadas",
            title: "Cruzadas",
          },
          {
            id: "historia--idade-media--conteudo-universidades",
            title: "universidades",
          },
          {
            id: "historia--idade-media--conteudo-crise-do-seculo-xiv",
            title: "crise do século XIV",
          },
          {
            id: "historia--idade-media--conteudo-centralizacao-politica",
            title: "centralização política",
          },
        ],
      },
      {
        id: "historia--historia-moderna",
        prerequisite: "historia--idade-media",
        title: "História moderna",
        text: "Renascimento; humanismo; reformas religiosas; absolutismo; mercantilismo; expansão marítima; colonização; tráfico atlântico; escravidão; povos indígenas; sociedades maia, asteca e inca; conquista da América; revoluções inglesas; Iluminismo.",
        level: 2,
        contents: [
          {
            id: "historia--historia-moderna--conteudo-renascimento",
            title: "Renascimento",
          },
          {
            id: "historia--historia-moderna--conteudo-humanismo",
            title: "humanismo",
          },
          {
            id: "historia--historia-moderna--conteudo-reformas-religiosas",
            title: "reformas religiosas",
          },
          {
            id: "historia--historia-moderna--conteudo-absolutismo",
            title: "absolutismo",
          },
          {
            id: "historia--historia-moderna--conteudo-mercantilismo",
            title: "mercantilismo",
          },
          {
            id: "historia--historia-moderna--conteudo-expansao-maritima",
            title: "expansão marítima",
          },
          {
            id: "historia--historia-moderna--conteudo-colonizacao",
            title: "colonização",
          },
          {
            id: "historia--historia-moderna--conteudo-trafico-atlantico",
            title: "tráfico atlântico",
          },
          {
            id: "historia--historia-moderna--conteudo-escravidao",
            title: "escravidão",
          },
          {
            id: "historia--historia-moderna--conteudo-povos-indigenas",
            title: "povos indígenas",
          },
          {
            id: "historia--historia-moderna--conteudo-sociedades-maia-asteca-e-inca",
            title: "sociedades maia, asteca e inca",
          },
          {
            id: "historia--historia-moderna--conteudo-conquista-da-america",
            title: "conquista da América",
          },
          {
            id: "historia--historia-moderna--conteudo-revolucoes-inglesas",
            title: "revoluções inglesas",
          },
          {
            id: "historia--historia-moderna--conteudo-iluminismo",
            title: "Iluminismo",
          },
        ],
      },
      {
        id: "historia--revolucoes-e-seculo-xix",
        prerequisite: "historia--historia-moderna",
        title: "Revoluções e século XIX",
        text: "Revolução Industrial; independência dos Estados Unidos; Revolução Francesa; Napoleão; independências latino-americanas e Haiti; liberalismo; nacionalismo; unificações; movimentos operários; socialismo e anarquismo; imperialismo; partilha da África e da Ásia.",
        level: 3,
        contents: [
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-revolucao-industrial",
            title: "Revolução Industrial",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-independencia-dos-estados-unidos",
            title: "independência dos Estados Unidos",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-revolucao-francesa",
            title: "Revolução Francesa",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-napoleao",
            title: "Napoleão",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-independencias-latino-americanas-e-haiti",
            title: "independências latino-americanas e Haiti",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-liberalismo",
            title: "liberalismo",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-nacionalismo",
            title: "nacionalismo",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-unificacoes",
            title: "unificações",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-movimentos-operarios",
            title: "movimentos operários",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-socialismo-e-anarquismo",
            title: "socialismo e anarquismo",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-imperialismo",
            title: "imperialismo",
          },
          {
            id: "historia--revolucoes-e-seculo-xix--conteudo-partilha-da-africa-e-da-asia",
            title: "partilha da África e da Ásia",
          },
        ],
      },
      {
        id: "historia--brasil-colonial",
        prerequisite: "historia--historia-moderna",
        title: "Brasil Colonial",
        text: "Povos indígenas; conquista portuguesa; administração; açúcar; escravidões indígena e africana; resistência; quilombos; Igreja e missões; invasões; interiorização; bandeiras; pecuária; mineração; sociedade e cultura; revoltas; crise colonial e independência.",
        level: 2,
        contents: [
          {
            id: "historia--brasil-colonial--conteudo-povos-indigenas",
            title: "Povos indígenas",
          },
          {
            id: "historia--brasil-colonial--conteudo-conquista-portuguesa",
            title: "conquista portuguesa",
          },
          {
            id: "historia--brasil-colonial--conteudo-administracao",
            title: "administração",
          },
          {
            id: "historia--brasil-colonial--conteudo-acucar",
            title: "açúcar",
          },
          {
            id: "historia--brasil-colonial--conteudo-escravidoes-indigena-e-africana",
            title: "escravidões indígena e africana",
          },
          {
            id: "historia--brasil-colonial--conteudo-resistencia",
            title: "resistência",
          },
          {
            id: "historia--brasil-colonial--conteudo-quilombos",
            title: "quilombos",
          },
          {
            id: "historia--brasil-colonial--conteudo-igreja-e-missoes",
            title: "Igreja e missões",
          },
          {
            id: "historia--brasil-colonial--conteudo-invasoes",
            title: "invasões",
          },
          {
            id: "historia--brasil-colonial--conteudo-interiorizacao",
            title: "interiorização",
          },
          {
            id: "historia--brasil-colonial--conteudo-bandeiras",
            title: "bandeiras",
          },
          {
            id: "historia--brasil-colonial--conteudo-pecuaria",
            title: "pecuária",
          },
          {
            id: "historia--brasil-colonial--conteudo-mineracao",
            title: "mineração",
          },
          {
            id: "historia--brasil-colonial--conteudo-sociedade-e-cultura",
            title: "sociedade e cultura",
          },
          {
            id: "historia--brasil-colonial--conteudo-revoltas",
            title: "revoltas",
          },
          {
            id: "historia--brasil-colonial--conteudo-crise-colonial-e-independencia",
            title: "crise colonial e independência",
          },
        ],
      },
      {
        id: "historia--brasil-imperio",
        prerequisite: "historia--brasil-colonial",
        title: "Brasil Império",
        text: "Primeiro Reinado; Constituição de 1824; Confederação do Equador; Regências e revoltas; Segundo Reinado; parlamentarismo; café; imigração; escravidão; abolicionismo; Guerra do Paraguai; sociedade e cultura; crise monárquica e proclamação da República.",
        level: 2,
        contents: [
          {
            id: "historia--brasil-imperio--conteudo-primeiro-reinado",
            title: "Primeiro Reinado",
          },
          {
            id: "historia--brasil-imperio--conteudo-constituicao-de-1824",
            title: "Constituição de 1824",
          },
          {
            id: "historia--brasil-imperio--conteudo-confederacao-do-equador",
            title: "Confederação do Equador",
          },
          {
            id: "historia--brasil-imperio--conteudo-regencias-e-revoltas",
            title: "Regências e revoltas",
          },
          {
            id: "historia--brasil-imperio--conteudo-segundo-reinado",
            title: "Segundo Reinado",
          },
          {
            id: "historia--brasil-imperio--conteudo-parlamentarismo",
            title: "parlamentarismo",
          },
          {
            id: "historia--brasil-imperio--conteudo-cafe",
            title: "café",
          },
          {
            id: "historia--brasil-imperio--conteudo-imigracao",
            title: "imigração",
          },
          {
            id: "historia--brasil-imperio--conteudo-escravidao",
            title: "escravidão",
          },
          {
            id: "historia--brasil-imperio--conteudo-abolicionismo",
            title: "abolicionismo",
          },
          {
            id: "historia--brasil-imperio--conteudo-guerra-do-paraguai",
            title: "Guerra do Paraguai",
          },
          {
            id: "historia--brasil-imperio--conteudo-sociedade-e-cultura",
            title: "sociedade e cultura",
          },
          {
            id: "historia--brasil-imperio--conteudo-crise-monarquica-e-proclamacao-da-republica",
            title: "crise monárquica e proclamação da República",
          },
        ],
      },
      {
        id: "historia--primeira-republica-e-era-vargas",
        prerequisite: "historia--brasil-imperio",
        title: "Primeira República e Era Vargas",
        text: "República da Espada; oligarquias; coronelismo; café; industrialização; movimentos sociais; Canudos, Contestado e Revolta da Vacina; tenentismo; 1930; governos Vargas; Estado Novo; trabalhismo; propaganda; cultura e relações internacionais.",
        level: 2,
        contents: [
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-republica-da-espada",
            title: "República da Espada",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-oligarquias",
            title: "oligarquias",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-coronelismo",
            title: "coronelismo",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-cafe",
            title: "café",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-industrializacao",
            title: "industrialização",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-movimentos-sociais",
            title: "movimentos sociais",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-canudos-contestado-e-revolta-da-vacina",
            title: "Canudos, Contestado e Revolta da Vacina",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-tenentismo",
            title: "tenentismo",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-1930",
            title: "1930",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-governos-vargas",
            title: "governos Vargas",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-estado-novo",
            title: "Estado Novo",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-trabalhismo",
            title: "trabalhismo",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-propaganda",
            title: "propaganda",
          },
          {
            id: "historia--primeira-republica-e-era-vargas--conteudo-cultura-e-relacoes-internacionais",
            title: "cultura e relações internacionais",
          },
        ],
      },
      {
        id: "historia--mundo-na-primeira-metade-do-seculo-xx",
        prerequisite: "historia--revolucoes-e-seculo-xix",
        title: "Mundo na primeira metade do século XX",
        text: "Primeira Guerra; Revolução Russa; período entreguerras; crise de 1929; fascismo e nazismo; autoritarismos; Segunda Guerra; Holocausto; resistência; transformações sociais, culturais e científicas.",
        level: 3,
        contents: [
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-primeira-guerra",
            title: "Primeira Guerra",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-revolucao-russa",
            title: "Revolução Russa",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-periodo-entreguerras",
            title: "período entreguerras",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-crise-de-1929",
            title: "crise de 1929",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-fascismo-e-nazismo",
            title: "fascismo e nazismo",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-autoritarismos",
            title: "autoritarismos",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-segunda-guerra",
            title: "Segunda Guerra",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-holocausto",
            title: "Holocausto",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-resistencia",
            title: "resistência",
          },
          {
            id: "historia--mundo-na-primeira-metade-do-seculo-xx--conteudo-transformacoes-sociais-culturais-e-cientificas",
            title: "transformações sociais, culturais e científicas",
          },
        ],
      },
      {
        id: "historia--mundo-apos-1945",
        prerequisite: "historia--mundo-na-primeira-metade-do-seculo-xx",
        title: "Mundo após 1945",
        text: "Guerra Fria; descolonização; independências africanas e asiáticas; revoluções chinesa e cubana; guerras da Coreia e do Vietnã; direitos civis; feminismos; ditaduras latino-americanas; Oriente Médio; fim da URSS e reorganização mundial.",
        level: 3,
        contents: [
          {
            id: "historia--mundo-apos-1945--conteudo-guerra-fria",
            title: "Guerra Fria",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-descolonizacao",
            title: "descolonização",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-independencias-africanas-e-asiaticas",
            title: "independências africanas e asiáticas",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-revolucoes-chinesa-e-cubana",
            title: "revoluções chinesa e cubana",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-guerras-da-coreia-e-do-vietna",
            title: "guerras da Coreia e do Vietnã",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-direitos-civis",
            title: "direitos civis",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-feminismos",
            title: "feminismos",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-ditaduras-latino-americanas",
            title: "ditaduras latino-americanas",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-oriente-medio",
            title: "Oriente Médio",
          },
          {
            id: "historia--mundo-apos-1945--conteudo-fim-da-urss-e-reorganizacao-mundial",
            title: "fim da URSS e reorganização mundial",
          },
        ],
      },
      {
        id: "historia--brasil-de-1945-ao-presente",
        prerequisite: "historia--primeira-republica-e-era-vargas",
        title: "Brasil de 1945 ao presente",
        text: "República de 1946; populismo e desenvolvimentismo; governos Dutra, Vargas, JK, Jânio e Jango; golpe de 1964; ditadura; repressão e resistência; economia; abertura; redemocratização; Constituição de 1988; cidadania; movimentos sociais; economia e governos da Nova República.",
        level: 3,
        contents: [
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-republica-de-1946",
            title: "República de 1946",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-populismo-e-desenvolvimentismo",
            title: "populismo e desenvolvimentismo",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-governos-dutra-vargas-jk-janio-e-jango",
            title: "governos Dutra, Vargas, JK, Jânio e Jango",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-golpe-de-1964",
            title: "golpe de 1964",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-ditadura",
            title: "ditadura",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-repressao-e-resistencia",
            title: "repressão e resistência",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-economia",
            title: "economia",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-abertura",
            title: "abertura",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-redemocratizacao",
            title: "redemocratização",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-constituicao-de-1988",
            title: "Constituição de 1988",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-cidadania",
            title: "cidadania",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-movimentos-sociais",
            title: "movimentos sociais",
          },
          {
            id: "historia--brasil-de-1945-ao-presente--conteudo-economia-e-governos-da-nova-republica",
            title: "economia e governos da Nova República",
          },
        ],
      },
      {
        id: "historia--historia-contemporanea-e-temas-sociais",
        prerequisite: "historia--mundo-apos-1945",
        title: "História contemporânea e temas sociais",
        text: "Globalização; democracia e autoritarismo; conflitos recentes; migrações; racismo; relações de gênero; povos indígenas; culturas africanas e afro-brasileiras; trabalho; ciência; ambiente; religiosidade; movimentos sociais; usos políticos da memória.",
        level: 3,
        contents: [
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-globalizacao",
            title: "Globalização",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-democracia-e-autoritarismo",
            title: "democracia e autoritarismo",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-conflitos-recentes",
            title: "conflitos recentes",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-migracoes",
            title: "migrações",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-racismo",
            title: "racismo",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-relacoes-de-genero",
            title: "relações de gênero",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-povos-indigenas",
            title: "povos indígenas",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-culturas-africanas-e-afro-brasileiras",
            title: "culturas africanas e afro-brasileiras",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-trabalho",
            title: "trabalho",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-ciencia",
            title: "ciência",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-ambiente",
            title: "ambiente",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-religiosidade",
            title: "religiosidade",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-movimentos-sociais",
            title: "movimentos sociais",
          },
          {
            id: "historia--historia-contemporanea-e-temas-sociais--conteudo-usos-politicos-da-memoria",
            title: "usos políticos da memória",
          },
        ],
      },
    ],
  },
  {
    id: "portugues-gramatica-e-analise-linguistica",
    title: "Português: gramática e análise linguística",
    topics: [
      {
        id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita",
        title: "Fonologia e escrita",
        text: "Fonema e letra; encontros vocálicos e consonantais; dígrafos; sílaba; tonicidade; ortografia; acentuação; hífen; relação entre fala e escrita; usos dos porquês; convenções gráficas.",
        level: 1,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-fonema-e-letra",
            title: "Fonema e letra",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-encontros-vocalicos-e-consonantais",
            title: "encontros vocálicos e consonantais",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-digrafos",
            title: "dígrafos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-silaba",
            title: "sílaba",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-tonicidade",
            title: "tonicidade",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-ortografia",
            title: "ortografia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-acentuacao",
            title: "acentuação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-hifen",
            title: "hífen",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-relacao-entre-fala-e-escrita",
            title: "relação entre fala e escrita",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-usos-dos-porques",
            title: "usos dos porquês",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita--conteudo-convencoes-graficas",
            title: "convenções gráficas",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras",
        prerequisite: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita",
        title: "Estrutura e formação de palavras",
        text: "Radical; afixos; desinências; vogal temática; derivação; composição; abreviação; siglas; empréstimos; neologismos; famílias de palavras; processos produtivos e efeitos de sentido.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-radical",
            title: "Radical",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-afixos",
            title: "afixos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-desinencias",
            title: "desinências",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-vogal-tematica",
            title: "vogal temática",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-derivacao",
            title: "derivação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-composicao",
            title: "composição",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-abreviacao",
            title: "abreviação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-siglas",
            title: "siglas",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-emprestimos",
            title: "empréstimos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-neologismos",
            title: "neologismos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-familias-de-palavras",
            title: "famílias de palavras",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras--conteudo-processos-produtivos-e-efeitos-de-sentido",
            title: "processos produtivos e efeitos de sentido",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras",
        prerequisite: "portugues-gramatica-e-analise-linguistica--estrutura-e-formacao-de-palavras",
        title: "Classes de palavras",
        text: "Substantivo; artigo; adjetivo; numeral; pronome; verbo; advérbio; preposição; conjunção; interjeição; classificação, flexão e funcionamento em contexto; substantivação e mudança de classe.",
        level: 1,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-substantivo",
            title: "Substantivo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-artigo",
            title: "artigo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-adjetivo",
            title: "adjetivo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-numeral",
            title: "numeral",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-pronome",
            title: "pronome",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-verbo",
            title: "verbo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-adverbio",
            title: "advérbio",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-preposicao",
            title: "preposição",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-conjuncao",
            title: "conjunção",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-interjeicao",
            title: "interjeição",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-classificacao-flexao-e-funcionamento-em-contexto",
            title: "classificação, flexão e funcionamento em contexto",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--classes-de-palavras--conteudo-substantivacao-e-mudanca-de-classe",
            title: "substantivação e mudança de classe",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--verbos",
        prerequisite: "portugues-gramatica-e-analise-linguistica--classes-de-palavras",
        title: "Verbos",
        text: "Tempos e modos; aspecto; formas nominais; conjugação; verbos regulares e irregulares; locuções; correlação temporal; vozes ativa, passiva e reflexiva; valores do imperativo e do subjuntivo.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-tempos-e-modos",
            title: "Tempos e modos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-aspecto",
            title: "aspecto",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-formas-nominais",
            title: "formas nominais",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-conjugacao",
            title: "conjugação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-verbos-regulares-e-irregulares",
            title: "verbos regulares e irregulares",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-locucoes",
            title: "locuções",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-correlacao-temporal",
            title: "correlação temporal",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-vozes-ativa-passiva-e-reflexiva",
            title: "vozes ativa, passiva e reflexiva",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--verbos--conteudo-valores-do-imperativo-e-do-subjuntivo",
            title: "valores do imperativo e do subjuntivo",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao",
        prerequisite: "portugues-gramatica-e-analise-linguistica--classes-de-palavras",
        title: "Sintaxe da oração",
        text: "Frase, oração e período; sujeito e predicado; tipos de sujeito; predicação verbal; objetos; predicativos; complemento nominal; adjuntos; aposto; vocativo; ordem dos termos; análise contextual de funções.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-frase-oracao-e-periodo",
            title: "Frase, oração e período",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-sujeito-e-predicado",
            title: "sujeito e predicado",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-tipos-de-sujeito",
            title: "tipos de sujeito",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-predicacao-verbal",
            title: "predicação verbal",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-objetos",
            title: "objetos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-predicativos",
            title: "predicativos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-complemento-nominal",
            title: "complemento nominal",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-adjuntos",
            title: "adjuntos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-aposto",
            title: "aposto",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-vocativo",
            title: "vocativo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-ordem-dos-termos",
            title: "ordem dos termos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao--conteudo-analise-contextual-de-funcoes",
            title: "análise contextual de funções",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo",
        prerequisite: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao",
        title: "Sintaxe do período",
        text: "Coordenação e subordinação; orações substantivas, adjetivas e adverbiais; orações reduzidas; relações lógico-semânticas; conectivos; reescrita; paralelismo; estruturas correlativas.",
        level: 3,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-coordenacao-e-subordinacao",
            title: "Coordenação e subordinação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-oracoes-substantivas-adjetivas-e-adverbiais",
            title: "orações substantivas, adjetivas e adverbiais",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-oracoes-reduzidas",
            title: "orações reduzidas",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-relacoes-logico-semanticas",
            title: "relações lógico-semânticas",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-conectivos",
            title: "conectivos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-reescrita",
            title: "reescrita",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-paralelismo",
            title: "paralelismo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--sintaxe-do-periodo--conteudo-estruturas-correlativas",
            title: "estruturas correlativas",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao",
        prerequisite: "portugues-gramatica-e-analise-linguistica--sintaxe-da-oracao",
        title: "Relações sintáticas e pontuação",
        text: "Concordância nominal e verbal; regência; crase; colocação pronominal; emprego de pronomes relativos; vírgula, ponto e vírgula, dois-pontos, travessão, parênteses e aspas; efeitos expressivos da pontuação.",
        level: 3,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-concordancia-nominal-e-verbal",
            title: "Concordância nominal e verbal",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-regencia",
            title: "regência",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-crase",
            title: "crase",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-colocacao-pronominal",
            title: "colocação pronominal",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-emprego-de-pronomes-relativos",
            title: "emprego de pronomes relativos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-virgula-ponto-e-virgula-dois-pontos-travessao-parenteses-e-aspas",
            title: "vírgula, ponto e vírgula, dois-pontos, travessão, parênteses e aspas",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--relacoes-sintaticas-e-pontuacao--conteudo-efeitos-expressivos-da-pontuacao",
            title: "efeitos expressivos da pontuação",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica",
        prerequisite: "portugues-gramatica-e-analise-linguistica--fonologia-e-escrita",
        title: "Semântica e pragmática",
        text: "Sinonímia; antonímia; hiperonímia e hiponímia; homonímia; paronímia; polissemia; ambiguidade; denotação e conotação; pressupostos; subentendidos; ironia; atos de fala; modalização; escolhas lexicais.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-sinonimia",
            title: "Sinonímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-antonimia",
            title: "antonímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-hiperonimia-e-hiponimia",
            title: "hiperonímia e hiponímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-homonimia",
            title: "homonímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-paronimia",
            title: "paronímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-polissemia",
            title: "polissemia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-ambiguidade",
            title: "ambiguidade",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-denotacao-e-conotacao",
            title: "denotação e conotação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-pressupostos",
            title: "pressupostos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-subentendidos",
            title: "subentendidos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-ironia",
            title: "ironia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-atos-de-fala",
            title: "atos de fala",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-modalizacao",
            title: "modalização",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica--conteudo-escolhas-lexicais",
            title: "escolhas lexicais",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual",
        prerequisite: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica",
        title: "Coesão e organização textual",
        text: "Referenciação; anáfora e catáfora; substituição; elipse; retomada lexical; conectivos; progressão temática; coerência; relações entre tempos verbais, pronomes e organização do texto.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-referenciacao",
            title: "Referenciação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-anafora-e-catafora",
            title: "anáfora e catáfora",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-substituicao",
            title: "substituição",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-elipse",
            title: "elipse",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-retomada-lexical",
            title: "retomada lexical",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-conectivos",
            title: "conectivos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-progressao-tematica",
            title: "progressão temática",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-coerencia",
            title: "coerência",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--coesao-e-organizacao-textual--conteudo-relacoes-entre-tempos-verbais-pronomes-e-organizacao-do-texto",
            title: "relações entre tempos verbais, pronomes e organização do texto",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem",
        prerequisite: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica",
        title: "Figuras de linguagem",
        text: "Metáfora; comparação; metonímia; personificação; sinestesia; antítese; paradoxo; hipérbole; eufemismo; ironia; gradação; anáfora; elipse; zeugma; pleonasmo; hipérbato; aliteração e assonância.",
        level: 1,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-metafora",
            title: "Metáfora",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-comparacao",
            title: "comparação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-metonimia",
            title: "metonímia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-personificacao",
            title: "personificação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-sinestesia",
            title: "sinestesia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-antitese",
            title: "antítese",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-paradoxo",
            title: "paradoxo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-hiperbole",
            title: "hipérbole",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-eufemismo",
            title: "eufemismo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-ironia",
            title: "ironia",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-gradacao",
            title: "gradação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-anafora",
            title: "anáfora",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-elipse",
            title: "elipse",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-zeugma",
            title: "zeugma",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-pleonasmo",
            title: "pleonasmo",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-hiperbato",
            title: "hipérbato",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--figuras-de-linguagem--conteudo-aliteracao-e-assonancia",
            title: "aliteração e assonância",
          },
        ],
      },
      {
        id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso",
        prerequisite: "portugues-gramatica-e-analise-linguistica--semantica-e-pragmatica",
        title: "Variação linguística e discurso",
        text: "Variações regional, social, histórica e situacional; registro; oralidade; norma-padrão e usos cultos; adequação; preconceito linguístico; identidade; vozes sociais; discursos direto, indireto e indireto livre.",
        level: 2,
        contents: [
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-variacoes-regional-social-historica-e-situacional",
            title: "Variações regional, social, histórica e situacional",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-registro",
            title: "registro",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-oralidade",
            title: "oralidade",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-norma-padrao-e-usos-cultos",
            title: "norma-padrão e usos cultos",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-adequacao",
            title: "adequação",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-preconceito-linguistico",
            title: "preconceito linguístico",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-identidade",
            title: "identidade",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-vozes-sociais",
            title: "vozes sociais",
          },
          {
            id: "portugues-gramatica-e-analise-linguistica--variacao-linguistica-e-discurso--conteudo-discursos-direto-indireto-e-indireto-livre",
            title: "discursos direto, indireto e indireto livre",
          },
        ],
      },
    ],
  },
  {
    id: "literatura",
    title: "Literatura",
    topics: [
      {
        id: "literatura--teoria-e-leitura-literaria",
        title: "Teoria e leitura literária",
        text: "Texto literário e não literário; ficção; representação; autor, narrador e leitor; gêneros lírico, épico/narrativo e dramático; intertextualidade; paródia; paráfrase; metalinguagem; contexto e recepção.",
        level: 2,
        contents: [
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-texto-literario-e-nao-literario",
            title: "Texto literário e não literário",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-ficcao",
            title: "ficção",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-representacao",
            title: "representação",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-autor-narrador-e-leitor",
            title: "autor, narrador e leitor",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-generos-lirico-epico-narrativo-e-dramatico",
            title: "gêneros lírico, épico/narrativo e dramático",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-intertextualidade",
            title: "intertextualidade",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-parodia",
            title: "paródia",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-parafrase",
            title: "paráfrase",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-metalinguagem",
            title: "metalinguagem",
          },
          {
            id: "literatura--teoria-e-leitura-literaria--conteudo-contexto-e-recepcao",
            title: "contexto e recepção",
          },
        ],
      },
      {
        id: "literatura--narrativa",
        prerequisite: "literatura--teoria-e-leitura-literaria",
        title: "Narrativa",
        text: "Enredo; conflito; personagens; narrador; focalização; tempo; espaço; fluxo de consciência; memória; discurso indireto livre; conto, crônica, novela e romance; literatura fantástica; realismo e experimentação.",
        level: 2,
        contents: [
          {
            id: "literatura--narrativa--conteudo-enredo",
            title: "Enredo",
          },
          {
            id: "literatura--narrativa--conteudo-conflito",
            title: "conflito",
          },
          {
            id: "literatura--narrativa--conteudo-personagens",
            title: "personagens",
          },
          {
            id: "literatura--narrativa--conteudo-narrador",
            title: "narrador",
          },
          {
            id: "literatura--narrativa--conteudo-focalizacao",
            title: "focalização",
          },
          {
            id: "literatura--narrativa--conteudo-tempo",
            title: "tempo",
          },
          {
            id: "literatura--narrativa--conteudo-espaco",
            title: "espaço",
          },
          {
            id: "literatura--narrativa--conteudo-fluxo-de-consciencia",
            title: "fluxo de consciência",
          },
          {
            id: "literatura--narrativa--conteudo-memoria",
            title: "memória",
          },
          {
            id: "literatura--narrativa--conteudo-discurso-indireto-livre",
            title: "discurso indireto livre",
          },
          {
            id: "literatura--narrativa--conteudo-conto-cronica-novela-e-romance",
            title: "conto, crônica, novela e romance",
          },
          {
            id: "literatura--narrativa--conteudo-literatura-fantastica",
            title: "literatura fantástica",
          },
          {
            id: "literatura--narrativa--conteudo-realismo-e-experimentacao",
            title: "realismo e experimentação",
          },
        ],
      },
      {
        id: "literatura--poesia-e-teatro",
        prerequisite: "literatura--teoria-e-leitura-literaria",
        title: "Poesia e teatro",
        text: "Eu lírico; verso e estrofe; métrica; ritmo; rima; sonoridade; imagens; formas fixas e verso livre; poesia visual; tragédia, comédia e drama; texto dramático e encenação.",
        level: 2,
        contents: [
          {
            id: "literatura--poesia-e-teatro--conteudo-eu-lirico",
            title: "Eu lírico",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-verso-e-estrofe",
            title: "verso e estrofe",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-metrica",
            title: "métrica",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-ritmo",
            title: "ritmo",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-rima",
            title: "rima",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-sonoridade",
            title: "sonoridade",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-imagens",
            title: "imagens",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-formas-fixas-e-verso-livre",
            title: "formas fixas e verso livre",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-poesia-visual",
            title: "poesia visual",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-tragedia-comedia-e-drama",
            title: "tragédia, comédia e drama",
          },
          {
            id: "literatura--poesia-e-teatro--conteudo-texto-dramatico-e-encenacao",
            title: "texto dramático e encenação",
          },
        ],
      },
      {
        id: "literatura--tradicoes-de-lingua-portuguesa",
        prerequisite: "literatura--teoria-e-leitura-literaria",
        title: "Tradições de língua portuguesa",
        text: "Trovadorismo; cantigas; Humanismo; crônica e teatro vicentino; Classicismo; Camões; epopeia; literatura de informação e catequese no Brasil; Barroco; Arcadismo.",
        level: 2,
        contents: [
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-trovadorismo",
            title: "Trovadorismo",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-cantigas",
            title: "cantigas",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-humanismo",
            title: "Humanismo",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-cronica-e-teatro-vicentino",
            title: "crônica e teatro vicentino",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-classicismo",
            title: "Classicismo",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-camoes",
            title: "Camões",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-epopeia",
            title: "epopeia",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-literatura-de-informacao-e-catequese-no-brasil",
            title: "literatura de informação e catequese no Brasil",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-barroco",
            title: "Barroco",
          },
          {
            id: "literatura--tradicoes-de-lingua-portuguesa--conteudo-arcadismo",
            title: "Arcadismo",
          },
        ],
      },
      {
        id: "literatura--romantismo",
        prerequisite: "literatura--tradicoes-de-lingua-portuguesa",
        title: "Romantismo",
        text: "Romantismo português e brasileiro; nacionalismo; indianismo; subjetividade; ultrarromantismo; condoreirismo; romance urbano, histórico, regional e indianista; escravidão e abolicionismo.",
        level: 2,
        contents: [
          {
            id: "literatura--romantismo--conteudo-romantismo-portugues-e-brasileiro",
            title: "Romantismo português e brasileiro",
          },
          {
            id: "literatura--romantismo--conteudo-nacionalismo",
            title: "nacionalismo",
          },
          {
            id: "literatura--romantismo--conteudo-indianismo",
            title: "indianismo",
          },
          {
            id: "literatura--romantismo--conteudo-subjetividade",
            title: "subjetividade",
          },
          {
            id: "literatura--romantismo--conteudo-ultrarromantismo",
            title: "ultrarromantismo",
          },
          {
            id: "literatura--romantismo--conteudo-condoreirismo",
            title: "condoreirismo",
          },
          {
            id: "literatura--romantismo--conteudo-romance-urbano-historico-regional-e-indianista",
            title: "romance urbano, histórico, regional e indianista",
          },
          {
            id: "literatura--romantismo--conteudo-escravidao-e-abolicionismo",
            title: "escravidão e abolicionismo",
          },
        ],
      },
      {
        id: "literatura--literatura-da-segunda-metade-do-seculo-xix",
        prerequisite: "literatura--romantismo",
        title: "Literatura da segunda metade do século XIX",
        text: "Realismo; Naturalismo; romance psicológico; crítica social; Machado de Assis; Eça de Queirós; Aluísio Azevedo; Parnasianismo; Simbolismo; características, tensões e diferenças entre movimentos.",
        level: 2,
        contents: [
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-realismo",
            title: "Realismo",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-naturalismo",
            title: "Naturalismo",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-romance-psicologico",
            title: "romance psicológico",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-critica-social",
            title: "crítica social",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-machado-de-assis",
            title: "Machado de Assis",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-eca-de-queiros",
            title: "Eça de Queirós",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-aluisio-azevedo",
            title: "Aluísio Azevedo",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-parnasianismo",
            title: "Parnasianismo",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-simbolismo",
            title: "Simbolismo",
          },
          {
            id: "literatura--literatura-da-segunda-metade-do-seculo-xix--conteudo-caracteristicas-tensoes-e-diferencas-entre-movimentos",
            title: "características, tensões e diferenças entre movimentos",
          },
        ],
      },
      {
        id: "literatura--pre-modernismo-e-modernismo",
        prerequisite: "literatura--literatura-da-segunda-metade-do-seculo-xix",
        title: "Pré-modernismo e modernismo",
        text: "Euclides da Cunha; Lima Barreto; Monteiro Lobato; Augusto dos Anjos; vanguardas europeias; Semana de 1922; manifestos; modernismo português; primeira geração brasileira; ruptura, oralidade e identidade nacional.",
        level: 2,
        contents: [
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-euclides-da-cunha",
            title: "Euclides da Cunha",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-lima-barreto",
            title: "Lima Barreto",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-monteiro-lobato",
            title: "Monteiro Lobato",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-augusto-dos-anjos",
            title: "Augusto dos Anjos",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-vanguardas-europeias",
            title: "vanguardas europeias",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-semana-de-1922",
            title: "Semana de 1922",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-manifestos",
            title: "manifestos",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-modernismo-portugues",
            title: "modernismo português",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-primeira-geracao-brasileira",
            title: "primeira geração brasileira",
          },
          {
            id: "literatura--pre-modernismo-e-modernismo--conteudo-ruptura-oralidade-e-identidade-nacional",
            title: "ruptura, oralidade e identidade nacional",
          },
        ],
      },
      {
        id: "literatura--modernismo-de-1930-e-1945",
        prerequisite: "literatura--pre-modernismo-e-modernismo",
        title: "Modernismo de 1930 e 1945",
        text: "Poesia de Drummond, Cecília Meireles, Vinicius e Murilo Mendes; romance de 1930; Rachel de Queiroz, Graciliano Ramos e outros; João Cabral; Guimarães Rosa; Clarice Lispector; novas formas de linguagem e subjetividade.",
        level: 3,
        contents: [
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-poesia-de-drummond-cecilia-meireles-vinicius-e-murilo-mendes",
            title: "Poesia de Drummond, Cecília Meireles, Vinicius e Murilo Mendes",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-romance-de-1930",
            title: "romance de 1930",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-rachel-de-queiroz-graciliano-ramos-e-outros",
            title: "Rachel de Queiroz, Graciliano Ramos e outros",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-joao-cabral",
            title: "João Cabral",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-guimaraes-rosa",
            title: "Guimarães Rosa",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-clarice-lispector",
            title: "Clarice Lispector",
          },
          {
            id: "literatura--modernismo-de-1930-e-1945--conteudo-novas-formas-de-linguagem-e-subjetividade",
            title: "novas formas de linguagem e subjetividade",
          },
        ],
      },
      {
        id: "literatura--producao-contemporanea",
        prerequisite: "literatura--modernismo-de-1930-e-1945",
        title: "Produção contemporânea",
        text: "Pós-1945; concretismo; poesia marginal; conto e crônica; romances contemporâneos; literatura de autoria feminina; literatura negra e indígena; periferias; memória; ditadura; identidades e desigualdades.",
        level: 3,
        contents: [
          {
            id: "literatura--producao-contemporanea--conteudo-pos-1945",
            title: "Pós-1945",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-concretismo",
            title: "concretismo",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-poesia-marginal",
            title: "poesia marginal",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-conto-e-cronica",
            title: "conto e crônica",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-romances-contemporaneos",
            title: "romances contemporâneos",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-literatura-de-autoria-feminina",
            title: "literatura de autoria feminina",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-literatura-negra-e-indigena",
            title: "literatura negra e indígena",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-periferias",
            title: "periferias",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-memoria",
            title: "memória",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-ditadura",
            title: "ditadura",
          },
          {
            id: "literatura--producao-contemporanea--conteudo-identidades-e-desigualdades",
            title: "identidades e desigualdades",
          },
        ],
      },
      {
        id: "literatura--literaturas-africanas-e-diasporas",
        prerequisite: "literatura--teoria-e-leitura-literaria",
        title: "Literaturas africanas e diásporas",
        text: "Produção de países africanos de língua portuguesa; colonialismo e independência; oralidade; tradição; relações de gênero; diáspora; identidades; autores africanos e afro-portugueses; comparação com obras brasileiras e portuguesas.",
        level: 3,
        contents: [
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-producao-de-paises-africanos-de-lingua-portuguesa",
            title: "Produção de países africanos de língua portuguesa",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-colonialismo-e-independencia",
            title: "colonialismo e independência",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-oralidade",
            title: "oralidade",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-tradicao",
            title: "tradição",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-relacoes-de-genero",
            title: "relações de gênero",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-diaspora",
            title: "diáspora",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-identidades",
            title: "identidades",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-autores-africanos-e-afro-portugueses",
            title: "autores africanos e afro-portugueses",
          },
          {
            id: "literatura--literaturas-africanas-e-diasporas--conteudo-comparacao-com-obras-brasileiras-e-portuguesas",
            title: "comparação com obras brasileiras e portuguesas",
          },
        ],
      },
      {
        id: "literatura--obras-integrais-e-comparacao-de-linguagens",
        prerequisite: "literatura--narrativa",
        title: "Obras integrais e comparação de linguagens",
        text: "Leitura das obras exigidas por cada edição; enredo, forma, contexto e passagens; diálogo entre livros; adaptações; quadrinhos; canção; cinema; pintura; relações entre estética e questões sociais. As listas obrigatórias variam por instituição e ano.",
        level: 3,
        contents: [
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-leitura-das-obras-exigidas-por-cada-edicao",
            title: "Leitura das obras exigidas por cada edição",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-enredo-forma-contexto-e-passagens",
            title: "enredo, forma, contexto e passagens",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-dialogo-entre-livros",
            title: "diálogo entre livros",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-adaptacoes",
            title: "adaptações",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-quadrinhos",
            title: "quadrinhos",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-cancao",
            title: "canção",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-cinema",
            title: "cinema",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-pintura",
            title: "pintura",
          },
          {
            id: "literatura--obras-integrais-e-comparacao-de-linguagens--conteudo-relacoes-entre-estetica-e-questoes-sociais-as-listas-obrigatorias-variam-por-instituicao-e-ano",
            title:
              "relações entre estética e questões sociais. As listas obrigatórias variam por instituição e ano",
          },
        ],
      },
    ],
  },
  {
    id: "portugues-interpretacao-e-generos-textuais",
    title: "Português: interpretação e gêneros textuais",
    topics: [
      {
        id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia",
        title: "Compreensão e inferência",
        text: "Tema; assunto; ideia central; tese; informações explícitas; inferências; implícitos; intenção; ponto de vista; distinção entre fato e opinião; efeitos de sentido; relação entre partes do texto.",
        level: 2,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-tema",
            title: "Tema",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-assunto",
            title: "assunto",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-ideia-central",
            title: "ideia central",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-tese",
            title: "tese",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-informacoes-explicitas",
            title: "informações explícitas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-inferencias",
            title: "inferências",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-implicitos",
            title: "implícitos",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-intencao",
            title: "intenção",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-ponto-de-vista",
            title: "ponto de vista",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-distincao-entre-fato-e-opiniao",
            title: "distinção entre fato e opinião",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-efeitos-de-sentido",
            title: "efeitos de sentido",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia--conteudo-relacao-entre-partes-do-texto",
            title: "relação entre partes do texto",
          },
        ],
      },
      {
        id: "portugues-interpretacao-e-generos-textuais--argumentacao",
        prerequisite: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia",
        title: "Argumentação",
        text: "Tese e argumentos; exemplos; dados; autoridade; causa e consequência; comparação; concessão; refutação; contra-argumento; falácias; consistência; persuasão; marcas de opinião e modalização.",
        level: 3,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-tese-e-argumentos",
            title: "Tese e argumentos",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-exemplos",
            title: "exemplos",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-dados",
            title: "dados",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-autoridade",
            title: "autoridade",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-causa-e-consequencia",
            title: "causa e consequência",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-comparacao",
            title: "comparação",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-concessao",
            title: "concessão",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-refutacao",
            title: "refutação",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-contra-argumento",
            title: "contra-argumento",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-falacias",
            title: "falácias",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-consistencia",
            title: "consistência",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-persuasao",
            title: "persuasão",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--argumentacao--conteudo-marcas-de-opiniao-e-modalizacao",
            title: "marcas de opinião e modalização",
          },
        ],
      },
      {
        id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais",
        prerequisite: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia",
        title: "Gêneros e tipos textuais",
        text: "Narração; descrição; exposição; argumentação; injunção; notícia; reportagem; editorial; artigo; entrevista; resenha; crônica; divulgação científica; propaganda; textos legais e instrucionais; cartas e gêneros digitais.",
        level: 1,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-narracao",
            title: "Narração",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-descricao",
            title: "descrição",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-exposicao",
            title: "exposição",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-argumentacao",
            title: "argumentação",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-injuncao",
            title: "injunção",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-noticia",
            title: "notícia",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-reportagem",
            title: "reportagem",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-editorial",
            title: "editorial",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-artigo",
            title: "artigo",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-entrevista",
            title: "entrevista",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-resenha",
            title: "resenha",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-cronica",
            title: "crônica",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-divulgacao-cientifica",
            title: "divulgação científica",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-propaganda",
            title: "propaganda",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-textos-legais-e-instrucionais",
            title: "textos legais e instrucionais",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--generos-e-tipos-textuais--conteudo-cartas-e-generos-digitais",
            title: "cartas e gêneros digitais",
          },
        ],
      },
      {
        id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao",
        prerequisite: "portugues-interpretacao-e-generos-textuais--compreensao-e-inferencia",
        title: "Linguagem e comunicação",
        text: "Elementos da comunicação; funções da linguagem; contexto de produção e circulação; público-alvo; suporte; registro; intertextualidade; interdiscursividade; polifonia; discurso e relações de poder.",
        level: 1,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-elementos-da-comunicacao",
            title: "Elementos da comunicação",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-funcoes-da-linguagem",
            title: "funções da linguagem",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-contexto-de-producao-e-circulacao",
            title: "contexto de produção e circulação",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-publico-alvo",
            title: "público-alvo",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-suporte",
            title: "suporte",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-registro",
            title: "registro",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-intertextualidade",
            title: "intertextualidade",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-interdiscursividade",
            title: "interdiscursividade",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-polifonia",
            title: "polifonia",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao--conteudo-discurso-e-relacoes-de-poder",
            title: "discurso e relações de poder",
          },
        ],
      },
      {
        id: "portugues-interpretacao-e-generos-textuais--textos-multimodais",
        prerequisite: "portugues-interpretacao-e-generos-textuais--linguagem-e-comunicacao",
        title: "Textos multimodais",
        text: "Charges; cartuns; tirinhas; memes; infográficos; mapas; gráficos; fotografias; anúncios; campanhas; relações entre imagem e palavra; humor; ironia; composição visual e leitura crítica de mídias.",
        level: 2,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-charges",
            title: "Charges",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-cartuns",
            title: "cartuns",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-tirinhas",
            title: "tirinhas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-memes",
            title: "memes",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-infograficos",
            title: "infográficos",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-mapas",
            title: "mapas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-graficos",
            title: "gráficos",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-fotografias",
            title: "fotografias",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-anuncios",
            title: "anúncios",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-campanhas",
            title: "campanhas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-relacoes-entre-imagem-e-palavra",
            title: "relações entre imagem e palavra",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-humor",
            title: "humor",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-ironia",
            title: "ironia",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--textos-multimodais--conteudo-composicao-visual-e-leitura-critica-de-midias",
            title: "composição visual e leitura crítica de mídias",
          },
        ],
      },
      {
        id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos",
        prerequisite: "portugues-interpretacao-e-generos-textuais--argumentacao",
        title: "Síntese e confronto de textos",
        text: "Resumo; paráfrase; comparação de perspectivas; relações de concordância e oposição; leitura de coletâneas; seleção de informações; verificação de fontes; desinformação e confiabilidade.",
        level: 3,
        contents: [
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-resumo",
            title: "Resumo",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-parafrase",
            title: "paráfrase",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-comparacao-de-perspectivas",
            title: "comparação de perspectivas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-relacoes-de-concordancia-e-oposicao",
            title: "relações de concordância e oposição",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-leitura-de-coletaneas",
            title: "leitura de coletâneas",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-selecao-de-informacoes",
            title: "seleção de informações",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-verificacao-de-fontes",
            title: "verificação de fontes",
          },
          {
            id: "portugues-interpretacao-e-generos-textuais--sintese-e-confronto-de-textos--conteudo-desinformacao-e-confiabilidade",
            title: "desinformação e confiabilidade",
          },
        ],
      },
    ],
  },
  {
    id: "redacao-e-producao-textual",
    title: "Redação e produção textual",
    topics: [
      {
        id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta",
        title: "Planejamento e leitura da proposta",
        text: "Tema e recorte; comando; gênero; finalidade; interlocutor; coletânea; delimitação do problema; seleção de repertório; projeto de texto; adequação ao espaço disponível e revisão.",
        level: 2,
        contents: [
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-tema-e-recorte",
            title: "Tema e recorte",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-comando",
            title: "comando",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-genero",
            title: "gênero",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-finalidade",
            title: "finalidade",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-interlocutor",
            title: "interlocutor",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-coletanea",
            title: "coletânea",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-delimitacao-do-problema",
            title: "delimitação do problema",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-selecao-de-repertorio",
            title: "seleção de repertório",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-projeto-de-texto",
            title: "projeto de texto",
          },
          {
            id: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta--conteudo-adequacao-ao-espaco-disponivel-e-revisao",
            title: "adequação ao espaço disponível e revisão",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--dissertacao-argumentativa",
        prerequisite: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta",
        title: "Dissertação argumentativa",
        text: "Introdução; tese; desenvolvimento; argumentos; exemplos; explicação; articulação entre parágrafos; conclusão; coerência; progressão; contra-argumentação; autoria e repertório pertinente.",
        level: 3,
        contents: [
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-introducao",
            title: "Introdução",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-tese",
            title: "tese",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-desenvolvimento",
            title: "desenvolvimento",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-argumentos",
            title: "argumentos",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-exemplos",
            title: "exemplos",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-explicacao",
            title: "explicação",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-articulacao-entre-paragrafos",
            title: "articulação entre parágrafos",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-conclusao",
            title: "conclusão",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-coerencia",
            title: "coerência",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-progressao",
            title: "progressão",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-contra-argumentacao",
            title: "contra-argumentação",
          },
          {
            id: "redacao-e-producao-textual--dissertacao-argumentativa--conteudo-autoria-e-repertorio-pertinente",
            title: "autoria e repertório pertinente",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--redacao-no-modelo-enem",
        prerequisite: "redacao-e-producao-textual--dissertacao-argumentativa",
        title: "Redação no modelo Enem",
        text: "Compreensão do tema; texto dissertativo-argumentativo; domínio da escrita formal; organização e seleção de argumentos; coesão; proposta de intervenção relacionada ao problema e respeito aos direitos humanos. Os critérios devem ser conferidos na cartilha da edição.",
        level: 3,
        contents: [
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-compreensao-do-tema",
            title: "Compreensão do tema",
          },
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-texto-dissertativo-argumentativo",
            title: "texto dissertativo-argumentativo",
          },
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-dominio-da-escrita-formal",
            title: "domínio da escrita formal",
          },
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-organizacao-e-selecao-de-argumentos",
            title: "organização e seleção de argumentos",
          },
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-coesao",
            title: "coesão",
          },
          {
            id: "redacao-e-producao-textual--redacao-no-modelo-enem--conteudo-proposta-de-intervencao-relacionada-ao-problema-e-respeito-aos-direitos-humanos-os-criterios-devem-ser-conferidos-na-cartilha-da-edicao",
            title:
              "proposta de intervenção relacionada ao problema e respeito aos direitos humanos. Os critérios devem ser conferidos na cartilha da edição",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--outros-generos-de-vestibulares",
        prerequisite: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta",
        title: "Outros gêneros de vestibulares",
        text: "Carta pessoal, aberta e argumentativa; artigo de opinião; editorial; manifesto; discurso; crônica; conto; relato; resenha; resumo; textos de divulgação; respostas argumentativas; adequação às características pedidas pela banca.",
        level: 3,
        contents: [
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-carta-pessoal-aberta-e-argumentativa",
            title: "Carta pessoal, aberta e argumentativa",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-artigo-de-opiniao",
            title: "artigo de opinião",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-editorial",
            title: "editorial",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-manifesto",
            title: "manifesto",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-discurso",
            title: "discurso",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-cronica",
            title: "crônica",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-conto",
            title: "conto",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-relato",
            title: "relato",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-resenha",
            title: "resenha",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-resumo",
            title: "resumo",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-textos-de-divulgacao",
            title: "textos de divulgação",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-respostas-argumentativas",
            title: "respostas argumentativas",
          },
          {
            id: "redacao-e-producao-textual--outros-generos-de-vestibulares--conteudo-adequacao-as-caracteristicas-pedidas-pela-banca",
            title: "adequação às características pedidas pela banca",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--recursos-de-escrita",
        prerequisite: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta",
        title: "Recursos de escrita",
        text: "Título quando solicitado; impessoalidade ou voz pessoal conforme gênero; escolha vocabular; precisão; exemplos; citações; paráfrases; repertório cultural; conectivos; períodos; pontuação; concisão; revisão gramatical.",
        level: 2,
        contents: [
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-titulo-quando-solicitado",
            title: "Título quando solicitado",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-impessoalidade-ou-voz-pessoal-conforme-genero",
            title: "impessoalidade ou voz pessoal conforme gênero",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-escolha-vocabular",
            title: "escolha vocabular",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-precisao",
            title: "precisão",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-exemplos",
            title: "exemplos",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-citacoes",
            title: "citações",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-parafrases",
            title: "paráfrases",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-repertorio-cultural",
            title: "repertório cultural",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-conectivos",
            title: "conectivos",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-periodos",
            title: "períodos",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-pontuacao",
            title: "pontuação",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-concisao",
            title: "concisão",
          },
          {
            id: "redacao-e-producao-textual--recursos-de-escrita--conteudo-revisao-gramatical",
            title: "revisão gramatical",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--problemas-recorrentes",
        prerequisite: "redacao-e-producao-textual--recursos-de-escrita",
        title: "Problemas recorrentes",
        text: "Fuga ou tangenciamento; cópia da coletânea; generalizações; contradições; circularidade; argumento sem explicação; repertório decorativo; desrespeito ao gênero; ambiguidade; falhas de coesão; conclusões desconectadas.",
        level: 2,
        contents: [
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-fuga-ou-tangenciamento",
            title: "Fuga ou tangenciamento",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-copia-da-coletanea",
            title: "cópia da coletânea",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-generalizacoes",
            title: "generalizações",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-contradicoes",
            title: "contradições",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-circularidade",
            title: "circularidade",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-argumento-sem-explicacao",
            title: "argumento sem explicação",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-repertorio-decorativo",
            title: "repertório decorativo",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-desrespeito-ao-genero",
            title: "desrespeito ao gênero",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-ambiguidade",
            title: "ambiguidade",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-falhas-de-coesao",
            title: "falhas de coesão",
          },
          {
            id: "redacao-e-producao-textual--problemas-recorrentes--conteudo-conclusoes-desconectadas",
            title: "conclusões desconectadas",
          },
        ],
      },
      {
        id: "redacao-e-producao-textual--eixos-para-repertorio",
        prerequisite: "redacao-e-producao-textual--planejamento-e-leitura-da-proposta",
        title: "Eixos para repertório",
        text: "Educação; saúde; ambiente; tecnologia; trabalho; cidadania; direitos; desigualdade; raça e gênero; cultura; ciência; mobilidade; moradia; segurança; comunicação; consumo; alimentação; envelhecimento; infância e juventude.",
        level: 2,
        contents: [
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-educacao",
            title: "Educação",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-saude",
            title: "saúde",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-ambiente",
            title: "ambiente",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-tecnologia",
            title: "tecnologia",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-trabalho",
            title: "trabalho",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-cidadania",
            title: "cidadania",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-direitos",
            title: "direitos",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-desigualdade",
            title: "desigualdade",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-raca-e-genero",
            title: "raça e gênero",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-cultura",
            title: "cultura",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-ciencia",
            title: "ciência",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-mobilidade",
            title: "mobilidade",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-moradia",
            title: "moradia",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-seguranca",
            title: "segurança",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-comunicacao",
            title: "comunicação",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-consumo",
            title: "consumo",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-alimentacao",
            title: "alimentação",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-envelhecimento",
            title: "envelhecimento",
          },
          {
            id: "redacao-e-producao-textual--eixos-para-repertorio--conteudo-infancia-e-juventude",
            title: "infância e juventude",
          },
        ],
      },
    ],
  },
  {
    id: "ingles",
    title: "Inglês",
    topics: [
      {
        id: "ingles--leitura-e-vocabulario",
        title: "Leitura e vocabulário",
        text: "Ideia central; informações específicas; inferência; intenção; opinião; contexto; cognatos e falsos cognatos; palavras-chave; formação de palavras; prefixos e sufixos; expressões idiomáticas; phrasal verbs; sentido figurado.",
        level: 2,
        contents: [
          {
            id: "ingles--leitura-e-vocabulario--conteudo-ideia-central",
            title: "Ideia central",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-informacoes-especificas",
            title: "informações específicas",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-inferencia",
            title: "inferência",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-intencao",
            title: "intenção",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-opiniao",
            title: "opinião",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-contexto",
            title: "contexto",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-cognatos-e-falsos-cognatos",
            title: "cognatos e falsos cognatos",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-palavras-chave",
            title: "palavras-chave",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-formacao-de-palavras",
            title: "formação de palavras",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-prefixos-e-sufixos",
            title: "prefixos e sufixos",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-expressoes-idiomaticas",
            title: "expressões idiomáticas",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-phrasal-verbs",
            title: "phrasal verbs",
          },
          {
            id: "ingles--leitura-e-vocabulario--conteudo-sentido-figurado",
            title: "sentido figurado",
          },
        ],
      },
      {
        id: "ingles--classes-e-grupos-nominais",
        prerequisite: "ingles--leitura-e-vocabulario",
        title: "Classes e grupos nominais",
        text: "Substantivos contáveis e incontáveis; plural; artigos; pronomes pessoais, possessivos, reflexivos, demonstrativos, relativos e indefinidos; adjetivos; advérbios; comparativos e superlativos; quantificadores; ordem dos termos.",
        level: 1,
        contents: [
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-substantivos-contaveis-e-incontaveis",
            title: "Substantivos contáveis e incontáveis",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-plural",
            title: "plural",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-artigos",
            title: "artigos",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-pronomes-pessoais-possessivos-reflexivos-demonstrativos-relativos-e-indefinidos",
            title:
              "pronomes pessoais, possessivos, reflexivos, demonstrativos, relativos e indefinidos",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-adjetivos",
            title: "adjetivos",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-adverbios",
            title: "advérbios",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-comparativos-e-superlativos",
            title: "comparativos e superlativos",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-quantificadores",
            title: "quantificadores",
          },
          {
            id: "ingles--classes-e-grupos-nominais--conteudo-ordem-dos-termos",
            title: "ordem dos termos",
          },
        ],
      },
      {
        id: "ingles--sistema-verbal",
        prerequisite: "ingles--leitura-e-vocabulario",
        title: "Sistema verbal",
        text: "Present e past simple e continuous; present e past perfect; perfect continuous; formas de futuro; verbos regulares e irregulares; auxiliares; negativas e perguntas; imperativo; gerúndio e infinitivo.",
        level: 2,
        contents: [
          {
            id: "ingles--sistema-verbal--conteudo-present-e-past-simple-e-continuous",
            title: "Present e past simple e continuous",
          },
          {
            id: "ingles--sistema-verbal--conteudo-present-e-past-perfect",
            title: "present e past perfect",
          },
          {
            id: "ingles--sistema-verbal--conteudo-perfect-continuous",
            title: "perfect continuous",
          },
          {
            id: "ingles--sistema-verbal--conteudo-formas-de-futuro",
            title: "formas de futuro",
          },
          {
            id: "ingles--sistema-verbal--conteudo-verbos-regulares-e-irregulares",
            title: "verbos regulares e irregulares",
          },
          {
            id: "ingles--sistema-verbal--conteudo-auxiliares",
            title: "auxiliares",
          },
          {
            id: "ingles--sistema-verbal--conteudo-negativas-e-perguntas",
            title: "negativas e perguntas",
          },
          {
            id: "ingles--sistema-verbal--conteudo-imperativo",
            title: "imperativo",
          },
          {
            id: "ingles--sistema-verbal--conteudo-gerundio-e-infinitivo",
            title: "gerúndio e infinitivo",
          },
        ],
      },
      {
        id: "ingles--estruturas-e-relacoes",
        prerequisite: "ingles--sistema-verbal",
        title: "Estruturas e relações",
        text: "Modal verbs; voz passiva; reported speech; conditionals; wish; relative clauses; question tags; perguntas indiretas; preposições; conectivos; causa, oposição, condição, tempo e finalidade.",
        level: 3,
        contents: [
          {
            id: "ingles--estruturas-e-relacoes--conteudo-modal-verbs",
            title: "Modal verbs",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-voz-passiva",
            title: "voz passiva",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-reported-speech",
            title: "reported speech",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-conditionals",
            title: "conditionals",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-wish",
            title: "wish",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-relative-clauses",
            title: "relative clauses",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-question-tags",
            title: "question tags",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-perguntas-indiretas",
            title: "perguntas indiretas",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-preposicoes",
            title: "preposições",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-conectivos",
            title: "conectivos",
          },
          {
            id: "ingles--estruturas-e-relacoes--conteudo-causa-oposicao-condicao-tempo-e-finalidade",
            title: "causa, oposição, condição, tempo e finalidade",
          },
        ],
      },
      {
        id: "ingles--generos-e-cultura",
        prerequisite: "ingles--leitura-e-vocabulario",
        title: "Gêneros e cultura",
        text: "Notícias; artigos; publicidade; cartuns; letras de canção; poemas; textos científicos e digitais; humor; ironia; variedades do inglês; temas sociais e culturais; relação entre linguagem e contexto.",
        level: 2,
        contents: [
          {
            id: "ingles--generos-e-cultura--conteudo-noticias",
            title: "Notícias",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-artigos",
            title: "artigos",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-publicidade",
            title: "publicidade",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-cartuns",
            title: "cartuns",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-letras-de-cancao",
            title: "letras de canção",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-poemas",
            title: "poemas",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-textos-cientificos-e-digitais",
            title: "textos científicos e digitais",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-humor",
            title: "humor",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-ironia",
            title: "ironia",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-variedades-do-ingles",
            title: "variedades do inglês",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-temas-sociais-e-culturais",
            title: "temas sociais e culturais",
          },
          {
            id: "ingles--generos-e-cultura--conteudo-relacao-entre-linguagem-e-contexto",
            title: "relação entre linguagem e contexto",
          },
        ],
      },
    ],
  },
  {
    id: "espanhol",
    title: "Espanhol",
    topics: [
      {
        id: "espanhol--leitura-e-vocabulario",
        title: "Leitura e vocabulário",
        text: "Compreensão global e específica; inferência; intenção; pontos de vista; cognatos; falsos amigos; palavras heterogenéricas, heterotônicas e heterossemânticas; expressões; sentidos contextuais e figurados.",
        level: 2,
        contents: [
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-compreensao-global-e-especifica",
            title: "Compreensão global e específica",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-inferencia",
            title: "inferência",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-intencao",
            title: "intenção",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-pontos-de-vista",
            title: "pontos de vista",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-cognatos",
            title: "cognatos",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-falsos-amigos",
            title: "falsos amigos",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-palavras-heterogenericas-heterotonicas-e-heterossemanticas",
            title: "palavras heterogenéricas, heterotônicas e heterossemânticas",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-expressoes",
            title: "expressões",
          },
          {
            id: "espanhol--leitura-e-vocabulario--conteudo-sentidos-contextuais-e-figurados",
            title: "sentidos contextuais e figurados",
          },
        ],
      },
      {
        id: "espanhol--escrita-e-classes-de-palavras",
        prerequisite: "espanhol--leitura-e-vocabulario",
        title: "Escrita e classes de palavras",
        text: "Ortografia; acentuação; artigos; substantivos; gênero e número; adjetivos; comparativos e superlativos; pronomes; demonstrativos; possessivos; indefinidos; advérbios; quantificadores; preposições e conjunções.",
        level: 1,
        contents: [
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-ortografia",
            title: "Ortografia",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-acentuacao",
            title: "acentuação",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-artigos",
            title: "artigos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-substantivos",
            title: "substantivos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-genero-e-numero",
            title: "gênero e número",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-adjetivos",
            title: "adjetivos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-comparativos-e-superlativos",
            title: "comparativos e superlativos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-pronomes",
            title: "pronomes",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-demonstrativos",
            title: "demonstrativos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-possessivos",
            title: "possessivos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-indefinidos",
            title: "indefinidos",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-adverbios",
            title: "advérbios",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-quantificadores",
            title: "quantificadores",
          },
          {
            id: "espanhol--escrita-e-classes-de-palavras--conteudo-preposicoes-e-conjuncoes",
            title: "preposições e conjunções",
          },
        ],
      },
      {
        id: "espanhol--verbos-e-estruturas",
        prerequisite: "espanhol--leitura-e-vocabulario",
        title: "Verbos e estruturas",
        text: "Tempos do indicativo; subjuntivo; imperativo; formas não pessoais; perífrases; ser, estar, haber e tener; pretéritos; verbos irregulares; gustar e semelhantes; voz passiva; condicional; discurso indireto.",
        level: 2,
        contents: [
          {
            id: "espanhol--verbos-e-estruturas--conteudo-tempos-do-indicativo",
            title: "Tempos do indicativo",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-subjuntivo",
            title: "subjuntivo",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-imperativo",
            title: "imperativo",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-formas-nao-pessoais",
            title: "formas não pessoais",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-perifrases",
            title: "perífrases",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-ser-estar-haber-e-tener",
            title: "ser, estar, haber e tener",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-preteritos",
            title: "pretéritos",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-verbos-irregulares",
            title: "verbos irregulares",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-gustar-e-semelhantes",
            title: "gustar e semelhantes",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-voz-passiva",
            title: "voz passiva",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-condicional",
            title: "condicional",
          },
          {
            id: "espanhol--verbos-e-estruturas--conteudo-discurso-indireto",
            title: "discurso indireto",
          },
        ],
      },
      {
        id: "espanhol--usos-especificos",
        prerequisite: "espanhol--verbos-e-estruturas",
        title: "Usos específicos",
        text: "Colocação pronominal; complemento direto e indireto; lo; apócope; muy e mucho; por e para; sino e si no; tú, vos, usted e ustedes; voseo; conectores; relações lógico-semânticas.",
        level: 2,
        contents: [
          {
            id: "espanhol--usos-especificos--conteudo-colocacao-pronominal",
            title: "Colocação pronominal",
          },
          {
            id: "espanhol--usos-especificos--conteudo-complemento-direto-e-indireto",
            title: "complemento direto e indireto",
          },
          {
            id: "espanhol--usos-especificos--conteudo-lo",
            title: "lo",
          },
          {
            id: "espanhol--usos-especificos--conteudo-apocope",
            title: "apócope",
          },
          {
            id: "espanhol--usos-especificos--conteudo-muy-e-mucho",
            title: "muy e mucho",
          },
          {
            id: "espanhol--usos-especificos--conteudo-por-e-para",
            title: "por e para",
          },
          {
            id: "espanhol--usos-especificos--conteudo-sino-e-si-no",
            title: "sino e si no",
          },
          {
            id: "espanhol--usos-especificos--conteudo-tu-vos-usted-e-ustedes",
            title: "tú, vos, usted e ustedes",
          },
          {
            id: "espanhol--usos-especificos--conteudo-voseo",
            title: "voseo",
          },
          {
            id: "espanhol--usos-especificos--conteudo-conectores",
            title: "conectores",
          },
          {
            id: "espanhol--usos-especificos--conteudo-relacoes-logico-semanticas",
            title: "relações lógico-semânticas",
          },
        ],
      },
      {
        id: "espanhol--generos-e-diversidade-cultural",
        prerequisite: "espanhol--leitura-e-vocabulario",
        title: "Gêneros e diversidade cultural",
        text: "Artigos; notícias; anúncios; cartuns; canções; poemas; variedades do espanhol; culturas hispano-americanas; identidades; migração; questões sociais e leitura crítica.",
        level: 2,
        contents: [
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-artigos",
            title: "Artigos",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-noticias",
            title: "notícias",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-anuncios",
            title: "anúncios",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-cartuns",
            title: "cartuns",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-cancoes",
            title: "canções",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-poemas",
            title: "poemas",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-variedades-do-espanhol",
            title: "variedades do espanhol",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-culturas-hispano-americanas",
            title: "culturas hispano-americanas",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-identidades",
            title: "identidades",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-migracao",
            title: "migração",
          },
          {
            id: "espanhol--generos-e-diversidade-cultural--conteudo-questoes-sociais-e-leitura-critica",
            title: "questões sociais e leitura crítica",
          },
        ],
      },
    ],
  },
  {
    id: "filosofia",
    title: "Filosofia",
    topics: [
      {
        id: "filosofia--introducao-e-pensamento-antigo",
        title: "Introdução e pensamento antigo",
        text: "Mito e filosofia; argumentação; conceitos; pré-socráticos; natureza; Sócrates; sofistas; Platão; Aristóteles; helenismo; estoicismo; epicurismo; ceticismo.",
        level: 2,
        contents: [
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-mito-e-filosofia",
            title: "Mito e filosofia",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-argumentacao",
            title: "argumentação",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-conceitos",
            title: "conceitos",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-pre-socraticos",
            title: "pré-socráticos",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-natureza",
            title: "natureza",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-socrates",
            title: "Sócrates",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-sofistas",
            title: "sofistas",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-platao",
            title: "Platão",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-aristoteles",
            title: "Aristóteles",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-helenismo",
            title: "helenismo",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-estoicismo",
            title: "estoicismo",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-epicurismo",
            title: "epicurismo",
          },
          {
            id: "filosofia--introducao-e-pensamento-antigo--conteudo-ceticismo",
            title: "ceticismo",
          },
        ],
      },
      {
        id: "filosofia--conhecimento-e-ciencia",
        prerequisite: "filosofia--introducao-e-pensamento-antigo",
        title: "Conhecimento e ciência",
        text: "Sujeito e objeto; razão e experiência; verdade; opinião; racionalismo; empirismo; criticismo; Descartes; Locke; Hume; Kant; método científico; indução; dedução; falsificação; paradigmas; limites da ciência.",
        level: 3,
        contents: [
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-sujeito-e-objeto",
            title: "Sujeito e objeto",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-razao-e-experiencia",
            title: "razão e experiência",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-verdade",
            title: "verdade",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-opiniao",
            title: "opinião",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-racionalismo",
            title: "racionalismo",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-empirismo",
            title: "empirismo",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-criticismo",
            title: "criticismo",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-descartes",
            title: "Descartes",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-locke",
            title: "Locke",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-hume",
            title: "Hume",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-kant",
            title: "Kant",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-metodo-cientifico",
            title: "método científico",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-inducao",
            title: "indução",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-deducao",
            title: "dedução",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-falsificacao",
            title: "falsificação",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-paradigmas",
            title: "paradigmas",
          },
          {
            id: "filosofia--conhecimento-e-ciencia--conteudo-limites-da-ciencia",
            title: "limites da ciência",
          },
        ],
      },
      {
        id: "filosofia--logica",
        prerequisite: "filosofia--introducao-e-pensamento-antigo",
        title: "Lógica",
        text: "Conceitos e proposições; argumentos; premissas e conclusão; validade e verdade; silogismos; contradição; falácias; análise de raciocínios e linguagem argumentativa.",
        level: 3,
        contents: [
          {
            id: "filosofia--logica--conteudo-conceitos-e-proposicoes",
            title: "Conceitos e proposições",
          },
          {
            id: "filosofia--logica--conteudo-argumentos",
            title: "argumentos",
          },
          {
            id: "filosofia--logica--conteudo-premissas-e-conclusao",
            title: "premissas e conclusão",
          },
          {
            id: "filosofia--logica--conteudo-validade-e-verdade",
            title: "validade e verdade",
          },
          {
            id: "filosofia--logica--conteudo-silogismos",
            title: "silogismos",
          },
          {
            id: "filosofia--logica--conteudo-contradicao",
            title: "contradição",
          },
          {
            id: "filosofia--logica--conteudo-falacias",
            title: "falácias",
          },
          {
            id: "filosofia--logica--conteudo-analise-de-raciocinios-e-linguagem-argumentativa",
            title: "análise de raciocínios e linguagem argumentativa",
          },
        ],
      },
      {
        id: "filosofia--etica",
        prerequisite: "filosofia--introducao-e-pensamento-antigo",
        title: "Ética",
        text: "Virtude; felicidade; dever; liberdade; responsabilidade; autonomia; ética aristotélica e kantiana; utilitarismo; relativismo; dilemas morais; cuidado; alteridade; bioética e ética ambiental.",
        level: 2,
        contents: [
          {
            id: "filosofia--etica--conteudo-virtude",
            title: "Virtude",
          },
          {
            id: "filosofia--etica--conteudo-felicidade",
            title: "felicidade",
          },
          {
            id: "filosofia--etica--conteudo-dever",
            title: "dever",
          },
          {
            id: "filosofia--etica--conteudo-liberdade",
            title: "liberdade",
          },
          {
            id: "filosofia--etica--conteudo-responsabilidade",
            title: "responsabilidade",
          },
          {
            id: "filosofia--etica--conteudo-autonomia",
            title: "autonomia",
          },
          {
            id: "filosofia--etica--conteudo-etica-aristotelica-e-kantiana",
            title: "ética aristotélica e kantiana",
          },
          {
            id: "filosofia--etica--conteudo-utilitarismo",
            title: "utilitarismo",
          },
          {
            id: "filosofia--etica--conteudo-relativismo",
            title: "relativismo",
          },
          {
            id: "filosofia--etica--conteudo-dilemas-morais",
            title: "dilemas morais",
          },
          {
            id: "filosofia--etica--conteudo-cuidado",
            title: "cuidado",
          },
          {
            id: "filosofia--etica--conteudo-alteridade",
            title: "alteridade",
          },
          {
            id: "filosofia--etica--conteudo-bioetica-e-etica-ambiental",
            title: "bioética e ética ambiental",
          },
        ],
      },
      {
        id: "filosofia--politica",
        prerequisite: "filosofia--etica",
        title: "Política",
        text: "Justiça; poder; Estado; cidadania; democracia; autoridade; Maquiavel; contratualismo de Hobbes, Locke e Rousseau; liberalismo; Marx; direitos; igualdade; liberdade e formas de dominação.",
        level: 3,
        contents: [
          {
            id: "filosofia--politica--conteudo-justica",
            title: "Justiça",
          },
          {
            id: "filosofia--politica--conteudo-poder",
            title: "poder",
          },
          {
            id: "filosofia--politica--conteudo-estado",
            title: "Estado",
          },
          {
            id: "filosofia--politica--conteudo-cidadania",
            title: "cidadania",
          },
          {
            id: "filosofia--politica--conteudo-democracia",
            title: "democracia",
          },
          {
            id: "filosofia--politica--conteudo-autoridade",
            title: "autoridade",
          },
          {
            id: "filosofia--politica--conteudo-maquiavel",
            title: "Maquiavel",
          },
          {
            id: "filosofia--politica--conteudo-contratualismo-de-hobbes-locke-e-rousseau",
            title: "contratualismo de Hobbes, Locke e Rousseau",
          },
          {
            id: "filosofia--politica--conteudo-liberalismo",
            title: "liberalismo",
          },
          {
            id: "filosofia--politica--conteudo-marx",
            title: "Marx",
          },
          {
            id: "filosofia--politica--conteudo-direitos",
            title: "direitos",
          },
          {
            id: "filosofia--politica--conteudo-igualdade",
            title: "igualdade",
          },
          {
            id: "filosofia--politica--conteudo-liberdade-e-formas-de-dominacao",
            title: "liberdade e formas de dominação",
          },
        ],
      },
      {
        id: "filosofia--filosofia-medieval-e-moderna",
        prerequisite: "filosofia--introducao-e-pensamento-antigo",
        title: "Filosofia medieval e moderna",
        text: "Fé e razão; Agostinho; Tomás de Aquino; patrística e escolástica; humanismo; Renascimento; formação do pensamento moderno; Iluminismo; secularização.",
        level: 3,
        contents: [
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-fe-e-razao",
            title: "Fé e razão",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-agostinho",
            title: "Agostinho",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-tomas-de-aquino",
            title: "Tomás de Aquino",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-patristica-e-escolastica",
            title: "patrística e escolástica",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-humanismo",
            title: "humanismo",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-renascimento",
            title: "Renascimento",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-formacao-do-pensamento-moderno",
            title: "formação do pensamento moderno",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-iluminismo",
            title: "Iluminismo",
          },
          {
            id: "filosofia--filosofia-medieval-e-moderna--conteudo-secularizacao",
            title: "secularização",
          },
        ],
      },
      {
        id: "filosofia--filosofia-contemporanea",
        prerequisite: "filosofia--filosofia-medieval-e-moderna",
        title: "Filosofia contemporânea",
        text: "Nietzsche; fenomenologia; existencialismo; materialismo; Escola de Frankfurt; Arendt; Foucault; linguagem; poder; técnica; sociedade de consumo; reconhecimento e condição humana.",
        level: 3,
        contents: [
          {
            id: "filosofia--filosofia-contemporanea--conteudo-nietzsche",
            title: "Nietzsche",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-fenomenologia",
            title: "fenomenologia",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-existencialismo",
            title: "existencialismo",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-materialismo",
            title: "materialismo",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-escola-de-frankfurt",
            title: "Escola de Frankfurt",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-arendt",
            title: "Arendt",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-foucault",
            title: "Foucault",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-linguagem",
            title: "linguagem",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-poder",
            title: "poder",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-tecnica",
            title: "técnica",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-sociedade-de-consumo",
            title: "sociedade de consumo",
          },
          {
            id: "filosofia--filosofia-contemporanea--conteudo-reconhecimento-e-condicao-humana",
            title: "reconhecimento e condição humana",
          },
        ],
      },
      {
        id: "filosofia--estetica-e-pluralidade-de-tradicoes",
        prerequisite: "filosofia--introducao-e-pensamento-antigo",
        title: "Estética e pluralidade de tradições",
        text: "Belo; gosto; arte e representação; experiência estética; indústria cultural; cultura e crítica; pensamento brasileiro, africano, afro-diaspórico e indígena; feminismos e decolonialidade nos programas que os incluem.",
        level: 2,
        contents: [
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-belo",
            title: "Belo",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-gosto",
            title: "gosto",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-arte-e-representacao",
            title: "arte e representação",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-experiencia-estetica",
            title: "experiência estética",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-industria-cultural",
            title: "indústria cultural",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-cultura-e-critica",
            title: "cultura e crítica",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-pensamento-brasileiro-africano-afro-diasporico-e-indigena",
            title: "pensamento brasileiro, africano, afro-diaspórico e indígena",
          },
          {
            id: "filosofia--estetica-e-pluralidade-de-tradicoes--conteudo-feminismos-e-decolonialidade-nos-programas-que-os-incluem",
            title: "feminismos e decolonialidade nos programas que os incluem",
          },
        ],
      },
    ],
  },
  {
    id: "sociologia",
    title: "Sociologia",
    topics: [
      {
        id: "sociologia--fundamentos-e-autores-classicos",
        title: "Fundamentos e autores clássicos",
        text: "Surgimento da sociologia; modernidade; relação indivíduo-sociedade; Comte; Durkheim; Marx; Weber; fato social; solidariedade; classes; ação social; racionalização; métodos de pesquisa e leitura de dados sociais.",
        level: 2,
        contents: [
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-surgimento-da-sociologia",
            title: "Surgimento da sociologia",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-modernidade",
            title: "modernidade",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-relacao-individuo-sociedade",
            title: "relação indivíduo-sociedade",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-comte",
            title: "Comte",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-durkheim",
            title: "Durkheim",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-marx",
            title: "Marx",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-weber",
            title: "Weber",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-fato-social",
            title: "fato social",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-solidariedade",
            title: "solidariedade",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-classes",
            title: "classes",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-acao-social",
            title: "ação social",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-racionalizacao",
            title: "racionalização",
          },
          {
            id: "sociologia--fundamentos-e-autores-classicos--conteudo-metodos-de-pesquisa-e-leitura-de-dados-sociais",
            title: "métodos de pesquisa e leitura de dados sociais",
          },
        ],
      },
      {
        id: "sociologia--cultura-e-socializacao",
        prerequisite: "sociologia--fundamentos-e-autores-classicos",
        title: "Cultura e socialização",
        text: "Cultura; valores; normas; instituições; socialização; identidade; alteridade; etnocentrismo; relativismo cultural; diversidade; religião; símbolos; patrimônio; culturas popular, erudita e de massa.",
        level: 1,
        contents: [
          {
            id: "sociologia--cultura-e-socializacao--conteudo-cultura",
            title: "Cultura",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-valores",
            title: "valores",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-normas",
            title: "normas",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-instituicoes",
            title: "instituições",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-socializacao",
            title: "socialização",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-identidade",
            title: "identidade",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-alteridade",
            title: "alteridade",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-etnocentrismo",
            title: "etnocentrismo",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-relativismo-cultural",
            title: "relativismo cultural",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-diversidade",
            title: "diversidade",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-religiao",
            title: "religião",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-simbolos",
            title: "símbolos",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-patrimonio",
            title: "patrimônio",
          },
          {
            id: "sociologia--cultura-e-socializacao--conteudo-culturas-popular-erudita-e-de-massa",
            title: "culturas popular, erudita e de massa",
          },
        ],
      },
      {
        id: "sociologia--trabalho-e-economia",
        prerequisite: "sociologia--fundamentos-e-autores-classicos",
        title: "Trabalho e economia",
        text: "Divisão do trabalho; capitalismo; exploração; alienação; mais-valia; fordismo e toyotismo; reestruturação produtiva; globalização; informalidade; desemprego; plataformas; uberização e relações de consumo.",
        level: 2,
        contents: [
          {
            id: "sociologia--trabalho-e-economia--conteudo-divisao-do-trabalho",
            title: "Divisão do trabalho",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-capitalismo",
            title: "capitalismo",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-exploracao",
            title: "exploração",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-alienacao",
            title: "alienação",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-mais-valia",
            title: "mais-valia",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-fordismo-e-toyotismo",
            title: "fordismo e toyotismo",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-reestruturacao-produtiva",
            title: "reestruturação produtiva",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-globalizacao",
            title: "globalização",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-informalidade",
            title: "informalidade",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-desemprego",
            title: "desemprego",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-plataformas",
            title: "plataformas",
          },
          {
            id: "sociologia--trabalho-e-economia--conteudo-uberizacao-e-relacoes-de-consumo",
            title: "uberização e relações de consumo",
          },
        ],
      },
      {
        id: "sociologia--estado-politica-e-cidadania",
        prerequisite: "sociologia--fundamentos-e-autores-classicos",
        title: "Estado, política e cidadania",
        text: "Poder; dominação; legitimidade; Estado; democracia; representação; participação; partidos; ideologias; direitos civis, políticos e sociais; políticas públicas; cidadania; movimentos sociais e ação coletiva.",
        level: 2,
        contents: [
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-poder",
            title: "Poder",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-dominacao",
            title: "dominação",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-legitimidade",
            title: "legitimidade",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-estado",
            title: "Estado",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-democracia",
            title: "democracia",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-representacao",
            title: "representação",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-participacao",
            title: "participação",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-partidos",
            title: "partidos",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-ideologias",
            title: "ideologias",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-direitos-civis-politicos-e-sociais",
            title: "direitos civis, políticos e sociais",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-politicas-publicas",
            title: "políticas públicas",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-cidadania",
            title: "cidadania",
          },
          {
            id: "sociologia--estado-politica-e-cidadania--conteudo-movimentos-sociais-e-acao-coletiva",
            title: "movimentos sociais e ação coletiva",
          },
        ],
      },
      {
        id: "sociologia--desigualdades",
        prerequisite: "sociologia--trabalho-e-economia",
        title: "Desigualdades",
        text: "Classe; estratificação; mobilidade; pobreza; desigualdade de renda; raça; racismo; gênero; sexualidade; geração; interseccionalidade; colonialidade; discriminação; ações afirmativas e acesso a direitos.",
        level: 2,
        contents: [
          {
            id: "sociologia--desigualdades--conteudo-classe",
            title: "Classe",
          },
          {
            id: "sociologia--desigualdades--conteudo-estratificacao",
            title: "estratificação",
          },
          {
            id: "sociologia--desigualdades--conteudo-mobilidade",
            title: "mobilidade",
          },
          {
            id: "sociologia--desigualdades--conteudo-pobreza",
            title: "pobreza",
          },
          {
            id: "sociologia--desigualdades--conteudo-desigualdade-de-renda",
            title: "desigualdade de renda",
          },
          {
            id: "sociologia--desigualdades--conteudo-raca",
            title: "raça",
          },
          {
            id: "sociologia--desigualdades--conteudo-racismo",
            title: "racismo",
          },
          {
            id: "sociologia--desigualdades--conteudo-genero",
            title: "gênero",
          },
          {
            id: "sociologia--desigualdades--conteudo-sexualidade",
            title: "sexualidade",
          },
          {
            id: "sociologia--desigualdades--conteudo-geracao",
            title: "geração",
          },
          {
            id: "sociologia--desigualdades--conteudo-interseccionalidade",
            title: "interseccionalidade",
          },
          {
            id: "sociologia--desigualdades--conteudo-colonialidade",
            title: "colonialidade",
          },
          {
            id: "sociologia--desigualdades--conteudo-discriminacao",
            title: "discriminação",
          },
          {
            id: "sociologia--desigualdades--conteudo-acoes-afirmativas-e-acesso-a-direitos",
            title: "ações afirmativas e acesso a direitos",
          },
        ],
      },
      {
        id: "sociologia--sociedade-brasileira",
        prerequisite: "sociologia--desigualdades",
        title: "Sociedade brasileira",
        text: "Formação social; escravidão e pós-abolição; relações raciais; povos indígenas; urbanização; campo; família; educação; violência; segurança; patrimonialismo; desigualdade regional; movimentos negros, feministas e indígenas.",
        level: 2,
        contents: [
          {
            id: "sociologia--sociedade-brasileira--conteudo-formacao-social",
            title: "Formação social",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-escravidao-e-pos-abolicao",
            title: "escravidão e pós-abolição",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-relacoes-raciais",
            title: "relações raciais",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-povos-indigenas",
            title: "povos indígenas",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-urbanizacao",
            title: "urbanização",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-campo",
            title: "campo",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-familia",
            title: "família",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-educacao",
            title: "educação",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-violencia",
            title: "violência",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-seguranca",
            title: "segurança",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-patrimonialismo",
            title: "patrimonialismo",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-desigualdade-regional",
            title: "desigualdade regional",
          },
          {
            id: "sociologia--sociedade-brasileira--conteudo-movimentos-negros-feministas-e-indigenas",
            title: "movimentos negros, feministas e indígenas",
          },
        ],
      },
      {
        id: "sociologia--comunicacao-tecnologia-e-ambiente",
        prerequisite: "sociologia--cultura-e-socializacao",
        title: "Comunicação, tecnologia e ambiente",
        text: "Indústria cultural; mídia; redes sociais; desinformação; vigilância; dados; identidade digital; consumo; algoritmos; sociabilidade; ciência e tecnologia; conflitos ambientais; desenvolvimento e justiça socioambiental.",
        level: 2,
        contents: [
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-industria-cultural",
            title: "Indústria cultural",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-midia",
            title: "mídia",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-redes-sociais",
            title: "redes sociais",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-desinformacao",
            title: "desinformação",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-vigilancia",
            title: "vigilância",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-dados",
            title: "dados",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-identidade-digital",
            title: "identidade digital",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-consumo",
            title: "consumo",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-algoritmos",
            title: "algoritmos",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-sociabilidade",
            title: "sociabilidade",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-ciencia-e-tecnologia",
            title: "ciência e tecnologia",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-conflitos-ambientais",
            title: "conflitos ambientais",
          },
          {
            id: "sociologia--comunicacao-tecnologia-e-ambiente--conteudo-desenvolvimento-e-justica-socioambiental",
            title: "desenvolvimento e justiça socioambiental",
          },
        ],
      },
    ],
  },
  {
    id: "arte",
    title: "Arte",
    topics: [
      {
        id: "arte--linguagens-e-elementos",
        title: "Linguagens e elementos",
        text: "Artes visuais; música; dança; teatro; cinema; fotografia; linguagens integradas; ponto, linha, forma, cor, textura, luz, volume, espaço e composição; leitura e contextualização de obras.",
        level: 1,
        contents: [
          {
            id: "arte--linguagens-e-elementos--conteudo-artes-visuais",
            title: "Artes visuais",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-musica",
            title: "música",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-danca",
            title: "dança",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-teatro",
            title: "teatro",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-cinema",
            title: "cinema",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-fotografia",
            title: "fotografia",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-linguagens-integradas",
            title: "linguagens integradas",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-ponto-linha-forma-cor-textura-luz-volume-espaco-e-composicao",
            title: "ponto, linha, forma, cor, textura, luz, volume, espaço e composição",
          },
          {
            id: "arte--linguagens-e-elementos--conteudo-leitura-e-contextualizacao-de-obras",
            title: "leitura e contextualização de obras",
          },
        ],
      },
      {
        id: "arte--historia-da-arte",
        prerequisite: "arte--linguagens-e-elementos",
        title: "História da arte",
        text: "Arte rupestre; Antiguidade; tradições medievais; Renascimento; Barroco; Neoclassicismo; Romantismo; Realismo; Impressionismo; Pós-impressionismo; vanguardas; arte moderna e contemporânea.",
        level: 2,
        contents: [
          {
            id: "arte--historia-da-arte--conteudo-arte-rupestre",
            title: "Arte rupestre",
          },
          {
            id: "arte--historia-da-arte--conteudo-antiguidade",
            title: "Antiguidade",
          },
          {
            id: "arte--historia-da-arte--conteudo-tradicoes-medievais",
            title: "tradições medievais",
          },
          {
            id: "arte--historia-da-arte--conteudo-renascimento",
            title: "Renascimento",
          },
          {
            id: "arte--historia-da-arte--conteudo-barroco",
            title: "Barroco",
          },
          {
            id: "arte--historia-da-arte--conteudo-neoclassicismo",
            title: "Neoclassicismo",
          },
          {
            id: "arte--historia-da-arte--conteudo-romantismo",
            title: "Romantismo",
          },
          {
            id: "arte--historia-da-arte--conteudo-realismo",
            title: "Realismo",
          },
          {
            id: "arte--historia-da-arte--conteudo-impressionismo",
            title: "Impressionismo",
          },
          {
            id: "arte--historia-da-arte--conteudo-pos-impressionismo",
            title: "Pós-impressionismo",
          },
          {
            id: "arte--historia-da-arte--conteudo-vanguardas",
            title: "vanguardas",
          },
          {
            id: "arte--historia-da-arte--conteudo-arte-moderna-e-contemporanea",
            title: "arte moderna e contemporânea",
          },
        ],
      },
      {
        id: "arte--arte-brasileira-e-diversidade",
        prerequisite: "arte--historia-da-arte",
        title: "Arte brasileira e diversidade",
        text: "Artes indígenas; africanas e afro-brasileiras; arte colonial; Barroco brasileiro; academismo; modernismo; Semana de 1922; antropofagia; concretismo e neoconcretismo; manifestações populares; arte urbana; produção contemporânea.",
        level: 2,
        contents: [
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-artes-indigenas",
            title: "Artes indígenas",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-africanas-e-afro-brasileiras",
            title: "africanas e afro-brasileiras",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-arte-colonial",
            title: "arte colonial",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-barroco-brasileiro",
            title: "Barroco brasileiro",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-academismo",
            title: "academismo",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-modernismo",
            title: "modernismo",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-semana-de-1922",
            title: "Semana de 1922",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-antropofagia",
            title: "antropofagia",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-concretismo-e-neoconcretismo",
            title: "concretismo e neoconcretismo",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-manifestacoes-populares",
            title: "manifestações populares",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-arte-urbana",
            title: "arte urbana",
          },
          {
            id: "arte--arte-brasileira-e-diversidade--conteudo-producao-contemporanea",
            title: "produção contemporânea",
          },
        ],
      },
      {
        id: "arte--musica",
        prerequisite: "arte--linguagens-e-elementos",
        title: "Música",
        text: "Som e silêncio; ritmo; melodia; harmonia; timbre; altura; duração; intensidade; gêneros; instrumentos; formas de registro; música brasileira; música popular e de concerto; indústria musical e transformações tecnológicas.",
        level: 2,
        contents: [
          {
            id: "arte--musica--conteudo-som-e-silencio",
            title: "Som e silêncio",
          },
          {
            id: "arte--musica--conteudo-ritmo",
            title: "ritmo",
          },
          {
            id: "arte--musica--conteudo-melodia",
            title: "melodia",
          },
          {
            id: "arte--musica--conteudo-harmonia",
            title: "harmonia",
          },
          {
            id: "arte--musica--conteudo-timbre",
            title: "timbre",
          },
          {
            id: "arte--musica--conteudo-altura",
            title: "altura",
          },
          {
            id: "arte--musica--conteudo-duracao",
            title: "duração",
          },
          {
            id: "arte--musica--conteudo-intensidade",
            title: "intensidade",
          },
          {
            id: "arte--musica--conteudo-generos",
            title: "gêneros",
          },
          {
            id: "arte--musica--conteudo-instrumentos",
            title: "instrumentos",
          },
          {
            id: "arte--musica--conteudo-formas-de-registro",
            title: "formas de registro",
          },
          {
            id: "arte--musica--conteudo-musica-brasileira",
            title: "música brasileira",
          },
          {
            id: "arte--musica--conteudo-musica-popular-e-de-concerto",
            title: "música popular e de concerto",
          },
          {
            id: "arte--musica--conteudo-industria-musical-e-transformacoes-tecnologicas",
            title: "indústria musical e transformações tecnológicas",
          },
        ],
      },
      {
        id: "arte--danca-e-teatro",
        prerequisite: "arte--linguagens-e-elementos",
        title: "Dança e teatro",
        text: "Corpo; movimento; espaço; tempo; improvisação; coreografia; danças tradicionais, populares e contemporâneas; atuação; personagem; dramaturgia; encenação; cenografia; figurino; performance e circo.",
        level: 1,
        contents: [
          {
            id: "arte--danca-e-teatro--conteudo-corpo",
            title: "Corpo",
          },
          {
            id: "arte--danca-e-teatro--conteudo-movimento",
            title: "movimento",
          },
          {
            id: "arte--danca-e-teatro--conteudo-espaco",
            title: "espaço",
          },
          {
            id: "arte--danca-e-teatro--conteudo-tempo",
            title: "tempo",
          },
          {
            id: "arte--danca-e-teatro--conteudo-improvisacao",
            title: "improvisação",
          },
          {
            id: "arte--danca-e-teatro--conteudo-coreografia",
            title: "coreografia",
          },
          {
            id: "arte--danca-e-teatro--conteudo-dancas-tradicionais-populares-e-contemporaneas",
            title: "danças tradicionais, populares e contemporâneas",
          },
          {
            id: "arte--danca-e-teatro--conteudo-atuacao",
            title: "atuação",
          },
          {
            id: "arte--danca-e-teatro--conteudo-personagem",
            title: "personagem",
          },
          {
            id: "arte--danca-e-teatro--conteudo-dramaturgia",
            title: "dramaturgia",
          },
          {
            id: "arte--danca-e-teatro--conteudo-encenacao",
            title: "encenação",
          },
          {
            id: "arte--danca-e-teatro--conteudo-cenografia",
            title: "cenografia",
          },
          {
            id: "arte--danca-e-teatro--conteudo-figurino",
            title: "figurino",
          },
          {
            id: "arte--danca-e-teatro--conteudo-performance-e-circo",
            title: "performance e circo",
          },
        ],
      },
      {
        id: "arte--audiovisual-e-arte-contemporanea",
        prerequisite: "arte--linguagens-e-elementos",
        title: "Audiovisual e arte contemporânea",
        text: "Fotografia; enquadramento; montagem; cinema; publicidade; vídeo; instalação; intervenção; performance; arte conceitual; arte digital; interatividade; apropriação; intertextualidade.",
        level: 2,
        contents: [
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-fotografia",
            title: "Fotografia",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-enquadramento",
            title: "enquadramento",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-montagem",
            title: "montagem",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-cinema",
            title: "cinema",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-publicidade",
            title: "publicidade",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-video",
            title: "vídeo",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-instalacao",
            title: "instalação",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-intervencao",
            title: "intervenção",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-performance",
            title: "performance",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-arte-conceitual",
            title: "arte conceitual",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-arte-digital",
            title: "arte digital",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-interatividade",
            title: "interatividade",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-apropriacao",
            title: "apropriação",
          },
          {
            id: "arte--audiovisual-e-arte-contemporanea--conteudo-intertextualidade",
            title: "intertextualidade",
          },
        ],
      },
      {
        id: "arte--patrimonio-e-critica",
        prerequisite: "arte--historia-da-arte",
        title: "Patrimônio e crítica",
        text: "Patrimônio material e imaterial; memória; museus; curadoria; conservação; acessibilidade; arte e política; gênero e raça; mercado; autoria; direitos culturais; experiência estética e processos criativos.",
        level: 2,
        contents: [
          {
            id: "arte--patrimonio-e-critica--conteudo-patrimonio-material-e-imaterial",
            title: "Patrimônio material e imaterial",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-memoria",
            title: "memória",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-museus",
            title: "museus",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-curadoria",
            title: "curadoria",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-conservacao",
            title: "conservação",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-acessibilidade",
            title: "acessibilidade",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-arte-e-politica",
            title: "arte e política",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-genero-e-raca",
            title: "gênero e raça",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-mercado",
            title: "mercado",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-autoria",
            title: "autoria",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-direitos-culturais",
            title: "direitos culturais",
          },
          {
            id: "arte--patrimonio-e-critica--conteudo-experiencia-estetica-e-processos-criativos",
            title: "experiência estética e processos criativos",
          },
        ],
      },
    ],
  },
  {
    id: "educacao-fisica",
    title: "Educação Física",
    topics: [
      {
        id: "educacao-fisica--cultura-corporal",
        title: "Cultura corporal",
        text: "Jogos; brincadeiras; esportes; danças; ginásticas; lutas; práticas de aventura; origem; transformações; diversidade cultural; regras; significados e usos sociais.",
        level: 1,
        contents: [
          {
            id: "educacao-fisica--cultura-corporal--conteudo-jogos",
            title: "Jogos",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-brincadeiras",
            title: "brincadeiras",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-esportes",
            title: "esportes",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-dancas",
            title: "danças",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-ginasticas",
            title: "ginásticas",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-lutas",
            title: "lutas",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-praticas-de-aventura",
            title: "práticas de aventura",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-origem",
            title: "origem",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-transformacoes",
            title: "transformações",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-diversidade-cultural",
            title: "diversidade cultural",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-regras",
            title: "regras",
          },
          {
            id: "educacao-fisica--cultura-corporal--conteudo-significados-e-usos-sociais",
            title: "significados e usos sociais",
          },
        ],
      },
      {
        id: "educacao-fisica--esportes-e-organizacao",
        prerequisite: "educacao-fisica--cultura-corporal",
        title: "Esportes e organização",
        text: "Esportes de marca, precisão, invasão, rede/parede, campo/taco, combate e técnico-combinatórios; fundamentos; tática; regras; competição; cooperação; ética; fair play; Jogos Olímpicos e Paralímpicos.",
        level: 1,
        contents: [
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-esportes-de-marca-precisao-invasao-rede-parede-campo-taco-combate-e-tecnico-combinatorios",
            title:
              "Esportes de marca, precisão, invasão, rede/parede, campo/taco, combate e técnico-combinatórios",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-fundamentos",
            title: "fundamentos",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-tatica",
            title: "tática",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-regras",
            title: "regras",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-competicao",
            title: "competição",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-cooperacao",
            title: "cooperação",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-etica",
            title: "ética",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-fair-play",
            title: "fair play",
          },
          {
            id: "educacao-fisica--esportes-e-organizacao--conteudo-jogos-olimpicos-e-paralimpicos",
            title: "Jogos Olímpicos e Paralímpicos",
          },
        ],
      },
      {
        id: "educacao-fisica--exercicio-e-saude",
        prerequisite: "educacao-fisica--cultura-corporal",
        title: "Exercício e saúde",
        text: "Atividade física e exercício; sedentarismo; aptidão; força; resistência; velocidade; flexibilidade; coordenação; equilíbrio; efeitos cardiovasculares e musculares; alimentação; hidratação; prevenção de lesões.",
        level: 2,
        contents: [
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-atividade-fisica-e-exercicio",
            title: "Atividade física e exercício",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-sedentarismo",
            title: "sedentarismo",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-aptidao",
            title: "aptidão",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-forca",
            title: "força",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-resistencia",
            title: "resistência",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-velocidade",
            title: "velocidade",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-flexibilidade",
            title: "flexibilidade",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-coordenacao",
            title: "coordenação",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-equilibrio",
            title: "equilíbrio",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-efeitos-cardiovasculares-e-musculares",
            title: "efeitos cardiovasculares e musculares",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-alimentacao",
            title: "alimentação",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-hidratacao",
            title: "hidratação",
          },
          {
            id: "educacao-fisica--exercicio-e-saude--conteudo-prevencao-de-lesoes",
            title: "prevenção de lesões",
          },
        ],
      },
      {
        id: "educacao-fisica--treinamento",
        prerequisite: "educacao-fisica--exercicio-e-saude",
        title: "Treinamento",
        text: "Individualidade; adaptação; sobrecarga; progressão; especificidade; continuidade; reversibilidade; frequência; intensidade; duração; recuperação; avaliação e planejamento de práticas corporais.",
        level: 2,
        contents: [
          {
            id: "educacao-fisica--treinamento--conteudo-individualidade",
            title: "Individualidade",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-adaptacao",
            title: "adaptação",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-sobrecarga",
            title: "sobrecarga",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-progressao",
            title: "progressão",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-especificidade",
            title: "especificidade",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-continuidade",
            title: "continuidade",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-reversibilidade",
            title: "reversibilidade",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-frequencia",
            title: "frequência",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-intensidade",
            title: "intensidade",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-duracao",
            title: "duração",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-recuperacao",
            title: "recuperação",
          },
          {
            id: "educacao-fisica--treinamento--conteudo-avaliacao-e-planejamento-de-praticas-corporais",
            title: "avaliação e planejamento de práticas corporais",
          },
        ],
      },
      {
        id: "educacao-fisica--corpo-e-sociedade",
        prerequisite: "educacao-fisica--cultura-corporal",
        title: "Corpo e sociedade",
        text: "Imagem corporal; padrões estéticos; gênero; raça; deficiência; inclusão; lazer; direito à cidade; mídia; consumo; mercantilização; violência; dopagem; tecnologias no esporte.",
        level: 2,
        contents: [
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-imagem-corporal",
            title: "Imagem corporal",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-padroes-esteticos",
            title: "padrões estéticos",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-genero",
            title: "gênero",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-raca",
            title: "raça",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-deficiencia",
            title: "deficiência",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-inclusao",
            title: "inclusão",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-lazer",
            title: "lazer",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-direito-a-cidade",
            title: "direito à cidade",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-midia",
            title: "mídia",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-consumo",
            title: "consumo",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-mercantilizacao",
            title: "mercantilização",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-violencia",
            title: "violência",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-dopagem",
            title: "dopagem",
          },
          {
            id: "educacao-fisica--corpo-e-sociedade--conteudo-tecnologias-no-esporte",
            title: "tecnologias no esporte",
          },
        ],
      },
      {
        id: "educacao-fisica--diversidade-de-praticas",
        prerequisite: "educacao-fisica--cultura-corporal",
        title: "Diversidade de práticas",
        text: "Capoeira; manifestações afro-brasileiras e indígenas; esportes adaptados; dança; ginástica laboral; práticas de conscientização corporal; atividades ao ar livre; segurança e respeito ambiental.",
        level: 1,
        contents: [
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-capoeira",
            title: "Capoeira",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-manifestacoes-afro-brasileiras-e-indigenas",
            title: "manifestações afro-brasileiras e indígenas",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-esportes-adaptados",
            title: "esportes adaptados",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-danca",
            title: "dança",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-ginastica-laboral",
            title: "ginástica laboral",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-praticas-de-conscientizacao-corporal",
            title: "práticas de conscientização corporal",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-atividades-ao-ar-livre",
            title: "atividades ao ar livre",
          },
          {
            id: "educacao-fisica--diversidade-de-praticas--conteudo-seguranca-e-respeito-ambiental",
            title: "segurança e respeito ambiental",
          },
        ],
      },
    ],
  },
  {
    id: "temas-transversais-e-complementares",
    title: "Temas transversais e complementares",
    topics: [
      {
        id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional",
        title: "Educação digital e pensamento computacional",
        text: "Lógica; algoritmos; decomposição de problemas; padrões; organização de dados; planilhas e gráficos; noções de programação; segurança; privacidade; inteligência artificial; vieses e uso crítico de tecnologias. A forma de oferta varia entre currículos.",
        level: 2,
        contents: [
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-logica",
            title: "Lógica",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-algoritmos",
            title: "algoritmos",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-decomposicao-de-problemas",
            title: "decomposição de problemas",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-padroes",
            title: "padrões",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-organizacao-de-dados",
            title: "organização de dados",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-planilhas-e-graficos",
            title: "planilhas e gráficos",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-nocoes-de-programacao",
            title: "noções de programação",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-seguranca",
            title: "segurança",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-privacidade",
            title: "privacidade",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-inteligencia-artificial",
            title: "inteligência artificial",
          },
          {
            id: "temas-transversais-e-complementares--educacao-digital-e-pensamento-computacional--conteudo-vieses-e-uso-critico-de-tecnologias-a-forma-de-oferta-varia-entre-curriculos",
            title: "vieses e uso crítico de tecnologias. A forma de oferta varia entre currículos",
          },
        ],
      },
      {
        id: "temas-transversais-e-complementares--educacao-financeira",
        title: "Educação financeira",
        text: "Orçamento; renda e despesas; poupança; juros; crédito; endividamento; inflação; consumo consciente; leitura de contratos; comparação de propostas e riscos financeiros.",
        level: 2,
        contents: [
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-orcamento",
            title: "Orçamento",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-renda-e-despesas",
            title: "renda e despesas",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-poupanca",
            title: "poupança",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-juros",
            title: "juros",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-credito",
            title: "crédito",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-endividamento",
            title: "endividamento",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-inflacao",
            title: "inflação",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-consumo-consciente",
            title: "consumo consciente",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-leitura-de-contratos",
            title: "leitura de contratos",
          },
          {
            id: "temas-transversais-e-complementares--educacao-financeira--conteudo-comparacao-de-propostas-e-riscos-financeiros",
            title: "comparação de propostas e riscos financeiros",
          },
        ],
      },
      {
        id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico",
        title: "Investigação e letramento científico",
        text: "Perguntas; hipóteses; variáveis; controles; experimentos; observação; análise de dados; evidências; correlação e causalidade; comunicação de resultados; integridade e confiabilidade de fontes.",
        level: 2,
        contents: [
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-perguntas",
            title: "Perguntas",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-hipoteses",
            title: "hipóteses",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-variaveis",
            title: "variáveis",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-controles",
            title: "controles",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-experimentos",
            title: "experimentos",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-observacao",
            title: "observação",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-analise-de-dados",
            title: "análise de dados",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-evidencias",
            title: "evidências",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-correlacao-e-causalidade",
            title: "correlação e causalidade",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-comunicacao-de-resultados",
            title: "comunicação de resultados",
          },
          {
            id: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico--conteudo-integridade-e-confiabilidade-de-fontes",
            title: "integridade e confiabilidade de fontes",
          },
        ],
      },
      {
        id: "temas-transversais-e-complementares--cidadania-e-formacao-humana",
        title: "Cidadania e formação humana",
        text: "Direitos humanos; relações étnico-raciais; história e cultura afro-brasileira e indígena; diversidade; saúde; sexualidade; educação ambiental; sustentabilidade; trabalho; participação social e cultura de paz.",
        level: 2,
        contents: [
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-direitos-humanos",
            title: "Direitos humanos",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-relacoes-etnico-raciais",
            title: "relações étnico-raciais",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-historia-e-cultura-afro-brasileira-e-indigena",
            title: "história e cultura afro-brasileira e indígena",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-diversidade",
            title: "diversidade",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-saude",
            title: "saúde",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-sexualidade",
            title: "sexualidade",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-educacao-ambiental",
            title: "educação ambiental",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-sustentabilidade",
            title: "sustentabilidade",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-trabalho",
            title: "trabalho",
          },
          {
            id: "temas-transversais-e-complementares--cidadania-e-formacao-humana--conteudo-participacao-social-e-cultura-de-paz",
            title: "participação social e cultura de paz",
          },
        ],
      },
      {
        id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade",
        prerequisite: "temas-transversais-e-complementares--cidadania-e-formacao-humana",
        title: "Atualidades e interdisciplinaridade",
        text: "Geopolítica; mudanças climáticas; epidemias; transição energética; migrações; desigualdade; tecnologias; informação; segurança alimentar; cidades. Estudar causas, conceitos e consequências, articulando as disciplinas, em vez de decorar manchetes.",
        level: 3,
        contents: [
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-geopolitica",
            title: "Geopolítica",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-mudancas-climaticas",
            title: "mudanças climáticas",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-epidemias",
            title: "epidemias",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-transicao-energetica",
            title: "transição energética",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-migracoes",
            title: "migrações",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-desigualdade",
            title: "desigualdade",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-tecnologias",
            title: "tecnologias",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-informacao",
            title: "informação",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-seguranca-alimentar",
            title: "segurança alimentar",
          },
          {
            id: "temas-transversais-e-complementares--atualidades-e-interdisciplinaridade--conteudo-cidades-estudar-causas-conceitos-e-consequencias-articulando-as-disciplinas-em-vez-de-decorar-manchetes",
            title:
              "cidades. Estudar causas, conceitos e consequências, articulando as disciplinas, em vez de decorar manchetes",
          },
        ],
      },
      {
        id: "temas-transversais-e-complementares--conteudos-dependentes-do-curso-ou-da-instituicao",
        prerequisite: "temas-transversais-e-complementares--investigacao-e-letramento-cientifico",
        title: "Conteúdos dependentes do curso ou da instituição",
        text: "Provas de habilidades específicas podem exigir desenho, percepção musical, execução instrumental, canto, atuação ou outros conhecimentos próprios. Outras línguas estrangeiras também podem aparecer. Esses requisitos não são universais e devem ser conferidos no edital.",
        level: 3,
        contents: [
          {
            id: "temas-transversais-e-complementares--conteudos-dependentes-do-curso-ou-da-instituicao--conteudo-provas-de-habilidades-especificas-podem-exigir-desenho-percepcao-musical-execucao-instrumental-canto-atuacao-ou-outros-conhecimentos-proprios-outras-linguas-estrangeiras-tambem-podem-aparecer-esses-requisitos-nao-sao-universais-e-devem-ser-conferidos-no-edital",
            title:
              "Provas de habilidades específicas podem exigir desenho, percepção musical, execução instrumental, canto, atuação ou outros conhecimentos próprios. Outras línguas estrangeiras também podem aparecer. Esses requisitos não são universais e devem ser conferidos no edital",
          },
        ],
      },
    ],
  },
];
