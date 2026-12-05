// Contenido propio del rediseño editorial de Matemática (glosarios, laboratorios, figuras, referencias).
// Los ejemplos de los laboratorios están inventados para practicar; no provienen de Classroom.

export const GLOSSARY = {
 m3: [
  ["Percentil", "Divide los datos ordenados en 100 partes: P_k deja aproximadamente k % de los datos por debajo.", "P₃₀ ≈ 30 % acumulado y ≈ 70 % hacia arriba."],
  ["Decil", "Divide los datos ordenados en 10 partes; cada salto equivale a 10 puntos de percentil.", "D₅ = P₅₀ porque 5 × 10 = 50."],
  ["Quintil", "Divide los datos ordenados en 5 partes; se escribe Q y cada salto vale 20 puntos de percentil.", "Q₂ = P₄₀ porque 2 × 20 = 40."],
  ["Cuartil", "Divide los datos ordenados en 4 partes; se escribe C y cada salto vale 25 puntos de percentil.", "C₃ = P₇₅ porque 3 × 25 = 75."],
  ["Mediana", "Valor central de la lista ordenada; coincide con el segundo cuartil y el quinto decil.", "C₂ = D₅ = P₅₀."],
  ["Rango", "Diferencia entre el máximo y el mínimo de los datos.", "Máximo 9 y mínimo 2: rango = 9 − 2 = 7."],
  ["Rango intercuartílico", "Ancho de la caja del diagrama: se obtiene restando C₃ − C₁.", "C₁ = 2 y C₃ = 7: 7 − 2 = 5."],
  ["Frecuencia (f)", "Número de veces que aparece un valor o un intervalo en la tabla.", "5 estudiantes con 2 h: f = 5."],
  ["Frecuencia acumulada (F)", "Suma de las f hasta esa fila; la última F siempre es igual a N.", "f: 3, 5, 2 → F: 3, 8, 10 y N = 10."],
  ["Posición", "Lugar que ocupa la medida en los datos ordenados: k × N ÷ 100 (o ÷ 4, ÷ 5, ÷ 10); si sale decimal, sube al entero siguiente.", "P₆₀ con N = 10: 60 × 10 ÷ 100 = 6, se busca el 6.º dato."],
  ["Intervalo de clase", "Tramo en que se agrupan los datos, con límite inferior y superior; su amplitud es A = superior − inferior.", "[10, 20[ tiene A = 20 − 10 = 10."],
  ["Interpolación", "Método para estimar un valor dentro de un intervalo cuando no se conocen los datos exactos del tramo.", "10 + 10 × (20 − 10) ÷ 20 = 15."],
  ["Diagrama de cajón y bigotes", "Resumen gráfico: caja entre C₁ y C₃ con una raya en C₂, y bigotes que unen el mínimo con C₁ y C₃ con el máximo.", "Con mín 10, C₁ 14, C₂ 15, C₃ 17 y máx 19, la caja va de 14 a 17."],
  ["Expresión algebraica", "Combinación de números, letras y operaciones con sentido matemático.", "2x + 5 es una expresión algebraica."],
  ["Término semejante", "Términos con la misma letra y el mismo exponente; se pueden sumar o restar entre sí.", "3x y 5x son semejantes; 3x y 3x² no lo son."],
  ["Factorizar", "Escribir una expresión como producto de sus factores.", "6x + 9 = 3(2x + 3)."],
  ["Ecuación", "Igualdad con una incógnita; se resuelve hallando el valor que la hace verdadera.", "2x + 5 = 13 → 2x = 8 → x = 4."],
  ["Inecuación", "Desigualdad con una incógnita; la solución es un conjunto de valores que la cumplen.", "3x + 2 > 11 → 3x > 9 → x > 3."],
 ],
 m4: [
  ["Punto", "Lugar exacto del plano que no tiene tamaño; se nombra con una letra.", "El vértice A del triángulo."],
  ["Recta", "Conjunto infinito de puntos que se extiende en dos direcciones, sin empezar ni terminar.", "La recta que pasa por A y B sigue hacia ambos lados."],
  ["Segmento", "Parte de la recta que hay entre dos puntos; se mide en centímetros.", "AB = 5 cm."],
  ["Ángulo", "Abertura entre dos semirrectas que comparten origen; el ángulo recto mide 90°.", "En el triángulo rectángulo, el ángulo de 90° está entre los catetos."],
  ["Perímetro", "Suma de los lados de una figura plana; se mide en centímetros.", "Rectángulo de 6 cm y 4 cm: 2 × (6 + 4) = 20 cm."],
  ["Área", "Superficie que cubre una figura; se mide en centímetros cuadrados.", "Rectángulo de 6 cm y 4 cm: 6 × 4 = 24 cm²."],
  ["Volumen", "Espacio que ocupa un cuerpo; se mide en centímetros cúbicos.", "Caja de 6 × 4 × 5 cm: 6 × 4 × 5 = 120 cm³."],
  ["Prisma", "Sólido con dos bases poligonales iguales y paralelas y caras laterales rectangulares.", "Volumen = área de la base × altura: 6 cm² × 7 cm = 42 cm³."],
  ["Triángulo rectángulo", "Triángulo con un ángulo de 90°; el lado de enfrente es la hipotenusa.", "El triángulo de lados 3, 4 y 5 cumple 3² + 4² = 5²."],
  ["Cateto", "Cada uno de los dos lados que forman el ángulo recto.", "En el triángulo 5-12-13, los catetos miden 5 y 12."],
  ["Hipotenusa", "Lado opuesto al ángulo recto y el más largo del triángulo rectángulo.", "Catetos 6 y 8: √(6² + 8²) = √100 = 10."],
  ["Teorema de Pitágoras", "En un triángulo rectángulo, la suma de los cuadrados de los catetos vale el cuadrado de la hipotenusa: a² + b² = c².", "9² + 12² = 81 + 144 = 225 = 15²."],
  ["Recíproco de Pitágoras", "Si tomando el lado mayor como c se cumple a² + b² = c², entonces el triángulo es rectángulo.", "7, 24 y 25: 49 + 576 = 625 = 25² → es rectángulo."],
  ["Isometría", "Transformación que conserva distancias y ángulos; la figura no cambia de tamaño ni de forma.", "Reflejar (3, −2) en el eje Y da (−3, −2)."],
  ["Traslación", "Desplazamiento de todos los puntos en la misma dirección y distancia; se suma un vector (a, b).", "(3, −1) con v(4, 2) → (7, 1)."],
  ["Reflexión", "Cambio de lado respecto de un eje que hace de espejo.", "En el eje X: (4, −3) → (4, 3)."],
  ["Rotación", "Giro de la figura alrededor de un centro, con un ángulo y un sentido dados.", "90° antihorario: (2, 5) → (−5, 2)."],
  ["Cilindro", "Sólido con dos círculos iguales y paralelos unidos por una superficie lateral; su desarrollo es dos círculos y un rectángulo.", "r = 2 cm y h = 5 cm: V = 3,14 × 2² × 5 = 62,8 cm³."],
 ],
};

