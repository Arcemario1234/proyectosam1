// Atlas de Imagenología — datos de las láminas
// Orden: exactamente el orden en que se entregaron los 4 álbumes (PDFs)

const ALBUMS = [
  { id: "f1", short: "Álbum 1", name: "Fundamentos de Imagenología" },
  { id: "f2", short: "Álbum 2", name: "Trauma Espinal y Ruta Radiológica" },
  { id: "f3", short: "Álbum 3", name: "Cadera, Rodilla y Lesiones Traumáticas" },
  { id: "f4", short: "Álbum 4", name: "Rodilla, Pelvis, Miembro Superior y Mediciones" },
];

const SLIDES = [
  // ---------------- ÁLBUM 1 ----------------
  {
    album: "f1", page: 1, file: "assets/f1_page-1.jpg",
    title: "Conceptos básicos y radiología convencional",
    tag: "Rx convencional",
    desc: "Radiolúcido (deja pasar los rayos, se ve negro) vs. radiopaco (los bloquea, se ve blanco). Escala de las cinco densidades básicas y ejemplo de neumoperitoneo en radiografía de tórax."
  },
  {
    album: "f1", page: 2, file: "assets/f1_page-2.jpg",
    title: "Tomografía Axial Computarizada (TAC)",
    tag: "TAC",
    desc: "La densidad se mide en Unidades Hounsfield (UH), desde el aire (-1000) hasta el metal (+3000), con el agua como punto cero."
  },
  {
    album: "f1", page: 3, file: "assets/f1_page-3.jpg",
    title: "TAC — Densidad y homogeneidad",
    tag: "TAC",
    desc: "Ejemplos de hipodenso, isodenso e hiperdenso en TC de cráneo, y comparación entre una lesión homogénea y una heterogénea en tórax."
  },
  {
    album: "f1", page: 4, file: "assets/f1_page-4.jpg",
    title: "Ultrasonido (USG) — Ecogenicidad",
    tag: "USG",
    desc: "Clasificación por ecogenicidad: anecoico (líquido puro, negro), hiperecoico (blanco: hueso, aire, litos) e hipoecoico (gris oscuro: músculo, nódulos)."
  },
  {
    album: "f1", page: 5, file: "assets/f1_page-5.jpg",
    title: "USG — Artefactos y umbral a la RM",
    tag: "USG",
    desc: "Artefactos clave: sombra acústica posterior (detrás del calcio) y reforzamiento posterior (detrás de líquidos), con introducción a la Resonancia Magnética."
  },
  {
    album: "f1", page: 6, file: "assets/f1_page-6.jpg",
    title: "Resonancia Magnética (RM)",
    tag: "RM",
    desc: "Intensidad de señal: hiperintenso (blanco) e hipointenso (negro). Comportamiento del líquido en las secuencias T1 (oscuro), T2 (brillante) y FLAIR."
  },
  {
    album: "f1", page: 7, file: "assets/f1_page-7.jpg",
    title: "TC vs. RM y Medicina Nuclear",
    tag: "Comparativa",
    desc: "Tabla comparativa de cómo se ve cada estructura cerebral en TC, RM T1, T2 y FLAIR; introducción a la captación de radiofármacos en medicina nuclear."
  },
  {
    album: "f1", page: 8, file: "assets/f1_page-8.jpg",
    title: "Fluoroscopía, contraste y riesgos",
    tag: "Contraste",
    desc: "Estudios dinámicos con contraste (bario, yodo, gadolinio), función renal previa (TFGe) y riesgos: reacciones alérgicas, nefropatía y fibrosis por gadolinio."
  },

  // ---------------- ÁLBUM 2 ----------------
  {
    album: "f2", page: 1, file: "assets/f2_page-1.jpg",
    title: "Trauma espinal — alineación y biomecánica",
    tag: "Columna",
    desc: "Revisión de las líneas vertebral y espinolaminar (regla de oro para descartar luxación). Vectores de fuerza: fractura de Jefferson (C1) y de Hangman (C2)."
  },
  {
    album: "f2", page: 2, file: "assets/f2_page-2.jpg",
    title: "Patrones toracolumbares y protección radiológica",
    tag: "Columna",
    desc: "Diferenciación entre fractura por compresión, en estallido y fractura-luxación tipo Chance. Introducción al servicio de imagenología y protección radiológica."
  },
  {
    album: "f2", page: 3, file: "assets/f2_page-3.jpg",
    title: "Protección radiológica y consentimiento informado",
    tag: "Seguridad",
    desc: "Dosímetro, blindajes según el tipo de radiación (papel, metacrilato, plomo, hormigón) y el consentimiento informado como protección legal y ética."
  },
  {
    album: "f2", page: 4, file: "assets/f2_page-4.jpg",
    title: "Ruta radiológica del aparato locomotor",
    tag: "Aprendizaje",
    desc: "Especialidad de cada método (RM sin radiación para tejidos blandos, TC para fracturas/sangrados, Rx para hueso/pulmón) y las 5 fases hacia la maestría radiológica."
  },
  {
    album: "f2", page: 5, file: "assets/f2_page-5.jpg",
    title: "Criterio diagnóstico y radiometría de hombro",
    tag: "Hombro",
    desc: "La unión de técnica, anatomía y patología para decisiones críticas; espacio acromiohumeral como signo de ruptura del supraespinoso."
  },
  {
    album: "f2", page: 6, file: "assets/f2_page-6.jpg",
    title: "Goniometría y tríada de evaluación laboral",
    tag: "Función",
    desc: "Método del cero neutro para medir rangos articulares y la tríada de evaluación laboral (daño estructural, bloqueo mecánico y déficit funcional: normal, VISI, DISI)."
  },
  {
    album: "f2", page: 7, file: "assets/f2_page-7.jpg",
    title: "Tobillo — ligamentos y clasificación de Weber",
    tag: "Tobillo",
    desc: "Anatomía de la sindesmosis y ligamentos laterales/mediales; clasificación de Weber (A, B, C) según la altura de la fractura de peroné respecto a la articulación."
  },
  {
    album: "f2", page: 8, file: "assets/f2_page-8.jpg",
    title: "Fracturas de calcáneo y complejo de Lisfranc",
    tag: "Pie",
    desc: "Ángulos de Böhler y Gissane para medir el hundimiento del talón, y la articulación de Lisfranc como punto clave de fractura-luxación del mediopié."
  },

  // ---------------- ÁLBUM 3 ----------------
  {
    album: "f3", page: 1, file: "assets/f3_page-1.jpg",
    title: "Cadera y rodilla del adulto",
    tag: "Cadera/Rodilla",
    desc: "Ángulos de Wiberg y Tönnis para diagnosticar displasia de cadera; evaluación del ángulo Q y alineación rotuliana (genu valgo / genu varo)."
  },
  {
    album: "f3", page: 2, file: "assets/f3_page-2.jpg",
    title: "Mediciones de cadera pediátrica",
    tag: "Pediatría",
    desc: "Tríada de Putti, líneas de Shelton/Hugerenes/Perkins y líneas de Köler para monitorear el desarrollo normal de la cadera en el niño."
  },
  {
    album: "f3", page: 3, file: "assets/f3_page-3.jpg",
    title: "Diagnóstico de la displasia de cadera",
    tag: "Pediatría",
    desc: "Aplicación de la tríada de Putti sobre un caso real: cadera normal vs. displasia con índice acetabular mayor a 25°, clave para el diagnóstico precoz."
  },
  {
    album: "f3", page: 4, file: "assets/f3_page-4.jpg",
    title: "Lesiones traumáticas frecuentes",
    tag: "Trauma general",
    desc: "Definición y utilidad clínica de contusión, herida, esguince, luxación y quemadura como lesiones traumáticas de manejo diario."
  },
  {
    album: "f3", page: 5, file: "assets/f3_page-5.jpg",
    title: "Clasificación de heridas y quemaduras",
    tag: "Trauma general",
    desc: "Heridas punzante, cortante, contusa y laceración; regla de los 9 para valorar la superficie quemada y cronología de la equimosis según su color."
  },
  {
    album: "f3", page: 6, file: "assets/f3_page-6.jpg",
    title: "Biomecánica, clasificación AO e informe de pie",
    tag: "Fracturas",
    desc: "Vectores de fuerza (tracción, compresión, flexión, torsión, cortante), sistema universal AO/Müller y ángulo de Meary en radiografía de pie con carga."
  },

  // ---------------- ÁLBUM 4 ----------------
  {
    album: "f4", page: 1, file: "assets/f4_page-1.jpg",
    title: "Fracturas de meseta tibial",
    tag: "Rodilla",
    desc: "Clasificación de Schatzker (I-VI) para fracturas intraarticulares de tibia proximal, y el paradigma multimodal Rx+TC+RM aplicado a Osgood-Schlatter."
  },
  {
    album: "f4", page: 2, file: "assets/f4_page-2.jpg",
    title: "Aparato extensor y cadera proximal",
    tag: "Rodilla/Cadera",
    desc: "Índice de Insall-Salvati para la posición de la rótula (riesgo de luxación) y evaluación del riego vascular de la cabeza femoral (necrosis avascular)."
  },
  {
    album: "f4", page: 3, file: "assets/f4_page-3.jpg",
    title: "Anillo pélvico y decisión quirúrgica",
    tag: "Pelvis",
    desc: "Clasificación de Tile (A, B, C) según la estabilidad del anillo pélvico, y la disyuntiva entre fijar con tornillos o reemplazar con prótesis."
  },
  {
    album: "f4", page: 4, file: "assets/f4_page-4.jpg",
    title: "Codo pediátrico: pistas ocultas",
    tag: "Codo",
    desc: "Uso de signos indirectos, como la almohadilla grasa desplazada, para no pasar por alto fracturas invisibles en niños."
  },
  {
    album: "f4", page: 5, file: "assets/f4_page-5.jpg",
    title: "Muñeca: Colles vs. Smith",
    tag: "Muñeca",
    desc: "Fractura de Colles (caída en extensión, desplazamiento dorsal) vs. de Smith (caída en flexión, desplazamiento volar); fracturas de Monteggia y Galeazzi."
  },
  {
    album: "f4", page: 6, file: "assets/f4_page-6.jpg",
    title: "Semiología ósea — reacciones periósticas",
    tag: "Semiología",
    desc: "Patrones de destrucción ósea y reacción perióstica (sólida, laminar, triángulo de Codman, espiculada) como indicador de agresividad de una lesión."
  },
  {
    album: "f4", page: 7, file: "assets/f4_page-7.jpg",
    title: "Perfiles neoplásicos y medidas craneales",
    tag: "Neoplasias",
    desc: "Características típicas de tumores óseos (osteosarcoma, mieloma) y medidas de la silla turca / ángulo basilar para detectar tumores cerebrales."
  },
  {
    album: "f4", page: 8, file: "assets/f4_page-8.jpg",
    title: "Columna y distancia occipito-atloidea",
    tag: "Columna",
    desc: "Ángulo de Cobb para escoliosis y grados de deslizamiento vertebral; distancia C0-C1 en posición de mirada descendida y ascendida."
  },
  {
    album: "f4", page: 9, file: "assets/f4_page-9.jpg",
    title: "Mediciones del miembro inferior",
    tag: "Rodilla",
    desc: "Biometría profunda de pelvis y rodilla mediante ángulos (ángulo Q en hombre vs. mujer) para detectar fallos mecánicos no visibles a simple vista."
  },
];
