// Cada número identifica uma questão impressa. O sinal negativo registra uma anulação indicada pela fonte.
(() => {
  const edicoes = [
    {
      "slug": "espcex-2017",
      "edicao": "EsPCEx 2017",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2017/provas/2017-espcex-1-dia-portquifis-modelo-a.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2017/provas/2017-espcex-2-dia-matgeohising-modelo-d.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1],
          "Figuras de linguagem": [2],
          "Semântica e coesão": [3, 4],
          "Gramática": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
          "Escolas literárias": [17],
          "Barroco": [18],
          "Teoria literária e poesia": [19],
          "Romantismo": [20]
        },
        "Física": {
          "Eletrodinâmica (circuitos)": [21, 26],
          "Dinâmica (leis de Newton)": [22],
          "Óptica": [23],
          "Estática e hidrostática": [24, 32],
          "Impulso e quantidade de movimento": [25],
          "Trabalho, energia e potência": [27],
          "Magnetismo e eletromagnetismo": [28],
          "Termologia e calorimetria": [29],
          "Eletrostática": [30],
          "Cinemática": [31]
        },
        "Química": {
          "Termoquímica": [33, 41],
          "Estequiometria": [34],
          "Cinética química": [35, 36],
          "Propriedades da matéria e separação de misturas": [37],
          "Atomística e tabela periódica": [38, 39],
          "Reações orgânicas e polímeros": [40],
          "Eletroquímica": [42],
          "Soluções": [43],
          "Radioatividade": [44]
        },
        "Matemática": {
          "Funções (afim e quadrática)": [1],
          "Probabilidade": [2],
          "Geometria plana": [3, 8, 18],
          "Trigonometria": [4, 12, 20],
          "Análise combinatória": [5],
          "Geometria espacial": [6, 10, 11],
          "Polinômios e números complexos": [7, 19],
          "Geometria analítica": [9, 13],
          "Equações e inequações": [14],
          "Matrizes, determinantes e sistemas": [15],
          "Função exponencial e logaritmo": [16, 17]
        },
        "Geografia": {
          "Questões ambientais": [21],
          "Cartografia": [22, 23],
          "População e migrações": [24, 30],
          "Globalização e geopolítica": [25, 29, 31],
          "Geologia e relevo": [26],
          "Indústria e energia": [27, 28],
          "Clima": [32]
        },
        "História": {
          "Idade Moderna": [33, 36],
          "Brasil Colônia": [34, 35, 39],
          "Guerras mundiais e entreguerras": [37, 40],
          "Brasil Império": [38],
          "Revoluções e século XIX": [41],
          "Guerra Fria e mundo contemporâneo": [42],
          "Era Vargas": [43],
          "Primeira República": [44]
        },
        "Inglês": {
          "Interpretação de texto": [45, 47, 48, 51, 53, 56],
          "Vocabulário e expressões": [46, 49, 52],
          "Gramática": [50, 54, 55]
        }
      }
    },
    {
      "slug": "espcex-2018",
      "edicao": "EsPCEx 2018",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2018/provas/2018-espcex-1-dia-portquifis-modelo-a.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2018/provas/2018-espcex-2-dia-matgeohising-modelo-d.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 4],
          "Semântica e coesão": [3, 12],
          "Gramática": [5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16],
          "Parnasianismo e Simbolismo": [17],
          "Realismo e Naturalismo": [18],
          "Romantismo": [19],
          "Modernismo": [20]
        },
        "Física": {
          "Termodinâmica": [21],
          "Magnetismo e eletromagnetismo": [22],
          "Eletrodinâmica (circuitos)": [23, 24],
          "Dinâmica (leis de Newton)": [25],
          "Eletrostática": [26],
          "Óptica": [27],
          "Estática e hidrostática": [28],
          "Trabalho, energia e potência": [29],
          "Ondulatória e acústica": [30, 32],
          "Cinemática": [31]
        },
        "Química": {
          "Estequiometria": [33, 34, 40, 44],
          "Soluções": [35],
          "Equilíbrio químico e pH": [36],
          "Atomística e tabela periódica": [37, 38],
          "Química orgânica: funções e isomeria": [39],
          "Eletroquímica": [41],
          "Cinética química": [42],
          "Termoquímica": [43]
        },
        "Matemática": {
          "Geometria espacial": [1, 7],
          "Funções (afim e quadrática)": [2, 11, 12],
          "Funções e domínio": [3],
          "Matrizes, determinantes e sistemas": [4],
          "Função exponencial e logaritmo": [5],
          "Geometria analítica": [6, 8, 16],
          "Função modular": [9],
          "Trigonometria": [10],
          "Sequências (PA e PG)": [13],
          "Geometria plana": [14, 15, 20],
          "Análise combinatória": [17],
          "Polinômios e números complexos": [18, 19]
        },
        "Geografia": {
          "Hidrografia": [21],
          "Geologia e relevo": [22],
          "Globalização e geopolítica": [23, 25, 26],
          "Indústria e energia": [24, 28, 31],
          "Clima": [27],
          "Cartografia": [29],
          "Geografia regional do Brasil": [30],
          "Agropecuária e espaço rural": [32]
        },
        "História": {
          "Idade Moderna": [33, 34, 37],
          "Brasil Colônia": [35, 36],
          "América: pré-colombiana e independências": [38, 40],
          "Revoluções e século XIX": [39, 43],
          "Brasil Império": [41],
          "Primeira República": [42],
          "Brasil 1945–1964": [44]
        },
        "Inglês": {
          "Gramática": [45, 46, 49, 52],
          "Interpretação de texto": [47, 48, 53, 54, 55],
          "Vocabulário e expressões": [50, 51, 56]
        }
      }
    },
    {
      "slug": "espcex-2019",
      "edicao": "EsPCEx 2019",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2019/provas/2019%20-%20EsPCEx%20-%20PORTFISQUI%20-%20MODELO%20B.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2019/provas/2019%20-%20EsPCEx%20-%20MATGEOHISING-%20MODELO%20D.pdf",
      "disciplinas": {
        "Português": {
          "Gramática": [1, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
          "Interpretação de texto": [2, 4],
          "Semântica e coesão": [3],
          "Romantismo": [17],
          "Arcadismo": [18],
          "Teoria literária e poesia": [19],
          "Classicismo": [20]
        },
        "Física": {
          "Eletrostática": [21],
          "Dinâmica (leis de Newton)": [22, 29],
          "Cinemática": [23, 26],
          "Eletrodinâmica (circuitos)": [24],
          "Óptica": [25],
          "Ondulatória e acústica": [27],
          "Termodinâmica": [28],
          "Estática e hidrostática": [30, 31],
          "Magnetismo e eletromagnetismo": [32]
        },
        "Química": {
          "Estequiometria": [33, 34],
          "Termoquímica": [35],
          "Química orgânica: funções e isomeria": [36],
          "Ligações e geometria molecular": [37, 43],
          "Reações orgânicas e polímeros": [38],
          "Funções inorgânicas": [39],
          "Equilíbrio químico e pH": [40],
          "Eletroquímica": [41],
          "Atomística e tabela periódica": [42],
          "Propriedades da matéria e separação de misturas": [44]
        },
        "Matemática": {
          "Polinômios e números complexos": [1, 2],
          "Funções (afim e quadrática)": [3, 19],
          "Geometria plana": [4, 7, 11],
          "Análise combinatória": [5, 14],
          "Trigonometria": [6],
          "Geometria espacial": [8, 9, 13, 17, 18],
          "Matrizes, determinantes e sistemas": [10, 16],
          "Geometria analítica": [12],
          "Funções e domínio": [15],
          "Probabilidade": [20]
        },
        "Geografia": {
          "Globalização e geopolítica": [21, 27],
          "Cartografia": [22, 25, 28],
          "Geologia e relevo": [23],
          "Hidrografia": [24],
          "Clima": [26, 29],
          "População e migrações": [30],
          "Vegetação e biomas": [31],
          "Indústria e energia": [32]
        },
        "História": {
          "Idade Média": [33],
          "Idade Moderna": [34, 35, 36, 38],
          "Brasil Colônia": [37],
          "Revoluções e século XIX": [39],
          "América: pré-colombiana e independências": [40],
          "Primeira República": [41],
          "Era Vargas": [42],
          "Guerra Fria e mundo contemporâneo": [43],
          "Nova República": [44]
        },
        "Inglês": {
          "Vocabulário e expressões": [45, 49, 55],
          "Gramática": [46, 50, 51, 52, 54],
          "Interpretação de texto": [47, 48, 53, 56]
        }
      }
    },
    {
      "slug": "espcex-2020",
      "edicao": "EsPCEx 2020",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2020/provas/2020%20-%20EsPCEx%20-%20PORTFISQUI%20-%20MODELO%20A.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2020/provas/2020%20-%20EsPCEx%20-%20MATGEOHISING-%20MODELO%20D.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 4],
          "Semântica e coesão": [3],
          "Gramática": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
          "Figuras de linguagem": [16],
          "Parnasianismo e Simbolismo": [17],
          "Modernismo": [18],
          "Romantismo": [19],
          "Pré-Modernismo": [20]
        },
        "Física": {
          "Óptica": [21],
          "Impulso e quantidade de movimento": [22],
          "Cinemática": [23],
          "Ondulatória e acústica": [24],
          "Eletrostática": [25],
          "Termodinâmica": [26],
          "Estática e hidrostática": [27, 31],
          "Magnetismo e eletromagnetismo": [28, 29],
          "Eletrodinâmica (circuitos)": [30],
          "Dinâmica (leis de Newton)": [32]
        },
        "Química": {
          "Química orgânica: funções e isomeria": [33, 41],
          "Estequiometria": [34, 35],
          "Termoquímica": [36],
          "Soluções": [37],
          "Propriedades da matéria e separação de misturas": [38, 42],
          "Gases": [39],
          "Atomística e tabela periódica": [40],
          "Radioatividade": [43],
          "Eletroquímica": [44]
        },
        "Matemática": {
          "Geometria plana": [1, 6, 13, 14, 20],
          "Análise combinatória": [2, 8],
          "Polinômios e números complexos": [3, 18],
          "Funções (afim e quadrática)": [4],
          "Geometria analítica": [5, 11, 17, 19],
          "Probabilidade": [7],
          "Geometria espacial": [9, 12],
          "Sequências (PA e PG)": [10],
          "Matrizes, determinantes e sistemas": [15],
          "Funções e domínio": [16]
        },
        "Geografia": {
          "Globalização e geopolítica": [21, 22, 25, 26, 27, 29, 32],
          "População e migrações": [23],
          "Vegetação e biomas": [24, 31],
          "Geografia regional do Brasil": [28],
          "Indústria e energia": [30]
        },
        "História": {
          "Idade Moderna": [33, 34, 35],
          "Brasil Colônia": [36],
          "Revoluções e século XIX": [37, 39],
          "América: pré-colombiana e independências": [38],
          "Brasil Império": [40],
          "Primeira República": [41],
          "Guerras mundiais e entreguerras": [42],
          "Guerra Fria e mundo contemporâneo": [43, 44]
        },
        "Inglês": {
          "Gramática": [45, 51, 52, 55],
          "Vocabulário e expressões": [46, 48, 49, 50, 54],
          "Interpretação de texto": [47, 53, 56]
        }
      }
    },
    {
      "slug": "espcex-2021",
      "edicao": "EsPCEx 2021",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2021/provas/2021%20-%20EsPCEx%20-%20PORTFISQUI%20-%20MODELO%20A.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2021/provas/2021%20-%20EsPCEx%20-%20MATGEOHISING-%20MODELO%20D.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 3, 4],
          "Gramática": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
          "Realismo e Naturalismo": [17],
          "Escolas literárias": [18, 20],
          "Teoria literária e poesia": [19]
        },
        "Física": {
          "Grandezas, medidas e vetores": [21],
          "Termologia e calorimetria": [22],
          "Cinemática": [23, 30],
          "Impulso e quantidade de movimento": [24],
          "Eletrostática": [25, 26],
          "Termodinâmica": [27],
          "Ondulatória e acústica": [28],
          "Estática e hidrostática": [29, 32],
          "Óptica": [31]
        },
        "Química": {
          "Radioatividade": [33],
          "Propriedades da matéria e separação de misturas": [34],
          "Atomística e tabela periódica": [35],
          "Soluções": [36],
          "Ligações e geometria molecular": [37],
          "Estequiometria": [38, 39],
          "Eletroquímica": [40],
          "Cinética química": [41],
          "Reações orgânicas e polímeros": [42, 43],
          "Equilíbrio químico e pH": [44]
        },
        "Matemática": {
          "Polinômios e números complexos": [1, 3, 4, 5],
          "Análise combinatória": [2, 11],
          "Equações e inequações": [6, 14],
          "Função exponencial e logaritmo": [7],
          "Função modular": [8],
          "Geometria plana": [9],
          "Geometria espacial": [10, 12, 18],
          "Lógica e conjuntos": [13],
          "Matrizes, determinantes e sistemas": [15, 16],
          "Geometria analítica": [17, 19],
          "Funções e domínio": [20]
        },
        "Geografia": {
          "Cartografia": [21, 29, 31],
          "Globalização e geopolítica": [22, 23, 25, 26],
          "Indústria e energia": [24, 32],
          "Clima": [27],
          "Vegetação e biomas": [28],
          "População e migrações": [30]
        },
        "História": {
          "Idade Moderna": [33, 41],
          "Revoluções e século XIX": [34],
          "Ditadura militar": [35],
          "Primeira República": [36],
          "Era Vargas": [37],
          "Brasil Império": [38],
          "Guerra Fria e mundo contemporâneo": [39],
          "Guerras mundiais e entreguerras": [40],
          "Brasil Colônia": [42],
          "Idade Média": [43],
          "América: pré-colombiana e independências": [44]
        },
        "Inglês": {
          "Gramática": [45, 47, 49, 52, 53, 54],
          "Vocabulário e expressões": [46, 48, 55],
          "Interpretação de texto": [50, 51, 56]
        }
      }
    },
    {
      "slug": "espcex-2022",
      "edicao": "EsPCEx 2022",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2022/provas/2022%20PROVA%20DIA%201%20MODELO%20A.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2022/provas/2022%20PROVA%20DIA%202%20MODELO%20D.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 3, 4],
          "Semântica e coesão": [2],
          "Gramática": [5, 6, 7, 8, 9, 12, 13, 14, 15, 16],
          "Figuras de linguagem": [10, 11],
          "Modernismo": [17],
          "Escolas literárias": [18],
          "Romantismo": [19],
          "Realismo e Naturalismo": [20]
        },
        "Física": {
          "Termologia e calorimetria": [21],
          "Termodinâmica": [22],
          "Cinemática": [23, 25],
          "Dinâmica (leis de Newton)": [24],
          "Impulso e quantidade de movimento": [26],
          "Eletrodinâmica (circuitos)": [27],
          "Ondulatória e acústica": [28],
          "Magnetismo e eletromagnetismo": [29, 31],
          "Óptica": [30],
          "Estática e hidrostática": [32]
        },
        "Química": {
          "Equilíbrio químico e pH": [33],
          "Estequiometria": [34, 41],
          "Atomística e tabela periódica": [35, 43],
          "Ligações e geometria molecular": [36],
          "Funções inorgânicas": [37],
          "Soluções": [38],
          "Eletroquímica": [39],
          "Reações orgânicas e polímeros": [40],
          "Radioatividade": [42],
          "Química orgânica: funções e isomeria": [44]
        },
        "Matemática": {
          "Funções (afim e quadrática)": [1],
          "Função exponencial e logaritmo": [2],
          "Geometria plana": [3, 13],
          "Geometria analítica": [4],
          "Análise combinatória": [5, 8],
          "Matrizes, determinantes e sistemas": [6, 15, 16],
          "Sequências (PA e PG)": [7],
          "Probabilidade": [9],
          "Geometria espacial": [10, 14],
          "Funções e domínio": [11, 12],
          "Polinômios e números complexos": [17, 18, 20],
          "Trigonometria": [19]
        },
        "Geografia": {
          "Cartografia": [21],
          "Globalização e geopolítica": [22, 26],
          "Clima": [23],
          "Geologia e relevo": [24],
          "Geografia regional do Brasil": [25],
          "Vegetação e biomas": [27],
          "Urbanização": [28, 32],
          "População e migrações": [29],
          "Indústria e energia": [30],
          "Hidrografia": [31]
        },
        "História": {
          "Revoluções e século XIX": [33],
          "Idade Média": [34],
          "Idade Moderna": [35, 36],
          "Guerra Fria e mundo contemporâneo": [37, 38, 43],
          "Brasil Colônia": [39, 40],
          "Primeira República": [41],
          "Brasil 1945–1964": [42],
          "Brasil Império": [44]
        },
        "Inglês": {
          "Interpretação de texto": [45, 49, 50, 51, 52, 56],
          "Vocabulário e expressões": [46, 54],
          "Gramática": [47, 48, 53, 55]
        }
      }
    },
    {
      "slug": "espcex-2023",
      "edicao": "EsPCEx 2023",
      "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2023/provas/2023-modelo-a-1-dia-de-prova.pdf",
      "segundoDia": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-espcex/2023/provas/2023-modelo-d-2-dia-de-prova.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2],
          "Figuras de linguagem": [3],
          "Gramática": [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
          "Romantismo": [17],
          "Realismo e Naturalismo": [18],
          "Pré-Modernismo": [19],
          "Modernismo": [20]
        },
        "Física": {
          "Cinemática": [21, 23],
          "Impulso e quantidade de movimento": [22],
          "Ondulatória e acústica": [24],
          "Óptica": [25],
          "Estática e hidrostática": [26, 27],
          "Termodinâmica": [28],
          "Termologia e calorimetria": [29],
          "Eletrodinâmica (circuitos)": [30],
          "Eletrostática": [31],
          "Magnetismo e eletromagnetismo": [32]
        },
        "Química": {
          "Reações orgânicas e polímeros": [33, 41, 43],
          "Estequiometria": [34, 44],
          "Cinética química": [35],
          "Ligações e geometria molecular": [36],
          "Termoquímica": [37],
          "Eletroquímica": [38],
          "Equilíbrio químico e pH": [39],
          "Soluções": [40],
          "Gases": [42]
        },
        "Matemática": {
          "Matrizes, determinantes e sistemas": [1, 14],
          "Polinômios e números complexos": [2, 19],
          "Análise combinatória": [3, 16],
          "Equações e inequações": [4],
          "Geometria plana": [5],
          "Funções e domínio": [6],
          "Geometria espacial": [7, 10],
          "Funções (afim e quadrática)": [8],
          "Geometria analítica": [9, 17, 18],
          "Probabilidade": [11],
          "Trigonometria": [12],
          "Função exponencial e logaritmo": [13, 20],
          "Lógica e conjuntos": [15]
        },
        "Geografia": {
          "Globalização e geopolítica": [21, 22, 27, 29],
          "Cartografia": [23],
          "Indústria e energia": [24],
          "Agropecuária e espaço rural": [25],
          "População e migrações": [26, 32],
          "Urbanização": [28],
          "Geografia regional do Brasil": [30],
          "Geologia e relevo": [31]
        },
        "História": {
          "Primeira República": [33, 40],
          "Brasil Império": [34, 36],
          "Era Vargas": [35],
          "Idade Média": [37, 43],
          "América: pré-colombiana e independências": [38],
          "Guerra Fria e mundo contemporâneo": [39, 42],
          "Revoluções e século XIX": [41],
          "Idade Moderna": [44]
        },
        "Inglês": {
          "Gramática": [45, 46, 48, 49, 55],
          "Interpretação de texto": [47, 51, 52, 53, 56],
          "Vocabulário e expressões": [50, 54]
        }
      }
    },
    {
      "slug": "eear-2023-cfs-1",
      "edicao": "CFS 1/2023",
      "prova": "https://pijudjmhdebhnnnzbifl.supabase.co/storage/v1/object/public/materiais/provas/eear/eumilitar-eear-cfs-1-2023-demais-especialidades-exceto-controle-de.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 3, -4],
          "Gramática": [5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 24],
          "Figuras de linguagem": [10, 21]
        },
        "Inglês": {
          "Vocabulário e expressões": [25, 26, 33, 34, 35, 36, 43, 45, 46],
          "Gramática": [27, 28, 29, 31, 37, 38, 39, 41, 42, 44, 47, 48],
          "Interpretação de texto": [30, 32, 40]
        },
        "Matemática": {
          "Geometria plana": [49, -51, 56, 65],
          "Funções e domínio": [-50, 52],
          "Geometria espacial": [53, 57, 72],
          "Análise combinatória": [54],
          "Geometria analítica": [55, 61, 71],
          "Sequências (PA e PG)": [58],
          "Matrizes, determinantes e sistemas": [59],
          "Trigonometria": [60],
          "Função exponencial e logaritmo": [62],
          "Estatística": [63, 64],
          "Equações e inequações": [66],
          "Polinômios e números complexos": [67, -69, 70],
          "Funções (afim e quadrática)": [68]
        },
        "Física": {
          "Cinemática": [73, 74, 81, 85],
          "Gravitação": [75],
          "Dinâmica (leis de Newton)": [76],
          "Eletrodinâmica (circuitos)": [77, 89],
          "Estática e hidrostática": [78, 79, 92, 93],
          "Ondulatória e acústica": [80, 83, 86, 88, 91],
          "Eletrostática": [82, 84, 87],
          "Impulso e quantidade de movimento": [90],
          "Óptica": [94, 95],
          "Termodinâmica": [96]
        }
      }
    },
    {
      "slug": "eear-2023-cfs-2",
      "edicao": "CFS 2/2023",
      "prova": "https://pijudjmhdebhnnnzbifl.supabase.co/storage/v1/object/public/materiais/provas/eear/eumilitar-eear-cfs-2-2023-demais-especialidades-exceto-controle-de.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 3],
          "Gramática": [4, 5, -6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]
        },
        "Inglês": {
          "Gramática": [25, 31, 32, 33, 36, -38, 39, 43, 44],
          "Interpretação de texto": [26, 27, 30, 37, 41, 42, 47, 48],
          "Vocabulário e expressões": [28, 29, 34, 35, 40, 45, 46]
        },
        "Matemática": {
          "Geometria analítica": [49, 62],
          "Geometria plana": [50, 55, 56, 57, 61, 63, 64],
          "Probabilidade": [51],
          "Função exponencial e logaritmo": [52],
          "Geometria espacial": [53, 59, 65],
          "Polinômios e números complexos": [54, 70],
          "Equações e inequações": [58],
          "Funções e domínio": [60, 72],
          "Estatística": [66, 67],
          "Trigonometria": [68, 69],
          "Matrizes, determinantes e sistemas": [71]
        },
        "Física": {
          "Termologia e calorimetria": [73, 85],
          "Dinâmica (leis de Newton)": [74],
          "Eletrodinâmica (circuitos)": [75, 77, 78],
          "Ondulatória e acústica": [76, 86, 93],
          "Estática e hidrostática": [-79, 92, 94, 95],
          "Grandezas, medidas e vetores": [80],
          "Eletrostática": [81, 89],
          "Cinemática": [82, 83, 88, 96],
          "Óptica": [84],
          "Trabalho, energia e potência": [87, 90],
          "Física moderna": [91]
        }
      }
    },
    {
      "slug": "eear-2024-cfs-1",
      "edicao": "CFS 1/2024",
      "prova": "https://pijudjmhdebhnnnzbifl.supabase.co/storage/v1/object/public/materiais/provas/eear/eumilitar-eear-cfs-1-2024-demais-especialidades-exceto-controle-de.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 3],
          "Gramática": [4, -5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, -24]
        },
        "Inglês": {
          "Vocabulário e expressões": [25, 30, 37, 40],
          "Gramática": [26, 28, 31, 32, 35, 38, 39, -42, 43, 44, 45, 47, 48],
          "Interpretação de texto": [27, 29, 33, 34, 36, 41, 46]
        },
        "Matemática": {
          "Funções (afim e quadrática)": [49],
          "Geometria espacial": [50, 64, 69],
          "Funções e domínio": [51, 63, 71],
          "Geometria plana": [52, 59, 60, 65, 67, -68],
          "Trigonometria": [53, 55, 57],
          "Geometria analítica": [54],
          "Estatística": [56],
          "Função exponencial e logaritmo": [58],
          "Polinômios e números complexos": [61],
          "Sequências (PA e PG)": [62],
          "Análise combinatória": [66, 70, 72]
        },
        "Física": {
          "Eletrodinâmica (circuitos)": [73],
          "Grandezas, medidas e vetores": [74],
          "Ondulatória e acústica": [75, 81, 84],
          "Cinemática": [76, 78, 83, 88],
          "Óptica": [77, 90],
          "Física moderna": [79, 89, 95],
          "Estática e hidrostática": [80, 92, 93],
          "Dinâmica (leis de Newton)": [-82],
          "Magnetismo e eletromagnetismo": [85, 87],
          "Impulso e quantidade de movimento": [86],
          "Eletrostática": [91],
          "Termologia e calorimetria": [94],
          "Termodinâmica": [96]
        }
      }
    },
    {
      "slug": "eear-2024-cfs-2",
      "edicao": "CFS 2/2024",
      "prova": "https://pijudjmhdebhnnnzbifl.supabase.co/storage/v1/object/public/materiais/provas/eear/eumilitar-eear-cfs-2-2024-demais-especialidades-exceto-controle-de.pdf",
      "disciplinas": {
        "Português": {
          "Gramática": [1, 2, 3, 4, 6, 7, 8, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24],
          "Interpretação de texto": [5, 11, 23],
          "Figuras de linguagem": [9, -12]
        },
        "Inglês": {
          "Gramática": [25, 26, 27, 29, 30, 31, 32, 33, 35, 39, 43, 44, 45, 46, 48],
          "Interpretação de texto": [28, 34, 37, 38, 40, 42, 47],
          "Vocabulário e expressões": [36, 41]
        },
        "Matemática": {
          "Geometria plana": [49, 59, 60, 72],
          "Sequências (PA e PG)": [-50],
          "Estatística": [51, 54],
          "Análise combinatória": [52],
          "Trigonometria": [53, 56],
          "Geometria analítica": [55, 58, 63, 71],
          "Funções (afim e quadrática)": [57, 62],
          "Geometria espacial": [61, 65, 68],
          "Polinômios e números complexos": [64, 70],
          "Probabilidade": [66],
          "Funções e domínio": [67],
          "Função exponencial e logaritmo": [69]
        },
        "Física": {
          "Cinemática": [73, 78, 83],
          "Grandezas, medidas e vetores": [74, 88],
          "Gravitação": [75],
          "Magnetismo e eletromagnetismo": [76, 96],
          "Eletrostática": [77],
          "Estática e hidrostática": [79, 89],
          "Eletrodinâmica (circuitos)": [80, 81, 87],
          "Termologia e calorimetria": [82],
          "Trabalho, energia e potência": [84],
          "Física moderna": [85, 92],
          "Ondulatória e acústica": [86, 91, 95],
          "Dinâmica (leis de Newton)": [90],
          "Termodinâmica": [93],
          "Óptica": [94]
        }
      }
    },
    {
      "slug": "eear-2027-cfs-2",
      "edicao": "CFS 2/2027",
      "prova": "https://militares.estrategia.com/portal/wp-content/uploads/2026/11/prova_cfs-2-2027_cod_80_24-11-2026-09-22-22.pdf",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 17],
          "Gramática": [3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 19, 20, 21, 22, 23, 24],
          "Figuras de linguagem": [5],
          "Semântica e coesão": [14]
        },
        "Matemática": {
          "Polinômios e números complexos": [25, 26, 42],
          "Funções (afim e quadrática)": [27, 45],
          "Geometria plana": [28, 35, 39, 47],
          "Funções e domínio": [29],
          "Trigonometria": [30, 34, 41],
          "Estatística": [31, 32],
          "Matrizes, determinantes e sistemas": [33, 48],
          "Geometria analítica": [36, 38, 43],
          "Análise combinatória": [37, 46],
          "Geometria espacial": [40, 44]
        },
        "Física": {
          "Termodinâmica": [49, 62],
          "Física moderna": [50],
          "Grandezas, medidas e vetores": [51, 72],
          "Termologia e calorimetria": [52, 59],
          "Magnetismo e eletromagnetismo": [53, 71],
          "Dinâmica (leis de Newton)": [54],
          "Trabalho, energia e potência": [55, 69],
          "Hidrodinâmica": [56],
          "Eletrodinâmica (circuitos)": [57, 58, 66],
          "Estática e hidrostática": [60],
          "Ondulatória e acústica": [61, 70],
          "Gravitação": [63, 68],
          "Óptica": [64, 67],
          "Cinemática": [65]
        },
        "Inglês": {
          "Gramática": [73, 74, 76, 79, 80, 84, 86, 87, 88, 89, 91, 94, 95, 96],
          "Interpretação de texto": [75, 81, 82, 90, 93],
          "Vocabulário e expressões": [77, 78, 83, 85, 92]
        }
      }
    },
    {
      "slug": "eear-2027-cfs-1",
      "edicao": "CFS 1/2027",
      "disciplinas": {
        "Português": {
          "Interpretação de texto": [1, 2, 4],
          "Figuras de linguagem": [3],
          "Gramática": [5, 6, 7, 8, 10, 11, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
          "Semântica e coesão": [9, 12, 13]
        },
        "Matemática": {
          "Análise combinatória": [25],
          "Geometria plana": [26, 28, 29, -36],
          "Trigonometria": [27, 38, 46],
          "Estatística": [30, 40],
          "Função exponencial e logaritmo": [31, 43],
          "Polinômios e números complexos": [32, -35, 41],
          "Funções (afim e quadrática)": [33],
          "Geometria espacial": [34],
          "Sequências (PA e PG)": [37, 45],
          "Geometria analítica": [39, 44],
          "Matrizes, determinantes e sistemas": [42, 47],
          "Probabilidade": [48]
        },
        "Física": {
          "Magnetismo e eletromagnetismo": [49, 61],
          "Estática e hidrostática": [50, 57, 65],
          "Ondulatória e acústica": [-51, 52, 68],
          "Cinemática": [-53],
          "Termodinâmica": [54, 62, 70],
          "Gravitação": [-55, -71],
          "Termologia e calorimetria": [56],
          "Eletrodinâmica (circuitos)": [58, 67],
          "Física moderna": [59, 64],
          "Óptica": [60, 66],
          "Eletrostática": [-63],
          "Trabalho, energia e potência": [-69],
          "Dinâmica (leis de Newton)": [72]
        },
        "Inglês": {
          "Gramática": [73, 85, 86, 88, 89, 90, 91, 92, 93, 94, 95, 96],
          "Vocabulário e expressões": [74, 77, 82, 87],
          "Interpretação de texto": [75, 76, 78, 79, 80, 81, 83, 84]
        }
      }
    },
    { slug: "eear-2025-cfs-1", edicao: "CFS 1/2025", disciplinas: {
      "Português": {
        "Interpretação de texto": [1, 2, 3, 19],
        "Gramática": [4, 5, 6, 7, 8, -9, 11, -12, 13, 14, 15, 17, 18, 20, 21, 22, 23, 24],
        "Figuras de linguagem": [10],
        "Semântica e coesão": [16],
      },
      "Matemática": {
        "Trigonometria": [25, 27, 35],
        "Geometria analítica": [26, 28, 48],
        "Geometria plana": [29, 36, 47],
        "Polinômios e números complexos": [30, 37, 40],
        "Funções (afim e quadrática)": [31, 45],
        "Função exponencial e logaritmo": [32],
        "Sequências (PA e PG)": [33, 41],
        "Análise combinatória": [34],
        "Estatística": [38, 46],
        "Geometria espacial": [39, 42],
        "Matrizes, determinantes e sistemas": [43, 44],
      },
      "Física": {
        "Termologia e calorimetria": [49, -53, 56],
        "Eletrodinâmica (circuitos)": [50, 59, 67],
        "Física moderna": [51, 72],
        "Estática e hidrostática": [52],
        "Dinâmica (leis de Newton)": [54, 57, 68],
        "Óptica": [55, 61],
        "Ondulatória e acústica": [58, 69],
        "Magnetismo e eletromagnetismo": [60, 63],
        "Cinemática": [-62, 71],
        "Trabalho, energia e potência": [64],
        "Eletrostática": [65],
        "Gravitação": [66],
        "Termodinâmica": [70],
      },
      "Inglês": {
        "Vocabulário e expressões": [73, 75, 79, 81, 85, 88, 89, 91, 96],
        "Interpretação de texto": [74, 77, 80, 82, 83, 86, 95],
        "Gramática": [76, 78, 84, 87, 90, 92, 93, 94],
      },
    } },
    { slug: "eear-2025-cfs-2", edicao: "CFS 2/2025", disciplinas: {
      "Português": {
        "Interpretação de texto": [1, 2, 3, 4],
        "Gramática": [5, 6, 7, 8, 9, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24],
        "Semântica e coesão": [10, 23],
        "Figuras de linguagem": [13],
      },
      "Matemática": {
        "Geometria plana": [25, 30, 31, 38, 46],
        "Análise combinatória": [26],
        "Sequências (PA e PG)": [27],
        "Geometria analítica": [28, 32, 40],
        "Geometria espacial": [29, 36],
        "Trigonometria": [33, 43],
        "Polinômios e números complexos": [34, 45],
        "Funções (afim e quadrática)": [35],
        "Estatística": [37, 44],
        "Função exponencial e logaritmo": [39],
        "Matrizes, determinantes e sistemas": [41, 42, 47],
        "Equações e inequações": [48],
      },
      "Física": {
        "Dinâmica (leis de Newton)": [49, -72],
        "Magnetismo e eletromagnetismo": [50, 63],
        "Física moderna": [51, 68],
        "Gravitação": [52, 59],
        "Eletrostática": [53, 58, 62],
        "Termologia e calorimetria": [54, 60],
        "Eletrodinâmica (circuitos)": [55],
        "Óptica": [56, 70],
        "Cinemática": [57, 69],
        "Estática e hidrostática": [61, 64, 71],
        "Ondulatória e acústica": [65, 67],
        "Trabalho, energia e potência": [66],
      },
      "Inglês": {
        "Gramática": [73, 76, 78, 82, 83, 85, 86, 88, 91, 92, 94, 95, 96],
        "Interpretação de texto": [74, 75, 79, 80, 84, 87],
        "Vocabulário e expressões": [77, 81, 89, 90, 93],
      },
    } },
    { slug: "eear-2026-cfs-1", edicao: "CFS 1/2026", disciplinas: {
      "Português": {
        "Gramática": [1, 2, 3, 6, 7, 8, 10, 12, 13, 14, 15, 16, 17, 19, 20, -21, 24],
        "Interpretação de texto": [4, 9, 11],
        "Semântica e coesão": [5, 18, 22],
        "Figuras de linguagem": [23],
      },
      "Matemática": {
        "Geometria plana": [25, 31, 37, 40],
        "Funções (afim e quadrática)": [26, 38],
        "Matrizes, determinantes e sistemas": [27],
        "Equações e inequações": [28],
        "Geometria analítica": [29, 33, 35, 41],
        "Função exponencial e logaritmo": [30],
        "Probabilidade": [32],
        "Sequências (PA e PG)": [34],
        "Geometria espacial": [36, 39, 47],
        "Estatística": [42],
        "Trigonometria": [43, 46],
        "Análise combinatória": [44],
        "Polinômios e números complexos": [45, 48],
      },
      "Física": {
        "Estática e hidrostática": [-49],
        "Eletrodinâmica (circuitos)": [50, 51, 59],
        "Dinâmica (leis de Newton)": [52, 68],
        "Termodinâmica": [53],
        "Cinemática": [54, 58, 70, 72],
        "Gravitação": [55],
        "Física moderna": [56],
        "Magnetismo e eletromagnetismo": [57, 63],
        "Termologia e calorimetria": [60, 64],
        "Ondulatória e acústica": [61, 66, 67],
        "Óptica": [62, 69],
        "Trabalho, energia e potência": [-65, 71],
      },
      "Inglês": {
        "Interpretação de texto": [73, 74, 76, 84, -85, 95],
        "Vocabulário e expressões": [75, 77, 81, 86, 87, 89, 90, 92, 93],
        "Gramática": [78, 79, 80, 82, 83, 88, 91, 94, 96],
      },
    } },
    { slug: "eear-2026-cfs-2", edicao: "CFS 2/2026", disciplinas: {
      "Português": {
        "Interpretação de texto": [1, 2, 3, 4],
        "Gramática": [5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24],
        "Figuras de linguagem": [7],
        "Semântica e coesão": [18],
      },
      "Matemática": {
        "Geometria plana": [25],
        "Geometria analítica": [26, 30, 32, -36, 38, 40, 44, 47],
        "Geometria espacial": [27, 39],
        "Polinômios e números complexos": [28, 31, 35],
        "Funções (afim e quadrática)": [29, 34, 37],
        "Trigonometria": [33, 46],
        "Estatística": [41, 48],
        "Matrizes, determinantes e sistemas": [42, 45],
        "Sequências (PA e PG)": [43],
      },
      "Física": {
        "Trabalho, energia e potência": [49, -71],
        "Ondulatória e acústica": [50, 58],
        "Cinemática": [51, 55, 56],
        "Magnetismo e eletromagnetismo": [52, 62],
        "Termodinâmica": [53],
        "Eletrodinâmica (circuitos)": [54, 65],
        "Dinâmica (leis de Newton)": [-57, 64, 66],
        "Gravitação": [59, 69],
        "Termologia e calorimetria": [60, 67, 70, 72],
        "Estática e hidrostática": [61],
        "Física moderna": [63],
        "Óptica": [68],
      },
      "Inglês": {
        "Vocabulário e expressões": [73, 76, 79, 81, 87],
        "Interpretação de texto": [74, 75, 77, 78, 82, 84],
        "Gramática": [80, 83, 85, 86, 88, 89, 90, 91, 92, 93, 94, 95, 96],
      },
    } },
    { slug: "espcex-2024", edicao: "EsPCEx 2024", disciplinas: {
      "Português": {
        "Interpretação de texto": [1, 3, 4],
        "Argumentação": [2],
        "Gramática": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
        "Teoria literária e poesia": [15],
        "Semântica e coesão": [16],
        "Modernismo": [17],
        "Pré-Modernismo": [18],
        "Realismo e Naturalismo": [19],
        "Romantismo": [20],
      },
      "Matemática": {
        "Função exponencial e logaritmo": [1, 3],
        "Sequências (PA e PG)": [2],
        "Polinômios e números complexos": [4, 8, 20],
        "Matrizes, determinantes e sistemas": [5],
        "Probabilidade": [6],
        "Equações e inequações": [7, 18],
        "Geometria espacial": [9, 11],
        "Geometria plana": [10, 12, 19],
        "Geometria analítica": [13],
        "Lógica e conjuntos": [14],
        "Trigonometria": [15, 17],
        "Análise combinatória": [16],
      },
      "Física": {
        "Termodinâmica": [21],
        "Estática e hidrostática": [22, 25, 32],
        "Cinemática": [23, 28],
        "Óptica": [24],
        "Eletrostática": [26],
        "Magnetismo e eletromagnetismo": [27],
        "Dinâmica (leis de Newton)": [29],
        "Termologia e calorimetria": [30],
        "Eletrodinâmica (circuitos)": [31],
      },
      "Geografia": {
        "Geologia e relevo": [21],
        "Cartografia": [22, 23, 24],
        "Vegetação e biomas": [25],
        "Clima": [26, 30],
        "Indústria e energia": [27],
        "População e migrações": [28],
        "Globalização e geopolítica": [29],
        "Agropecuária e espaço rural": [31],
        "Transportes e circulação": [32],
      },
      "Química": {
        "Atomística e tabela periódica": [33],
        "Estequiometria": [34, 40],
        "Equilíbrio químico e pH": [35],
        "Eletroquímica": [36, 39],
        "Química orgânica: funções e isomeria": [37, 42],
        "Termoquímica": [38],
        "Radioatividade": [41],
        "Cinética química": [43],
        "Reações orgânicas e polímeros": [44],
      },
      "História": {
        "Guerra Fria e mundo contemporâneo": [33],
        "Revoluções e século XIX": [34, 35],
        "Idade Moderna": [36, 38, 39],
        "Brasil Colônia": [37],
        "Idade Média": [40],
        "Primeira República": [41],
        "América: pré-colombiana e independências": [42],
        "Ditadura militar": [43],
        "Era Vargas": [44],
      },
      "Inglês": {
        "Vocabulário e expressões": [45, 48, 53, 55],
        "Gramática": [46, 49, 51, 54],
        "Interpretação de texto": [47, 50, 52, 56],
      },
    } },
    { slug: "espcex-2025", edicao: "EsPCEx 2025", disciplinas: {
      "Português": {
        "Interpretação de texto": [1, -2, 4, 5],
        "Figuras de linguagem": [3],
        "Gramática": [6, 8, 9, 10, 11, 12, 14, 15, 16],
        "Semântica e coesão": [7, 13],
        "Realismo e Naturalismo": [17],
        "Modernismo": [18, 19],
        "Parnasianismo e Simbolismo": [20],
      },
      "Matemática": {
        "Lógica e conjuntos": [1],
        "Função exponencial e logaritmo": [2],
        "Geometria plana": [3, 17],
        "Polinômios e números complexos": [4, 5, 9],
        "Funções (afim e quadrática)": [6, 16],
        "Trigonometria": [7],
        "Sequências (PA e PG)": [8],
        "Análise combinatória": [10],
        "Probabilidade": [11],
        "Matrizes, determinantes e sistemas": [12, 15],
        "Equações e inequações": [13, 14],
        "Geometria espacial": [18],
        "Geometria analítica": [19, 20],
      },
      "Física": {
        "Dinâmica (leis de Newton)": [21, 28, 31],
        "Termodinâmica": [22, 30],
        "Eletrodinâmica (circuitos)": [23, 29],
        "Óptica": [24],
        "Magnetismo e eletromagnetismo": [25],
        "Eletrostática": [26],
        "Cinemática": [27, 32],
      },
      "Geografia": {
        "Geologia e relevo": [21],
        "Cartografia": [22, 29],
        "Transportes e circulação": [23],
        "Geografia regional do Brasil": [24],
        "Indústria e energia": [25],
        "Clima": [26],
        "Hidrografia": [27],
        "Urbanização": [28, 32],
        "Globalização e geopolítica": [30],
        "População e migrações": [31],
      },
      "Química": {
        "Química orgânica: funções e isomeria": [33],
        "Reações orgânicas e polímeros": [34, 42],
        "Funções inorgânicas": [35],
        "Eletroquímica": [36],
        "Termoquímica": [37],
        "Estequiometria": [38, 43],
        "Soluções": [39],
        "Propriedades da matéria e separação de misturas": [40],
        "Equilíbrio químico e pH": [41],
        "Atomística e tabela periódica": [44],
      },
      "História": {
        "Brasil 1945–1964": [33],
        "Guerras mundiais e entreguerras": [34],
        "Guerra Fria e mundo contemporâneo": [35, 42],
        "Revoluções e século XIX": [36],
        "Brasil Colônia": [37],
        "Idade Moderna": [38, 39, 40],
        "Brasil Império": [41],
        "América: pré-colombiana e independências": [43],
        "Primeira República": [44],
      },
      "Inglês": {
        "Interpretação de texto": [45, 47, 49, 53, 56],
        "Vocabulário e expressões": [46, 48, 55],
        "Gramática": [50, 51, 52, 54],
      },
    } },
    {
      "slug": "espcex-2026",
      "edicao": "EsPCEx 2026",
      "prova": "https://vaiconcursos.com/questoes/prova/espcex-concurso-de-admissao-2026-2027-exame-intelectual-1o-dia-portugues-redacao-897/",
      "segundoDia": "https://vaiconcursos.com/questoes/prova/espcex-concurso-de-admissao-2026-2027-exame-intelectual-2o-dia-matematica-geogra-896/",
      "disciplinas": {
        "Português": {
          "Discurso e gêneros textuais": [1, 16, 18],
          "Semântica e coesão": [2, 3, 11, 15, 17, 19],
          "Gramática": [4, 12, 13, 20],
          "Figuras de linguagem": [5, 9],
          "Escolas literárias": [6],
          "Arcadismo": [7, 8, 10],
          "Teoria literária e poesia": [14]
        },
        "Física": {
          "Cinemática": [21],
          "Ondulatória e acústica": [22, 29],
          "Trabalho, energia e potência": [23],
          "Gravitação": [24],
          "Termodinâmica": [25],
          "Termologia e calorimetria": [26],
          "Óptica": [27, 28],
          "Eletrostática": [30],
          "Eletrodinâmica (circuitos)": [31, 32]
        },
        "Química": {
          "Atomística e tabela periódica": [33, 34],
          "Estequiometria": [35, 38],
          "Soluções": [36],
          "Forças intermoleculares": [37],
          "Termoquímica": [39],
          "Eletroquímica": [40],
          "Equilíbrio químico e pH": [41],
          "Radioatividade": [42],
          "Reações orgânicas e polímeros": [43, 44]
        },
        "Matemática": {
          "Funções (afim e quadrática)": [1],
          "Lógica e conjuntos": [2],
          "Função modular": [3],
          "Função exponencial e logaritmo": [4, 10],
          "Sequências (PA e PG)": [5],
          "Geometria plana": [6, 16, 17],
          "Polinômios e números complexos": [7, 8],
          "Análise combinatória": [9],
          "Matrizes, determinantes e sistemas": [11, 15],
          "Geometria espacial": [12, 19, 20],
          "Geometria analítica": [13],
          "Probabilidade": [14],
          "Razão e proporção": [18]
        },
        "Geografia": {
          "Cartografia": [21],
          "Clima": [22],
          "Globalização e geopolítica": [23],
          "Urbanização": [24, 32],
          "Indicadores socioeconômicos": [25],
          "Geologia e relevo": [26],
          "Questões ambientais": [27],
          "Geografia regional do Brasil": [28],
          "Indústria e energia": [29],
          "Agropecuária e espaço rural": [30],
          "População e migrações": [31]
        },
        "História": {
          "Idade Média": [33, 35],
          "Idade Moderna": [34],
          "América: pré-colombiana e independências": [36],
          "Brasil Colônia": [37],
          "Revoluções e século XIX": [38],
          "Brasil Império": [39],
          "Guerras mundiais e entreguerras": [40],
          "Primeira República": [41],
          "Era Vargas": [42],
          "Guerra Fria e mundo contemporâneo": [43],
          "Brasil 1945–1964": [44]
        },
        "Inglês": {
          "Interpretação de texto": [45, 47, 48, 54],
          "Vocabulário e expressões": [46, 50, 52, 55, 56],
          "Gramática": [49, 51, 53]
        }
      }
    },
  ];
  edicoes.push({
  "slug": "esa-2017",
  "edicao": "ESA 2017",
  "prova": "https://eumilitar.com/concursos/esa/provas-anteriores/2017/",
  "disciplinas": {
    "Português": {
      "Semântica e coesão": [1],
      "Interpretação de texto": [2],
      "Morfologia": [3, 4, 5, 7],
      "Ortografia e acentuação": [6],
      "Sintaxe": [8, 9, 10, 11],
      "Literatura e escolas literárias": [12]
    },
    "Matemática": {
      "Exponenciais e logaritmos": [1],
      "Conjuntos e lógica": [2, 7],
      "Funções e domínio": [3],
      "Equações e inequações": [4],
      "Geometria espacial": [5, 9],
      "Aritmética e proporcionalidade": [6],
      "Geometria analítica": [8],
      "Geometria plana": [10],
      "Funções afim e quadrática": [11],
      "Polinômios e complexos": [12]
    },
    "História": {
      "Era Vargas": [1],
      "República após 1985": [2],
      "Brasil Império": [3],
      "Expansão marítima europeia": [4],
      "Primeira República": [5],
      "Brasil Colônia": [6]
    },
    "Geografia": {
      "Hidrografia": [1],
      "Meio ambiente": [2],
      "Indústria e energia": [3],
      "Clima": [4],
      "Vegetação e biomas": [5],
      "Regiões e território": [6]
    }
  }
});
  edicoes.push({
  "slug": "esa-2018",
  "edicao": "ESA 2018",
  "prova": "https://eumilitar.com/concursos/esa/provas-anteriores/2018/",
  "disciplinas": {
    "Português": {
      "Morfologia": [1, 6, 7],
      "Sintaxe": [2, 3, 5, 8, 9],
      "Semântica e coesão": [4],
      "Figuras e funções da linguagem": [10],
      "Pontuação": [11],
      "Literatura e escolas literárias": [12]
    },
    "Matemática": {
      "Aritmética e proporcionalidade": [1, 11],
      "Funções e domínio": [2, 10],
      "Conjuntos e lógica": [3],
      "Funções afim e quadrática": [4],
      "Geometria plana": [5],
      "Polinômios e complexos": [6],
      "Análise combinatória": [7],
      "Exponenciais e logaritmos": [8],
      "Matrizes e sistemas": [9],
      "Progressões": [12]
    },
    "História": {
      "Brasil Colônia": [1, 2],
      "Brasil Império": [3],
      "Primeira República": [4, 6],
      "Ditadura militar": [5]
    },
    "Geografia": {
      "Urbanização": [1],
      "Transportes": [2],
      "Clima": [3],
      "Regiões e território": [4],
      "Indústria e energia": [5, 6]
    }
  }
});
  edicoes.push({
  "slug": "esa-2019",
  "edicao": "ESA 2019",
  "prova": "https://eumilitar.com/concursos/esa/provas-anteriores/2019/",
  "disciplinas": {
    "Português": {
      "Interpretação de texto": [1, 2],
      "Semântica e coesão": [3],
      "Figuras e funções da linguagem": [4, 8],
      "Morfologia": [5, 7, 10],
      "Ortografia e acentuação": [6],
      "Sintaxe": [9, 11],
      "Concordância e regência": [12]
    },
    "Matemática": {
      "Geometria espacial": [1],
      "Conjuntos e lógica": [2],
      "Progressões": [3],
      "Trigonometria": [4],
      "Polinômios e complexos": [5, 9, 12],
      "Análise combinatória": [6],
      "Funções e domínio": [7],
      "Matrizes e sistemas": [8],
      "Equações e inequações modulares": [10],
      "Geometria plana": [11]
    },
    "História": {
      "Brasil Colônia": [1, 4, 5],
      "Era Vargas": [2, 3],
      "Brasil Império": [6]
    },
    "Geografia": {
      "Regiões e território": [1],
      "Recursos minerais": [2],
      "Clima": [3],
      "Indústria e energia": [4, 5],
      "População": [6]
    },
    "Inglês": {
      "Interpretação de texto": [1],
      "Estruturas gramaticais": [2, 4],
      "Pronomes e determinantes": [3]
    }
  }
});
  edicoes.push({
  "slug": "esa-2020",
  "edicao": "ESA 2020",
  "prova": "https://fenixconcursosmilitares.com.br/questoes/esa/2020",
  "disciplinas": {
    "Matemática": {
      "Exponenciais e logaritmos": [1370, 1381],
      "Probabilidade": [1371],
      "Progressões": [1372],
      "Aritmética e proporcionalidade": [1373, 1377],
      "Equações e inequações modulares": [1374],
      "Equações e inequações": [1375],
      "Geometria espacial": [1376],
      "Funções afim e quadrática": [1378],
      "Polinômios e complexos": [1379],
      "Geometria analítica": [1380]
    },
    "Português": {
      "Ortografia e acentuação": [1382, 1393, 1395, 1403],
      "Interpretação de texto": [1383, 1399],
      "Sintaxe": [1384],
      "Concordância e regência": [1386],
      "Morfologia": [1402],
      "Literatura e escolas literárias": [1385, 1397, 1401]
    },
    "História": {
      "Brasil Império": [1405, 1406, 1419],
      "Era Vargas": [1411],
      "Brasil Colônia": [1415, 1418]
    },
    "Geografia": {
      "Regiões e território": [1409, 1424],
      "Indústria e energia": [1412],
      "Vegetação e biomas": [1414],
      "População": [1416],
      "Clima": [1421]
    },
    "Inglês": {
      "Tempos e formas verbais": [1425],
      "Pronomes e determinantes": [1432],
      "Interpretação de texto": [1433],
      "Substantivos e plural": [1435]
    }
  },
  "links": {
    "1370": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1370-mudando-para-base-3-o-log-7-obtemos",
    "1371": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1371-qual-e-a-probabilidade-de-que-uma-dessas-pessoas-selecionada-ao-acaso",
    "1372": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1372-se-40-x-y-5-e-uma-progressao-geometrica-de-razao-q-e-q-8-a-7-2-e-uma",
    "1373": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1373-determine-a-distancia-real-em-quilometros-entre-duas-cidades-que-se",
    "1374": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1374-a-solucao-da-inequacao-i3x-10i-2x-e-dada-por",
    "1375": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1375-a-soma-dos-possiveis-valores-de-x-na-equacao-e",
    "1376": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1376-a-area-da-superficie-de-uma-esfera-e-144-cm2-o-volume-da-esfera-e",
    "1377": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1377-para-bombear-agua-do-mesmo-ponto-de-captacao-diretamente-para-a",
    "1378": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1378-o-lucro-de-uma-empresa-e-dado-por-uma-lei-l-x-x-8x-7-em-que-x-e-a",
    "1379": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1379-dado-o-polinomio-p-x-4x-3x-5x-x-2-analiseas-informacoes-a-seguir-i-o",
    "1380": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1380-um-ponto-p-de-um-sistema-de-coordenadas-cartesianas-pertence-a-reta",
    "1381": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1381-a-funcao-indica-o-numero-de-bacterias-existentes-em-um-recipiente-em",
    "1382": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1382-segundo-o-acordo-ortografico-de-2009-2010-quanto-a-acentuacao-marque",
    "1383": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1383-segundo-o-texto-a-industria-quanto-ao-desenvolvimento-sustentavel-deve",
    "1384": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1384-leia-o-paragrafo-abaixo-e-em-seguida-marque-a-alternativa-que",
    "1385": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1385-sobre-a-arte-barroca-brasileira-pode-se-afirmar-que",
    "1386": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1386-de-acordo-com-a-lingua-culta-assinale-a-alternativa-correta",
    "1393": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1393-assinale-a-alternativa-que-as-palavras-preenchem-corretamente-as",
    "1395": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1395-assinale-a-opcao-em-que-ha-erro-de-acentuacao-grafica",
    "1397": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1397-sobre-o-parnasianismo-e-correto-o-que-se-afirma-em",
    "1399": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1399-segundo-o-texto-a-praticidade-do-cotidiano-atual-deve-se-em-especial-a",
    "1401": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1401-no-barroco-e-apresentada-uma-tematica-que-expressa",
    "1402": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1402-assinale-a-alternativa-que-apresenta-a-classificacao-correta-do",
    "1403": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1403-marque-a-unica-opcao-em-que-a-palavra-escreve-se-sem-a-letra-h",
    "1405": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1405-durante-a-permanencia-da-corte-portuguesa-no-brasil-1808-1821-d-joao",
    "1406": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1406-durante-o-avanco-das-forcas-brasileiras-na-guerra-da-triplice-alianca",
    "1409": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1409-assinale-a-alternativa-que-apresenta-os-estados-brasileiros-que",
    "1411": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1411-durante-a-chamada-era-vargas-1930-45-houve-profundas-mudancas-em",
    "1412": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1412-entre-1930-e-1956-a-industrializacao-brasileira-caracterizou-se-por",
    "1414": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1414-e-urna-faixa-de-transicao-que-se-constitui-de-unidade-paisagistica",
    "1415": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1415-entre-1580-e-1640-o-rei-da-espanha-passou-a-ser-tambem-rei-de",
    "1416": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1416-nas-ultimas-decadas-o-brasil-vem-passando-por-significativas-mudancas",
    "1418": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1418-no-final-do-seculo-xviii-a-colonia-brasileira-foi-palco-de-alguns",
    "1419": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1419-ao-abdicar-do-trono-brasileiro-em-1831-e-tendo-seu-herdeiro-ainda",
    "1421": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1421-o-clima-que-se-estende-pela-faixa-litoranea-do-nordeste-ao-sudeste",
    "1424": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1424-o-brasil-devido-a-sua-dimensao-geografica-e-a-suas-condicoes",
    "1425": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1425-the-president-the-new-york-times-everyday-complete-the-space-with-the",
    "1432": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1432-my-brother-has-a-new-job-he-doesn-t-like-very-much-fill-in-the-blank",
    "1433": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1433-according-to-the-text-it-is-correct-to-say-that",
    "1435": "https://fenixconcursosmilitares.com.br/questoes/esa/2020/1435-the-plural-forms-of-table-box-kilo-sky-wife-and-tooth-are-respectively"
  }
});
  edicoes.push({
  "slug": "esa-2021",
  "edicao": "ESA 2021",
  "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-esa/2021/provas/prova-2021-22-portugues-matematica-historia-geografia-e-ingles.pdf",
  "disciplinas": {
    "Matemática": {
      "Análise combinatória": [1],
      "Trigonometria": [2],
      "Exponenciais e logaritmos": [3, 4],
      "Geometria analítica": [5],
      "Geometria espacial": [6, 7],
      "Progressões": [8],
      "Matrizes e sistemas": [9],
      "Probabilidade": [10],
      "Geometria plana": [11],
      "Equações e inequações modulares": [12, 14],
      "Funções afim e quadrática": [13]
    },
    "Português": {
      "Interpretação de texto": [15, 16, 17],
      "Literatura e escolas literárias": [18, 20, 24, 28],
      "Figuras e funções da linguagem": [19],
      "Semântica e coesão": [21],
      "Morfologia": [22, 23, 25],
      "Ortografia e acentuação": [26, 27]
    },
    "História": {
      "Brasil Colônia": [29, 33],
      "Expansão marítima europeia": [30, 35],
      "Primeira República": [31, 32]
    },
    "Geografia": {
      "Regiões e território": [34, 36, 40],
      "Meio ambiente": [37],
      "Agropecuária": [38],
      "População": [39]
    },
    "Inglês": {
      "Substantivos e plural": [41],
      "Pronomes e determinantes": [42, 43],
      "Tempos e formas verbais": [44, 46],
      "Vocabulário e expressões": [45],
      "Interpretação de texto": [47, 48, 49, 50]
    }
  }
});
  edicoes.push({
  "slug": "esa-2022",
  "edicao": "ESA 2022",
  "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-esa/2022/provas/prova-2022-23-portugues-matematica-historia-geografia-e-ingles.pdf",
  "disciplinas": {
    "Matemática": {
      "Análise combinatória": [1, 3, 10],
      "Progressões": [2, 12],
      "Trigonometria": [4],
      "Geometria espacial": [5, 6],
      "Equações e inequações modulares": [7],
      "Geometria plana": [8],
      "Geometria analítica": [9],
      "Aritmética e proporcionalidade": [11],
      "Matrizes e sistemas": [13],
      "Exponenciais e logaritmos": [14]
    },
    "Português": {
      "Interpretação de texto": [15, 16, 17],
      "Tipos e gêneros textuais": [18],
      "Morfologia": [19, 21],
      "Figuras e funções da linguagem": [20, 23, 28],
      "Sintaxe": [22, 25],
      "Ortografia e acentuação": [24],
      "Literatura e escolas literárias": [26, 27]
    },
    "Geografia": {
      "Relevo": [29],
      "Indústria e energia": [30, 34],
      "Agropecuária": [31],
      "Clima": [32],
      "Cartografia": [33]
    },
    "História": {
      "Brasil Colônia": [35, 37, 39],
      "Primeira República": [36],
      "Brasil de 1945 a 1964": [38],
      "Ditadura militar": [40]
    },
    "Inglês": {
      "Interpretação de texto": [41, 42, 46, 47, 49],
      "Substantivos e plural": [43],
      "Adjetivos e advérbios": [44],
      "Pronomes e determinantes": [45],
      "Preposições": [48],
      "Estruturas gramaticais": [50]
    }
  }
});
  edicoes.push({
  "slug": "esa-2023",
  "edicao": "ESA 2023",
  "prova": "https://www.scribd.com/document/678278057/Prova-Geral",
  "disciplinas": {
    "Matemática": {
      "Análise combinatória": [1],
      "Aritmética e proporcionalidade": [2, 11],
      "Progressões": [3],
      "Exponenciais e logaritmos": [4, 6],
      "Probabilidade": [5],
      "Geometria plana": [7],
      "Conjuntos e lógica": [8],
      "Equações e inequações modulares": [9],
      "Polinômios e complexos": [10],
      "Trigonometria": [12],
      "Geometria analítica": [13],
      "Geometria espacial": [14]
    },
    "Português": {
      "Interpretação de texto": [15, 19, 28],
      "Pontuação": [16],
      "Sintaxe": [17, 21, 26],
      "Concordância e regência": [18, 22],
      "Semântica e coesão": [20, 27],
      "Figuras e funções da linguagem": [23],
      "Literatura e escolas literárias": [24],
      "Versificação": [25]
    },
    "Geografia": {
      "Regiões e território": [29],
      "Hidrografia": [30],
      "Relevo": [31],
      "Clima": [32, 33],
      "Urbanização": [34]
    },
    "História": {
      "Brasil Colônia": [35, 37, 40],
      "Brasil Império": [36, 39],
      "Brasil de 1945 a 1964": [38]
    },
    "Inglês": {
      "Interpretação de texto": [41, 46, 50],
      "Estruturas gramaticais": [42, 44],
      "Tempos e formas verbais": [43, 47],
      "Pronomes e determinantes": [45, 48, 49]
    }
  }
});
  edicoes.push({
  "slug": "esa-2024",
  "edicao": "ESA 2024",
  "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-esa/2024/provas/prova-2024-25-portugues-matematica-historia-geografia-e-ingles.pdf",
  "disciplinas": {
    "Matemática": {
      "Polinômios e complexos": [1, 4],
      "Geometria plana": [2],
      "Análise combinatória": [3, 10],
      "Conjuntos e lógica": [5],
      "Progressões": [6],
      "Geometria espacial": [7, 13],
      "Trigonometria": [8],
      "Funções afim e quadrática": [9],
      "Matrizes e sistemas": [11],
      "Probabilidade": [12],
      "Geometria analítica": [14]
    },
    "Português": {
      "Interpretação de texto": [15, 18],
      "Sintaxe": [16, 19, 25, 26],
      "Tipos e gêneros textuais": [17],
      "Pontuação": [20],
      "Literatura e escolas literárias": [21, 22, 23, 27],
      "Morfologia": [24],
      "Versificação": [28]
    },
    "História": {
      "Era Vargas": [29],
      "Brasil Colônia": [30, 31, 32],
      "Brasil Império": [33],
      "República após 1985": [34]
    },
    "Geografia": {
      "Regiões e território": [35, 38],
      "Clima": [36],
      "População": [37],
      "Vegetação e biomas": [39],
      "Transportes": [40]
    },
    "Inglês": {
      "Substantivos e plural": [41],
      "Interpretação de texto": [42, 48],
      "Tempos e formas verbais": [43, 50],
      "Pronomes e determinantes": [44, 46, 47],
      "Adjetivos e advérbios": [45],
      "Estruturas gramaticais": [49]
    }
  }
});
  edicoes.push({
  "slug": "esa-2025",
  "edicao": "ESA 2025",
  "prova": "https://hdocurso.com.br/cursos-preparatorios-militares/preparatorio-esa/2025/provas/prova2025-26-portugues-matematica-historia-geografia-ingles.pdf",
  "disciplinas": {
    "Matemática": {
      "Funções e domínio": [1],
      "Aritmética e proporcionalidade": [2, 4],
      "Geometria analítica": [3],
      "Equações e inequações": [5],
      "Matrizes e sistemas": [6, 12],
      "Conjuntos e lógica": [7, 8],
      "Geometria plana": [9, 14],
      "Progressões": [10],
      "Exponenciais e logaritmos": [11],
      "Análise combinatória": [13]
    },
    "Português": {
      "Sintaxe": [15, 16, 17, 19, 20, 21, 23, 24, 26],
      "Interpretação de texto": [18],
      "Morfologia": [22],
      "Figuras e funções da linguagem": [25],
      "Literatura e escolas literárias": [27, 28]
    },
    "História": {
      "Brasil Colônia": [29, 30, 31, 32, 34],
      "Era Vargas": [33]
    },
    "Geografia": {
      "Indústria e energia": [35, 39],
      "Regiões e território": [36],
      "Meio ambiente": [37, 40],
      "Vegetação e biomas": [38]
    },
    "Inglês": {
      "Interpretação de texto": [41, 43, 44, 45, 50],
      "Adjetivos e advérbios": [42, 46],
      "Tempos e formas verbais": [47],
      "Estruturas gramaticais": [48],
      "Preposições": [49]
    }
  }
});
  edicoes.push({
  "slug": "esa-2026",
  "edicao": "ESA 2026",
  "prova": "https://eumilitar.com/concursos/esa/provas-anteriores/2026/",
  "disciplinas": {
    "Matemática": {
      "Funções afim e quadrática": [1],
      "Exponenciais e logaritmos": [2],
      "Análise combinatória": [3],
      "Geometria plana": [4],
      "Conjuntos e lógica": [5],
      "Estatística": [6],
      "Polinômios e complexos": [7],
      "Geometria espacial": [8, 10],
      "Trigonometria": [9],
      "Progressões": [11],
      "Probabilidade": [12],
      "Equações e inequações modulares": [13],
      "Geometria analítica": [14]
    },
    "Português": {
      "Pontuação": [15],
      "Ortografia e acentuação": [16, 28],
      "Interpretação de texto": [17, 21, 25],
      "Figuras e funções da linguagem": [18, 27],
      "Morfologia": [19],
      "Sintaxe": [20, 23],
      "Concordância e regência": [22],
      "Semântica e coesão": [24],
      "Literatura e escolas literárias": [26]
    },
    "História": {
      "Brasil Colônia": [29],
      "Brasil Império": [30, 31],
      "Primeira República": [32, 33],
      "Era Vargas": [34]
    },
    "Geografia": {
      "Meio ambiente": [35],
      "Urbanização": [36],
      "Indústria e energia": [37, 38],
      "Globalização": [39],
      "População": [40]
    },
    "Inglês": {
      "Preposições": [41],
      "Substantivos e plural": [42],
      "Estruturas gramaticais": [43],
      "Interpretação de texto": [44, 46, 50],
      "Adjetivos e advérbios": [45],
      "Vocabulário e expressões": [47],
      "Tempos e formas verbais": [48, 49]
    }
  }
});
  const slugify = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  for (const [key, name] of [["eear", "EEAR"], ["espcex", "EsPCEx"], ["esa", "ESA"]]) {
    const esp = key === "espcex";
    const subjects = new Map();
    const papers = [];
    for (const edition of edicoes.filter(e => e.slug.startsWith(key + "-"))) {
      const prova = edition.prova || "https://mthedu.com.br/questoes/provas/" + edition.slug + "/";
      const paper = { edicao: edition.edicao, prova };
      if (edition.slug === "eear-2026-cfs-1") {
        paper.oficial = "https://ingresso.eear.fab.mil.br/SOO/escolaridade/CFS%201%202026/prova_cfs%201%202026_cod_40.pdf";
        paper.gabarito = paper.oficial + "#page=2";
      }
      papers.push(paper);
      for (const [title, categories] of Object.entries(edition.disciplinas)) {
        if (!subjects.has(title)) subjects.set(title, new Map());
        const topics = subjects.get(title);
        const dia = ["Português","Física","Química"].includes(title) ? 1 : 2;
        for (const [topic, numbers] of Object.entries(categories)) {
          if (!topics.has(topic)) topics.set(topic, []);
          for (const number of numbers) topics.get(topic).push({
            edicao: edition.edicao, questao: Math.abs(number),
            rotulo: edition.edicao + (esp ? " · " + dia + "º dia" : ""),
            ...(edition.segundoDia && dia === 2 ? {fonte: edition.segundoDia} : {}),
            ...(edition.links ? {fonte: edition.links[number], referencia: "item do catálogo " + number} : {}),
            anulada: number < 0,
          });
        }
      }
    }
    const sections = Array.from(subjects, ([title, categories]) => {
      const id = "exam-" + key + "--" + slugify(title);
      const total = Array.from(categories.values()).reduce((n, questions) => n + questions.length, 0);
      const sorted = Array.from(categories).sort((a,b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "pt-BR"));
      const topics = sorted.map(([topic, questions], index) => ({
        id: id + "--" + slugify(topic), title: topic, questions, count: questions.length, total,
        rank: index < 3 ? 3 : questions.length / total >= 0.1 ? 2 : 1,
        text: "Assunto principal da questão. Percentual sobre as questões da disciplina nesta amostra.",
      }));
      return {id, title, exam: key, total, topics};
    });
    window.atlasDados.vestibulares[key] = {
      name, period: key === "esa" ? "Área Geral · concursos de 2017 a 2026" : esp ? "Concursos de 2017 a 2026 · dois dias de prova" : "CFS 1 e 2 de 2023 a 2027",
      total: sections.reduce((n,s) => n + s.total, 0), subjects: sections, papers,
      source: papers[papers.length-1].prova, classification: key === "esa" ? "Classificação por assunto principal pelo Atlas. " : esp ? "Classificação por assunto: Atlas nos cadernos de 2017–2023, mthedu (2024–2025) e Atlas com base no catálogo Vai Concursos (2026). " : "Classificação pelo Atlas nos cadernos de 2023, 2024 e CFS 2/2027 e pelo catálogo mthedu nas demais aplicações. ",
      note: key === "esa" ? "452 questões objetivas. Em 2017–2019, o número indica a ordem na solução oficial da matéria. Em 2020, os links apontam para os itens do catálogo Fênix. Nas demais edições, vale a numeração do caderno. Literatura integra Português. As contagens incluem as posições objetivas independentemente de eventual anulação. Inglês aparece a partir de 2019." : (esp ? "1.000 questões objetivas de dez edições, 44 do primeiro dia e 56 do segundo em cada edição. Literatura integra Português; redação fica fora da contagem. " : "960 questões de dez aplicações, 24 por disciplina em cada caderno. No CFS 2/2027 foi utilizado o caderno de Controle de Tráfego Aéreo (código 80), com gabarito provisório. A variante de inglês pode diferir entre especialidades. ") +
        "Uma categoria por posição impressa, incluindo anuladas. As marcações de anulação seguem os gabaritos consultados" + (esp ? "; o status de anulação não foi verificado nas edições de 2017 a 2024 e de 2026" : "") + ". A incidência descreve esta amostra.",
    };
  }
})();