export const LABS = {
 m3: {
  equivalencias: {
   id: "equivalencias", type: "clasificador", title: "Clasificador: ¿qué medida de posición es?",
   intro: "Lee cada enunciado y elige la medida de posición que describe. Usa la notación de la guía: P percentil, D decil, Q quintil y C cuartil.",
   options: [
    {"id": "percentil", "label": "Percentil", "def": "El percentil P divide los datos en 100 partes; cada salto vale 1 punto porcentual."},
    {"id": "decil", "label": "Decil", "def": "El decil D divide los datos en 10 partes; cada salto vale 10 puntos de percentil."},
    {"id": "quintil", "label": "Quintil", "def": "El quintil Q divide los datos en 5 partes; cada salto vale 20 puntos de percentil."},
    {"id": "cuartil", "label": "Cuartil", "def": "El cuartil C divide los datos en 4 partes; cada salto vale 25 puntos de percentil."},
   ],
   items: [
    {"text": "Se escribe con Q y, cuando es Q₂, deja el 40 % de los datos por debajo.", "answer": "quintil", "why": "El quintil usa Q y cada salto vale 20 puntos: Q₂ = P₄₀."},
    {"text": "C₃ deja aproximadamente el 75 % de los datos por debajo.", "answer": "cuartil", "why": "El cuartil usa C y cada salto vale 25 puntos: 3 × 25 = 75."},
    {"text": "D₇ equivale al percentil 70.", "answer": "decil", "why": "El decil usa D y cada salto vale 10 puntos: 7 × 10 = 70."},
    {"text": "P₉₀ señala el punto donde se acumula aproximadamente el 90 % de los datos.", "answer": "percentil", "why": "La notación P indica percentil y el número es el porcentaje acumulado."},
    {"text": "C₂ siempre coincide con la mediana de los datos ordenados.", "answer": "cuartil", "why": "El segundo cuartil parte la lista en dos mitades, así que es la mediana."},
    {"text": "Q₄ = P₈₀ porque 4 × 20 = 80.", "answer": "quintil", "why": "Para traducir un quintil a percentil se multiplica por 20."},
    {"text": "Cada salto de esta medida vale 10 puntos de percentil: por eso D₆ = P₆₀.", "answer": "decil", "why": "El decil divide los datos en 10 partes, así que su salto es 10."},
    {"text": "Se escribe con P y su salto más pequeño es de 1 punto: P₃₀.", "answer": "percentil", "why": "El percentil avanza de 1 en 1 punto porcentual."},
   ],
  },
  procedimientos: {
   id: "procedimientos", type: "clasificador", title: "Clasificador: ¿qué procedimiento corresponde?",
   intro: "Lee cada situación y elige el procedimiento de la unidad que corresponde usar.",
   options: [
    {"id": "sueltos", "label": "Datos sueltos", "def": "Con datos sueltos ordenas la lista y buscas el lugar directamente con k × N ÷ 100."},
    {"id": "intervalos", "label": "Datos en intervalos", "def": "Con datos en intervalos usas la F acumulada y estimas el valor dentro del tramo con interpolación."},
    {"id": "equiv", "label": "Traducir medidas", "def": "Traducir entre P, D, Q y C multiplicando por 10, 20 o 25 según la medida."},
    {"id": "cajon", "label": "Diagrama de cajón", "def": "El diagrama resume mínimo, C₁, C₂, C₃ y máximo en una caja con sus bigotes."},
   ],
   items: [
    {"text": "Tienes N = 10 y calculas P₆₀: 60 × 10 ÷ 100 = 6, así que buscas el 6.º dato de la lista ordenada.", "answer": "sueltos", "why": "La posición se lee directo en la lista ordenada, sin tabla de intervalos."},
    {"text": "Traduces Q₂ a percentil: 2 × 20 = 40, así que Q₂ = P₄₀.", "answer": "equiv", "why": "Es una equivalencia entre medidas: el quintil se multiplica por 20."},
    {"text": "Estás en el tramo [10, 20[ y calculas 10 + 10 × (20 − 10) ÷ 20 = 15.", "answer": "intervalos", "why": "Se interpola dentro del intervalo con el límite inferior, la amplitud y la F anterior."},
    {"text": "Dibujas una caja que va de C₁ = 14 a C₃ = 17 con una raya en C₂ = 15.", "answer": "cajon", "why": "Es el diagrama de cajón y bigotes: la caja son los cuartiles centrales."},
    {"text": "Hay intervalos [100, 150[ con f = 10 y [150, 200[ con f = 25; con N = 140 buscas C₁ y la posición 35 cae en el segundo tramo.", "answer": "intervalos", "why": "La posición 35 = 25 × 140 ÷ 100 se busca en la primera F ≥ 35, dentro de un intervalo."},
    {"text": "Un extremo de la caja coincide con su cuartil, así que el bigote de ese lado no se dibuja porque mide 0.", "answer": "cajon", "why": "El bigote une el mínimo con C₁ o C₃ con el máximo; si coinciden, su longitud es cero."},
    {"text": "D₃ = P₃₀ porque 3 × 10 = 30.", "answer": "equiv", "why": "Para traducir un decil a percentil se multiplica por 10."},
    {"text": "Antes de calcular cualquier posición ordenas los datos de menor a mayor.", "answer": "sueltos", "why": "Toda medida de posición trabaja sobre la lista ordenada."},
   ],
  },
 },
 m4: {
  pitagoras: {
   id: "pitagoras", type: "clasificador", title: "Clasificador: ¿qué cálculo corresponde?",
   intro: "Lee cada situación y elige qué hacer con el teorema de Pitágoras y su recíproco. Los datos están inventados para practicar.",
   options: [
    {"id": "hip", "label": "Hallar la hipotenusa", "def": "Conoces los dos catetos: suma sus cuadrados y aplica la raíz cuadrada."},
    {"id": "cat", "label": "Hallar un cateto", "def": "Conoces la hipotenusa y un cateto: resta sus cuadrados y aplica la raíz cuadrada."},
    {"id": "rec", "label": "Verificar con el recíproco", "def": "Tomas el lado mayor como c, eleva los tres al cuadrado y compruebas si a² + b² = c²."},
    {"id": "nop", "label": "No corresponde Pitágoras", "def": "La pregunta no pide un lado del triángulo rectángulo ni verificarlo."},
   ],
   items: [
    {"text": "Catetos de 6 cm y 8 cm; preguntan el lado opuesto al ángulo recto.", "answer": "hip", "why": "El lado opuesto al ángulo recto es la hipotenusa: √(6² + 8²) = √100 = 10 cm."},
    {"text": "Hipotenusa de 13 cm y un cateto de 5 cm; falta el otro lado del ángulo recto.", "answer": "cat", "why": "Con la hipotenusa y un cateto se resta: √(13² − 5²) = √144 = 12 cm."},
    {"text": "Lados 9, 12 y 15; preguntan si el triángulo es rectángulo.", "answer": "rec", "why": "El mayor es 15 y 9² + 12² = 81 + 144 = 225 = 15²."},
    {"text": "Catetos de 5 cm y 12 cm; preguntan el lado más largo.", "answer": "hip", "why": "El lado más largo es la hipotenusa: √(5² + 12²) = √169 = 13 cm."},
    {"text": "Lados 5, 6 y 8; preguntan si forman un triángulo rectángulo.", "answer": "rec", "why": "El mayor es 8 y 5² + 6² = 61, mientras 8² = 64; los resultados no coinciden."},
    {"text": "Una escalera de 13 m está apoyada y su base queda a 5 m de la pared; preguntan a qué altura llega.", "answer": "cat", "why": "La altura es un cateto: √(13² − 5²) = √144 = 12 m."},
    {"text": "Una pantalla mide 80 cm de ancho y 60 cm de alto; preguntan cuánto mide su diagonal.", "answer": "hip", "why": "La diagonal es la hipotenusa de un triángulo rectángulo: √(80² + 60²) = √10 000 = 100 cm."},
    {"text": "Preguntan el perímetro de un rectángulo de 80 cm por 60 cm.", "answer": "nop", "why": "El perímetro es 2 × (80 + 60) = 280 cm; no hay triángulo rectángulo que calcular."},
   ],
  },
  medidas: {
   id: "medidas", type: "clasificador", title: "Clasificador: ¿qué medida calculas?",
   intro: "Lee cada situación y elige la medida que pide el enunciado: volumen, área total, área lateral o perímetro. Los datos están inventados para practicar.",
   options: [
    {"id": "volumen", "label": "Volumen", "def": "El volumen mide el espacio interior: área de la base por altura, en cm³."},
    {"id": "atotal", "label": "Área total", "def": "El área total suma las dos bases y las caras laterales, en cm²."},
    {"id": "alateral", "label": "Área lateral", "def": "El área lateral es solo el costado: perímetro de la base × altura, o 2πrh en el cilindro, en cm²."},
    {"id": "perimetro", "label": "Perímetro", "def": "El perímetro es la suma de los lados de una figura plana, en cm."},
   ],
   items: [
    {"text": "Cilindro de radio 3 cm y altura 10 cm: preguntan cuánto cabe en su interior.", "answer": "volumen", "why": "V = πr²h = 3,14 × 3² × 10 = 282,6 cm³."},
    {"text": "Cubide de 4 cm, 3 cm y 5 cm: preguntan cuánto papel se necesita para pintar todas sus caras.", "answer": "atotal", "why": "A = 2(lw + lh + wh) = 2(12 + 20 + 15) = 94 cm²."},
    {"text": "Cilindro de radio 3 cm y altura 10 cm: preguntan solo el área de la cara curva, sin las tapas.", "answer": "alateral", "why": "A lateral = 2πrh = 2 × 3,14 × 3 × 10 = 188,4 cm²."},
    {"text": "Rectángulo de 6 cm por 4 cm: preguntan la suma de sus cuatro lados.", "answer": "perimetro", "why": "P = 2 × (6 + 4) = 20 cm."},
    {"text": "Prisma con base triangular de área 6 cm² y altura 7 cm: preguntan cuánto cabe en su interior.", "answer": "volumen", "why": "V = área de la base × altura = 6 × 7 = 42 cm³."},
    {"text": "Prisma recto con base de área 6 cm², perímetro 12 cm y altura 7 cm: preguntan toda su superficie.", "answer": "atotal", "why": "A = 2 × 6 + 12 × 7 = 12 + 84 = 96 cm²."},
    {"text": "Prisma recto con perímetro de base 12 cm y altura 7 cm: preguntan solo el área de sus caras laterales.", "answer": "alateral", "why": "A lateral = perímetro de la base × altura = 12 × 7 = 84 cm²."},
    {"text": "Triángulo de lados 3 cm, 4 cm y 5 cm: preguntan la suma de sus lados.", "answer": "perimetro", "why": "P = 3 + 4 + 5 = 12 cm."},
   ],
  },
 },
};

