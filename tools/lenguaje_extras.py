# Contenido propio del rediseño (glosarios, laboratorios, esquemas, referencias) por unidad.
# Los ejemplos de los laboratorios están inventados para practicar; no provienen de Classroom.

GLOSSARY = {
 "l3": [
  ("Texto argumentativo", "Texto que defiende una postura (tesis) con razones para convencer a quien lee.", "Una columna de opinión sobre los celulares en los recreos."),
  ("Tema polémico", "Asunto que genera opiniones opuestas y divide a las personas; no tiene una solución única.", "¿Deben prohibirse los celulares en los recreos?"),
  ("Tesis", "La postura que defiende quien escribe. Se formula como una afirmación.", "«Los recreos sin celular mejoran la convivencia.»"),
  ("Argumento", "Razón que apoya la tesis, mejor si va con un dato o un ejemplo.", "«Sin pantallas, los estudiantes conversan más en el patio.»"),
  ("Introducción", "Parte que presenta el tema y explica por qué es polémico; suele enunciar la tesis.", "Presenta el tema y las posturas enfrentadas."),
  ("Desarrollo", "Parte donde se despliega la tesis con sus argumentos y respaldos.", "Tesis + argumento 1 + argumento 2."),
  ("Conclusión", "Cierre que reafirma la tesis con otras palabras y resume los argumentos; parte con un conector conclusivo.", "«En síntesis, los recreos sin celular benefician a todos.»"),
  ("Información explícita", "Lo que el texto dice de forma directa; se puede encontrar tal cual.", "La cifra o el nombre que aparece escrito en el texto."),
  ("Hecho", "Información que se puede comprobar.", "«El colegio prohíbe los celulares desde marzo.»"),
  ("Opinión", "Juicio o valoración personal; no se comprueba como un hecho.", "«Es la mejor medida del año.»"),
  ("Causa y consecuencia", "La causa explica por qué ocurre algo; la consecuencia es lo que resulta.", "«Como no hay pantallas (causa), conversamos más (consecuencia).»"),
  ("Conector causal", "Introduce una causa: porque, ya que, dado que, puesto que, debido a que.", "«Llegó tarde porque perdió el bus.»"),
  ("Conector ordinal", "Ordena las ideas: en primer lugar, en segundo lugar, además, finalmente.", "«En primer lugar, …; en segundo lugar, …»"),
  ("Conector conclusivo", "Cierra o concluye: en conclusión, en síntesis, por lo tanto, por consiguiente, así pues, en definitiva.", "«Por lo tanto, conviene mantener la medida.»"),
  ("Relato policial", "Narración centrada en la investigación de un misterio, normalmente un crimen.", "Un detective sigue pistas para descubrir al culpable."),
  ("Pista", "Dato observable que ayuda a resolver el misterio.", "Barro en la ventana."),
 ],
 "l4": [
  ("Género dramático", "Texto escrito para ser representado; la historia avanza por el diálogo y la acción de los personajes.", "Una obra de teatro."),
  ("Comedia", "Obra dramática de tono humorístico que busca hacer reír y suele resolver el conflicto de forma favorable.", "Una familia que intenta preparar una cena perfecta y todo sale mal."),
  ("Acotación", "Indicación del autor sobre escenografía, vestuario, gestos, sonidos o luces.", "«(Suena el timbre.)»"),
  ("Virtualidad teatral", "Característica del texto dramático de estar escrito para ser representado.", "Las acotaciones y el diálogo ya contienen lo necesario para montarlo."),
  ("Estructura externa", "División visible de la obra: acto, cuadro y escena.", "Acto 1, cuadro 2, escena 3."),
  ("Acto", "División mayor de la obra; suele marcarse con la caída del telón.", "Primer acto."),
  ("Cuadro", "Parte de un acto que cambia cuando cambia la escenografía.", "Pasar de la cocina al comedor."),
  ("Escena", "Unidad menor; cambia con la entrada o la salida de personajes.", "Llega un invitado y empieza otra escena."),
  ("Estructura interna", "Etapas del conflicto: presentación, desarrollo, clímax y desenlace.", "Se presenta el problema, crece, estalla y se resuelve."),
  ("Conflicto dramático", "Enfrentamiento entre lo que quiere el protagonista y lo que se le opone; mueve la historia.", "Quiere impresionar al jefe, pero no sabe cocinar."),
  ("Fuerza protagonista", "Personaje o grupo que busca lograr un objetivo.", "Don Julio, que quiere un ascenso."),
  ("Fuerza antagonista", "Lo que se opone al objetivo del protagonista; puede ser un personaje o una circunstancia.", "Su torpeza en la cocina y la llegada de los invitados."),
  ("Presentación", "Etapa en que se conocen los personajes, el lugar y la situación.", "Se muestra la cocina y la cena que se prepara."),
  ("Desarrollo", "Etapa en que el conflicto se complica.", "Los inconvenientes se encadenan."),
  ("Clímax", "Punto de máxima tensión del conflicto.", "Los invitados llegan y no hay cena."),
  ("Desenlace", "Etapa en que el conflicto se resuelve.", "Se aclara el enredo."),
  ("Recursos cómicos", "Técnicas para provocar risa: exageración, malentendido, enredo, personaje tipo, situación absurda, humor físico.", "Un pollo de juguete servido como plato francés."),
 ],
}

