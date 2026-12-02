// Cada número identifica uma questão impressa. O sinal negativo registra uma anulação indicada pela fonte.
(() => {
  const edicoes = [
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
  ];
  const slugify = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  for (const [key, name] of [["eear", "EEAR"], ["espcex", "EsPCEx"]]) {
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
      name, period: esp ? "Concursos 2024 e 2025 · dois dias de prova" : "CFS 1 e 2 de 2023 a 2027",
      total: sections.reduce((n,s) => n + s.total, 0), subjects: sections, papers,
      source: papers[papers.length-1].prova, classification: esp ? "Classificação por assunto: mthedu. " : "Classificação pelo Atlas nos cadernos de 2023, 2024 e CFS 2/2027 e pelo catálogo mthedu nas demais aplicações. ",
      note: (esp ? "200 questões objetivas de duas edições, 44 do primeiro dia e 56 do segundo em cada edição. Literatura integra Português; redação fica fora da contagem. " : "960 questões de dez aplicações, 24 por disciplina em cada caderno. No CFS 2/2027 foi utilizado o caderno de Controle de Tráfego Aéreo (código 80), com gabarito provisório. A variante de inglês pode diferir entre especialidades. ") +
        "Uma categoria por posição impressa, incluindo anuladas. As marcações de anulação seguem os gabaritos consultados" + (esp ? "; para 2024 foi consultado apenas o catálogo de questões" : "") + ". A incidência descreve esta amostra.",
    };
  }
})();