const SVG_EQUIV = `<svg viewBox="0 0 640 250" role="img" aria-labelledby="eq-t eq-d" xmlns="http://www.w3.org/2000/svg">
<title id="eq-t">Equivalencias entre medidas de posición</title><desc id="eq-d">Cuatro filas: el cuartil salta 25 puntos de percentil, el quintil 20, el decil 10 y el percentil avanza de 1 en 1.</desc>
<rect class="svg-box" x="20" y="10" width="600" height="50" rx="10"/><text class="svg-text" x="40" y="42">Cuartil C</text><text class="svg-sub" x="150" y="42">4 partes · 25 % · Cₖ → 25k · C₃ = P₇₅</text>
<rect class="svg-box" x="20" y="70" width="600" height="50" rx="10"/><text class="svg-text" x="40" y="102">Quintil Q</text><text class="svg-sub" x="150" y="102">5 partes · 20 % · Qₖ → 20k · Q₂ = P₄₀</text>
<rect class="svg-box" x="20" y="130" width="600" height="50" rx="10"/><text class="svg-text" x="40" y="162">Decil D</text><text class="svg-sub" x="150" y="162">10 partes · 10 % · Dₖ → 10k · D₅ = P₅₀</text>
<rect class="svg-box hl" x="20" y="190" width="600" height="50" rx="10"/><text class="svg-text" x="40" y="222">Percentil P</text><text class="svg-sub" x="150" y="222">100 partes · 1 % · P₃₀ ≈ 30 % acumulado</text>
</svg>`;