LABS = {
 "l3": {
  "partes": {
   "id": "partes", "type": "clasificador", "title": "Clasificador: ¿qué parte del texto es?",
   "intro": "Lee cada oración y elige qué función cumple dentro de un texto argumentativo. Los ejemplos están inventados para practicar.",
   "options": [
    {"id": "tema", "label": "Tema polémico", "def": "Un tema polémico plantea un asunto con opiniones opuestas, pero no toma postura."},
    {"id": "tesis", "label": "Tesis", "def": "La tesis es la postura que defiende el autor, escrita como afirmación."},
    {"id": "argumento", "label": "Argumento", "def": "Un argumento es una razón (con dato o ejemplo) que apoya la tesis."},
    {"id": "conclusion", "label": "Conclusión", "def": "La conclusión cierra el texto: parte con un conector conclusivo y reafirma la tesis."},
   ],
   "items": [
    {"text": "¿Deben los colegios prohibir los celulares en los recreos? Hay familias a favor y otras en contra.", "answer": "tema", "why": "Plantea un asunto con opiniones opuestas y no defiende ninguna postura."},
    {"text": "Los recreos sin celular mejoran la convivencia escolar.", "answer": "tesis", "why": "Es la postura que defiende el autor y está escrita como afirmación."},
    {"text": "Según una encuesta del curso, 28 de 40 estudiantes conversan más en el patio desde que rige la medida.", "answer": "argumento", "why": "Es una razón con un dato que apoya la tesis."},
    {"text": "En conclusión, retirar los celulares de los recreos beneficia a todo el colegio.", "answer": "conclusion", "why": "Empieza con un conector conclusivo y reafirma la tesis con otras palabras."},
    {"text": "Sin pantallas, los estudiantes vuelven a jugar y a hablar cara a cara.", "answer": "argumento", "why": "Da una razón que explica por qué la tesis es válida."},
    {"text": "El uso de redes sociales en la adolescencia divide a madres, padres y docentes.", "answer": "tema", "why": "Presenta un asunto sobre el que hay posturas contrarias, sin defender una."},
   ],
  },
  "constructor": {
   "id": "constructor", "type": "constructor", "title": "Constructor de texto argumentativo",
   "intro": "Completa cada parte siguiendo la pauta de la profesora. Al final puedes copiar el texto armado y pegarlo donde lo vayas a escribir.",
   "fields": [
    {"id": "tema", "label": "Tema polémico", "kind": "text", "hint": "Por ejemplo: uniforme escolar obligatorio, celulares en clases, tareas para la casa."},
    {"id": "titulo", "label": "Título (contiene tu tesis, como afirmación)", "kind": "text"},
    {"id": "intro", "label": "Introducción: presenta el tema y explica por qué es polémico", "kind": "area", "hint": "Información objetiva, opiniones opuestas, impacto y división."},
    {"id": "tesis", "label": "Tesis (tu postura, como afirmación)", "kind": "text"},
    {"id": "arg1", "label": "Argumento 1", "kind": "area", "hint": "Una razón con un dato o ejemplo."},
    {"id": "arg2", "label": "Argumento 2", "kind": "area"},
    {"id": "conector", "label": "Conector conclusivo", "kind": "select", "options": ["En conclusión", "En síntesis", "Por lo tanto", "Por consiguiente", "Así pues", "En definitiva"]},
    {"id": "conclusion", "label": "Conclusión: tu tesis con otras palabras y un resumen de los argumentos", "kind": "area"},
   ],
  },
 },
 "l4": {
  "recursos": {
   "id": "recursos", "type": "clasificador", "title": "Clasificador: ¿qué recurso cómico es?",
   "intro": "Lee cada situación y elige el recurso cómico que predomina. Las situaciones están inventadas para practicar.",
   "options": [
    {"id": "exageracion", "label": "Exageración", "def": "La exageración agranda un rasgo, una emoción o una situación más allá de lo real."},
    {"id": "malentendido", "label": "Malentendido", "def": "En el malentendido (o equívoco) un personaje entiende una cosa por otra, y de ahí nace la risa."},
    {"id": "absurda", "label": "Situación absurda", "def": "La situación absurda presenta algo ilógico y lo trata como si fuera normal."},
    {"id": "fisico", "label": "Humor físico", "def": "El humor físico hace reír con caídas, golpes, gestos o movimientos del cuerpo."},
    {"id": "tipo", "label": "Personaje tipo", "def": "El personaje tipo se define por un rasgo fijo y repetido, casi como una caricatura."},
   ],
   "items": [
    {"text": "Don Julio jura que la sopa «quema como el sol del desierto», pero apenas está tibia.", "answer": "exageracion", "why": "Agranda la temperatura mucho más allá de lo real."},
    {"text": "Marta le pide «la llave» del agua y su papá le trae la llave de la casa.", "answer": "malentendido", "why": "Una misma palabra se entiende con dos sentidos distintos."},
    {"text": "Marta sirve «pollo a la naranja» y en la fuente hay una naranja con un pollo de juguete.", "answer": "absurda", "why": "Presenta como plato real algo ilógico y lo trata como normal."},
    {"text": "Don Julio resbala con una cáscara y cae sentado sobre la torta.", "answer": "fisico", "why": "La risa viene de una caída y del movimiento del cuerpo."},
    {"text": "Doña Gloria, la vecina, critica todo con la misma frase: «En mi tiempo esto no pasaba».", "answer": "tipo", "why": "Se define por un rasgo fijo que repite cada vez que aparece."},
    {"text": "El invitado pide un café cortado y don Julio, tomándolo al pie de la letra, corta el café con unas tijeras.", "answer": "malentendido", "why": "Don Julio entiende «cortado» en sentido literal, no como un tipo de café."},
   ],
  },
 },
}

