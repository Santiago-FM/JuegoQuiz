/**
 * QuizzLecturial & Modo Lector Komii - Versión Oficial V6
 * Motor de Juego, Navegación de Vistas, Animación de Ruleta y Generador de Tarjetas
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. BASE DE DATOS OFICIAL DE LOS 7 ARQUETIPOS DE PASAPÁGINA (V6)
  // =========================================================================
  const ARCHETYPES = {
    "Explorador": {
      id: "Explorador",
      mascotName: "Nubo",
      title: "EL EXPLORADOR",
      mascotImg: "assets/mascotas/1-nubo.png",
      quote: "«Siempre hay una historia por descubrir.»",
      badge: "CURIOSO Y DESCUBRIDOR",
      categoryBadge: "Explorador",
      rarity: "Rango Raro ★★★",
      color: "#ff9f43",
      borderColor: "#d67825",
      orderText: "Arquetipo 01 / 07",
      shortDesc: "Tu relación con los libros no se rige por modas ni obligaciones. Lees guiado por la curiosidad pura: saltas entre géneros, descubres joyas antes de que se vuelvan virales y vives cada lectura como una auténtica expedición.",
      superpowers: [
        {
          icon: "radar",
          title: "Olfato para Joyitas Ocultas",
          desc: "Encuentras obras maestras independientes y nuevos autores antes de que se vuelvan virales."
        },
        {
          icon: "explore",
          title: "Espíritu Aventurero",
          desc: "Te atreves con géneros desconocidos y formatos experimentales sin miedo a lo nuevo."
        },
        {
          icon: "psychology",
          title: "Memoria Sensorial de Atmósferas",
          desc: "Recuerdas vívidamente sensaciones, tonos y texturas narrativas más allá de la trama formal."
        }
      ],
      tip: "Como <strong>Explorador</strong>, tu curiosidad es tu superpoder. Leer tandas cortas de 15 minutos en pausas diarias te permite terminar 2 libros o cómics cada mes sin fatiga mental.",
      stats: { curiosidad: 98, diversidad: 95, pasion: 88 }
    },
    "Maratonista": {
      id: "Maratonista",
      mascotName: "Rulo",
      title: "EL MARATONISTA",
      mascotImg: "assets/mascotas/2-rulo.png",
      quote: "«Un capítulo más y termino.»",
      badge: "INCANSABLE Y APASIONADO",
      categoryBadge: "Maratonista",
      rarity: "Rango Épico ★★★★",
      color: "#e0533c",
      borderColor: "#b91c1c",
      orderText: "Arquetipo 02 / 07",
      shortDesc: "Cuando una historia te atrapa, el tiempo y las horas de sueño se desvanecen. Devoras capítulos completos de una sentada impulsado por una insaciable energía y ritmo de lectura.",
      superpowers: [
        {
          icon: "bolt",
          title: "Hiperconcentración Nocturna",
          desc: "Tu resistencia y ritmo lector alcanzan su cúspide cuando el resto del mundo ya está dormido."
        },
        {
          icon: "speed",
          title: "Racha Imparable de Lectura",
          desc: "Terminas sagas completas en cuestión de días mientras mantienes frescos todos los arcos."
        },
        {
          icon: "local_fire_department",
          title: "Fervor por los Cliffhangers",
          desc: "Cada final de capítulo es una inyección de adrenalina que te impulsa a pasar de página."
        }
      ],
      tip: "Como <strong>Maratonista</strong>, tu energía es arrolladora. Programa pequeñas pausas visuales entre tomos para mantener tu vista fresca y disfrutar aún más tus maratones.",
      stats: { curiosidad: 88, diversidad: 82, pasion: 99 }
    },
    "Coleccionista": {
      id: "Coleccionista",
      mascotName: "Tabi",
      title: "EL COLECCIONISTA",
      mascotImg: "assets/mascotas/3-tabi.png",
      quote: "«Cada historia merece un lugar.»",
      badge: "ORGANIZADO Y METÓDICO",
      categoryBadge: "Coleccionista",
      rarity: "Rango Legendario ★★★★★",
      color: "#006492",
      borderColor: "#004a6d",
      orderText: "Arquetipo 03 / 07",
      shortDesc: "Tu biblioteca personal es un santuario de orden y devoción. Cuidas cada historia, mantienes tus pendientes bien ordenados y valoras regresar a tus obras de confort preferidas.",
      superpowers: [
        {
          icon: "inventory_2",
          title: "Gestión de Biblioteca Magistral",
          desc: "Tus listas de guardados, leídos y pendientes están perfectamente categorizadas y etiquetadas."
        },
        {
          icon: "bookmark",
          title: "Poder de Relectura Sublime",
          desc: "Vuelves a tus obras de confort para redescubrir matices ocultos que antes pasaron desapercibidos."
        },
        {
          icon: "collections_bookmark",
          title: "Aprecio por la Edición",
          desc: "Cuidas la preservación de cada archivo, portada o tomo con el cariño de un auténtico archivero."
        }
      ],
      tip: "Como <strong>Coleccionista</strong>, tu orden te da paz mental. Usa listas por estados de ánimo para elegir rápidamente tu próxima aventura sin sobrepensar.",
      stats: { curiosidad: 85, diversidad: 89, pasion: 94 }
    },
    "Visual": {
      id: "Visual",
      mascotName: "Piko",
      title: "EL VISUAL",
      mascotImg: "assets/mascotas/4-piko.png",
      quote: "«Cada página es una obra.»",
      badge: "ARTÍSTICO Y DETALLISTA",
      categoryBadge: "Visual",
      rarity: "Rango Especial ★★★★",
      color: "#53bcff",
      borderColor: "#0083ca",
      orderText: "Arquetipo 04 / 07",
      shortDesc: "Para ti, el arte, la maquetación y la narrativa visual son tan vitales como el guion. Una portada hermosa o viñetas expresivas son tu puerta de entrada preferida a cualquier universo.",
      superpowers: [
        {
          icon: "palette",
          title: "Ojo Cinematográfico",
          desc: "Captas la composición, el color y el trazo artístico con una sensibilidad estética superior."
        },
        {
          icon: "photo_library",
          title: "Conexión Visual Inmediata",
          desc: "Una sola ilustración potente te comunica la atmósfera completa de una obra antes de leer una sola palabra."
        },
        {
          icon: "brush",
          title: "Paladar Gráfico Refinado",
          desc: "Aprecias desde la tinta clásica en blanco y negro del manga hasta el deslumbrante full-color del webtoon."
        }
      ],
      tip: "Como <strong>Lector Visual</strong>, la estética visual enriquece tu experiencia. Dedica unos segundos a contemplar las viñetas dobles o portadillas antes de avanzar.",
      stats: { curiosidad: 92, diversidad: 94, pasion: 86 }
    },
    "Emocional": {
      id: "Emocional",
      mascotName: "Mimo",
      title: "EL EMOCIONAL",
      mascotImg: "assets/mascotas/5-mimo.png",
      quote: "«Hay historias que se quedan contigo.»",
      badge: "EMPÁTICO Y DE CORAZÓN",
      categoryBadge: "Emocional",
      rarity: "Rango Dorado ★★★★",
      color: "#d45d79",
      borderColor: "#a6204c",
      orderText: "Arquetipo 05 / 07",
      shortDesc: "No lees historias para pasar el rato: las vives en tu propia piel. Te encariñas con los personajes, celebras sus triunfos y guardas sus emociones grabadas en tu memoria por siempre.",
      superpowers: [
        {
          icon: "favorite",
          title: "Empatía Trascendente",
          desc: "Sientes los dilemas y emociones de los protagonistas con una intensidad profundamente humana."
        },
        {
          icon: "psychology_alt",
          title: "Detector de Vínculos Auténticos",
          desc: "Identificas al instante dinámicas de amistad, amor y superación bien escritas y genuinas."
        },
        {
          icon: "auto_awesome",
          title: "Impacto Vital Duradero",
          desc: "Las historias cambian tu perspectiva del mundo y te inspiran en tu vida cotidiana."
        }
      ],
      tip: "Como <strong>Lector Emocional</strong>, tu corazón le da vida a los personajes. Cuando termines una lectura intensa, date un momento para asimilar sus emociones antes de la siguiente.",
      stats: { curiosidad: 86, diversidad: 85, pasion: 99 }
    },
    "Analítico": {
      id: "Analítico",
      mascotName: "Lupi",
      title: "EL ANALÍTICO",
      mascotImg: "assets/mascotas/6-lupi.png",
      quote: "«Siempre hay algo más detrás de la historia.»",
      badge: "ANALÍTICO E INVESTIGADOR",
      categoryBadge: "Analítico",
      rarity: "Rango Arcano ★★★★★",
      color: "#684b8c",
      borderColor: "#4a2c6d",
      orderText: "Arquetipo 06 / 07",
      shortDesc: "Para ti cada obra es un enigma fascinante. Buscas patrones ocultos, analizas el worldbuilding y contrastas teorías, pistas y explicaciones con entusiasmo deductivo.",
      superpowers: [
        {
          icon: "search",
          title: "Visión Deductiva Afilada",
          desc: "Conectas sutiles presagios en el capítulo inicial con el giro épico del clímax mucho antes que los demás."
        },
        {
          icon: "schema",
          title: "Apreciación del Lore Profundo",
          desc: "Te fascinan los sistemas de magia detallados, líneas temporales complejas y mapas bien diseñados."
        },
        {
          icon: "forum",
          title: "Maestría en Teorías y Discusión",
          desc: "Disfrutas el intercambio de ideas y el análisis de trasfondos narrativos con otros apasionados."
        }
      ],
      tip: "Como <strong>Lector Analítico</strong>, tu agudeza mental desentraña cualquier misterio. Mantén tus notas y conjeturas a mano para comprobar tus aciertos al final.",
      stats: { curiosidad: 99, diversidad: 87, pasion: 91 }
    },
    "Todoterreno": {
      id: "Todoterreno",
      mascotName: "Boki",
      title: "EL TODOTERRENO",
      mascotImg: "assets/mascotas/7-boki.png",
      quote: "«Leo lo que me apetece, cuando me apetece.»",
      badge: "VERSÁTIL Y ESPONTÁNEO",
      categoryBadge: "Todoterreno",
      rarity: "Rango Estelar ★★★★★",
      color: "#d97706",
      borderColor: "#92400e",
      orderText: "Arquetipo 07 / 07",
      shortDesc: "Tu relación con la lectura es pura espontaneidad y libertad. Sin etiquetas rígidas ni compromisos pesados: lees por el deleite genuino según tu estado de ánimo de cada día.",
      superpowers: [
        {
          icon: "tune",
          title: "Espíritu Libre y Flexible",
          desc: "Hoy puedes disfrutar un drama histórico, mañana comedia ligera y pasado ciencia ficción pura."
        },
        {
          icon: "filter_vintage",
          title: "Placer sin Culpas",
          desc: "Lees a tu ritmo exacto, libre de presiones o metas ajenas, disfrutando cada párrafo por gusto propio."
        },
        {
          icon: "all_inclusive",
          title: "Polivalencia Universal",
          desc: "Encuentras encanto y valor en cualquier formato: cómics, manga, novelas o ensayos."
        }
      ],
      tip: "Como <strong>Lector Todoterreno</strong>, tu libertad es tu mayor don. Sigue tu intuición sin forzarte a terminar obras que no conecten con tu energía del momento.",
      stats: { curiosidad: 94, diversidad: 98, pasion: 90 }
    }
  };

  // =========================================================================
  // 2. LAS 7 PREGUNTAS ORIGINALES DE PASAPÁGINA
  // =========================================================================
  const QUIZ_QUESTIONS = [
    {
      question: "Encuentras una historia que te llama la atención. ¿Qué haces primero?",
      subtitle: "Cada lector tiene su propio impulso inicial al descubrir un nuevo título.",
      bubble: "“¡Una gran aventura empieza con una simple curiosidad!”",
      companion: "Explorador",
      options: [
        { text: "Investigo quién la creó y qué otras obras tiene.", type: "Analítico" },
        { text: "Empiezo a leer inmediatamente.", type: "Emocional" },
        { text: "Observo el arte, las portadas y las ilustraciones.", type: "Visual" },
        { text: "Busco opiniones y teorías sobre la historia.", type: "Explorador" }
      ]
    },
    {
      question: "Es una tarde libre y tienes ganas de leer. ¿Qué situación te representa más?",
      subtitle: "El momento perfecto para sumergirte entre páginas.",
      bubble: "“¡Las mejores tardes son las que pasas leyendo sin prisa!”",
      companion: "Maratonista",
      options: [
        { text: "Tengo una historia esperando para continuar.", type: "Maratonista" },
        { text: "Quiero descubrir algo nuevo.", type: "Explorador" },
        { text: "Vuelvo a una historia que ya conozco.", type: "Coleccionista" },
        { text: "Elijo entre varias según mi estado de ánimo.", type: "Todoterreno" }
      ]
    },
    {
      question: "¿Qué suele pasar cuando una historia te atrapa?",
      subtitle: "Esa sensación mágica cuando el mundo exterior desaparece.",
      bubble: "“¡La inmersión total es la mejor parte de una historia!”",
      companion: "Coleccionista",
      options: [
        { text: "Leo capítulo tras capítulo.", type: "Maratonista" },
        { text: "Me encariño con los personajes.", type: "Emocional" },
        { text: "Busco pistas y detalles ocultos.", type: "Analítico" },
        { text: "Me fijo mucho en las ilustraciones y las páginas.", type: "Visual" }
      ]
    },
    {
      question: "Tienes varias historias empezadas. ¿Cómo las manejas?",
      subtitle: "Cada lector tiene su propia forma de gestionar sus lecturas.",
      bubble: "“¡Organízate como quieras! No hay una sola forma de disfrutar.”",
      companion: "Visual",
      options: [
        { text: "Intento terminar una antes de comenzar otra.", type: "Maratonista" },
        { text: "Las alterno según mis ganas.", type: "Todoterreno" },
        { text: "Las guardo y organizo para continuar después.", type: "Coleccionista" },
        { text: "Me distraigo descubriendo nuevas historias.", type: "Explorador" }
      ]
    },
    {
      question: "¿Qué es lo que más te molesta cuando estás leyendo?",
      subtitle: "Aquello que interrumpe tu comodidad y disfrute.",
      bubble: "“¡Nada debería interponerse entre tú y una buena lectura!”",
      companion: "Emocional",
      options: [
        { text: "No poder visualizar cómodamente las imágenes o el texto.", type: "Visual" },
        { text: "Encontrar detalles de la historia que no encajan.", type: "Analítico" },
        { text: "Perder dónde me quedé y no poder retomar fácilmente.", type: "Coleccionista" },
        { text: "Encontrar personajes sin profundidad.", type: "Emocional" }
      ]
    },
    {
      question: "Cuando terminas una historia que te encantó, ¿qué haces?",
      subtitle: "La sensación especial tras cerrar la última página.",
      bubble: "“¡El final de un viaje siempre deja una huella especial!”",
      companion: "Analítico",
      options: [
        { text: "Busco otra historia parecida.", type: "Explorador" },
        { text: "Me quedo pensando en los personajes y sus emociones.", type: "Emocional" },
        { text: "Investigo explicaciones, teorías y detalles.", type: "Analítico" },
        { text: "Paso a otra historia según lo que me apetezca.", type: "Todoterreno" }
      ]
    },
    {
      question: "Si mañana tuvieras tiempo libre para leer, ¿qué elegirías?",
      subtitle: "Tu plan ideal para disfrutar al máximo de la lectura.",
      bubble: "“¡Última pregunta! Estamos a punto de conocer tu personaje.”",
      companion: "Todoterreno",
      options: [
        { text: "Una historia larga para disfrutar durante horas.", type: "Maratonista" },
        { text: "Una historia que quiera conservar y retomar.", type: "Coleccionista" },
        { text: "Una obra con un arte que me llame la atención.", type: "Visual" },
        { text: "Lo que me apetezca, sin limitarme.", type: "Todoterreno" }
      ]
    }
  ];

  // Lista para la animación de Ruleta en Pantalla 3
  const ROULETTE_MASCOTS = [
    { name: "Explorador", img: "assets/mascotas/1-nubo.png", label: "¿Será Explorador...?" },
    { name: "Maratonista", img: "assets/mascotas/2-rulo.png", label: "¿Será Maratonista...?" },
    { name: "Coleccionista", img: "assets/mascotas/3-tabi.png", label: "¿Será Coleccionista...?" },
    { name: "Visual", img: "assets/mascotas/4-piko.png", label: "¿Será Visual...?" },
    { name: "Emocional", img: "assets/mascotas/5-mimo.png", label: "¿Será Emocional...?" },
    { name: "Analítico", img: "assets/mascotas/6-lupi.png", label: "¿Será Analítico...?" },
    { name: "Todoterreno", img: "assets/mascotas/7-boki.png", label: "¿Será Todoterreno...?" }
  ];

  // =========================================================================
  // 3. ESTADO GLOBAL
  // =========================================================================
  let currentViewId = 'view-home';
  let currentQuestion = 0;
  let userAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);
  let finalPrimary = "Explorador";
  let finalSecondary = "Maratonista";
  let finalScores = {};
  let readerCustomName = "Lector Oficial";

  // Vistas
  const views = {
    home: document.getElementById('view-home'),
    quiz: document.getElementById('view-quiz'),
    discovering: document.getElementById('view-discovering'),
    result: document.getElementById('view-result'),
    share: document.getElementById('view-share')
  };

  // Toast flotante
  const toast = document.getElementById('app-toast');
  const toastText = document.getElementById('toast-text');

  function showToast(message, duration = 3000) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // =========================================================================
  // 4. NAVEGACIÓN ENTRE PANTALLAS
  // =========================================================================
  function showView(viewId) {
    Object.values(views).forEach(v => {
      if (v) {
        v.classList.remove('active');
        v.style.display = 'none';
      }
    });

    const target = views[viewId] || document.getElementById(viewId);
    if (target) {
      target.style.display = 'block';
      setTimeout(() => target.classList.add('active'), 20);
      currentViewId = viewId;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // 5. CONTROLADORES PANTALLA 1: INICIO (V6)
  // =========================================================================
  const btnStartQuizHero = document.getElementById('btn-start-test');
  const btnStartQuizNav = document.getElementById('btn-start-quiz-nav');

  function startQuiz() {
    userAnswers.fill(null);
    currentQuestion = 0;
    renderQuestion(0);
    showView('view-quiz');
  }

  if (btnStartQuizHero) {
    btnStartQuizHero.addEventListener('click', (e) => {
      e.preventDefault();
      startQuiz();
    });
  }

  if (btnStartQuizNav) {
    btnStartQuizNav.addEventListener('click', (e) => {
      e.preventDefault();
      startQuiz();
    });
  }

  // Enlaces de navegación a inicio en toda la app
  document.querySelectorAll('[data-action="go-home"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showView('view-home');
    });
  });

  // Requisito del usuario: enlaces o botones de Komii NO llevan a ninguna parte externa
  document.querySelectorAll('[data-action="komii-download"], [data-action="komii-info"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('🚀 Próximamente disponible en Google Play Store.');
    });
  });

  // =========================================================================
  // 6. CONTROLADORES PANTALLA 2: CUESTIONARIO (7 PREGUNTAS)
  // =========================================================================
  const questionNumberLabel = document.getElementById('v6-question-number');
  const questionPercentageLabel = document.getElementById('v6-question-percentage');
  const questionProgressBar = document.getElementById('v6-progress-bar');
  const questionTitle = document.getElementById('v6-question-title');
  const questionSubtitle = document.getElementById('v6-question-subtitle');
  const optionsGroup = document.getElementById('v6-options-group');
  const btnPrev = document.getElementById('v6-btn-prev');
  const btnNext = document.getElementById('v6-btn-next');
  const nextBtnText = document.getElementById('v6-next-btn-text');
  const companionImg = document.getElementById('v6-companion-img');
  const companionBubble = document.getElementById('v6-companion-bubble');
  const companionTitle = document.getElementById('v6-companion-title');
  const companionBadge = document.getElementById('v6-companion-badge');
  const btnPauseExit = document.getElementById('v6-btn-pause-exit');

  if (btnPauseExit) {
    btnPauseExit.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('¿Deseas pausar el cuestionario y regresar al inicio?')) {
        showView('view-home');
      }
    });
  }

  function renderQuestion(index) {
    const q = QUIZ_QUESTIONS[index];
    if (!q) return;

    // Título y Subtítulo
    if (questionTitle) questionTitle.textContent = q.question;
    if (questionSubtitle) questionSubtitle.textContent = q.subtitle;

    // Mascota compañera
    const archKey = q.companion;
    const archData = ARCHETYPES[archKey] || ARCHETYPES["Explorador"];

    if (companionImg) companionImg.src = archData.mascotImg;
    if (companionBubble) companionBubble.textContent = q.bubble;
    if (companionTitle) companionTitle.textContent = archData.title;
    if (companionBadge) companionBadge.textContent = archData.badge;

    // Progreso
    const pct = Math.round(((index + 1) / QUIZ_QUESTIONS.length) * 100);
    if (questionNumberLabel) questionNumberLabel.textContent = `PREGUNTA ${index + 1} DE ${QUIZ_QUESTIONS.length}`;
    if (questionPercentageLabel) questionPercentageLabel.textContent = `${pct}% completado`;
    if (questionProgressBar) questionProgressBar.style.width = `${pct}%`;

    // Botón anterior
    if (btnPrev) btnPrev.disabled = index === 0;

    // Botón siguiente / ver resultado
    if (index === QUIZ_QUESTIONS.length - 1) {
      if (nextBtnText) nextBtnText.textContent = "VER RESULTADO";
    } else {
      if (nextBtnText) nextBtnText.textContent = "SIGUIENTE PREGUNTA";
    }

    // Opciones A, B, C, D
    const letters = ['A', 'B', 'C', 'D'];
    if (optionsGroup) {
      optionsGroup.innerHTML = '';

      q.options.forEach((opt, optIndex) => {
        const isSelected = userAnswers[index] === optIndex;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.key = letters[optIndex];
        btn.dataset.index = optIndex;

        const baseClasses = "quiz-opt-btn group w-full text-left p-2.5 sm:p-3 rounded-xl border-2 transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer active:translate-y-0.5";
        const stateClasses = isSelected
          ? " bg-[#fff7ed] border-[#ff9f43] ring-2 ring-[#ff9f43]/20 shadow-md"
          : " bg-white border-surface-variant/60 hover:border-primary-container hover:bg-orange-50/30 shadow-sm";

        btn.className = baseClasses + stateClasses;

        const badgeClasses = isSelected
          ? " bg-[#ff9f43] text-white border-b-2 border-[#d67825]"
          : " bg-surface-container-low border-b-2 border-surface-dim text-on-surface-variant group-hover:bg-[#ffdcc2] group-hover:text-primary";

        const checkClasses = isSelected
          ? " bg-[#ff9f43] border-[#ff9f43] text-white"
          : " border-surface-variant/80 text-transparent group-hover:border-primary-container";

        btn.innerHTML = `
          <div class="flex items-center gap-3">
            <span class="opt-badge flex items-center justify-center w-8 h-8 rounded-lg font-black text-sm shadow-sm transition-colors ${badgeClasses}">
              ${letters[optIndex]}
            </span>
            <span class="text-xs sm:text-sm md:text-base font-bold text-on-surface leading-snug">
              ${opt.text}
            </span>
          </div>
          <div class="opt-check w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${checkClasses}">
            <span class="material-symbols-outlined text-[15px] font-bold">check</span>
          </div>
        `;

        btn.addEventListener('click', () => selectOption(optIndex));
        optionsGroup.appendChild(btn);
      });
    }

    if (btnNext) btnNext.disabled = userAnswers[index] === null;
  }

  function selectOption(optIndex) {
    userAnswers[currentQuestion] = optIndex;
    renderQuestion(currentQuestion);
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion(currentQuestion);
      }
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (userAnswers[currentQuestion] === null) return;

      if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
        currentQuestion++;
        renderQuestion(currentQuestion);
      } else {
        startDiscoveryPhase();
      }
    });
  }

  // Atajos de teclado (1-4 y A-D)
  window.addEventListener('keydown', (e) => {
    if (currentViewId !== 'view-quiz') return;

    const key = e.key.toUpperCase();
    let selectedIdx = -1;
    if (key === '1' || key === 'A') selectedIdx = 0;
    if (key === '2' || key === 'B') selectedIdx = 1;
    if (key === '3' || key === 'C') selectedIdx = 2;
    if (key === '4' || key === 'D') selectedIdx = 3;

    if (selectedIdx !== -1) {
      selectOption(selectedIdx);
    } else if (e.key === 'Enter' && btnNext && !btnNext.disabled) {
      btnNext.click();
    }
  });

  // =========================================================================
  // 7. PANTALLA 3: DESCUBRIMIENTO CON ANIMACIÓN DE RULETA DE MASCOTAS
  //    (Las mascotas aparecen y desaparecen alternando "¿cuál será?")
  // =========================================================================
  function startDiscoveryPhase() {
    showView('view-discovering');

    // Inicializar puntuaciones con los 7 arquetipos oficiales
    finalScores = {
      "Explorador": 0,
      "Maratonista": 0,
      "Coleccionista": 0,
      "Visual": 0,
      "Emocional": 0,
      "Analítico": 0,
      "Todoterreno": 0
    };

    // Cada respuesta suma 1 punto exacto a su arquetipo
    userAnswers.forEach((ansIndex, qIndex) => {
      if (ansIndex !== null) {
        const selectedType = QUIZ_QUESTIONS[qIndex].options[ansIndex].type;
        if (finalScores[selectedType] !== undefined) {
          finalScores[selectedType]++;
        }
      }
    });

    const sorted = Object.entries(finalScores).sort((a, b) => b[1] - a[1]);
    finalPrimary = sorted[0][0];
    finalSecondary = sorted[1][0];

    const winnerArch = ARCHETYPES[finalPrimary];

    // Elementos animados de la vista de descubrimiento
    const discPet1 = document.getElementById('v6-disc-pet-1');
    const discProgressBar = document.getElementById('v6-disc-progress-fill');
    const discPercentageLabel = document.getElementById('v6-disc-percentage-label');
    const discPhaseLabel = document.getElementById('v6-disc-phase-label');
    const discCyclingName = document.getElementById('v6-disc-cycling-name');

    let rouletteIndex = 0;
    let progress = 10;
    let spinSpeed = 120; // Milisegundos entre cambios
    let totalTicks = 0;
    const maxTicks = 22; // ~3 segundos de animación

    function tickRoulette() {
      totalTicks++;

      // Alternar mascota con efecto fade-out / fade-in
      if (discPet1) {
        discPet1.classList.remove('roulette-fade-in');
        discPet1.classList.add('roulette-fade-out');

        setTimeout(() => {
          const item = ROULETTE_MASCOTS[rouletteIndex % ROULETTE_MASCOTS.length];
          discPet1.src = item.img;
          if (discCyclingName) {
            discCyclingName.textContent = item.label;
          }

          discPet1.classList.remove('roulette-fade-out');
          discPet1.classList.add('roulette-fade-in');
          rouletteIndex++;
        }, 60);
      }

      // Incrementar barra de progreso
      progress = Math.min(100, Math.round((totalTicks / maxTicks) * 100));
      if (discProgressBar) discProgressBar.style.width = `${progress}%`;
      if (discPercentageLabel) discPercentageLabel.textContent = `${progress}%`;

      if (progress < 40) {
        if (discPhaseLabel) discPhaseLabel.textContent = "Examinando tus 7 respuestas...";
      } else if (progress < 80) {
        if (discPhaseLabel) discPhaseLabel.textContent = "Conectando con tu arquetipo oficial...";
      } else {
        if (discPhaseLabel) discPhaseLabel.textContent = "¡Compañero lector encontrado!";
      }

      // Frenado progresivo al final
      if (totalTicks > maxTicks - 6) {
        spinSpeed += 70;
      }

      if (totalTicks < maxTicks) {
        setTimeout(tickRoulette, spinSpeed);
      } else {
        // Revelación final del ganador
        setTimeout(() => {
          if (discPet1) {
            discPet1.src = winnerArch.mascotImg;
            discPet1.classList.remove('roulette-fade-out');
            discPet1.classList.add('roulette-fade-in', 'anim-winner-pop');
          }
          if (discCyclingName) {
            discCyclingName.textContent = `¡Tu Arquetipo: ${winnerArch.title}!`;
            discCyclingName.className = "px-5 py-1.5 rounded-full bg-primary-container text-white font-black text-sm tracking-wide shadow-md";
          }
          if (discPercentageLabel) discPercentageLabel.textContent = "100%";
          if (discProgressBar) discProgressBar.style.width = "100%";

          setTimeout(() => {
            showOfficialResult();
          }, 800);
        }, 200);
      }
    }

    tickRoulette();
  }

  // =========================================================================
  // 8. PANTALLA 4: RESULTADO OFICIAL (V6)
  // =========================================================================
  function showOfficialResult() {
    const arch = ARCHETYPES[finalPrimary];

    // Inyectar datos en Pantalla 4 V6
    const resTitle = document.getElementById('v6-res-title');
    const resMascotImg = document.getElementById('v6-res-mascot-img');
    const resQuote = document.getElementById('v6-res-quote');
    const resDesc = document.getElementById('v6-res-desc');
    const resOrder = document.getElementById('v6-res-order');
    const resPowersContainer = document.getElementById('v6-res-powers-container');

    if (resTitle) resTitle.textContent = arch.title;
    if (resMascotImg) resMascotImg.src = arch.mascotImg;
    if (resQuote) resQuote.textContent = arch.quote;
    if (resDesc) resDesc.textContent = arch.shortDesc;
    if (resOrder) resOrder.textContent = arch.orderText;

    // 3 Superpoderes en V6
    if (resPowersContainer) {
      resPowersContainer.innerHTML = arch.superpowers.map(p => `
        <div class="bg-surface-container-low rounded-xl p-space-md flex items-center justify-between gap-space-md shadow-[0_2px_0_#dde4e6]">
          <div class="flex items-center gap-space-md min-w-0">
            <div class="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center flex-shrink-0 text-primary">
              <span class="material-symbols-outlined text-[22px]" style="font-variation-settings: 'FILL' 1;">${p.icon}</span>
            </div>
            <div class="flex flex-col min-w-0">
              <span class="font-label-lg text-label-lg text-on-surface font-bold">${p.title}</span>
              <span class="font-body-sm text-body-sm text-on-surface-variant">${p.desc}</span>
            </div>
          </div>
          <div class="w-7 h-7 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0 text-on-primary-container shadow-[0_2px_0_#6d3a00]">
            <span class="material-symbols-outlined text-[16px] font-bold">check</span>
          </div>
        </div>
      `).join('');
    }

    showView('view-result');
    triggerConfetti();
  }

  // Botón exclusivo de Pantalla 4: Ver Tarjeta Oficial
  const btnRestartP4 = document.getElementById('v6-res-restart-test');
  const btnGoToShareP4 = document.getElementById('v6-res-go-to-share');

  if (btnGoToShareP4) {
    btnGoToShareP4.addEventListener('click', (e) => {
      e.preventDefault();
      prepareShareView();
      showView('view-share');
    });
  }

  if (btnRestartP4) {
    btnRestartP4.addEventListener('click', (e) => {
      e.preventDefault();
      startQuiz();
    });
  }

  // =========================================================================
  // 9. PANTALLA 5: COMPARTIR Y KOMII APP (V6) CON PERSONALIZACIÓN DE NOMBRE
  // =========================================================================
  const readerNameInput = document.getElementById('v6-reader-name-input');
  const btnApplyName = document.getElementById('v6-btn-apply-name');
  const shareReaderName = document.getElementById('v6-share-reader-name');

  function updateReaderName(name) {
    const clean = (name || '').trim();
    readerCustomName = clean ? clean : "Lector Oficial";
    if (shareReaderName) shareReaderName.textContent = readerCustomName;
  }

  if (readerNameInput) {
    readerNameInput.addEventListener('input', (e) => {
      updateReaderName(e.target.value);
    });

    readerNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        updateReaderName(readerNameInput.value);
        showToast(`✓ Tarjeta personalizada: ${readerCustomName}`);
      }
    });
  }

  if (btnApplyName) {
    btnApplyName.addEventListener('click', () => {
      if (readerNameInput) {
        updateReaderName(readerNameInput.value);
        showToast(`✓ Tarjeta personalizada: ${readerCustomName}`);
      }
    });
  }

  function prepareShareView() {
    const arch = ARCHETYPES[finalPrimary];

    const shareCardTitle = document.getElementById('v6-share-card-title');
    const shareCardQuote = document.getElementById('v6-share-card-quote');
    const shareCardImg = document.getElementById('v6-share-card-img');
    const shareRarity = document.getElementById('v6-share-rarity');
    const shareTip = document.getElementById('v6-share-tip');

    if (shareCardTitle) shareCardTitle.textContent = `SOY ${arch.id.toUpperCase()}`;
    if (shareCardQuote) shareCardQuote.textContent = arch.quote;
    if (shareCardImg) shareCardImg.src = arch.mascotImg;
    if (shareRarity) shareRarity.textContent = arch.rarity;
    if (shareTip) shareTip.innerHTML = arch.tip;

    if (shareReaderName) {
      shareReaderName.textContent = readerCustomName;
    }
    if (readerNameInput && !readerNameInput.value) {
      readerNameInput.value = readerCustomName !== "Lector Oficial" ? readerCustomName : "";
    }

    // Actualizar barras de atributos
    const barCuriosity = document.getElementById('v6-share-bar-curiosity');
    const barDiversity = document.getElementById('v6-share-bar-diversity');
    const barPassion = document.getElementById('v6-share-bar-passion');

    const pctCuriosity = document.getElementById('v6-share-pct-curiosity');
    const pctDiversity = document.getElementById('v6-share-pct-diversity');
    const pctPassion = document.getElementById('v6-share-pct-passion');

    if (barCuriosity) barCuriosity.style.width = `${arch.stats.curiosidad}%`;
    if (barDiversity) barDiversity.style.width = `${arch.stats.diversidad}%`;
    if (barPassion) barPassion.style.width = `${arch.stats.pasion}%`;

    if (pctCuriosity) pctCuriosity.textContent = `${arch.stats.curiosidad}%`;
    if (pctDiversity) pctDiversity.textContent = `${arch.stats.diversidad}%`;
    if (pctPassion) pctPassion.textContent = `${arch.stats.pasion}%`;
  }

  const btnDownloadP5 = document.getElementById('v6-share-btn-download');
  if (btnDownloadP5) {
    btnDownloadP5.addEventListener('click', () => {
      generateAndDownloadCanvasCard();
    });
  }

  // =========================================================================
  // 10. GENERADOR DE TARJETA EN ALTA RESOLUCIÓN (.PNG) CON NOMBRE PERSONALIZADO
  // =========================================================================
  function generateAndDownloadCanvasCard() {
    const arch = ARCHETYPES[finalPrimary];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = 1080;
    canvas.height = 1440;

    // Fondo Suave V6
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1440);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(0.6, '#F4FAFD');
    bgGrad.addColorStop(1, '#E8EFF1');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1440);

    // Marco exterior con relieve
    ctx.strokeStyle = '#DDE4E6';
    ctx.lineWidth = 12;
    ctx.strokeRect(36, 36, 1080 - 72, 1440 - 72);

    // Cabecera Oficial V6
    ctx.fillStyle = '#8F4E00';
    ctx.font = 'bold 24px "Nunito Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RESULTADO OFICIAL • QUIZZLECTURIAL 2026', 540, 95);

    // Subcabecera con Nombre Personalizado
    ctx.fillStyle = '#006492';
    ctx.font = 'bold 22px "Nunito Sans", sans-serif';
    ctx.fillText(`TARJETA OFICIAL DE: ${readerCustomName.toUpperCase()}`, 540, 130);

    // Avatar Circular Central
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 100, 146, 0.12)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.arc(540, 420, 230, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = '#CAE6FF';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Cargar imagen de mascota
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = arch.mascotImg;
    img.onload = () => {
      ctx.drawImage(img, 365, 245, 350, 350);

      // Badge Nivel 7
      ctx.fillStyle = '#CAE6FF';
      ctx.beginPath();
      ctx.roundRect(400, 680, 280, 46, 23);
      ctx.fill();
      ctx.fillStyle = '#004B6F';
      ctx.font = 'bold 20px "Nunito Sans", sans-serif';
      ctx.fillText(arch.badge, 540, 711);

      // Título del Arquetipo
      ctx.fillStyle = '#161D1F';
      ctx.font = '900 60px "Nunito Sans", sans-serif';
      ctx.fillText(arch.title, 540, 795);

      // Frase Célebre
      ctx.fillStyle = '#544437';
      ctx.font = 'italic 26px "Nunito Sans", sans-serif';
      ctx.fillText(arch.quote, 540, 842);

      // Superpoderes en Tarjeta
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.05)';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.roundRect(140, 895, 800, 290, 24);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#DDE4E6';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#161D1F';
      ctx.font = 'bold 26px "Nunito Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Tus 3 Superpoderes de Lectura:', 180, 945);

      ctx.font = '500 22px "Nunito Sans", sans-serif';
      ctx.fillStyle = '#544437';
      arch.superpowers.forEach((p, idx) => {
        ctx.fillText(`★  ${p.title}: ${p.desc}`, 180, 995 + idx * 52);
      });

      // Pie de Tarjeta
      ctx.textAlign = 'center';
      ctx.fillStyle = '#006492';
      ctx.font = 'bold 22px "Nunito Sans", sans-serif';
      ctx.fillText(`${arch.rarity}  •  Edición Oficial 2026`, 540, 1260);

      ctx.fillStyle = '#877365';
      ctx.font = '18px "Nunito Sans", sans-serif';
      ctx.fillText('QuizzLecturial • Modo Lector Komii', 540, 1370);

      // Descarga
      const link = document.createElement('a');
      const safeName = readerCustomName.replace(/[^a-zA-Z0-9_-]/g, '_');
      link.download = `Tarjeta_Lector_${safeName}_${arch.id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('✓ Tarjeta descargada exitosamente');
    };
  }

  // =========================================================================
  // 11. CONFETI CELEBRATORIO
  // =========================================================================
  function triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#ff9f43', '#006492', '#53bcff', '#cae6ff', '#e0533c', '#d45d79', '#684b8c', '#d97706'];

    for (let i = 0; i < 90; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        w: Math.random() * 10 + 6,
        h: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 3 + 2,
        vx: Math.random() * 2 - 1,
        rot: Math.random() * 360,
        drot: Math.random() * 4 - 2
      });
    }

    let animationFrame;
    const startTime = Date.now();

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const elapsed = Date.now() - startTime;

      pieces.forEach(p => {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.drot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (elapsed < 3200) {
        animationFrame = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    }

    render();
  }

});