const SVG_INT = `<svg viewBox="0 0 640 250" role="img" aria-labelledby="it-t it-d" xmlns="http://www.w3.org/2000/svg">
<title id="it-t">Estimación dentro de un intervalo</title><desc id="it-d">Tres bloques: la posición calculada, el intervalo elegido con su amplitud y frecuencias, y la interpolación que da 15 minutos.</desc>
<rect class="svg-box" x="20" y="10" width="600" height="54" rx="10"/><text class="svg-text" x="40" y="36">Posición</text><text class="svg-sub" x="40" y="56">P₅₀ con N = 40: 50 × 40 ÷ 100 = 20 → primera F ≥ 20</text>
<rect class="svg-box" x="20" y="76" width="600" height="54" rx="10"/><text class="svg-text" x="40" y="102">Intervalo</text><text class="svg-sub" x="40" y="122">[10, 20[ · amplitud A = 10 · F anterior = 10 · f = 20</text>
<rect class="svg-box hl" x="20" y="142" width="600" height="96" rx="10"/><text class="svg-text" x="40" y="168">Interpolación</text><text class="svg-sub" x="40" y="192">límite inferior + A × (posición − F anterior) ÷ f</text><text class="svg-sub" x="40" y="216">10 + 10 × (20 − 10) ÷ 20 = 15 → P₅₀ ≈ 15 min</text>
</svg>`;