REFS = {
 "l3": {
  "minima": [
   ("lenguaje.com · Texto argumentativo", "https://lenguaje.com/texto-argumentativo/"),
   ("Cuestionario «Texto Argumentativo - 8º Básico» (40 preguntas, Gemini)", "https://share.gemini.google/pcd7tj0rw1SN"),
   ("Apunte de la unidad (Word)", "../../../descargas/lenguaje-u3-apunte.docx"),
   ("Guía con solucionario (Word)", "../../../descargas/lenguaje-u3-guia.docx"),
  ],
  "profundizacion": [
   ("Videos", [("Reportaje de la ejercitación del 3 de diciembre (YouTube)", "https://youtu.be/Tlc6m5NwKS4")]),
   ("Material en Classroom (sin enlace público)", [("Tabla de especificaciones 8° S2, publicada el 1 de diciembre", None), ("Ejercitación «Texto argumentativo» del 3 de diciembre: mapa conceptual, columna de CIPER sobre el Mundial 2026 y reportaje", None), ("Presentación «Creación de un texto argumentativo» del 29 de septiembre", None)]),
  ],
 },
 "l4": {
  "minima": [
   ("Apunte de la unidad (Word)", "../../../descargas/lenguaje-u4-apunte.docx"),
   ("Guía con solucionario (Word)", "../../../descargas/lenguaje-u4-guia.docx"),
  ],
  "profundizacion": [
   ("Material en Classroom (sin enlace público)", [("Tabla de especificaciones 8° S2, publicada el 1 de diciembre", None)]),
   ("Nota", [("A 4 de diciembre de 2026 no había una obra de comedia publicada en Classroom; los fragmentos de práctica son originales.", None)]),
  ],
 },
}

VIDEOS = {"l3": [{"lesson": 3, "id": "Tlc6m5NwKS4", "title": "Reportaje de la ejercitación del 3 de diciembre", "caption": "Reportaje de la ejercitación en Classroom: míralo y escribe un texto argumentativo breve con la pauta de esta unidad."}]}

