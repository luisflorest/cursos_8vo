const q = (raw, options, answer, hint, why, pasosSolucion) => {
  const m = raw.match(/^(\d+)\.\s*(.*)$/s);
  const text = m ? m[2] : raw;
  return {
    label: m ? `Pregunta ${m[1]}` : "",
    fields: [{ label: text, kind: "pick", options, answer }],
    hint,
    why,
    pasosSolucion,
  };
};

const content = (name) => `${name}. Elige la alternativa correcta en cada pregunta.`;

export const GUIDE = {
  m3: [
    {
      title: "Guía de síntesis: expresiones algebraicas",
      goal: "Traduce enunciados a expresiones, despliega paréntesis y factoriza extrayendo el mayor factor común.",
      steps: [
        {
          title: "Del enunciado a la expresión",
          text: [
            "«El doble» es 2x, «el triple» es 3x, «aumentado en 5» suma 5 y «el triple de la edad de Juan más 5» es 3x + 5. El orden de las operaciones cambia el resultado.",
            "Si la suma completa se multiplica, usa paréntesis: 2(x + 5) duplica toda la suma, mientras que 2x + 5 solo duplica x.",
          ],
          flow: ["doble → 2x", "triple → 3x", "aumentado en 5 → + 5"],
        },
        {
          title: "Desplegar un paréntesis",
          text: [
            "Multiplica el factor por cada término de adentro conservando los signos. Un signo menos delante cambia el signo de todos los términos.",
            "Para dos binomios, multiplica cada término del primero por cada término del segundo y reduce los términos semejantes.",
          ],
          flow: ["a(b + c) → ab + ac", "(x + p)(x + q) → x² + (p + q)x + pq"],
        },
        {
          title: "Factorizar con el mayor factor común",
          text: [
            "Busca el número y la potencia de cada letra que aparecen en todos los términos con el menor exponente. Ese es el mayor factor común.",
            "Divide cada término por ese factor y escríbelo delante del paréntesis.",
          ],
          flow: ["6x + 12 → 6(x + 2)", "4x² + 8x → 4x(x + 2)"],
        },
      ],
      worked: {
        prompt: "Expresa «el triple de un número más 5» y luego despliega 3(x + 4).",
        steps: [
          "El triple del número es 3x y sumar 5 da 3x + 5.",
          "Para desplegar, multiplica 3 por x y por 4: 3x + 12.",
        ],
        result: "La expresión es 3x + 5 y 3(x + 4) = 3x + 12.",
      },
      intro: "Compara las transformaciones algebraicas antes de responder la guía.",
      visual: {
        kind: "scenes",
        choices: [
          ["Desplegar", ["3(x + 4)", "3x + 12"], "Distribuye el factor por cada término del paréntesis."],
          ["Productos", ["(x + 2)(x + 3)", "x² + 5x + 6"], "Multiplica cada término y reduce los semejantes."],
          ["Factorizar", ["6x + 12", "6(x + 2)"], "Saca el mayor factor común de todos los términos."],
        ],
      },
      exercises: [
        {
          id: "guia-m3-1",
          title: "Contenido 1: Formula expresiones algebraicas",
          prompt: content("Formula expresiones algebraicas"),
          cases: [
            q(
              "1. ¿Qué expresión algebraica representa «el doble de un número, aumentado en 5»?",
              ["2(x + 5)", "2x + 5", "x² + 5", "2 + x + 5"],
              1,
              "Distingue entre duplicar todo el resultado y duplicar solo el número y luego sumar.",
              "El doble del número es 2x; aumentado en 5 queda 2x + 5. La opción 2(x + 5) duplicaría también el 5.",
              ["Traduce «el doble de un número» como 2x.", "Aumentar en 5 suma 5 al final: 2x + 5."]
            ),
            q(
              "2. La suma de tres números consecutivos, siendo x el menor de ellos, se expresa como:",
              ["3x", "x + 3", "3x + 3", "x³"],
              2,
              "Escribe los tres números consecutivos a partir de x y suma.",
              "Los consecutivos son x, x + 1 y x + 2; al sumar queda x + (x + 1) + (x + 2) = 3x + 3.",
              ["Escribe el segundo número como x + 1 y el tercero como x + 2.", "Suma los tres: 3x + 3."]
            ),
            q(
              "3. El perímetro de un rectángulo de largo (a + 3) y ancho a se expresa como:",
              ["4a + 6", "2a + 3", "4a + 3", "a² + 3a"],
              0,
              "El perímetro es el doble de la suma del largo y el ancho.",
              "Perímetro = 2[(a + 3) + a] = 2(2a + 3) = 4a + 6.",
              ["Suma largo y ancho: (a + 3) + a = 2a + 3.", "Multiplica por 2: 2(2a + 3) = 4a + 6."]
            ),
            q(
              "4. Juan tiene x años. Su padre tiene 5 años más que el triple de la edad de Juan. ¿Qué expresión representa la edad del padre?",
              ["3(x + 5)", "5x + 3", "x + 15", "3x + 5"],
              3,
              "Primero el triple de la edad de Juan y después suma 5.",
              "El triple de x es 3x; 5 años más da 3x + 5. La opción 3(x + 5) triplicaría también esos 5 años.",
              ["Traduce «el triple de la edad de Juan»: 3x.", "Suma 5 años: 3x + 5."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-2",
          title: "Contenido 2: Multiplica y despliega paréntesis",
          prompt: content("Multiplica y despliega paréntesis"),
          cases: [
            q(
              "5. Al desplegar el paréntesis en 3(x + 4) se obtiene:",
              ["3x + 4", "3x + 12", "x + 12", "3x + 7"],
              1,
              "Multiplica el 3 por cada uno de los dos términos.",
              "3(x + 4) = 3·x + 3·4 = 3x + 12.",
              ["Multiplica 3 por x: 3x.", "Multiplica 3 por 4: 12.", "Junta: 3x + 12."]
            ),
            q(
              "6. Al desplegar el paréntesis en −2(a − 5) se obtiene:",
              ["−2a − 10", "−2a − 5", "−2a + 10", "2a + 10"],
              2,
              "Cuidado con el signo menos multiplicado por un número negativo.",
              "−2(a − 5) = −2·a + (−2)·(−5) = −2a + 10.",
              ["Multiplica −2 por a: −2a.", "Multiplica −2 por −5: +10.", "Resultado: −2a + 10."]
            ),
            q(
              "7. El producto (x + 2)(x + 3) es igual a:",
              ["x² + 5x + 6", "x² + 6x + 5", "x² + 5", "x² + 6"],
              0,
              "Multiplica cada término del primer binomio por cada término del segundo.",
              "(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.",
              ["x·x = x², x·3 = 3x, 2·x = 2x, 2·3 = 6.", "Reduce 3x + 2x = 5x y obtienes x² + 5x + 6."]
            ),
            q(
              "8. El producto (a − 4)(a + 1) es igual a:",
              ["a² − 4", "a² + 3a − 4", "a² − 5a − 4", "a² − 3a − 4"],
              3,
              "Vigila los signos al multiplicar el término negativo.",
              "(a − 4)(a + 1) = a² + a − 4a − 4 = a² − 3a − 4.",
              ["a·a = a², a·1 = a, −4·a = −4a, −4·1 = −4.", "Reduce a − 4a = −3a y obtienes a² − 3a − 4."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-3",
          title: "Contenido 3: Desarrolla en un solo paréntesis",
          prompt: content("Desarrolla en un solo paréntesis"),
          cases: [
            q(
              "9. Al expresar 3(x + 2) + 5(x + 2) en un solo paréntesis, se obtiene:",
              ["8(x + 2)", "15(x + 2)", "8(x + 4)", "8x + 2"],
              0,
              "Los dos términos comparten exactamente el mismo paréntesis.",
              "3(x + 2) + 5(x + 2) = (3 + 5)(x + 2) = 8(x + 2).",
              ["Reconoce el factor común (x + 2).", "Suma los coeficientes 3 + 5 = 8 y conserva el paréntesis."]
            ),
            q(
              "10. Al expresar 7(a − 1) − 2(a − 1) en un solo paréntesis, se obtiene:",
              ["9(a − 1)", "5(a − 2)", "5(a − 1)", "5a − 1"],
              2,
              "Restar 2 veces el paréntesis deja 7 − 2 coeficientes.",
              "7(a − 1) − 2(a − 1) = (7 − 2)(a − 1) = 5(a − 1).",
              ["El factor común es (a − 1).", "Resta los coeficientes 7 − 2 = 5 y conserva el paréntesis."]
            ),
            q(
              "11. Al expresar 4(2m + n) + (2m + n) en un solo paréntesis, se obtiene:",
              ["4(2m + n)", "5(2m + n)", "5(2m + 2n)", "8m + n"],
              1,
              "El término suelto (2m + n) equivale a 1(2m + n).",
              "4(2m + n) + 1(2m + n) = (4 + 1)(2m + n) = 5(2m + n).",
              ["Escribe el término suelto como 1(2m + n).", "Suma 4 + 1 = 5 y conserva el paréntesis."]
            ),
            q(
              "12. Al expresar x(y + 3) + 2(y + 3) en un solo paréntesis, se obtiene:",
              ["x(y + 3)", "(x + 2)y + 3", "2x(y + 3)", "(x + 2)(y + 3)"],
              3,
              "El factor común es el paréntesis completo (y + 3).",
              "x(y + 3) + 2(y + 3) = (x + 2)(y + 3).",
              ["Identifica el factor común (y + 3).", "Suma los coeficientes x + 2 y multiplica por el paréntesis."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-4",
          title: "Contenido 4: Factoriza en un solo paréntesis",
          prompt: content("Factoriza en un solo paréntesis"),
          cases: [
            q(
              "13. Al factorizar 6x + 12 extrayendo el mayor factor común, se obtiene:",
              ["6(x + 12)", "6(x + 6)", "6(x + 2)", "12(x + 6)"],
              2,
              "Divide cada término por el factor que es común a ambos.",
              "El mayor factor común es 6; 6x ÷ 6 = x y 12 ÷ 6 = 2, así que 6x + 12 = 6(x + 2).",
              ["Busca el mayor número que divide a 6 y 12: es 6.", "Divide cada término por 6: x y 2.", "Escribe 6(x + 2)."]
            ),
            q(
              "14. Al factorizar 10a − 15 extrayendo el mayor factor común, se obtiene:",
              ["5(2a − 3)", "5(2a + 3)", "10(a − 5)", "5(a − 3)"],
              0,
              "El factor común numérico de 10 y 15 es 5.",
              "10a ÷ 5 = 2a y −15 ÷ 5 = −3, entonces 10a − 15 = 5(2a − 3).",
              ["El mayor divisor común de 10 y 15 es 5.", "Divide: 2a y −3.", "Escribe 5(2a − 3)."]
            ),
            q(
              "15. Al factorizar 4x² + 8x extrayendo el mayor factor común, se obtiene:",
              ["4(x + 2)", "2x(x + 4)", "x(4x + 2)", "4x(x + 2)"],
              3,
              "El factor común debe incluir también la potencia de x presente en ambos términos.",
              "El factor común es 4x: 4x² ÷ 4x = x y 8x ÷ 4x = 2, así que 4x² + 8x = 4x(x + 2).",
              ["El mayor factor numérico es 4 y la x aparece en ambos términos.", "Divide por 4x: x y 2.", "Escribe 4x(x + 2)."]
            ),
            q(
              "16. Al factorizar 9m³ − 6m² extrayendo el mayor factor común, se obtiene:",
              ["3m(3m² − 2)", "3m²(3m − 2)", "3m²(3m + 2)", "9m(m − 6)"],
              1,
              "Toma el menor exponente de m que aparece en los dos términos.",
              "El factor común es 3m²: 9m³ ÷ 3m² = 3m y −6m² ÷ 3m² = −2, así que 9m³ − 6m² = 3m²(3m − 2).",
              ["El divisor común de 9 y 6 es 3; la menor potencia de m es m².", "Divide por 3m²: 3m y −2.", "Escribe 3m²(3m − 2)."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
      ],
    },
    {
      title: "Guía de síntesis: ecuaciones e inecuaciones",
      goal: "Resuelve ecuaciones con paréntesis, forma desigualdades y despeja inecuaciones con incógnitas en ambos lados.",
      steps: [
        {
          title: "Despejar paso a paso",
          text: [
            "Despliega los paréntesis, agrupa los términos con la incógnita en un lado y los números en el otro, y finalmente divide por el coeficiente.",
            "Al pasar un término al otro lado cambia su signo; lo que multiplica pasa dividiendo.",
          ],
          flow: ["3(x − 2) = 12", "x − 2 = 4", "x = 6"],
        },
        {
          title: "Formar desigualdades",
          text: [
            "«Menor que» se escribe <, «mayor que» >, «al menos» o «como mínimo» ≥ y «a lo más» ≤.",
            "Al resolver una inecuación se despeja igual que una ecuación.",
          ],
          flow: ["es menor que → <", "es al menos → ≥", "a lo más → ≤"],
        },
        {
          title: "Multiplicar o dividir por un negativo",
          text: [
            "Si multiplicas o divides una inecuación por un número negativo, cambia el sentido de la desigualdad.",
            "Con incógnitas en ambos lados, primero reúne las variables en un solo lado.",
          ],
          flow: ["−2x < 10", "x > −5"],
        },
      ],
      worked: {
        prompt: "Resuelve 5(x − 1) − 3(x + 2) = 1.",
        steps: [
          "Despliega: 5x − 5 − 3x − 6 = 1.",
          "Reduce: 2x − 11 = 1.",
          "Suma 11 y divide por 2: 2x = 12, x = 6.",
        ],
        result: "x = 6.",
      },
      intro: "Repasa el despeje y las reglas de las desigualdades.",
      visual: {
        kind: "scenes",
        choices: [
          ["Ecuación", ["3x + 3 = 2x + 15", "x = 4"], "Agrupa las incógnitas en un lado y los números en el otro."],
          ["Inecuación", ["6x − 5 > 2x + 7", "x > 3"], "Despeja como una ecuación y conserva el sentido."],
          ["Signo negativo", ["−2x < 10", "x > −5"], "Al dividir por un negativo se invierte la desigualdad."],
        ],
      },
      exercises: [
        {
          id: "guia-m3-5",
          title: "Contenido 5: Resuelve ecuaciones utilizando paréntesis",
          prompt: content("Resuelve ecuaciones utilizando paréntesis"),
          cases: [
            q(
              "17. ¿Cuál es el valor de x en la ecuación 3(x − 2) = 12?",
              ["2", "4", "6", "10"],
              2,
              "Puedes dividir ambos lados por 3 antes de despejar.",
              "3(x − 2) = 12 lleva a x − 2 = 4 y luego x = 6.",
              ["Divide ambos lados por 3: x − 2 = 4.", "Suma 2: x = 6."]
            ),
            q(
              "18. ¿Cuál es el valor de x en la ecuación 2(x + 5) = x + 14?",
              ["4", "2", "6", "8"],
              0,
              "Despliega el paréntesis y reúne las x en un solo lado.",
              "2x + 10 = x + 14; restando x queda x + 10 = 14, así que x = 4.",
              ["Despliega: 2x + 10 = x + 14.", "Resta x: x + 10 = 14.", "Resta 10: x = 4."]
            ),
            q(
              "19. ¿Cuál es el valor de x en la ecuación 5(x − 1) − 3(x + 2) = 1?",
              ["3", "6", "9", "12"],
              1,
              "Despliega ambos paréntesis cuidando los signos del segundo.",
              "5x − 5 − 3x − 6 = 1 reduce a 2x − 11 = 1, entonces 2x = 12 y x = 6.",
              ["Despliega: 5x − 5 − 3x − 6.", "Reduce: 2x − 11 = 1.", "Suma 11 y divide por 2: x = 6."]
            ),
            q(
              "20. ¿Cuál es el valor de x en la ecuación 4(2x − 3) = 2(x + 3)?",
              ["1", "2", "4", "3"],
              3,
              "Despliega ambos lados y junta las incógnitas.",
              "8x − 12 = 2x + 6 lleva a 6x = 18, así que x = 3.",
              ["Despliega: 8x − 12 = 2x + 6.", "Resta 2x y suma 12: 6x = 18.", "Divide por 6: x = 3."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-6",
          title: "Contenido 6: Forma y resuelve desigualdades",
          prompt: content("Forma y resuelve desigualdades"),
          cases: [
            q(
              "21. ¿Qué desigualdad representa «un número aumentado en 7 es menor que 20»?",
              ["x + 7 > 20", "x + 7 < 20", "x − 7 < 20", "7x < 20"],
              1,
              "«Aumentado en 7» es sumar y «menor que» es <.",
              "Un número aumentado en 7 es x + 7; ser menor que 20 se escribe x + 7 < 20.",
              ["Traduce «aumentado en 7»: x + 7.", "Traduce «menor que 20»: < 20."]
            ),
            q(
              "22. ¿Qué desigualdad representa «el triple de un número es al menos 18»?",
              ["3x ≤ 18", "3x > 18", "3x ≥ 18", "x + 3 ≥ 18"],
              2,
              "«Al menos» significa mayor o igual.",
              "El triple es 3x y «al menos 18» se escribe ≥ 18, así que la desigualdad es 3x ≥ 18.",
              ["Traduce «el triple»: 3x.", "«Al menos 18» es ≥ 18."]
            ),
            q(
              "23. ¿Cuál es la solución de la desigualdad x + 5 > 12?",
              ["x > 7", "x < 7", "x > 17", "x < 17"],
              0,
              "Resta 5 en ambos lados sin cambiar el sentido.",
              "Restando 5 queda x > 7.",
              ["Resta 5 en ambos lados.", "12 − 5 = 7, por lo que x > 7."]
            ),
            q(
              "24. ¿Cuál es la solución de la desigualdad −2x < 10?",
              ["x < −5", "x < 5", "x > 5", "x > −5"],
              3,
              "Al dividir por un número negativo, la desigualdad se invierte.",
              "−2x < 10 se divide por −2 y cambia el sentido: x > −5.",
              ["Divide ambos lados por −2.", "Invierte el signo: x > −5."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-7",
          title: "Contenido 7: Resuelve inecuaciones",
          prompt: content("Resuelve inecuaciones"),
          cases: [
            q(
              "25. ¿Cuál es la solución de la inecuación 3x − 4 < 11?",
              ["x > 5", "x < 5", "x < 7", "x < 3"],
              1,
              "Suma 4 y luego divide por el coeficiente positivo de x.",
              "3x < 15, entonces x < 5.",
              ["Suma 4: 3x < 15.", "Divide por 3: x < 5."]
            ),
            q(
              "26. ¿Cuál es la solución de la inecuación 2x + 7 ≥ 1?",
              ["x ≥ 3", "x ≤ −3", "x ≥ −3", "x ≥ −4"],
              2,
              "Resta 7 y divide por 2, que no cambia el sentido.",
              "2x ≥ −6 y x ≥ −3.",
              ["Resta 7: 2x ≥ −6.", "Divide por 2: x ≥ −3."]
            ),
            q(
              "27. ¿Cuál es la solución de la inecuación 5 − x > 2?",
              ["x > 3", "x > −3", "x < −3", "x < 3"],
              3,
              "Al aislar −x y multiplicar por −1, invierte el signo.",
              "5 − x > 2 lleva a −x > −3; multiplicando por −1 queda x < 3.",
              ["Resta 5: −x > −3.", "Multiplica por −1 e invierte: x < 3."]
            ),
            q(
              "28. ¿Cuál es la solución de la inecuación 4(x − 1) ≤ 12?",
              ["x ≤ 4", "x ≤ 2", "x ≤ 13", "x ≥ 4"],
              0,
              "Puedes dividir ambos lados por 4 antes de despejar.",
              "4(x − 1) ≤ 12 da x − 1 ≤ 3 y x ≤ 4.",
              ["Divide por 4: x − 1 ≤ 3.", "Suma 1: x ≤ 4."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-8",
          title: "Contenido 8: Resuelve ecuaciones e inecuaciones con incógnitas en ambos lados",
          prompt: content("Resuelve ecuaciones e inecuaciones con incógnitas en ambos lados"),
          cases: [
            q(
              "29. ¿Cuál es el valor de x en la ecuación 5x + 3 = 2x + 15?",
              ["3", "6", "4", "18"],
              2,
              "Resta 2x en ambos lados y luego el 3.",
              "3x + 3 = 15, entonces 3x = 12 y x = 4.",
              ["Resta 2x: 3x + 3 = 15.", "Resta 3: 3x = 12.", "Divide por 3: x = 4."]
            ),
            q(
              "30. ¿Cuál es el valor de x en la ecuación 7x − 8 = 3x + 4?",
              ["3", "1", "2", "12"],
              0,
              "Junta las x restando 3x en ambos lados.",
              "4x − 8 = 4, entonces 4x = 12 y x = 3.",
              ["Resta 3x: 4x − 8 = 4.", "Suma 8: 4x = 12.", "Divide por 4: x = 3."]
            ),
            q(
              "31. ¿Cuál es la solución de la inecuación 6x − 5 > 2x + 7?",
              ["x < 3", "x > 3", "x > 12", "x > 2"],
              1,
              "Resta 2x y suma 5 para agrupar.",
              "4x > 12, entonces x > 3.",
              ["Resta 2x: 4x − 5 > 7.", "Suma 5: 4x > 12.", "Divide por 4: x > 3."]
            ),
            q(
              "32. ¿Cuál es la solución de la inecuación 3x + 10 ≤ 5x − 2?",
              ["x ≤ 6", "x ≤ 4", "x ≥ 4", "x ≥ 6"],
              3,
              "Pasa las x a un lado; cuidado con restar 5x y quedar con coeficiente negativo.",
              "10 ≤ 2x − 2 lleva a 12 ≤ 2x, es decir x ≥ 6.",
              ["Resta 3x: 10 ≤ 2x − 2.", "Suma 2: 12 ≤ 2x.", "Divide por 2: x ≥ 6."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
      ],
    },
    {
      title: "Guía de síntesis: medidas de posición",
      goal: "Compara percentiles, deciles, cuartiles y quintiles, calcula medidas de posición e interpreta diagramas de cajón.",
      steps: [
        {
          title: "Equivalencias entre medidas",
          text: [
            "Un decil Dₖ equivale al percentil 10k; un cuartil Cₖ al percentil 25k y un quintil Qₖ al percentil 20k. La mediana es D₅, C₂ o P₅₀.",
            "Para comparar medidas, conviértelas todas a percentil y luego compara.",
          ],
          flow: ["Dₖ → P₁₀ₖ", "Cₖ → P₂₅ₖ", "Qₖ → P₂₀ₖ"],
        },
        {
          title: "Calcular cuartiles",
          text: [
            "Ordena los datos. La mediana es Q₂. El primer cuartil es la mediana de la mitad inferior y el tercer cuartil la mediana de la mitad superior.",
            "En un diagrama de cajón, la caja va de Q₁ a Q₃ y la línea central es Q₂; el rango intercuartil es Q₃ − Q₁.",
          ],
          flow: ["Q₁", "Q₂ = mediana", "Q₃"],
        },
        {
          title: "Ojo con la notación de esta guía",
          text: [
            "En esta guía los cuartiles se escriben con Q (Q₁, Q₂, Q₃).",
            "En cambio, las lecciones del cuadernillo escriben los cuartiles con C (C₁, C₂, C₃) y reservan la Q para los quintiles. Al pasar de un texto a otro, revisa qué significa cada letra.",
          ],
          flow: ["guía: Q = cuartil", "cuadernillo: C = cuartil", "cuadernillo: Q = quintil"],
        },
      ],
      worked: {
        prompt: "Dados 2, 4, 6, 8, 10, 12, 14, 16, calcula Q₂ y el rango intercuartil si Q₁ = 5 y Q₃ = 13.",
        steps: [
          "Con 8 datos ordenados, Q₂ es el promedio de los dos centrales: (8 + 10) ÷ 2 = 9.",
          "El rango intercuartil es Q₃ − Q₁ = 13 − 5 = 8.",
        ],
        result: "Q₂ = 9 y el rango intercuartil es 8.",
      },
      intro: "Compara los nombres de las medidas y su cálculo.",
      visual: {
        kind: "scenes",
        choices: [
          ["Equivalencias", ["D₇ = P₇₀", "Q₂ (cuartil) = P₅₀"], "Convierte a percentil para comparar."],
          ["Cuartiles", ["Q₁ = P₂₅", "Q₃ = P₇₅"], "Cada cuartil abarca un 25 % acumulado."],
          ["Diagrama de cajón", ["Q₁ — Q₂ — Q₃", "caja central"], "El 50 % central está entre Q₁ y Q₃."],
        ],
      },
      exercises: [
        {
          id: "guia-m3-9",
          title: "Contenido 9: Compara medidas de posición, mediante equivalencias",
          prompt: content("Compara medidas de posición, mediante equivalencias"),
          cases: [
            q(
              "33. ¿Qué percentil equivale al segundo cuartil (Q2)?",
              ["P25", "P50", "P75", "P100"],
              1,
              "El segundo cuartil divide los datos por la mitad.",
              "Q₂ equivale a P₅₀, porque 2 × 25 = 50; coincide con la mediana.",
              ["Un cuartil avanza 25 puntos porcentuales.", "El segundo cuartil llega a 2 × 25 = 50, es decir P₅₀."]
            ),
            q(
              "34. El decil 7 (D7) equivale al percentil:",
              ["P7", "P17", "P70", "P77"],
              2,
              "Cada decil avanza 10 puntos porcentuales.",
              "D₇ = P₇₀ porque 7 × 10 = 70.",
              ["Multiplica el orden del decil por 10.", "7 × 10 = 70, así que D₇ = P₇₀."]
            ),
            q(
              "35. ¿Cuál de las siguientes medidas es equivalente a la mediana?",
              ["D5", "Q3", "P5", "D10"],
              0,
              "La mediana es el punto que deja 50 % a cada lado.",
              "La mediana es D₅, porque el quinto decil llega al 50 %.",
              ["La mediana corresponde al percentil 50.", "El decil que llega a 50 es D₅."]
            ),
            q(
              "36. ¿Cuál de las siguientes igualdades entre medidas de posición es correcta?",
              ["Q1 = P50", "Q3 = P25", "D5 = P75", "D2 = P20"],
              3,
              "Convierte cada medida a percentil y busca la que coincide.",
              "D₂ = P₂₀ porque 2 × 10 = 20. Las otras no coinciden: Q₁ = P₂₅, Q₃ = P₇₅ y D₅ = P₅₀.",
              ["Convierte cada opción a percentil.", "Solo D₂ = P₂₀ coincide."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-10",
          title: "Contenido 10: Calcula medidas de posición",
          prompt: content("Calcula medidas de posición"),
          cases: [
            q(
              "37. Dados los datos 2, 4, 6, 8, 10, 12, 14, 16, ¿cuál es el valor del segundo cuartil (Q2)?",
              ["8", "10", "9", "12"],
              2,
              "Con una cantidad par de datos, promedia los dos valores centrales.",
              "Los dos datos centrales son 8 y 10; su promedio es 9, que es Q₂ y la mediana.",
              ["Ordena: 2, 4, 6, 8, 10, 12, 14, 16.", "Toma los centrales 8 y 10 y promedia: (8 + 10) ÷ 2 = 9."]
            ),
            q(
              "38. Dados los datos 3, 5, 7, 9, 11, 13, 15, 17, ¿cuál es el valor del primer cuartil (Q1)?",
              ["6", "5", "7", "9"],
              0,
              "El primer cuartil es la mediana de la mitad inferior.",
              "La mitad inferior es 3, 5, 7, 9; su mediana es (5 + 7) ÷ 2 = 6.",
              ["Separa la mitad inferior: 3, 5, 7, 9.", "Promedia los centrales 5 y 7: Q₁ = 6."]
            ),
            q(
              "39. En un grupo de 40 estudiantes, ¿cuántos de ellos se ubican por debajo del percentil 25?",
              ["4", "10", "15", "25"],
              1,
              "El percentil 25 deja por debajo el 25 % de los datos.",
              "El 25 % de 40 es 0,25 × 40 = 10 estudiantes.",
              ["Calcula el 25 % de 40.", "0,25 × 40 = 10."]
            ),
            q(
              "40. Dados los datos 2, 3, 5, 6, 8, 9, 11, 12, ¿cuál es el valor del tercer cuartil (Q3)?",
              ["8,5", "9", "11", "10"],
              3,
              "El tercer cuartil es la mediana de la mitad superior.",
              "La mitad superior es 8, 9, 11, 12; su mediana es (9 + 11) ÷ 2 = 10.",
              ["Separa la mitad superior: 8, 9, 11, 12.", "Promedia los centrales 9 y 11: Q₃ = 10."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m3-11",
          title: "Contenido 11: Construye e interpreta medidas de posición",
          prompt: content("Construye e interpreta medidas de posición"),
          cases: [
            q(
              "41. Una estudiante obtuvo un puntaje en el percentil 80 en una prueba. Esto significa que:",
              [
                "respondió correctamente el 80 % de las preguntas.",
                "el 20 % de los estudiantes obtuvo un puntaje menor que el suyo.",
                "su puntaje fue de 80 puntos.",
                "aproximadamente el 80 % de los estudiantes obtuvo un puntaje igual o inferior al suyo.",
              ],
              3,
              "El percentil mide la posición respecto del grupo, no el porcentaje de logro.",
              "Estar en el percentil 80 indica que cerca del 80 % del grupo obtuvo un puntaje igual o menor; no significa acertar el 80 % ni tener 80 puntos.",
              ["Recuerda que el percentil es una posición acumulada del grupo.", "P₈₀ deja bajo sí alrededor del 80 % de los puntajes."]
            ),
            q(
              "42. En un diagrama de cajón, el valor mínimo es 10, Q1 = 20, Q2 = 30, Q3 = 50 y el valor máximo es 70. El 50 % central de los datos se encuentra entre:",
              ["20 y 50", "20 y 30", "30 y 50", "10 y 70"],
              0,
              "El 50 % central está entre el primer y el tercer cuartil.",
              "La caja va de Q₁ a Q₃, es decir de 20 a 50, y contiene el 50 % central de los datos.",
              ["Ubica Q₁ = 20 y Q₃ = 50.", "La caja entre ellos encierra el 50 % central."]
            ),
            q(
              "43. En un diagrama de cajón, el valor mínimo es 10, Q1 = 20, Q2 = 30, Q3 = 50 y el valor máximo es 70. ¿Qué porcentaje de los datos es menor o igual que 30?",
              ["25 %", "75 %", "50 %", "30 %"],
              2,
              "Q₂ es la mediana y acumula la mitad de los datos.",
              "Como Q₂ = 30 es la mediana, aproximadamente el 50 % de los datos es menor o igual que 30.",
              ["Reconoce que Q₂ = 30 es la mediana.", "La mediana deja el 50 % de los datos por debajo."]
            ),
            q(
              "44. En las edades de un grupo de personas, el primer cuartil es Q1 = 12 y el tercer cuartil es Q3 = 18. ¿Cuál es el rango intercuartil (Q3 − Q1)?",
              ["30", "6", "15", "3"],
              1,
              "El rango intercuartil es la diferencia entre Q₃ y Q₁.",
              "Q₃ − Q₁ = 18 − 12 = 6.",
              ["Identifica Q₁ = 12 y Q₃ = 18.", "Resta: 18 − 12 = 6."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
      ],
    },
  ],
  m4: [
    {
      title: "Guía de síntesis: teorema de Pitágoras",
      goal: "Aplica el teorema de Pitágoras y su recíproco para calcular lados y reconocer triángulos rectángulos.",
      steps: [
        {
          title: "El teorema",
          text: [
            "En todo triángulo rectángulo se cumple a² + b² = c², donde c es la hipotenusa (el lado opuesto al ángulo recto) y a y b son los catetos.",
            "Para hallar la hipotenusa se suman los cuadrados; para hallar un cateto se restan.",
          ],
          flow: ["c² = a² + b²", "c = √(a² + b²)"],
        },
        {
          title: "Recíproco del teorema",
          text: [
            "Si en un triángulo el cuadrado del lado más largo es igual a la suma de los cuadrados de los otros dos, el triángulo es rectángulo.",
            "Comprueba siempre con el lado mayor como posible hipotenusa.",
          ],
          flow: ["17² = 8² + 15²", "289 = 64 + 225", "rectángulo"],
        },
        {
          title: "Problemas con contexto",
          text: [
            "Dibuja el triángulo, identifica la hipotenusa y reemplaza los datos. Una escalera apoyada forma un triángulo rectángulo con la pared y el suelo.",
            "Al final calcula la raíz cuadrada y comprueba que la respuesta sea razonable.",
          ],
          flow: ["escalera → hipotenusa", "pared y suelo → catetos"],
        },
      ],
      worked: {
        prompt: "Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide su hipotenusa?",
        steps: [
          "Aplica c² = 6² + 8² = 36 + 64 = 100.",
          "Calcula la raíz: c = 10 cm.",
        ],
        result: "La hipotenusa mide 10 cm.",
      },
      intro: "Compara el cálculo de la hipotenusa, del cateto y la comprobación del recíproco.",
      visual: {
        kind: "scenes",
        choices: [
          ["Hipotenusa", ["c² = 6² + 8²", "c = 10"], "Suma los cuadrados de los catetos."],
          ["Cateto", ["b² = 13² − 5²", "b = 12"], "Resta el cuadrado conocido."],
          ["Recíproco", ["17² = 8² + 15²", "sí es rectángulo"], "Compara el cuadrado del lado mayor."],
        ],
      },
      exercises: [
        {
          id: "guia-m4-1",
          title: "Contenido 12: Aplica el teorema de Pitágoras y su recíproco en la resolución de problemas geométricos",
          prompt: content("Aplica el teorema de Pitágoras y su recíproco en la resolución de problemas geométricos"),
          cases: [
            q(
              "45. Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide su hipotenusa?",
              ["14 cm", "10 cm", "12 cm", "48 cm"],
              1,
              "Suma los cuadrados de los catetos y saca raíz.",
              "c² = 6² + 8² = 36 + 64 = 100, así que c = 10 cm.",
              ["Eleva al cuadrado: 36 y 64.", "Suma: 100.", "Raíz cuadrada: 10 cm."]
            ),
            q(
              "46. En un triángulo rectángulo, la hipotenusa mide 13 cm y uno de los catetos mide 5 cm. ¿Cuánto mide el otro cateto?",
              ["8 cm", "18 cm", "12 cm", "144 cm"],
              2,
              "Para un cateto, resta al cuadrado de la hipotenusa el cuadrado del cateto conocido.",
              "b² = 13² − 5² = 169 − 25 = 144, entonces b = 12 cm.",
              ["Eleva: 169 y 25.", "Resta: 144.", "Raíz cuadrada: 12 cm."]
            ),
            q(
              "47. Según el recíproco del teorema de Pitágoras, ¿cuál de las siguientes ternas de medidas corresponde a un triángulo rectángulo?",
              ["8 cm, 15 cm, 17 cm", "5 cm, 6 cm, 7 cm", "4 cm, 5 cm, 6 cm", "7 cm, 8 cm, 9 cm"],
              0,
              "Prueba si el cuadrado del lado mayor iguala la suma de los otros dos cuadrados.",
              "Para 8, 15, 17: 8² + 15² = 64 + 225 = 289 = 17². Las demás ternas no cumplen la igualdad.",
              ["Toma el lado mayor como hipotenusa.", "Comprueba 8² + 15² = 17².", "64 + 225 = 289, por lo que es rectángulo."]
            ),
            q(
              "48. Una escalera de 5 m de largo se apoya en una pared, quedando su base a 3 m de ella. ¿A qué altura de la pared llega la escalera?",
              ["2 m", "8 m", "√34 m", "4 m"],
              3,
              "La escalera es la hipotenusa y la altura es un cateto.",
              "h² = 5² − 3² = 25 − 9 = 16, entonces h = 4 m.",
              ["Reconoce la escalera como hipotenusa de 5 m.", "Resta: 25 − 9 = 16.", "Raíz cuadrada: 4 m."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
      ],
    },
    {
      title: "Guía de síntesis: área y volumen",
      goal: "Calcula áreas y volúmenes de prismas, cubos y cilindros usando las fórmulas correspondientes.",
      steps: [
        {
          title: "Volumen de prismas y cilindros",
          text: [
            "El volumen de un prisma es área de la base por altura. En el cilindro, la base es un círculo de área πr², por lo que V = πr²h.",
            "En un prisma triangular, el área de la base es base del triángulo por altura del triángulo dividido por 2.",
          ],
          flow: ["V prisma = A_base × h", "V cilindro = πr²h"],
        },
        {
          title: "Área total de un cuerpo",
          text: [
            "El área total suma todas las caras. Un cubo de arista a tiene 6 caras cuadradas: A = 6a².",
            "Un prisma rectangular de lados a, b, c tiene A = 2(ab + ac + bc).",
          ],
          flow: ["cubo → 6a²", "prisma → 2(ab + ac + bc)"],
        },
        {
          title: "Área del cilindro",
          text: [
            "El área lateral del cilindro es 2πrh (el rectángulo que se enrolla).",
            "El área total suma las dos bases: A = 2πrh + 2πr². Si el diámetro está dado, primero divide por 2 para obtener el radio.",
          ],
          flow: ["lateral = 2πrh", "total = 2πrh + 2πr²"],
        },
      ],
      worked: {
        prompt: "Calcula el volumen de un cilindro de 3 cm de radio y 5 cm de altura.",
        steps: [
          "Usa V = πr²h = π · 3² · 5.",
          "Calcula 9 · 5 = 45 y conserva π: 45π cm³.",
        ],
        result: "El volumen es 45π cm³.",
      },
      intro: "Compara las fórmulas de volumen y de área.",
      visual: {
        kind: "scenes",
        choices: [
          ["Volumen prisma", ["A_base × h", "3 × 4 × 10"], "Área de la base por la altura."],
          ["Cubo", ["6a²", "6 × 5²"], "Seis caras cuadradas iguales."],
          ["Cilindro", ["πr²h", "π × 9 × 5"], "Base circular por altura."],
        ],
      },
      exercises: [
        {
          id: "guia-m4-2",
          title: "Contenido 13: Calcula área y volumen de prismas",
          prompt: content("Calcula área y volumen de prismas"),
          cases: [
            q(
              "49. ¿Cuál es el volumen de un prisma de base rectangular de 3 cm por 4 cm y de 10 cm de altura?",
              ["120 cm³", "40 cm³", "17 cm³", "12 cm³"],
              0,
              "Multiplica el área de la base rectangular por la altura.",
              "A_base = 3 · 4 = 12 cm²; V = 12 · 10 = 120 cm³.",
              ["Calcula el área de la base: 3 × 4 = 12.", "Multiplica por la altura: 12 × 10 = 120 cm³."]
            ),
            q(
              "50. ¿Cuál es el área total de un cubo de 5 cm de arista?",
              ["25 cm²", "100 cm²", "150 cm²", "125 cm²"],
              2,
              "Un cubo tiene 6 caras cuadradas iguales.",
              "Cada cara mide 5² = 25 cm²; el área total es 6 · 25 = 150 cm².",
              ["Área de una cara: 5 × 5 = 25 cm².", "Multiplica por las 6 caras: 150 cm²."]
            ),
            q(
              "51. Un prisma de base triangular tiene una base de 6 cm y una altura del triángulo de 4 cm. Si la altura del prisma es 7 cm, ¿cuál es su volumen?",
              ["168 cm³", "84 cm³", "24 cm³", "42 cm³"],
              1,
              "Primero calcula el área del triángulo y luego multiplica por la altura del prisma.",
              "A_base = (6 · 4) ÷ 2 = 12 cm²; V = 12 · 7 = 84 cm³.",
              ["Área del triángulo: (6 × 4) ÷ 2 = 12 cm².", "Multiplica por la altura del prisma: 12 × 7 = 84 cm³."]
            ),
            q(
              "52. ¿Cuál es el área total de un prisma rectangular de dimensiones 2 cm, 3 cm y 4 cm?",
              ["24 cm²", "26 cm²", "48 cm²", "52 cm²"],
              3,
              "Suma las áreas de las tres parejas de caras iguales.",
              "A = 2(2·3 + 2·4 + 3·4) = 2(6 + 8 + 12) = 2 · 26 = 52 cm².",
              ["Calcula las tres caras distintas: 6, 8 y 12.", "Súmalas: 26.", "Multiplica por 2: 52 cm²."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
        {
          id: "guia-m4-3",
          title: "Contenido 14: Calcula área y volumen de cilindro",
          prompt: content("Calcula área y volumen de cilindro"),
          cases: [
            q(
              "53. ¿Cuál es el volumen de un cilindro de 3 cm de radio y 5 cm de altura?",
              ["45π cm³", "15π cm³", "30π cm³", "90π cm³"],
              0,
              "Usa V = πr²h: primero eleva el radio al cuadrado.",
              "V = π · 3² · 5 = 45π cm³.",
              ["Eleva el radio: 3² = 9.", "Multiplica por la altura: 9 × 5 = 45.", "Agrega π: 45π cm³."]
            ),
            q(
              "54. ¿Cuál es el área lateral de un cilindro de 4 cm de radio y 10 cm de altura?",
              ["40π cm²", "160π cm²", "80π cm²", "120π cm²"],
              2,
              "El área lateral es 2πrh, sin las tapas.",
              "A_lateral = 2π · 4 · 10 = 80π cm².",
              ["Multiplica 2 por el radio: 2 × 4 = 8.", "Multiplica por la altura: 8 × 10 = 80.", "Agrega π: 80π cm²."]
            ),
            q(
              "55. ¿Cuál es el área total de un cilindro de 2 cm de radio y 6 cm de altura?",
              ["24π cm²", "32π cm²", "40π cm²", "16π cm²"],
              1,
              "Suma el área lateral y las dos bases.",
              "A = 2πrh + 2πr² = 2π · 2 · 6 + 2π · 2² = 24π + 8π = 32π cm².",
              ["Área lateral: 2π × 2 × 6 = 24π.", "Dos bases: 2π × 2² = 8π.", "Suma: 24π + 8π = 32π cm²."]
            ),
            q(
              "56. Un tarro cilíndrico tiene 10 cm de diámetro y 12 cm de altura. ¿Cuál es su volumen?",
              ["1200π cm³", "600π cm³", "120π cm³", "300π cm³"],
              3,
              "Con el diámetro, primero calcula el radio dividiendo por 2.",
              "El radio es 5 cm; V = π · 5² · 12 = 300π cm³.",
              ["Radio: 10 ÷ 2 = 5 cm.", "Eleva: 5² = 25.", "V = 25 × 12 × π = 300π cm³."]
            ),
          ],
          reference: "",
          excerpt: "",
        },
      ],
    },
  ],
};