const SVG_CAJON = `<svg viewBox="0 0 640 260" role="img" aria-labelledby="cj-t cj-d" xmlns="http://www.w3.org/2000/svg">
<title id="cj-t">Diagrama de cajón y bigotes</title><desc id="cj-d">Recta numérica de 10 a 19 con caja de C₁ = 14 a C₃ = 17, raya en C₂ = 15 y bigotes hasta el mínimo 10 y el máximo 19.</desc>
<line class="svg-line" x1="60" y1="210" x2="600" y2="210" style="stroke-width:1.5;opacity:.5"/>
<line class="svg-line" x1="152" y1="140" x2="336" y2="140"/>
<line class="svg-line" x1="474" y1="140" x2="566" y2="140"/>
<rect class="svg-box hl" x="336" y="110" width="138" height="60" rx="6"/>
<line class="svg-line" x1="382" y1="110" x2="382" y2="170" style="stroke-width:4"/>
<circle class="svg-dot" cx="152" cy="140" r="6"/><circle class="svg-dot" cx="566" cy="140" r="6"/>
<text class="svg-text" x="152" y="96" text-anchor="middle">mín 10</text>
<text class="svg-text" x="330" y="96" text-anchor="end">C₁ 14</text>
<text class="svg-text" x="390" y="96">C₂ 15</text>
<text class="svg-text" x="480" y="96">C₃ 17</text>
<text class="svg-text" x="566" y="96" text-anchor="middle">máx 19</text>
<text class="svg-sub" x="336" y="196">caja: 50 % central (14 a 17)</text>
<text class="svg-sub" x="152" y="234" text-anchor="middle">10 s</text><text class="svg-sub" x="336" y="234" text-anchor="middle">14 s</text><text class="svg-sub" x="382" y="234" text-anchor="middle">15 s</text><text class="svg-sub" x="474" y="234" text-anchor="middle">17 s</text><text class="svg-sub" x="566" y="234" text-anchor="middle">19 s</text>
</svg>`;

