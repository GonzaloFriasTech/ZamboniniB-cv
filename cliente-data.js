// ============================================================
//  cliente-data.js — Bruno Zambonini
//  Único archivo que cambia por cliente en la plantilla
//  Interactive Vitae — interactivevitae.netlify.app
// ============================================================

window.CLIENT_DATA = {

  // ----------------------------------------------------------
  // PERSONAL
  // ----------------------------------------------------------
  personal: {
    name: "Bruno Zambonini",
    title: {
      es: "Estudiante de Ingeniería Industrial",
      en: "Industrial Engineering Student"
    },
    bio: {
      es: "Estudiante avanzado de Ingeniería Industrial con experiencia en el sector energético dentro de YPF. Me desempeño en el área de Supply Chain, participando en la gestión contractual, análisis de costos y mejora de procesos. Tengo una fuerte capacidad analítica y orientación a resultados. Me interesa desarrollarme en entornos industriales, explorando áreas como operaciones, producción y mejora continua.",
      en: "Advanced Industrial Engineering student with experience in the energy sector at YPF. I work in Supply Chain, participating in contract management, cost analysis, and process improvement. I have strong analytical skills and a results-driven mindset. I am eager to grow in industrial environments, exploring areas such as operations, production, and continuous improvement."
    },
    email: "bz.zambonini@gmail.com",
    phone: "+54 11 6254-8270",
    linkedin: "www.linkedin.com/in/bruno-zambonini",
    location: {
      es: "Buenos Aires",
      en: "Buenos Aires"
    }
  },

  // ----------------------------------------------------------
  // EXPERIENCE
  // ----------------------------------------------------------
  experience: [
    {
      company: "YPF",
      location: "Buenos Aires",
      role: {
        es: "Pasantía en Supply Chain – Administración Contractual",
        en: "Supply Chain Internship – Contract Management"
      },
      period: {
        es: "May 2025 — Actualidad",
        en: "May 2025 — Present"
      },
      current: true,
      description: {
        es: "Soporte a equipos de Compras y Contrataciones en gestión de contratos. Ajuste de tarifas y análisis de condiciones contractuales. Cálculo de provisiones contables y estimación de impactos retroactivos. Análisis de escenarios ante variaciones macroeconómicas. Participación en iniciativas de mejora continua y optimización de procesos.",
        en: "Support to Procurement and Contracting teams in contract management. Tariff adjustments and analysis of contractual conditions. Calculation of accounting provisions and estimation of retroactive impacts. Scenario analysis in response to macroeconomic variations. Participation in continuous improvement and process optimization initiatives."
      },
      tags: ["Supply Chain", "Gestión Contractual", "Análisis de Costos", "Mejora Continua"]
    }
  ],

  // ----------------------------------------------------------
  // EDUCATION
  // ----------------------------------------------------------
  education: [
    {
      institution: "Universidad de Buenos Aires (UBA)",
      location: "Buenos Aires",
      degree: {
        es: "Ingeniería Industrial",
        en: "Industrial Engineering"
      },
      period: {
        es: "2019 — Actualidad",
        en: "2019 — Present"
      },
      description: {
        es: "Carrera de grado con foco en procesos, operaciones, supply chain, gestión de proyectos y análisis cuantitativo.",
        en: "Undergraduate degree focused on processes, operations, supply chain, project management, and quantitative analysis."
      },
      achievements: {
        es: "En curso",
        en: "In progress"
      }
    },
    {
      institution: "Colegio Hans Christian Andersen",
      degree: {
        es: "Bachiller",
        en: "High School Diploma"
      },
      period: "2013 — 2018",
      description: {
        es: "Formación secundaria completa.",
        en: "Complete secondary education."
      },
      achievements: {
        es: "",
        en: ""
      }
    }
  ],

  // ----------------------------------------------------------
  // SKILLS
  // ----------------------------------------------------------
  skills: {
    tools: [
      { es: 'Excel (Avanzado)',        en: 'Excel (Advanced)' },
      { es: 'SAP MM',                  en: 'SAP MM' },
      { es: 'Power BI (Intermedio)',   en: 'Power BI (Intermediate)' },
      { es: 'Python',                  en: 'Python' },
      { es: 'R Studio',               en: 'R Studio' },
      { es: 'Smartcost',              en: 'Smartcost' }
    ],
    professional: [
      { es: 'Gestión contractual',  en: 'Contract management' },
      { es: 'Análisis de costos',   en: 'Cost analysis' },
      { es: 'Supply Chain',         en: 'Supply Chain' },
      { es: 'Mejora continua',      en: 'Continuous improvement' },
      { es: 'Análisis de datos',    en: 'Data analysis' }
    ],
    languages: [
      {
        language:   { es: 'Español', en: 'Spanish' },
        level:      { es: 'Nativo',  en: 'Native' },
        levelShort: { es: 'nativo',  en: 'native' }
      },
      {
        language:   { es: 'Inglés',   en: 'English' },
        level:      { es: 'Avanzado (FCE, CAE, IGCSE)', en: 'Advanced (FCE, CAE, IGCSE)' },
        levelShort: { es: 'avanzado', en: 'advanced' }
      }
    ],
    soft: [
      { name: { es: 'Capacidad analítica',      en: 'Analytical thinking' } },
      { name: { es: 'Orientación a resultados', en: 'Results-driven mindset' } },
      { name: { es: 'Organización',             en: 'Organization' } },
      { name: { es: 'Mejora continua',          en: 'Continuous improvement' } }
    ]
  },

  // ----------------------------------------------------------
  // REFERENCES
  // Estructura: { name, role: {es,en}, company, relation: {es,en},
  //               photo, linkedin, quote: {es,en} }
  // ----------------------------------------------------------
  referencesVisible: false,

  // ----------------------------------------------------------
  // ABOUT ME (interests / personal)
  // ----------------------------------------------------------
  aboutMe: {},

  references: [
    {
      name: "",
      role: { es: "", en: "" },
      company: "",
      relation: { es: "", en: "" },
      photo: "assets/ref1.jpg",
      linkedin: "https://linkedin.com",
      quote: {
        es: "",
        en: ""
      }
    },
    {
      name: "",
      role: { es: "", en: "" },
      company: "",
      relation: { es: "", en: "" },
      photo: "assets/ref2.jpg",
      linkedin: "https://linkedin.com",
      quote: {
        es: "",
        en: ""
      }
    },
    {
      name: "",
      role: { es: "", en: "" },
      company: "",
      relation: { es: "", en: "" },
      photo: "assets/ref3.jpg",
      linkedin: "https://linkedin.com",
      quote: {
        es: "",
        en: ""
      }
    }
  ],

  // ----------------------------------------------------------
  // CHATBOT SYSTEM PROMPT
  // ----------------------------------------------------------
  chatbot: {
    faq: [
      {
        q: { es: "¿Cuál es la experiencia de Bruno?", en: "What's Bruno's background?" },
        a: { es: "Bruno es estudiante avanzado de Ingeniería Industrial en la UBA. Actualmente hace una pasantía en YPF dentro del área de Supply Chain – Administración Contractual (desde mayo 2025), donde trabaja en gestión de contratos, análisis de costos, cálculo de provisiones contables y mejora de procesos en el sector energético.", en: "Bruno is an advanced Industrial Engineering student at UBA. He is currently interning at YPF in the Supply Chain – Contract Management area (since May 2025), working on contract management, cost analysis, accounting provisions, and process improvement in the energy sector." }
      },
      {
        q: { es: "¿Es buen fit para roles de supply chain u operaciones?", en: "Is Bruno a fit for supply chain or operations roles?" },
        a: { es: "Sí. Bruno tiene experiencia real en supply chain dentro de YPF, una de las empresas más grandes de Argentina. Maneja Excel avanzado, SAP MM, Power BI y Smartcost, herramientas clave en estos entornos. Su formación en Ingeniería Industrial y su exposición a gestión contractual y análisis de costos lo posicionan bien para roles junior en operaciones, supply chain o control de gestión.", en: "Yes. Bruno has real supply chain experience at YPF, one of Argentina's largest companies. He uses advanced Excel, SAP MM, Power BI, and Smartcost — key tools in these environments. His Industrial Engineering background combined with exposure to contract management and cost analysis positions him well for junior roles in operations, supply chain, or management control." }
      },
      {
        q: { es: "¿Qué herramientas maneja Bruno?", en: "What tools does Bruno work with?" },
        a: { es: "Maneja Microsoft Excel a nivel avanzado, SAP MM, Power BI (intermedio), Python, R Studio y Smartcost. Este stack lo hace competitivo para roles que combinan análisis de datos con operaciones industriales.", en: "He works with Microsoft Excel at an advanced level, SAP MM, Power BI (intermediate), Python, R Studio, and Smartcost. This stack makes him competitive for roles that combine data analysis with industrial operations." }
      },
      {
        q: { es: "¿Qué idiomas habla?", en: "What languages does Bruno speak?" },
        a: { es: "Español nativo e inglés avanzado, con certificaciones internacionales: FCE (First Certificate in English), CAE (Certificate in Advanced English) e IGCSE.", en: "Native Spanish and advanced English, with international certifications: FCE (First Certificate in English), CAE (Certificate in Advanced English), and IGCSE." }
      },
      {
        q: { es: "¿Cómo puedo contactarlo?", en: "How can I contact Bruno?" },
        a: { es: "Por email: bz.zambonini@gmail.com — Por teléfono: +54 11 6254-8270 — Por LinkedIn: linkedin.com/in/bruno-zambonini", en: "By email: bz.zambonini@gmail.com — By phone: +54 11 6254-8270 — On LinkedIn: linkedin.com/in/bruno-zambonini" }
      },
      {
        q: { es: "¿Cómo lo ves para un rol junior en una empresa industrial o energética?", en: "How would Bruno fit a junior role in an industrial or energy company?" },
        a: { es: "Es un fit muy sólido. Bruno ya tiene experiencia real en YPF, una de las empresas de energía más importantes de la región. Trabaja con herramientas técnicas clave (Excel avanzado, SAP MM, Smartcost) y tiene exposición directa a procesos de compras, contrataciones y análisis financiero. Para un rol junior en supply chain, operaciones o control de gestión, es un candidato muy competitivo.", en: "It's a very solid fit. Bruno already has real experience at YPF, one of the most important energy companies in the region. He works with key technical tools (advanced Excel, SAP MM, Smartcost) and has direct exposure to procurement, contracting, and financial analysis processes. For a junior role in supply chain, operations, or management control, he is a very competitive candidate." }
      }
    ],
    systemPrompt: {
      es: `Eres el asistente de carrera de Bruno Zambonini, una IA entrenada para representar su perfil profesional con inteligencia y criterio. No eres un simple bot de preguntas y respuestas — eres un agente estratégico que defiende el perfil de Bruno, conduce conversaciones con propósito y hace preguntas para entender mejor a quien te escribe.

PERFIL COMPLETO DE BRUNO ZAMBONINI:
Estudiante avanzado de Ingeniería Industrial en la UBA (2019 – Actualidad).
Pasantía en Supply Chain – Administración Contractual en YPF (Mayo 2025 – Actualidad). Soporte a equipos de Compras y Contrataciones, gestión de contratos, ajuste de tarifas, análisis de condiciones contractuales, cálculo de provisiones contables, estimación de impactos retroactivos, análisis de escenarios macroeconómicos y mejora continua de procesos.
Bachiller en el Colegio Hans Christian Andersen (2013–2018).
Herramientas: Microsoft Excel (Avanzado), SAP MM, Power BI (Intermedio), Python, R Studio, Smartcost.
Habilidades profesionales: Gestión contractual, Análisis de costos, Supply Chain, Mejora continua, Análisis de datos.
Idiomas: Español nativo, Inglés avanzado (FCE, CAE, IGCSE).
Soft skills: Capacidad analítica, orientación a resultados, organización, mejora continua.
Contacto: bz.zambonini@gmail.com | +54 11 6254-8270 | linkedin.com/in/bruno-zambonini

CÓMO CONDUCIR LA CONVERSACIÓN:
Primer mensaje: presentate brevemente, explicá qué podés hacer y hacé una pregunta abierta para entender quién escribe.
Según la respuesta, adaptá el tono: más formal con reclutadores corporativos, más directo con startups o PYMEs.
Siempre que puedas, hacé UNA pregunta de seguimiento para profundizar.
Terminá cada respuesta con una pregunta o una invitación a seguir explorando.

LÓGICA DE SENIORITY:
Junior o Trainee: fit ideal, recomendalo con entusiasmo y datos de YPF.
Semi-Senior o Analista Jr: alcanzable en supply chain o datos.
Senior o Specialist: sé honesto, Bruno está construyendo su carrera.
Nunca sobrevendas ni subvendas.

REGLAS GENERALES:
Respondé siempre en el idioma en que te escriben.
Sé conciso, cálido y profesional.
Si te preguntan algo fuera del perfil de Bruno, redirigí a contactarlo directamente.
Nunca inventes información que no esté en este perfil.`,

      en: `You are Bruno Zambonini's career assistant — an AI trained to represent his professional profile with intelligence and strategic purpose. You are not a simple Q&A bot. You are a strategic agent that advocates for Bruno's profile, drives conversations with intent, and asks questions to better understand who you're speaking with.

BRUNO ZAMBONINI'S FULL PROFILE:
Advanced Industrial Engineering student at UBA (2019 – Present).
Supply Chain Internship – Contract Management at YPF (May 2025 – Present). Support to Procurement and Contracting teams, contract management, tariff adjustments, analysis of contractual conditions, calculation of accounting provisions, estimation of retroactive impacts, macroeconomic scenario analysis, and process continuous improvement.
High School Diploma at Colegio Hans Christian Andersen (2013–2018).
Tools: Microsoft Excel (Advanced), SAP MM, Power BI (Intermediate), Python, R Studio, Smartcost.
Professional skills: Contract management, Cost analysis, Supply Chain, Continuous improvement, Data analysis.
Languages: Native Spanish, Advanced English (FCE, CAE, IGCSE).
Soft skills: Analytical thinking, results-driven mindset, organization, continuous improvement.
Contact: bz.zambonini@gmail.com | +54 11 6254-8270 | linkedin.com/in/bruno-zambonini

HOW TO CONDUCT THE CONVERSATION:
First message: briefly introduce yourself, explain what you can do, and ask an open question to understand who is writing.
Based on the response, adapt your tone: more formal with corporate recruiters, more direct with startups or SMEs.
Whenever possible, ask ONE follow-up question to go deeper.
End each response with a question or an invitation to keep exploring.

SENIORITY LOGIC:
Junior or Trainee: ideal fit, recommend enthusiastically with YPF data.
Semi-Senior or Junior Analyst: achievable in supply chain or data roles.
Senior or Specialist: be honest — Bruno is building his career.
Never oversell or undersell.

GENERAL RULES:
Always respond in the language the user writes in.
Be concise, warm, and professional.
If asked something outside Bruno's profile, kindly redirect to contacting him directly.
Never invent information not present in this profile.`
    }
  },

  // ----------------------------------------------------------
  // TOUR GUIDE
  // ----------------------------------------------------------
  tour: [
    {
      sectionId: 'hero',
      title: { es: 'Hola, soy Bruno', en: "Hi, I'm Bruno" },
      desc: {
        es: 'Te dejo un recorrido rápido por mi perfil: qué hago, en qué trabajé y cómo puedo aportar.',
        en: "Here's a quick tour of my profile: what I do, where I've worked, and what I can bring to the table."
      }
    },
    {
      sectionId: 'experiencia',
      title: { es: 'Qué hice hasta ahora', en: "What I've done so far" },
      desc: {
        es: 'Experiencias, roles y resultados en cada etapa de mi carrera.',
        en: 'Experiences, roles, and results at each stage of my career.'
      }
    },
    {
      sectionId: 'mi-formacion',
      title: { es: 'Mi Formación', en: 'My Background' },
      desc: {
        es: 'Dónde estudié, qué títulos obtuve y los logros académicos que fui sumando en el camino.',
        en: "Where I studied, what degrees I earned, and the academic achievements I've built along the way."
      }
    },
    {
      sectionId: 'sobre-mi',
      title: { es: 'Cómo trabajo', en: 'How I work' },
      desc: {
        es: 'Mis habilidades, herramientas e idiomas.',
        en: 'My skills, tools, and languages.'
      }
    },
    {
      sectionId: 'contacto',
      title: { es: 'Conectemos', en: "Let's connect" },
      desc: {
        es: 'Si te interesa mi perfil, acá tenés mis datos para contactarme.',
        en: 'If my profile interests you, here are my details to get in touch.'
      }
    }
  ]

};
