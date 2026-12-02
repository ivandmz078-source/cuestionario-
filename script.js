// IMPORTANTE:
// La dirección del servicio se agregará cuando hagamos la configuración
// de Google Apps Script. Por ahora déjala así.
const GOOGLE_SCRIPT_URL = "PENDIENTE_DE_CONFIGURAR";

const questions = [
  ["¿Cómo describirías mi personalidad?", "Tranquilo y reservado.", "Competitivo y perseverante.", "Extrovertido y bromista."],
  ["¿Qué característica considero más importante en mí?", "Mi inteligencia.", "Mi disciplina.", "Mi sentido del humor."],
  ["¿Qué hago cuando alguien me lleva la contraria?", "Escucho y considero su opinión.", "Defiendo mi postura hasta el final.", "Prefiero evitar la discusión."],
  ["¿Qué me motiva principalmente?", "Demostrar que puedo superar mis propios límites.", "Recibir reconocimiento de los demás.", "Tener una vida sin preocupaciones."],
  ["¿Cómo suelo reaccionar ante un reto difícil?", "Lo evito.", "Lo intento hasta conseguirlo.", "Espero a que alguien me ayude."],
  ["¿Qué valoro más en una persona?", "Su apariencia.", "Su sinceridad.", "Su popularidad."],
  ["¿Cómo soy cuando tengo confianza con alguien?", "Serio y distante.", "Bromista, expresivo y auténtico.", "Tímido y callado."],
  ["¿Qué me molesta más?", "Que me mientan.", "Que me ignoren.", "Que me interrumpan."],
  ["¿Cómo describiría mi mentalidad?", "Mejor que ayer.", "Que todo fluya.", "Vivir sin pensar demasiado."],
  ["¿Qué prefiero?", "Tener muchos conocidos.", "Tener pocas personas de confianza.", "Estar siempre rodeado de gente."],

  ["¿Cuál es mi fruta favorita?", "Mango.", "Plátano.", "Fresa."],
  ["¿Qué estilo de ropa me gusta más?", "Deportivo y colorido.", "Oscuro, limpio y minimalista.", "Formal y elegante."],
  ["¿Qué tipo de fragancias prefiero?", "Frescas, cítricas y acuáticas.", "Dulces, cremosas y con personalidad.", "Fuertes y predominantemente amaderadas."],
  ["¿Cuál es mi película de superhéroes favorita en cuanto a personaje?", "Superman.", "Batman.", "Spider-Man."],
  ["¿Qué superhéroe ocupa el segundo lugar entre mis favoritos?", "Iron Man.", "Thor.", "Capitán América."],
  ["¿Qué tipo de música disfruto más?", "Regional mexicano.", "Música romántica y variada.", "Electrónica exclusivamente."],
  ["¿Qué prefiero para pasar una tarde libre?", "Salir a explorar.", "Quedarme jugando videojuegos.", "Dormir toda la tarde."],
  ["¿Qué bebida elegiría con mayor probabilidad?", "Café.", "Refresco.", "Té."],
  ["¿Qué tipo de clima disfruto más?", "Caluroso.", "Frío.", "Extremadamente húmedo."],
  ["¿Qué tipo de comida evitaría?", "Pescado y atún.", "Carne asada.", "Pasta."],

  ["¿Cuál es uno de mis deportes favoritos actualmente?", "Fútbol.", "Running.", "Natación."],
  ["¿Desde hace cuánto tiempo aproximadamente practico senderismo?", "Un año.", "Tres años.", "Entre siete y ocho años."],
  ["¿Qué tipo de lugares disfruto explorar?", "Centros comerciales.", "Cerros y montañas.", "Playas concurridas."],
  ["¿Cuál es uno de mis objetivos deportivos?", "Convertirme en corredor de trail competitivo.", "Ser futbolista profesional.", "Convertirme en nadador profesional."],
  ["¿Qué distancia he intentado completar corriendo recientemente?", "5 kilómetros.", "10 kilómetros.", "21 kilómetros."],
  ["¿Qué horario prefiero para salir a correr?", "Muy temprano por la mañana.", "Al mediodía.", "Por la noche."],
  ["¿Qué me importa más al correr?", "Terminar sin importar el tiempo.", "Mejorar mis marcas y superar mis límites.", "Conseguir fotografías bonitas."],
  ["¿Qué suelo hacer cuando una actividad se vuelve difícil?", "Abandonarla.", "Buscar la manera de terminarla.", "Esperar a que alguien la termine por mí."],
  ["¿Qué tipo de reloj deportivo me llama más la atención?", "Uno elegante y tradicional.", "Uno con mapas y funciones de aventura.", "Uno sencillo que solamente dé la hora."],
  ["¿Qué representa para mí salir a la montaña?", "Una obligación.", "Una oportunidad de aventura y superación.", "Una actividad para pasar el tiempo."],

  ["¿Qué personaje representa una parte importante de mi inspiración?", "Tony Stark.", "Joker.", "Flash."],
  ["¿Qué persona es uno de mis referentes de disciplina?", "Lionel Messi.", "David Goggins.", "Cristiano Ronaldo."],
  ["¿Qué sueño tecnológico me gustaría cumplir?", "Construir algo al estilo de Iron Man.", "Crear una consola de videojuegos.", "Diseñar un automóvil de carreras."],
  ["¿Qué quiero demostrarme a mí mismo?", "Que puedo conseguir lo que me proponga con esfuerzo.", "Que puedo ser mejor que todos.", "Que no necesito esforzarme."],
  ["¿Qué prefiero construir para mi futuro?", "Una vida llena de lujos sin responsabilidades.", "Una vida estable con proyectos y experiencias.", "Una vida sin objetivos."],
  ["¿Qué actividad me gustaría realizar en el futuro?", "Correr ultramaratones.", "Participar en torneos de videojuegos.", "Competir profesionalmente en fútbol."],
  ["¿Qué tipo de persona quiero llegar a ser?", "Alguien disciplinado, independiente y capaz.", "Alguien famoso.", "Alguien que nunca tenga dificultades."],
  ["¿Qué me gustaría compartir con alguien especial?", "Viajes, aventuras y experiencias.", "Solamente conversaciones por mensajes.", "Una vida sin salir de casa."],
  ["¿Qué considero más importante para alcanzar mis metas?", "La suerte.", "La constancia.", "Los contactos."],
  ["¿Qué frase representa mejor mi mentalidad?", "No hay límites cuando hay disciplina.", "Si no sale a la primera, no es para mí.", "Mejor no intentarlo."],

  ["¿Qué considero fundamental en una relación?", "La sinceridad.", "Los regalos costosos.", "La popularidad."],
  ["¿Cómo suelo demostrar cariño?", "Con detalles, palabras y atención.", "Manteniéndome distante.", "Solamente con regalos."],
  ["¿Qué tipo de comunicación prefiero?", "Indirectas.", "Comunicación clara y sincera.", "Evitar hablar de los problemas."],
  ["¿Qué me gusta hacer cuando alguien me importa?", "Dedicarle tiempo y atención.", "Hacer como si no existiera.", "Esperar siempre a que me busque."],
  ["¿Qué me gustaría encontrar en una pareja?", "Alguien que comparta absolutamente todos mis gustos.", "Alguien sincero que me acompañe y me dé tranquilidad.", "Alguien que solamente me dé regalos."],
  ["¿Qué detalle romántico me parece especial?", "Una carta escrita con sentimientos.", "Un objeto muy costoso.", "Una publicación para conseguir likes."],
  ["¿Qué prefiero cuando tengo un problema emocional?", "Hablarlo con alguien de confianza.", "Guardármelo siempre.", "Fingir que no pasa nada."],
  ["¿Qué me gustaría hacer con mi futura pareja?", "Explorar lugares, viajar y vivir aventuras.", "Nunca salir de casa.", "Evitar hacer planes juntos."],
  ["¿Qué me hace sentir valorado?", "Que me escuchen y estén presentes.", "Que me presuman en redes sociales.", "Que me compren cosas."],
  ["¿Qué significa para mí amar?", "Sentir emoción solamente.", "Elegir, cuidar, respetar y acompañar.", "Tener siempre la razón."],

  ["¿Qué aplicación utilizo para registrar mis carreras?", "Strava.", "Adidas Running.", "Nike Run Club."],
  ["¿Qué dispositivo deportivo compré recientemente?", "Garmin.", "WHOOP.", "Apple Watch."],
  ["¿Qué suelo hacer cuando quiero mejorar físicamente?", "Buscar información y organizar mis entrenamientos.", "Entrenar sin ningún plan.", "Esperar resultados sin hacer nada."],
  ["¿Qué prefiero hacer antes de una actividad exigente?", "Prepararme y descansar.", "Desvelarme.", "Comer cualquier cosa justo antes."],
  ["¿Qué me cuesta mejorar en mi rutina?", "La constancia del sueño.", "Levantarme de una silla.", "Caminar."],
  ["¿Qué tipo de entrenamiento he practicado?", "Calistenia.", "Boxeo profesional.", "Halterofilia olímpica."],
  ["¿Qué me interesa medir de mi rendimiento físico?", "Mi frecuencia cardíaca y mis métricas deportivas.", "Solamente los pasos.", "Solamente las calorías."],
  ["¿Qué hago cuando quiero comprar algo importante?", "Compro lo primero que veo.", "Comparo opciones y características.", "No investigo absolutamente nada."],
  ["¿Qué prefiero recibir como regalo?", "Algo que realmente pueda utilizar.", "Algo caro sin importar qué sea.", "Algo que nunca vaya a utilizar."],
  ["¿Qué me caracteriza cuando tengo un objetivo?", "Me emociono y después lo abandono.", "Me involucro bastante y quiero hacerlo bien.", "No le doy importancia."],

  ["¿Qué sistema operativo he instalado en una máquina virtual?", "Ubuntu.", "Kali Linux.", "Windows XP."],
  ["¿Qué programa utilicé para ejecutar ese sistema operativo?", "VirtualBox.", "Photoshop.", "Blender."],
  ["¿Qué área tecnológica me ha interesado estudiar?", "Programación.", "Diseño de moda.", "Arquitectura."],
  ["¿Qué plataforma utilizo para mis estudios en línea?", "Blackboard.", "Moodle exclusivamente.", "Google Classroom."],
  ["¿Qué me interesa más de la tecnología?", "Aprender cómo funcionan las cosas y experimentar.", "Solamente utilizar redes sociales.", "Evitar aprender cosas nuevas."],
  ["¿Qué tipo de proyectos me llaman la atención?", "Proyectos tecnológicos y de emprendimiento.", "Proyectos exclusivamente artísticos.", "Ninguno."],
  ["¿Qué prefiero al aprender algo nuevo?", "Entender cómo funciona realmente.", "Memorizarlo sin comprenderlo.", "Evitar practicarlo."],
  ["¿Qué hago cuando algo tecnológico no funciona?", "Investigo e intento solucionarlo.", "Lo abandono inmediatamente.", "Espero a que se arregle solo."],
  ["¿Qué tipo de negocio he considerado emprender?", "Una tienda en línea.", "Una cafetería internacional.", "Un gimnasio."],
  ["¿Qué nombre he considerado para un proyecto comercial?", "Nova Market.", "Stark Industries.", "Cabrera Store."],

  ["¿Qué tipo de tenis me llaman más la atención?", "Tenis deportivos con diseño agresivo.", "Zapatos formales.", "Sandalias."],
  ["¿Qué marca de tenis de running he considerado comprar recientemente?", "Puma.", "Joma.", "Reebok."],
  ["¿Qué modelo de tenis decidí comprar?", "Joma R1000.", "Joma R3000.", "Adidas Duramo."],
  ["¿Qué color predomina en mi estilo de vestir?", "Rosa.", "Negro y tonos oscuros.", "Amarillo."],
  ["¿Qué accesorio deportivo compré recientemente para entrenar?", "Chaleco.", "Casco.", "Guantes de boxeo."],
  ["¿Qué tipo de fragancia me gusta especialmente?", "Una con coco cremoso y frescura.", "Una con canela muy intensa.", "Una con olor exclusivamente a limón."],
  ["¿Cuál de estas fragancias se encuentra entre mis favoritas?", "JPG Le Beau EDT.", "Sauvage Elixir.", "Tobacco Vanille."],
  ["¿Qué personaje ficticio representa mi lado más estratégico?", "Batman.", "Hulk.", "Aquaman."],
  ["¿Qué prefiero en una fotografía editada?", "Cambios naturales y realistas.", "Filtros exagerados.", "Piel completamente artificial."],
  ["¿Qué tipo de apariencia busco en mi estilo personal?", "Llamativa y llena de accesorios.", "Oscura, limpia y discreta.", "Colorida y extravagante."],

  ["¿Qué prefiero hacer cuando tengo una meta deportiva?", "Compartirla y trabajar para conseguirla.", "Hablar de ella sin intentarlo.", "Esperar a que alguien me impulse."],
  ["¿Qué me sucede cuando comienzo algo que me apasiona?", "Me interesa conocer todos los detalles.", "Pierdo el interés rápidamente.", "Prefiero no investigar."],
  ["¿Qué tipo de experiencias disfruto más?", "Las que me sacan de mi zona de confort.", "Las que siempre son iguales.", "Las que no requieren esfuerzo."],
  ["¿Qué hago cuando cometo un error?", "Intento reconocerlo y aprender.", "Culpo a los demás.", "Finjo que no ocurrió."],
  ["¿Qué me importa más al competir?", "Superarme a mí mismo.", "Que los demás pierdan.", "Participar sin importar nada."],
  ["¿Qué me puede motivar a terminar algo difícil?", "Haberme comprometido con alguien.", "Evitar que me vean.", "No tener nada más que hacer."],
  ["¿Qué prefiero cuando alguien me da un consejo?", "Que siempre me dé la razón.", "Que sea sincero aunque me haga ver mis errores.", "Que evite decirme lo que piensa."],
  ["¿Qué me cuesta más aceptar?", "Que alguien tenga razón cuando yo estoy equivocado.", "Que alguien me felicite.", "Que alguien me haga un favor."],
  ["¿Qué prefiero recordar de una experiencia?", "Lo que aprendí y cómo me hizo sentir.", "Cuánto dinero gasté.", "Cuántas fotografías tomé."],
  ["¿Qué significa para mí la disciplina?", "Hacer las cosas solamente cuando tengo ganas.", "Cumplir incluso cuando no tengo motivación.", "Evitar los retos."],

  ["¿Cuál es mi superhéroe favorito?", "Iron Man.", "Batman.", "Superman."],
  ["¿Cuál es mi segundo superhéroe favorito?", "Iron Man.", "Spider-Man.", "Flash."],
  ["¿Cuál es mi tercer superhéroe favorito?", "Thor.", "Superman.", "Capitán América."],
  ["¿Qué objetivo de peso había considerado alcanzar durante mi etapa de entrenamiento?", "68 kg.", "75 kg.", "90 kg."],
  ["¿Qué distancia medía aproximadamente mi pie cuando estaba buscando tenis nuevos?", "24 cm.", "26 cm.", "28 cm."],
  ["¿Qué quería que tuviera indispensablemente mi futuro reloj de aventura?", "Mapas topográficos.", "Cámara fotográfica.", "Pantalla táctil exclusivamente."],
  ["¿Qué es algo que me gustaría hacer junto a mi papá?", "Vivir aventuras y explorar montañas.", "Jugar videojuegos todos los días.", "Ir exclusivamente de compras."],
  ["¿Qué tipo de persona me gustaría que me acompañara en mis aventuras?", "Alguien que se anime a experimentar cosas nuevas.", "Alguien que nunca quiera salir.", "Alguien que solamente me observe."],
  ["¿Qué considero más importante: ser mejor que ayer o ser mejor que los demás?", "Ser mejor que ayer.", "Ser mejor que los demás.", "Ninguna de las dos."],
  ["¿Cuál sería una de las frases que mejor representa mi filosofía de vida?", "El límite está en lo que te atreves a intentar.", "Prefiero no arriesgarme.", "La vida es demasiado corta para tener objetivos."]
];