const SVG_PIT = `<svg viewBox="0 0 640 300" role="img" aria-labelledby="py-t py-d" xmlns="http://www.w3.org/2000/svg">
<title id="py-t">Teorema de Pitágoras</title><desc id="py-d">Triángulo rectángulo con catetos 3 y 4 e hipotenusa 5, y la igualdad 3² + 4² = 9 + 16 = 25 = 5².</desc>
<polyline class="svg-line" points="160,250 160,90 280,250 160,250"/>
<path class="svg-line" d="M178,250 L178,232 L160,232" style="stroke-width:1.5"/>
<circle class="svg-dot" cx="160" cy="250" r="5"/><circle class="svg-dot" cx="160" cy="90" r="5"/><circle class="svg-dot" cx="280" cy="250" r="5"/>
<text class="svg-text" x="150" y="176" text-anchor="end">cateto 4</text>
<text class="svg-text" x="220" y="276" text-anchor="middle">cateto 3</text>
<text class="svg-text" x="246" y="164">hipotenusa 5</text>
<rect class="svg-box hl" x="340" y="80" width="280" height="130" rx="12"/>
<text class="svg-text" x="360" y="112">a² + b² = c²</text>
<text class="svg-sub" x="360" y="142">3² + 4² = 9 + 16 = 25</text>
<text class="svg-sub" x="360" y="166">5² = 25 → la igualdad se cumple</text>
<text class="svg-sub" x="360" y="190">hipotenusa = √25 = 5</text>
</svg>`;

const SVG_REF = `<svg viewBox="0 0 640 300" role="img" aria-labelledby="rf-t rf-d" xmlns="http://www.w3.org/2000/svg">
<title id="rf-t">Reflexión respecto del eje Y</title><desc id="rf-d">Plano cartesiano con el punto A(3, −2) y su imagen A' (−3, −2), a la misma distancia del eje Y y en lados opuestos.</desc>
<line class="svg-line" x1="320" y1="30" x2="320" y2="270" style="stroke-width:1.5"/>
<line class="svg-line" x1="50" y1="160" x2="600" y2="160" style="stroke-width:1.5"/>
<line class="svg-line" x1="230" y1="220" x2="410" y2="220" style="stroke-width:1.5;stroke-dasharray:6 6;opacity:.6"/>
<circle class="svg-dot" cx="410" cy="220" r="7"/><circle class="svg-dot" cx="230" cy="220" r="7"/>
<text class="svg-text" x="422" y="226">A(3, −2)</text>
<text class="svg-text" x="218" y="226" text-anchor="end">A′(−3, −2)</text>
<text class="svg-sub" x="330" y="46">eje Y (espejo)</text>
<text class="svg-sub" x="596" y="152" text-anchor="end">eje X</text>
<rect class="svg-box" x="50" y="40" width="230" height="70" rx="10"/>
<text class="svg-text" x="68" y="68">Regla del eje Y</text>
<text class="svg-sub" x="68" y="94">(x, y) → (−x, y)</text>
<text class="svg-sub" x="50" y="286">misma distancia al eje · cambia el signo de x, se conserva y</text>
</svg>`;

