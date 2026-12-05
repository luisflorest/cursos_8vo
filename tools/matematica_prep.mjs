const pick = (label, options, answer, hint, why, pasosSolucion) => ({
  fields: [{ kind: "pick", label, options, answer }],
  hint,
  why,
  pasosSolucion,
});

const written = (label, rubric, why, hint, pasosSolucion) => ({
  kind: "written",
  label,
  rubric,
  why,
  hint,
  pasosSolucion,
});

const ex = (id, title, prompt, cases) => ({ id, title, prompt, cases });

export const PREP = {
  m3: [
    {
      title: "Síntesis: Expresiones algebraicas",
      goal: "Formula expresiones, multiplica y despliega paréntesis, desarrolla con un paréntesis y factoriza extrayendo el mayor factor común.",
      steps: [
        {
          title: "Formular una expresión",
          text: [
            "«El doble» es 2x, «el triple» es 3x y «aumentado en 5» suma 5. Si la suma completa se multiplica, usa paréntesis: 3(x + 4) triplica toda la suma, mientras que 3x + 4 solo triplica x.",
            "Palabras como «la suma entre» o «el producto de» indican qué operación va primero.",
          ],
          flow: ["doble → 2x", "triple → 3x", "la suma entre x y 4 → x + 4"],
        },
        {
          title: "Multiplicar y desplegar dos paréntesis",
          text: [
            "Multiplica cada término del primer binomio por cada término del segundo y luego reduce los términos semejantes.",
            "Cuida los signos: un término negativo cambia el signo del producto.",
          ],
          flow: ["(x + 3)(x + 5)", "x² + 5x + 3x + 15", "x² + 8x + 15"],
        },
        {
          title: "Desarrollar un paréntesis y factorizar",
          text: [
            "Un factor delante de un paréntesis se multiplica por cada término de adentro. Un signo menos cambia el signo de todos los términos.",
            "Para factorizar en un solo paréntesis busca el mayor factor común: el número y la letra que aparecen en todos los términos, con el menor exponente.",
          ],
          flow: ["−2(3x − 4) → −6x + 8", "12x² + 18x → 6x(2x + 3)"],
        },
      ],
      worked: {
        prompt: "Desarrolla y reduce (x + 2)(x + 6) y luego factoriza 12x² + 18x.",
        steps: [
          "Multiplica: (x + 2)(x + 6) = x² + 6x + 2x + 12.",
          "Reduce los semejantes: x² + 8x + 12.",
          "En 12x² + 18x el mayor factor común es 6x: 12x² ÷ 6x = 2x y 18x ÷ 6x = 3.",
        ],
        result: "(x + 2)(x + 6) = x² + 8x + 12 y 12x² + 18x = 6x(2x + 3).",
      },
      intro: "Repasa cómo se pasa de un enunciado o de un producto a una expresión reducida.",
      visual: {
        kind: "scenes",
        choices: [
          ["Formular", ["el triple de x más 4", "3x + 4"], "La palabra «más» queda fuera del triple."],
          ["Desplegar", ["3(x + 4)", "3x + 12"], "El factor se multiplica por cada término del paréntesis."],
          ["Factorizar", ["12x² + 18x", "6x(2x + 3)"], "Se extrae el mayor factor común de todos los términos."],
        ],
      },
      exercises: [
        ex(
          "prep-m3-1",
          "Contenido 1: Expresiones algebraicas",
          "Resuelve las preguntas y luego el desarrollo con la rúbrica.",
          [
            pick(
              "¿Qué expresión representa «el triple de la suma entre un número y 4»?",
              ["3x + 4", "3(x + 4)", "x + 12", "3x − 4"],
              1,
              "Observa si el triple afecta solo al número o a toda la suma.",
              "El triple afecta a la suma completa, por eso se escribe 3(x + 4). La opción 3x + 4 triplica solo el número.",
              ["Identifica la suma: x + 4.", "Aplica el triple a toda la suma: 3(x + 4)."]
            ),
            pick(
              "Al desarrollar (x + 3)(x + 5) se obtiene:",
              ["x² + 15", "x² + 8x + 15", "x² + 8x + 8", "2x + 8"],
              1,
              "Multiplica cada término del primer binomio por cada término del segundo.",
              "(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.",
              ["Multiplica x por x y por 5: x² + 5x.", "Multiplica 3 por x y por 5: 3x + 15.", "Reduce: x² + 8x + 15."]
            ),
            pick(
              "El desarrollo de −2(3x − 4) es:",
              ["−6x − 8", "6x − 8", "−6x + 8", "−6x + 4"],
              2,
              "El signo menos cambia el signo de cada término del paréntesis.",
              "−2 · 3x = −6x y −2 · (−4) = +8, entonces −2(3x − 4) = −6x + 8.",
              ["Multiplica −2 por 3x: −6x.", "Multiplica −2 por −4: +8.", "Escribe −6x + 8."]
            ),
            pick(
              "La factorización de 12x² + 18x en un solo paréntesis es:",
              ["6x(2x + 3)", "6x(2x + 18)", "6x²(2 + 3x)", "6x(2x − 3)"],
              0,
              "Busca el mayor número y la mayor potencia de x que dividen ambos términos.",
              "El mayor factor común es 6x: 12x² ÷ 6x = 2x y 18x ÷ 6x = 3, así 12x² + 18x = 6x(2x + 3).",
              ["Descompón: 12x² = 6x · 2x y 18x = 6x · 3.", "Extrae 6x: 6x(2x + 3)."]
            ),
            pick(
              "El área de un rectángulo de lados (x + 2) y (x + 6) se expresa como:",
              ["2x + 8", "x² + 8x + 8", "x² + 12", "x² + 8x + 12"],
              3,
              "El área de un rectángulo es el producto de sus lados.",
              "(x + 2)(x + 6) = x² + 6x + 2x + 12 = x² + 8x + 12.",
              ["Plantea el producto (x + 2)(x + 6).", "Multiplica y reduce: x² + 8x + 12."]
            ),
            written(
              "Desarrolla y reduce (2x − 3)(x + 5) − 4(x − 2).",
              "Multiplica cada término de los binomios; reduce los términos semejantes; distribuye el −4 con el signo correcto; obtiene 2x² + 3x − 7",
              "La respuesta es 2x² + 3x − 7.",
              "Primero desarrolla el producto de binomios y, por separado, distribuye el −4.",
              [
                "(2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15.",
                "−4(x − 2) = −4x + 8.",
                "Suma: 2x² + 7x − 15 − 4x + 8 = 2x² + 3x − 7.",
              ]
            ),
          ]
        ),
      ],
    },
    {
      title: "Síntesis: Ecuaciones e inecuaciones",
      goal: "Resuelve ecuaciones e inecuaciones con paréntesis e incógnitas en ambos lados, forma desigualdades y aplica el cambio de signo al dividir por un negativo.",
      steps: [
        {
          title: "Resolver con paréntesis",
          text: [
            "Primero distribuye el factor en el paréntesis y luego agrupa las incógnitas en un lado y los números en el otro.",
            "Cada operación que aplicas a un lado debes aplicarla también al otro para mantener la igualdad.",
          ],
          flow: ["3(x − 2) = 12", "3x − 6 = 12", "x = 6"],
        },
        {
          title: "Incógnitas en ambos lados",
          text: [
            "Pasa los términos con x a un lado y los números al otro, cambiando el signo de lo que cambia de lado.",
            "Reduce y divide por el coeficiente de x.",
          ],
          flow: ["5x + 4 = 2x + 19", "3x = 15", "x = 5"],
        },
        {
          title: "Formar y resolver desigualdades",
          text: [
            "«A lo más» se escribe ≤, «a lo menos» se escribe ≥, «menor que» se escribe < y «mayor que» se escribe >.",
            "Al multiplicar o dividir una inecuación por un número negativo, el sentido de la desigualdad se invierte.",
          ],
          flow: ["2x − 5 ≤ 11", "x ≤ 8", "−3x ≥ 12 → x ≤ −4"],
        },
      ],
      worked: {
        prompt: "Resuelve 4(x − 3) = 2x + 6 y luego −3x ≥ 12.",
        steps: [
          "Distribuye: 4x − 12 = 2x + 6.",
          "Agrupa: 4x − 2x = 6 + 12, es decir 2x = 18.",
          "Divide: x = 9.",
          "En −3x ≥ 12 se divide por −3 y se invierte el signo: x ≤ −4.",
        ],
        result: "La ecuación tiene solución x = 9 y la inecuación x ≤ −4.",
      },
      intro: "Distingue cuándo el sentido de la desigualdad se mantiene y cuándo se invierte.",
      visual: {
        kind: "scenes",
        choices: [
          ["Con paréntesis", ["3(x − 2) = 12", "x = 6"], "Distribuye y luego despeja."],
          ["Ambos lados", ["5x + 4 = 2x + 19", "x = 5"], "Agrupa las incógnitas en un solo lado."],
          ["Dividir por negativo", ["−3x ≥ 12", "x ≤ −4"], "El signo de la desigualdad se invierte."],
        ],
      },
      exercises: [
        ex(
          "prep-m3-2",
          "Contenido 2: Ecuaciones e inecuaciones",
          "Resuelve cada ecuación o inecuación y comprueba tu respuesta.",
          [
            pick(
              "El valor de x en 3(x − 2) = 12 es:",
              ["2", "4", "6", "18"],
              2,
              "Distribuye el 3 y luego suma 6 en ambos lados.",
              "3x − 6 = 12 → 3x = 18 → x = 6.",
              ["Distribuye: 3x − 6 = 12.", "Suma 6: 3x = 18.", "Divide por 3: x = 6."]
            ),
            pick(
              "Al resolver 5x + 4 = 2x + 19, se obtiene:",
              ["3", "5", "7", "15"],
              1,
              "Resta 2x en ambos lados y luego resta 4.",
              "5x − 2x = 19 − 4 → 3x = 15 → x = 5.",
              ["Agrupa: 3x = 15.", "Divide por 3: x = 5."]
            ),
            pick(
              "La solución de 2(x + 1) < 10 es:",
              ["x < 4", "x > 4", "x < 5", "x > 5"],
              0,
              "Distribuye y resta 2 en ambos lados antes de dividir.",
              "2x + 2 < 10 → 2x < 8 → x < 4.",
              ["Distribuye: 2x + 2 < 10.", "Resta 2: 2x < 8.", "Divide por 2: x < 4."]
            ),
            pick(
              "La solución de −3x ≥ 12 es:",
              ["x ≥ −4", "x ≥ 4", "x ≤ −4", "x ≤ 4"],
              2,
              "Al dividir por un número negativo cambia el sentido de la desigualdad.",
              "x ≤ 12 ÷ (−3) → x ≤ −4. El sentido se invierte porque se divide por −3.",
              ["Divide por −3 e invierte el signo: x ≤ −4.", "Comprueba con x = 0: 0 ≥ 12 es falso, coherente con x ≤ −4."]
            ),
            pick(
              "«El doble de un número disminuido en 5 es a lo más 11» se escribe:",
              ["2x − 5 < 11", "2x + 5 ≤ 11", "2x − 5 ≥ 11", "2x − 5 ≤ 11"],
              3,
              "«Disminuido en 5» resta 5 y «a lo más» incluye la igualdad.",
              "El doble es 2x, disminuido en 5 es 2x − 5 y «a lo más 11» es ≤ 11.",
              ["Traduce «disminuido en 5»: 2x − 5.", "Traduce «a lo más»: ≤ 11."]
            ),
            written(
              "Resuelve la inecuación −2(x − 3) ≥ 4x + 6 y explica qué ocurre con el sentido de la desigualdad.",
              "Distribuye el −2 con los signos correctos; agrupa las incógnitas; al dividir por −6 invierte la desigualdad; obtiene x ≤ 0",
              "La respuesta es x ≤ 0, porque al dividir por −6 se invierte el sentido.",
              "Después de agrupar queda −6x ≥ 0; cuida el signo al dividir.",
              [
                "Distribuye: −2x + 6 ≥ 4x + 6.",
                "Resta 4x y resta 6: −6x ≥ 0.",
                "Divide por −6 e invierte: x ≤ 0.",
              ]
            ),
          ]
        ),
      ],
    },
    {
      title: "Síntesis: Medidas de posición",
      goal: "Compara medidas por equivalencias, calcula cuartiles y percentiles, y construye e interpreta diagramas de caja.",
      steps: [
        {
          title: "Equivalencias entre medidas",
          text: [
            "Los cuartiles dividen los datos ordenados en cuatro partes iguales. Q1 deja el 25 % de los datos por debajo, Q2 el 50 % y Q3 el 75 %.",
            "Por eso Q1 = P25, Q2 = P50 = mediana y Q3 = P75. El decil D5 también coincide con la mediana.",
          ],
          flow: ["Q1 = P25", "Q2 = P50 = Me = D5", "Q3 = P75"],
        },
        {
          title: "Calcular cuartiles",
          text: [
            "Ordena los datos de menor a mayor y ubica la mediana (Q2).",
            "Q1 es la mediana de la mitad inferior y Q3 la mediana de la mitad superior. Si el número de datos es par, la mediana es el promedio de los dos centrales.",
          ],
          flow: ["datos ordenados", "Q2 = mediana", "Q1 y Q3 = medianas de cada mitad"],
        },
        {
          title: "Construir e interpretar un diagrama de caja",
          text: [
            "El diagrama de caja (box plot) marca el mínimo, Q1, la mediana, Q3 y el máximo. La caja va de Q1 a Q3 y la línea interior es la mediana.",
            "Entre Q1 y Q3 está el 50 % central de los datos; el largo de la caja es el rango intercuartílico, Q3 − Q1.",
            "Notación: el material de la profesora escribe los cuartiles como Q1, Q2 y Q3, mientras que el cuaderno usa C1, C2 y C3. Son las mismas medidas.",
          ],
          flow: ["mínimo — Q1 | mediana | Q3 — máximo", "caja = Q1 a Q3", "Q3 − Q1 = rango intercuartílico"],
        },
      ],
      worked: {
        prompt: "Para los datos 3, 5, 6, 8, 9, 11, 12, calcula Q1, Q2 y Q3.",
        steps: [
          "Son 7 datos ordenados, la mediana es el cuarto: Q2 = 8.",
          "La mitad inferior es 3, 5, 6; su mediana es Q1 = 5.",
          "La mitad superior es 9, 11, 12; su mediana es Q3 = 11.",
        ],
        result: "Q1 = 5, Q2 = 8 y Q3 = 11.",
      },
      intro: "Relaciona cada medida con el porcentaje de datos que deja por debajo.",
      visual: {
        kind: "scenes",
        choices: [
          ["Equivalencias", ["Q1 = P25", "Q2 = P50 = Me"], "Cada cuartil corresponde a un percentil."],
          ["Calcular", ["datos ordenados", "mediana de cada mitad"], "Q1 y Q3 son medianas de las mitades."],
          ["Diagrama de caja", ["Q1 | mediana | Q3", "caja central"], "La caja muestra el 50 % central de los datos."],
        ],
      },
      exercises: [
        ex(
          "prep-m3-3",
          "Contenido 3: Compara medidas por equivalencias",
          "Elige la equivalencia correcta entre medidas de posición.",
          [
            pick(
              "¿Con qué percentil coincide Q3?",
              ["P25", "P50", "P75", "P90"],
              2,
              "Q3 deja el 75 % de los datos por debajo.",
              "Q3 deja el 75 % de los datos por debajo, por lo tanto Q3 = P75.",
              ["Recuerda que cada cuartil avanza 25 %.", "Q3 = 3 · 25 % = 75 %, es decir P75."]
            ),
            pick(
              "El percentil 50 equivale a:",
              ["D3", "Q2", "Q3", "P90"],
              1,
              "El percentil 50 deja la mitad de los datos por debajo.",
              "P50 es la mediana, que también se escribe Q2.",
              ["P50 deja el 50 % por debajo.", "La mediana coincide con Q2."]
            ),
          ]
        ),
        ex(
          "prep-m3-4",
          "Contenido 3: Calcula medidas de posición",
          "Ordena los datos y calcula la medida pedida.",
          [
            pick(
              "Para los datos 3, 5, 6, 8, 9, 11, 12, el valor de Q1 es:",
              ["5", "3", "8", "11"],
              0,
              "Q1 es la mediana de la mitad inferior de los datos.",
              "La mediana es 8; la mitad inferior es 3, 5, 6, cuya mediana es 5. Entonces Q1 = 5.",
              ["Ordena y ubica la mediana: 8.", "Toma la mitad inferior 3, 5, 6.", "Su mediana es 5."]
            ),
            pick(
              "Para los datos 2, 4, 4, 5, 7, 9, 10, 12, la mediana es:",
              ["5", "7", "6", "8"],
              2,
              "Con 8 datos, promedia los dos valores centrales.",
              "Los centrales son el cuarto y quinto: 5 y 7. La mediana es (5 + 7) ÷ 2 = 6.",
              ["Cuenta 8 datos, los centrales son 5 y 7.", "Promedia: (5 + 7) ÷ 2 = 6."]
            ),
            pick(
              "Para los datos 4, 6, 7, 8, 10, 12, 14, 15, el valor de Q3 es:",
              ["12", "14", "13", "15"],
              2,
              "Q3 es la mediana de la mitad superior.",
              "La mitad superior es 10, 12, 14, 15; su mediana es (12 + 14) ÷ 2 = 13. Entonces Q3 = 13.",
              ["Divide en mitades: 4, 6, 7, 8 y 10, 12, 14, 15.", "Mediana superior: (12 + 14) ÷ 2 = 13."]
            ),
          ]
        ),
        ex(
          "prep-m3-5",
          "Contenido 3: Construye e interpreta un diagrama de caja",
          "Interpreta las partes del diagrama de caja.",
          [
            pick(
              "En un diagrama de caja, la caja se extiende entre:",
              ["el mínimo y el máximo", "Q1 y Q3", "la mediana y Q3", "Q1 y la mediana"],
              1,
              "La caja encierra el 50 % central de los datos.",
              "La caja va desde Q1 hasta Q3 y contiene el 50 % central de los datos.",
              ["Recuerda qué porcentaje representa la caja.", "Sus extremos son Q1 y Q3."]
            ),
            pick(
              "La línea que se dibuja dentro de la caja representa:",
              ["la media", "el rango", "la mediana", "el mínimo"],
              2,
              "Es la medida que divide los datos en dos mitades.",
              "La línea interior del diagrama de caja marca la mediana, es decir Q2.",
              ["La mediana divide los datos en dos mitades.", "En el box plot se dibuja dentro de la caja."]
            ),
            pick(
              "Si Q1 = 10 y Q3 = 18, ¿qué porcentaje de los datos está entre esos valores?",
              ["25 %", "50 %", "75 %", "100 %"],
              1,
              "Entre Q1 y Q3 está la mitad central de los datos.",
              "Entre Q1 y Q3 se encuentra el 50 % central de los datos.",
              ["Q1 deja 25 % por debajo y Q3 deja 75 %.", "Entre ambos queda 75 % − 25 % = 50 %."]
            ),
          ]
        ),
      ],
    },
  ],
  m4: [
    {
      title: "Síntesis: Teorema de Pitágoras",
      goal: "Aplica el teorema de Pitágoras y su recíproco para calcular lados y clasificar triángulos en problemas geométricos.",
      steps: [
        {
          title: "El teorema",
          text: [
            "En todo triángulo rectángulo, la suma de los cuadrados de los catetos es igual al cuadrado de la hipotenusa: a² + b² = c².",
            "La hipotenusa es el lado opuesto al ángulo recto y es siempre el lado más largo.",
          ],
          flow: ["c² = a² + b²", "c = √(a² + b²)", "a = √(c² − b²)"],
        },
        {
          title: "Calcular un cateto o la hipotenusa",
          text: [
            "Si conoces los dos catetos, suma sus cuadrados y saca raíz para obtener la hipotenusa.",
            "Si conoces la hipotenusa y un cateto, resta los cuadrados y saca raíz para obtener el otro cateto.",
          ],
          flow: ["catetos 6 y 8 → c = √(36 + 64) = 10", "hipotenusa 13 y cateto 5 → a = √(169 − 25) = 12"],
        },
        {
          title: "El recíproco",
          text: [
            "Si en un triángulo se cumple a² + b² = c², entonces el triángulo es rectángulo. Si a² + b² > c² es acutángulo y si a² + b² < c² es obtusángulo.",
            "Compara siempre el cuadrado del lado mayor con la suma de los cuadrados de los otros dos.",
          ],
          flow: ["9² + 12² = 81 + 144 = 225 = 15²", "por lo tanto es rectángulo"],
        },
      ],
      worked: {
        prompt: "Un rectángulo mide 12 cm de largo y 5 cm de ancho. Calcula su diagonal.",
        steps: [
          "La diagonal es la hipotenusa de un triángulo rectángulo de catetos 12 y 5.",
          "Aplica el teorema: d² = 12² + 5² = 144 + 25 = 169.",
          "Saca raíz: d = √169 = 13 cm.",
        ],
        result: "La diagonal mide 13 cm.",
      },
      intro: "Identifica qué lado es la hipotenusa antes de reemplazar en la fórmula.",
      visual: {
        kind: "scenes",
        choices: [
          ["Hipotenusa", ["c² = a² + b²", "c = √(a² + b²)"], "Se suman los cuadrados de los catetos."],
          ["Cateto", ["a² = c² − b²", "a = √(c² − b²)"], "Se restan los cuadrados."],
          ["Recíproco", ["a² + b² = c²", "el triángulo es rectángulo"], "Sirve para clasificar el triángulo."],
        ],
      },
      exercises: [
        ex(
          "prep-m4-1",
          "Contenido 4: Teorema de Pitágoras y su recíproco",
          "Resuelve los problemas geométricos y luego el desarrollo con la rúbrica.",
          [
            pick(
              "Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. La hipotenusa mide:",
              ["10 cm", "14 cm", "48 cm", "√28 cm"],
              0,
              "Suma los cuadrados de los catetos y saca raíz.",
              "c² = 6² + 8² = 36 + 64 = 100, entonces c = 10 cm.",
              ["Eleva al cuadrado: 36 y 64.", "Suma: 100.", "Raíz cuadrada: 10 cm."]
            ),
            pick(
              "Si la hipotenusa mide 13 cm y un cateto mide 5 cm, el otro cateto mide:",
              ["8 cm", "12 cm", "18 cm", "√194 cm"],
              1,
              "Resta el cuadrado del cateto al cuadrado de la hipotenusa.",
              "a² = 13² − 5² = 169 − 25 = 144, entonces a = 12 cm.",
              ["Eleva al cuadrado: 169 y 25.", "Resta: 144.", "Raíz cuadrada: 12 cm."]
            ),
            pick(
              "Un triángulo tiene lados 9 cm, 12 cm y 15 cm. Según el recíproco del teorema, es:",
              ["acutángulo", "rectángulo", "obtusángulo", "no forman un triángulo"],
              1,
              "Compara el cuadrado del lado mayor con la suma de los otros dos cuadrados.",
              "9² + 12² = 81 + 144 = 225 = 15², por lo tanto el triángulo es rectángulo.",
              ["Toma el lado mayor: 15.", "Calcula 9² + 12² = 225.", "Como 225 = 15², es rectángulo."]
            ),
            pick(
              "Una escalera de 5 m se apoya en una pared y su base queda a 3 m del muro. La altura que alcanza es:",
              ["4 m", "5,8 m", "6 m", "8 m"],
              0,
              "La escalera es la hipotenusa y la distancia al muro es un cateto.",
              "h² = 5² − 3² = 25 − 9 = 16, entonces h = 4 m.",
              ["La escalera es la hipotenusa: 5 m.", "Resta: 25 − 9 = 16.", "Raíz cuadrada: 4 m."]
            ),
            written(
              "Un rectángulo mide 12 cm de largo y 5 cm de ancho. Calcula su diagonal y explica si un triángulo de lados 12 cm, 5 cm y 13 cm es rectángulo.",
              "Aplica el teorema de Pitágoras; obtiene la diagonal 13 cm; usa el recíproco; concluye que el triángulo es rectángulo",
              "La diagonal mide 13 cm y el triángulo es rectángulo porque 12² + 5² = 13².",
              "La diagonal del rectángulo forma un triángulo rectángulo con sus lados.",
              [
                "Diagonal: d² = 12² + 5² = 144 + 25 = 169.",
                "d = √169 = 13 cm.",
                "Recíproco: 144 + 25 = 169 = 13², por lo tanto el triángulo es rectángulo.",
              ]
            ),
          ]
        ),
      ],
    },
    {
      title: "Síntesis: Conceptos básicos de geometría",
      goal: "Reconoce y relaciona los términos básicos de la geometría con sus definiciones.",
      steps: [
        {
          title: "Elementos fundamentales",
          text: [
            "El punto indica una ubicación exacta y no tiene dimensiones. La recta es un conjunto infinito de puntos alineados que se extiende en ambos sentidos.",
            "El plano es una superficie plana e infinita que contiene puntos y rectas.",
          ],
          flow: ["punto → ubicación", "recta → infinita en ambos sentidos", "plano → superficie infinita"],
        },
        {
          title: "Partes de una recta",
          text: [
            "El segmento es la parte de una recta limitada por dos extremos. El rayo parte de un punto y se extiende en un solo sentido.",
            "El ángulo se forma con dos rayos que comparten un vértice.",
          ],
          flow: ["segmento → dos extremos", "rayo → un extremo, un sentido", "ángulo → dos rayos y un vértice"],
        },
      ],
      worked: {
        prompt: "Relaciona el término «segmento» con su definición.",
        steps: [
          "Un segmento pertenece a una recta, pero está limitado por dos puntos.",
          "Esos puntos se llaman extremos.",
        ],
        result: "Segmento: parte de una recta limitada por dos puntos llamados extremos.",
      },
      intro: "Fíjate en si la figura es infinita, tiene uno o dos extremos, o está formada por dos rayos.",
      visual: {
        kind: "scenes",
        choices: [
          ["Elementos", ["punto, recta, plano", "sin dimensión / infinitos"], "Distingue ubicación, línea y superficie."],
          ["Partes", ["segmento y rayo", "dos extremos / un sentido"], "El segmento se limita y el rayo no."],
          ["Ángulo", ["dos rayos", "un vértice"], "Los rayos comparten el punto de origen."],
        ],
      },
      exercises: [
        ex(
          "prep-m4-2",
          "Contenido 5: Términos pareados de geometría",
          "Parea cada término con la definición que le corresponde.",
          [
            pick(
              "Término pareado 1: Punto",
              [
                "Parte de una recta limitada por dos puntos llamados extremos.",
                "Señala una ubicación exacta y no tiene dimensiones; se nombra con una letra mayúscula.",
                "Parte de una recta que parte de un punto y se extiende sin fin en un solo sentido.",
                "Conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
              ],
              1,
              "No ocupa espacio: solo marca un lugar.",
              "El punto indica una ubicación exacta, no tiene dimensiones y se nombra con mayúscula.",
              ["Descarta las definiciones que hablan de extensión o extremos.", "El punto solo ubica un lugar."]
            ),
            pick(
              "Término pareado 2: Recta",
              [
                "Superficie plana e infinita que contiene puntos y rectas.",
                "Figura formada por dos rayos que comparten un vértice.",
                "Conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
                "Parte de una recta limitada por dos puntos llamados extremos.",
              ],
              2,
              "La recta no tiene extremos y se extiende en los dos sentidos.",
              "La recta es un conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
              ["Busca la definición sin extremos.", "La recta es infinita en los dos sentidos."]
            ),
            pick(
              "Término pareado 3: Segmento",
              [
                "Parte de una recta limitada por dos puntos llamados extremos.",
                "Parte de una recta que parte de un punto y se extiende sin fin en un solo sentido.",
                "Superficie plana e infinita que contiene puntos y rectas.",
                "Señala una ubicación exacta y no tiene dimensiones.",
              ],
              0,
              "Tiene un comienzo y un final: los extremos.",
              "El segmento es la parte de una recta limitada por dos puntos llamados extremos.",
              ["El segmento está limitado por dos puntos.", "Esos puntos son sus extremos."]
            ),
            pick(
              "Término pareado 4: Rayo",
              [
                "Conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
                "Superficie plana e infinita que contiene puntos y rectas.",
                "Parte de una recta que parte de un punto y se extiende sin fin en un solo sentido.",
                "Figura formada por dos rayos que comparten un vértice.",
              ],
              2,
              "Tiene un punto de origen, pero solo una dirección.",
              "El rayo parte de un punto y se extiende sin fin en un solo sentido.",
              ["Tiene un solo extremo: el punto de origen.", "Se prolonga en una sola dirección."]
            ),
            pick(
              "Término pareado 5: Ángulo",
              [
                "Señala una ubicación exacta y no tiene dimensiones.",
                "Figura formada por dos rayos que comparten un vértice.",
                "Parte de una recta limitada por dos puntos llamados extremos.",
                "Conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
              ],
              1,
              "Se forma con dos rayos que salen del mismo punto.",
              "El ángulo es la figura formada por dos rayos que comparten un vértice.",
              ["Identifica los dos rayos.", "El punto común es el vértice del ángulo."]
            ),
            pick(
              "Término pareado 6: Plano",
              [
                "Parte de una recta que parte de un punto y se extiende sin fin en un solo sentido.",
                "Conjunto infinito de puntos alineados que se extiende sin fin en ambos sentidos.",
                "Figura formada por dos rayos que comparten un vértice.",
                "Superficie plana e infinita que contiene puntos y rectas.",
              ],
              3,
              "Es una superficie, no una línea.",
              "El plano es una superficie plana e infinita que contiene puntos y rectas.",
              ["Busca la definición que habla de superficie.", "El plano es infinito y contiene rectas."]
            ),
          ]
        ),
      ],
    },
    {
      title: "Síntesis: Área y volumen de prismas rectos y cilindros",
      goal: "Calcula el área total y el volumen de prismas rectos de distintas bases y de cilindros.",
      steps: [
        {
          title: "Volumen de un prisma recto",
          text: [
            "El volumen de un prisma recto es el área de su base multiplicada por la altura: V = A_base · h.",
            "La base puede ser un rectángulo, un triángulo o cualquier polígono; primero calcula su área.",
          ],
          flow: ["V = A_base · h", "base rectangular: A = largo · ancho", "base triangular: A = b · h ÷ 2"],
        },
        {
          title: "Volumen de un cilindro",
          text: [
            "El cilindro se comporta como un prisma de base circular: V = π · r² · h.",
            "Usa el radio, no el diámetro. Si te dan el diámetro, divídelo por 2.",
          ],
          flow: ["V = π r² h", "r = diámetro ÷ 2"],
        },
        {
          title: "Área total",
          text: [
            "El área total suma el área de todas las caras. En un prisma rectangular es 2(largo · ancho + largo · alto + ancho · alto).",
            "En un cubo de arista a, el área total es 6a² porque tiene seis caras cuadradas iguales.",
          ],
          flow: ["cubo: A = 6a²", "prisma rectangular: A = 2(lw + lh + wh)"],
        },
      ],
      worked: {
        prompt: "Un prisma de base rectangular mide 6 cm, 4 cm y 10 cm. Calcula su volumen y su área total.",
        steps: [
          "El área de la base es 6 · 4 = 24 cm².",
          "El volumen es 24 · 10 = 240 cm³.",
          "El área total es 2(6·4 + 6·10 + 4·10) = 2(24 + 60 + 40) = 248 cm².",
        ],
        result: "Volumen 240 cm³ y área total 248 cm².",
      },
      intro: "Identifica la base antes de multiplicar por la altura.",
      visual: {
        kind: "scenes",
        choices: [
          ["Prisma", ["V = A_base · h", "área de la base por altura"], "La base puede ser cualquier polígono."],
          ["Cilindro", ["V = π r² h", "base circular"], "Usa el radio y no el diámetro."],
          ["Área total", ["suma de todas las caras", "cubo: 6a²"], "No confundas área con volumen."],
        ],
      },
      exercises: [
        ex(
          "prep-m4-3",
          "Contenido 6: Área y volumen de prismas y cilindros",
          "Calcula áreas y volúmenes y luego resuelve el desarrollo con la rúbrica.",
          [
            pick(
              "El área total de un cubo de arista 3 cm es:",
              ["27 cm²", "36 cm²", "54 cm²", "81 cm²"],
              2,
              "Un cubo tiene seis caras cuadradas iguales.",
              "Cada cara mide 3² = 9 cm²; el área total es 6 · 9 = 54 cm².",
              ["Área de una cara: 3² = 9 cm².", "Multiplica por 6 caras: 54 cm²."]
            ),
            pick(
              "El volumen de un prisma de base rectangular de 4 cm, 3 cm y 5 cm es:",
              ["12 cm³", "60 cm³", "47 cm³", "94 cm³"],
              1,
              "Área de la base por altura.",
              "La base mide 4 · 3 = 12 cm²; el volumen es 12 · 5 = 60 cm³.",
              ["Área de la base: 4 · 3 = 12 cm².", "Multiplica por la altura: 12 · 5 = 60 cm³."]
            ),
            pick(
              "El volumen de un cilindro de radio 3 cm y altura 10 cm es:",
              ["30π cm³", "60π cm³", "90π cm³", "900π cm³"],
              2,
              "V = π r² h; eleva el radio al cuadrado.",
              "V = π · 3² · 10 = 90π cm³.",
              ["Eleva el radio: 3² = 9.", "Multiplica por la altura: 9 · 10 = 90.", "El volumen es 90π cm³."]
            ),
            written(
              "Un prisma recto de base rectangular mide 6 cm de largo, 4 cm de ancho y 10 cm de alto. Calcula su volumen y su área total.",
              "Calcula el volumen con el área de la base por la altura; obtiene 240 cm³; calcula el área de las seis caras; obtiene 248 cm²",
              "El volumen es 240 cm³ y el área total es 248 cm².",
              "Calcula primero el área de la base y luego usa las fórmulas de volumen y área total.",
              [
                "Área de la base: 6 · 4 = 24 cm².",
                "Volumen: 24 · 10 = 240 cm³.",
                "Área total: 2(6·4 + 6·10 + 4·10) = 2(24 + 60 + 40) = 248 cm².",
              ]
            ),
          ]
        ),
      ],
    },
  ],
};