const categories = [
  "Personalidad y forma de ser",
  "Gustos y preferencias",
  "Deporte y aventuras",
  "Metas y sueños",
  "Amor y relaciones",
  "Hábitos y vida cotidiana",
  "Tecnología y estudios",
  "Gustos personales y detalles",
  "Experiencias y forma de pensar",
  "Preguntas difíciles"
];

let participant = "";
let currentQuestion = 0;
let answers = new Array(100).fill(null);

const $ = id => document.getElementById(id);

$("startButton").addEventListener("click", startQuiz);
$("previousButton").addEventListener("click", previousQuestion);
$("nextButton").addEventListener("click", nextQuestion);
$("finishButton").addEventListener("click", finishQuiz);

function startQuiz() {
  participant = $("participantName").value.trim();

  if (participant.length < 2) {
    alert("Escribe tu nombre para comenzar.");
    return;
  }

  if (localStorage.getItem("retoNavidenoCompletado")) {
    alert("Este navegador ya registró una participación.");
    return;
  }

  $("welcome").classList.add("hidden");
  $("quiz").classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQuestion];
  const number = currentQuestion + 1;

  $("category").textContent = categories[Math.floor(currentQuestion / 10)];
  $("counter").textContent = `Pregunta ${number} de 100`;
  $("questionText").textContent = `${number}. ${q[0]}`;
  $("progressBar").style.width = `${number}%`;
  $("selectionWarning").textContent = "";

  const optionsContainer = $("options");
  optionsContainer.replaceChildren();

  for (let i = 1; i <= 3; i++) {
    const letter = ["A", "B", "C"][i - 1];
    const label = document.createElement("label");
    label.className = "option" + (answers[currentQuestion] === letter ? " selected" : "");

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = letter;
    radio.checked = answers[currentQuestion] === letter;

    radio.addEventListener("change", () => {
      answers[currentQuestion] = letter;
      renderQuestion();
    });

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = letter + ")";

    const textSpan = document.createElement("span");
    textSpan.textContent = q[i];

    label.append(radio, letterSpan, textSpan);
    optionsContainer.appendChild(label);
  }

  $("previousButton").disabled = currentQuestion === 0;

  const last = currentQuestion === 99;
  $("nextButton").classList.toggle("hidden", last);
  $("finishButton").classList.toggle("hidden", !last);
}