const SVG_CIL = `<svg viewBox="0 0 640 250" role="img" aria-labelledby="cl-t cl-d" xmlns="http://www.w3.org/2000/svg">
<title id="cl-t">Desarrollo plano de un cilindro</title><desc id="cl-d">Un rectángulo de alto h y largo 2πr entre dos círculos iguales de radio r.</desc>
<rect class="svg-box hl" x="170" y="55" width="300" height="140" rx="8"/>
<text class="svg-text" x="190" y="88">Rectángulo</text>
<text class="svg-sub" x="190" y="116">largo = 2πr (la vuelta al círculo)</text>
<text class="svg-sub" x="190" y="142">alto = h</text>
<text class="svg-sub" x="190" y="168">área lateral = 2πrh</text>
<circle class="svg-line" cx="90" cy="125" r="55"/>
<circle class="svg-line" cx="550" cy="125" r="55"/>
<text class="svg-text" x="90" y="122" text-anchor="middle">base</text><text class="svg-sub" x="90" y="146" text-anchor="middle">πr²</text>
<text class="svg-text" x="550" y="122" text-anchor="middle">base</text><text class="svg-sub" x="550" y="146" text-anchor="middle">πr²</text>
</svg>`;

export const FIGURES = {
 m3: [
  {lesson: 0, svg: SVG_EQUIV, caption: "Equivalencias: cada cuartil salta 25 puntos de percentil, cada quintil 20 y cada decil 10."},
  {lesson: 2, svg: SVG_INT, caption: "Interpolación: el valor se estima dentro del intervalo con el límite inferior, la amplitud y la F anterior."},
  {lesson: 3, svg: SVG_CAJON, caption: "Diagrama de cajón y bigotes: la caja abarca el 50 % central, de C₁ = 14 a C₃ = 17."},
 ],
 m4: [
  {lesson: 0, svg: SVG_PIT, caption: "Teorema de Pitágoras: la suma de los cuadrados de los catetos vale el cuadrado de la hipotenusa."},
  {lesson: 2, svg: SVG_REF, caption: "Reflexión respecto del eje Y: se conserva y y cambia el signo de x."},
  {lesson: 4, svg: SVG_CIL, caption: "Desarrollo del cilindro: dos círculos iguales y un rectángulo cuyo largo es la vuelta al círculo."},
 ],
};

export const VIDEOS = {m3: [], m4: []};

export const REFS = {
 m3: {
  minima: [
   ["Apunte de la unidad (Word)", "../../../descargas/matematica-u3-apunte.docx"],
   ["Guía con solucionario (Word)", "../../../descargas/matematica-u3-guia.docx"],
  ],
  profundizacion: [
   ["Material en Classroom (sin enlace público)", [
    ["PPT 11 Medidas de posición (18 diapositivas)", null],
    ["PPT 12 Diagrama de cajón", null],
    ["Ejercicios medidas de posición", null],
    ["Tabla de especificaciones: síntesis jueves 10 de diciembre", null],
   ]],
  ],
 },
 m4: {
  minima: [
   ["Apunte de la unidad (Word)", "../../../descargas/matematica-u4-apunte.docx"],
   ["Guía con solucionario (Word)", "../../../descargas/matematica-u4-guia.docx"],
  ],
  profundizacion: [
   ["Material en Classroom (sin enlace público)", [
    ["PPT 5 a 9", null],
    ["PPT de áreas y volumen (19 nov)", null],
    ["Guías de Pitágoras con respuestas (22 oct)", null],
    ["Tabla de especificaciones: síntesis jueves 10 de diciembre", null],
   ]],
  ],
 },
};
