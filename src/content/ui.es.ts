import type { UiText } from "@/content/ui";

export const UI_ES = {
  layout: {
    skipLink: "Ir al contenido",
    nav: {
      name: "Menú principal",
      about: "Sobre mí",
      projects: "Proyectos",
      beyondCode: "Más allá del código",
      resume: "CV",
    },
    copyright: (year) => `© ${year} Felicitas`,
  },
  metadata: {
    about: {
      title: "Sobre mí",
      description:
        "Cómo pasé de administración y marketing a programación, y cómo trabajo.",
    },
    beyondCode: {
      title: "Mi vida más allá del código",
      description:
        "Los lugares donde viví, mi gato, mis hobbies y otras cosas que disfruto.",
    },
    projects: {
      title: "Proyectos",
      description: "Proyectos que hice y las decisiones detrás de cada uno.",
    },
    resume: {
      title: "CV",
      description:
        "Mi experiencia en desarrollo frontend y full stack, mi formación y mis habilidades.",
    },
  },
  pages: {
    home: {
      greeting: "Hola, soy Felicitas.",
      aboutLink: "Sobre mí",
      resumeLink: "Ver CV",
    },
    about: {
      title: "Sobre mí",
      careerStory: "Cómo llegué hasta acá",
      workPrinciples: "Cómo trabajo",
      lookingFor: "Qué busco",
      skills: "Con qué trabajo",
      beyondCode: "Más allá del código",
      moreOnResume: "Más en mi CV",
      moreOnBeyondCode: "Más sobre mi vida más allá del código",
    },
    beyondCode: {
      title: "Mi vida más allá del código",
      places: "Lugares donde viví",
      cat: "Este es Fluffy",
      catCarousel: "Fluffy",
      art: "Dibujos y pinturas",
      interests: "Otros intereses",
    },
    projects: {
      title: "Proyectos",
      allProjects: "Todos los proyectos",
      techStack: "Stack tecnológico",
    },
    resume: {
      download: "Descargar CV (PDF)",
      summary: "Resumen",
      lookingFor: "Qué busco",
      experience: "Experiencia",
      experienceContinued: "Experiencia (continuación)",
      earlierExperience: "Experiencia anterior",
      education: "Formación",
      skills: "Habilidades técnicas",
      languages: "Idiomas",
      projects: "Proyectos",
      ownWebsite: "Mi página web",
    },
  },
  components: {
    projectStatus: { "in-development": "En desarrollo" },
    projectLinks: {
      live: "Ver sitio",
      liveNamed: (project) => `Ver sitio: ${project}`,
      repo: "Ver código",
      repoNamed: (project) => `Ver código: ${project}`,
    },
    languageLevels: { native: "nativo", bilingual: "bilingüe" },
    present: "Hoy",
    dialog: { close: "Cerrar" },
    interestCard: {
      readMore: "Leer más",
      readMoreNamed: (interest) => `Leer más sobre ${interest}`,
    },
    carousel: {
      role: "carrusel",
      slideRole: "diapositiva",
      slide: (position, total) => `${position} de ${total}`,
      previous: "Imagen anterior",
      next: "Imagen siguiente",
      goTo: (position, total) => `Imagen ${position} de ${total}`,
    },
  },
} satisfies UiText;