function nextQuestion() {
  if (!answers[currentQuestion]) {
    $("selectionWarning").textContent = "Selecciona una opción para continuar.";
    return;
  }

  if (currentQuestion < 99) {
    currentQuestion++;
    renderQuestion();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function finishQuiz() {
  if (!answers[currentQuestion]) {
    $("selectionWarning").textContent = "Selecciona una opción antes de finalizar.";
    return;
  }

  const unanswered = answers.findIndex(answer => answer === null);

  if (unanswered !== -1) {
    currentQuestion = unanswered;
    renderQuestion();
    $("selectionWarning").textContent = "Todavía tienes preguntas sin contestar.";
    return;
  }

  if (GOOGLE_SCRIPT_URL === "PENDIENTE_DE_CONFIGURAR") {
    alert("La conexión para guardar resultados todavía no está configurada. No cierres esta página.");
    return;
  }

  $("finishButton").disabled = true;
  $("finishButton").textContent = "Enviando...";

  sendResults();
}

function sendResults() {
  const callbackName = "quizCallback_" + Date.now();

  const params = new URLSearchParams({
    action: "submit",
    name: participant,
    answers: answers.join(""),
    callback: callbackName
  });

  const script = document.createElement("script");

  window[callbackName] = function(response) {
    delete window[callbackName];
    script.remove();

    if (response && response.ok) {
      localStorage.setItem("retoNavidenoCompletado", "true");
      $("quiz").classList.add("hidden");
      $("finished").classList.remove("hidden");
      $("finishedMessage").textContent =
        "Tu participación quedó registrada correctamente. Gracias por completar las 100 preguntas.";
    } else {
      $("finishButton").disabled = false;
      $("finishButton").textContent = "Finalizar";
      alert(response?.message || "No se pudo guardar tu participación. Intenta nuevamente.");
    }
  };

  script.onerror = function() {
    delete window[callbackName];
    script.remove();
    $("finishButton").disabled = false;
    $("finishButton").textContent = "Finalizar";
    alert("No se pudo conectar con el servicio. Revisa tu conexión e inténtalo otra vez.");
  };

  script.src = GOOGLE_SCRIPT_URL + "?" + params.toString();
  document.body.appendChild(script);
}