SVG_SKEL = '''<svg viewBox="0 0 640 330" role="img" aria-labelledby="sk-t sk-d" xmlns="http://www.w3.org/2000/svg">
<title id="sk-t">Esqueleto de un texto argumentativo</title><desc id="sk-d">Cuatro bloques apilados: título con la tesis, introducción, desarrollo con tesis y dos argumentos, y conclusión con conector.</desc>
<rect class="svg-box" x="20" y="10" width="600" height="46" rx="10"/><text class="svg-text" x="40" y="38">Título</text><text class="svg-sub" x="130" y="38">contiene la tesis, como afirmación</text>
<rect class="svg-box" x="20" y="68" width="600" height="62" rx="10"/><text class="svg-text" x="40" y="94">Introducción</text><text class="svg-sub" x="40" y="116">presenta el tema y explica por qué es polémico</text>
<rect class="svg-box hl" x="20" y="142" width="600" height="86" rx="10"/><text class="svg-text" x="40" y="168">Desarrollo</text><text class="svg-sub" x="40" y="190">tesis (afirmación) + argumento 1 + argumento 2</text><text class="svg-sub" x="40" y="212">cada argumento con un dato o ejemplo</text>
<rect class="svg-box" x="20" y="240" width="600" height="76" rx="10"/><text class="svg-text" x="40" y="266">Conclusión</text><text class="svg-sub" x="40" y="288">conector conclusivo + tesis con otras palabras</text><text class="svg-sub" x="40" y="306">+ resumen de los argumentos</text>
</svg>'''
SVG_EXT = '''<svg viewBox="0 0 640 250" role="img" aria-labelledby="ex-t ex-d" xmlns="http://www.w3.org/2000/svg">
<title id="ex-t">Estructura externa de una obra</title><desc id="ex-d">Tres rectángulos anidados: el acto contiene cuadros y el cuadro contiene escenas.</desc>
<rect class="svg-box" x="10" y="10" width="620" height="230" rx="14"/><text class="svg-text" x="30" y="36">Acto</text><text class="svg-sub" x="80" y="36">división mayor (cae el telón)</text>
<rect class="svg-box" x="36" y="56" width="568" height="168" rx="12"/><text class="svg-text" x="56" y="82">Cuadro</text><text class="svg-sub" x="124" y="82">cambia la escenografía</text>
<rect class="svg-box hl" x="62" y="102" width="516" height="104" rx="10"/><text class="svg-text" x="82" y="128">Escena</text><text class="svg-sub" x="146" y="128">entran o salen personajes</text><text class="svg-sub" x="82" y="156">unidad menor de la obra</text>
</svg>'''
SVG_CURVA = '''<svg viewBox="0 0 640 250" role="img" aria-labelledby="cv-t cv-d" xmlns="http://www.w3.org/2000/svg">
<title id="cv-t">Curva del conflicto dramático</title><desc id="cv-d">La tensión parte baja en la presentación, sube en el desarrollo, alcanza el máximo en el clímax y baja en el desenlace.</desc>
<line class="svg-line" x1="30" y1="215" x2="620" y2="215" style="stroke-width:1.5;opacity:.5"/>
<polyline class="svg-line" points="50,190 210,150 340,95 440,38 590,170"/>
<circle class="svg-dot" cx="50" cy="190" r="6"/><circle class="svg-dot" cx="210" cy="150" r="6"/><circle class="svg-dot" cx="440" cy="38" r="6"/><circle class="svg-dot" cx="590" cy="170" r="6"/>
<text class="svg-text" x="50" y="238" text-anchor="middle">Presentación</text><text class="svg-text" x="210" y="238" text-anchor="middle">Desarrollo</text>
<text class="svg-text" x="440" y="238" text-anchor="middle">Clímax</text><text class="svg-text" x="590" y="238" text-anchor="middle">Desenlace</text>
<text class="svg-sub" x="20" y="30">tensión</text>
</svg>'''
FIGURES = {
 "l3": [{"lesson": 3, "svg": SVG_SKEL, "caption": "Esqueleto de un texto argumentativo: el desarrollo es donde viven la tesis y los argumentos."}],
 "l4": [{"lesson": 2, "svg": SVG_EXT, "caption": "Estructura externa: el acto contiene cuadros y el cuadro contiene escenas."},
        {"lesson": 2, "svg": SVG_CURVA, "caption": "Estructura interna: cómo cambia la tensión del conflicto."}],
}
