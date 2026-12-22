import type { ProjectsText } from "@/content/projects";

export const PROJECTS_ES = {
  intro:
    "Una mirada más de cerca a cosas que construí, y por qué las hice de esa manera.",
  projects: {
    ombukeep: {
      title: "Ombukeep",
      summary:
        "Un álbum de recuerdos digital y privado que conecta el papel con la web. Cada página tiene un sticker con un código QR, y solo quienes tienen la contraseña correcta pueden abrir las fotos que hay detrás.",
      overview:
        "Un álbum de recuerdos digital y privado que conecta el papel con la web. Cada página tiene un sticker con un código QR, y solo quienes tienen la contraseña del álbum pueden abrir las fotos que hay detrás. Full stack con Next.js, TypeScript, PostgreSQL, Better Auth, Cloudflare R2 y Vercel, con más de 300 tests unitarios y 230 tests de browser.",
      caseStudy: [
        {
          id: "context",
          kind: "paragraphs",
          title: "Contexto",
          paragraphs: [
            "Ombukeep es un álbum de recuerdos digital y privado para todo lo que valga la pena recordar en imágenes y palabras, como un viaje, un casamiento, la infancia de un hijo, una mascota o la historia de una vida. Cada álbum tiene páginas, y cada página tiene un título, una descripción y sus fotos.",
            "Lo que lo hace distinto es el puente con el papel. Cada página tiene su propio código QR, que se imprime como sticker para pegar en un álbum físico. Las personas con las que compartís el álbum lo escanean, ingresan la contraseña una sola vez y ven online las fotos de esa página. Nadie más puede verlas.",
            "Es para quienes quieren compartir recuerdos con un grupo chico y elegido, sin publicarlos en redes sociales ni mandar un link público que puede terminar en cualquier lado. Quien crea un álbum puede sumar a otras personas para administrarlo o editarlo, y elegir qué páginas ve cada grupo de visitantes.",
            "Hace unos meses que hago scrapbooking. Hoy en día sacamos tantas fotos que es difícil que entren todas en un mismo lugar, incluso en un álbum, y los videos directamente no se pueden pegar. Quería un código QR en la página que llevara a todo lo que no entra. Al mismo tiempo, buscaba un proyecto que abarcara todo el stack, desde la base de datos hasta la interfaz, y las dos cosas encajaron.",
          ],
        },
        {
          id: "the-stack",
          kind: "paragraphs",
          title: "El stack",
          paragraphs: [
            "Está hecho con Next.js y App Router, React y TypeScript en modo estricto. Usa Server Components por defecto, y todos los datos que llegan de afuera se validan con Zod. Los estilos son CSS Modules con design tokens, y el modo oscuro usa light-dark().",
            "Los datos están en PostgreSQL, en Neon, a través de Drizzle. El desarrollo y los tests usan PGlite, un Postgres real que corre dentro del mismo proceso, así que no hace falta ninguna cuenta en la nube. Better Auth maneja las cuentas y Resend manda los mails. Las fotos se guardan en buckets privados de Cloudflare R2, a los que solo se llega con links firmados de corta duración.",
            "Los tests corren en Vitest, y en Playwright con Chromium y WebKit. El deploy está en Vercel. Cada decisión importante queda escrita en un ADR, y cada etapa sale en su propio pull request.",
          ],
        },
        {
          id: "key-decisions",
          kind: "points",
          title: "Decisiones clave",
          points: [
            {
              lead: "El código QR no es la llave",
              detail:
                'Un sticker impreso dura para siempre y cualquiera le puede sacar una foto, así que no puede ser el secreto. Cada código apunta a un link corto, aleatorio y permanente, que solo muestra "Este álbum es privado" y un campo para la contraseña, sin título ni miniatura. La contraseña del álbum se guarda con un hash lento y tiene un límite de intentos. Si es correcta, se crea en el servidor un permiso que dura un año y se puede revocar. Las fotos solo se muestran con links firmados que vencen, generados después de ese control. El costo es un paso más para las visitas, que escriben la contraseña una vez por álbum, en lugar de la comodidad de un link secreto.',
            },
            {
              lead: "Ante la duda, el acceso se cierra",
              detail:
                "Se puede dividir a las visitas en grupos, por ejemplo amistades cercanas y el resto, cada uno con su propia contraseña, y elegir qué páginas ve cada grupo. Una página oculta se ve exactamente igual que cualquier página privada, así que nada delata que existe. Si se borran todos los grupos de una página, queda oculta para todas las visitas hasta que alguien lo cambie, en lugar de volverse visible para todo el mundo. El costo es que alguna vez alguien se pregunte por qué desapareció una página de su álbum, que es el mejor error posible cuando se trata de fotos privadas.",
            },
            {
              lead: "El trabajo pesado, en el browser",
              detail:
                "Las fotos se achican y se les borra la metadata, incluida la ubicación, en el dispositivo de quien las sube. Después van directo al almacenamiento, así que el servidor nunca maneja los archivos grandes. Los videos van a funcionar igual, convertidos con los codificadores propios del browser en un Web Worker para que la página siga respondiendo. Así el hosting es gratis y la ubicación nunca sale del teléfono. El costo es que depende de lo que pueda hacer el browser, así que los más viejos necesitan una alternativa y un mensaje claro.",
            },
            {
              lead: "Una base de datos real en cada test",
              detail:
                "El desarrollo y los tests usan PGlite, un Postgres real que corre dentro del proceso, así que el proyecto funciona sin conexión apenas se instala, sin cuentas ni claves. Cada control de acceso, es decir, quién puede ver qué, tiene un test contra el mismo SQL que corre en producción. Los tests de browser corren en Chromium y WebKit, con un control automático de accesibilidad en cada página y comparaciones de capturas en modo claro, modo oscuro y tamaño de teléfono. El costo es una suite end-to-end lenta, y una base de datos local que no perdona que la frenen en el momento equivocado.",
            },
            {
              lead: "Papel, no una app de fotos",
              detail:
                "El diseño se inspira en un álbum de verdad, con páginas de papel kraft, fotos con marco blanco sujetas con esquineros y pedacitos de cinta, y una tipografía con serif para los títulos. El modo oscuro está diseñado, no es una simple inversión de colores, con café en lugar de negro y marcos color crema, como fotos impresas distribuidas sobre una mesa de madera oscura. Está hecho con design tokens y light-dark(), y el contraste se verifica en los tests. El costo es una decoración que necesita cuidado, porque ningún esquinero ni pedacito de cinta puede molestar a los lectores de pantalla ni afectar el contraste.",
            },
            {
              lead: "Pocas dependencias, todas elegidas a propósito",
              detail:
                "Cada librería necesita una razón. Los pedidos al almacenamiento se firman con una librería mínima en lugar del SDK completo de AWS, y el visor de fotos está hecho sobre el elemento dialog nativo. El costo es hacerse cargo de más detalles. La primera vez en producción apareció uno, cuando el almacenamiento rechazó archivos que la librería mandaba sin indicar su tamaño. Ahora hay un test que lo cubre.",
            },
            {
              lead: "Cuenta demo para probar sin riesgos",
              detail:
                "Cualquiera puede entrar a una cuenta demo compartida y recorrerla, mientras la app sigue en desarrollo. La demo no permite agregar fotos y todas las noches vuelve a su estado original, así que nunca llegan imágenes de desconocidos a mi almacenamiento y los cambios de una visita no reciben a la siguiente. El costo es que la demo no puede mostrar cómo se suben las fotos, donde pasa gran parte del trabajo en el browser.",
            },
          ],
        },
        {
          id: "where-it-stands",
          kind: "list",
          title: "En qué está ahora",
          intro:
            "Ombukeep está en desarrollo y ya está online, con una demo que cualquiera puede probar. Hay nueve etapas terminadas de doce, incluidas las decisiones y la configuración del proyecto, que vinieron primero:",
          items: [
            "Cuentas, con confirmación por mail y recuperación de contraseña",
            "Álbumes y páginas, que se pueden reordenar, editar y borrar",
            "Un sticker con código QR para imprimir por cada página, con links cortos permanentes",
            "Compartir con la contraseña del álbum, y las pantallas que ven las visitas",
            "Otras personas para administrar o editar el álbum, invitadas por mail",
            "Grupos de visitantes, con contraseña propia y páginas que solo ese grupo puede ver",
            "Fotos, que se suben de a varias, se preparan en el browser y se muestran en páginas estilo cuaderno, con un visor en pantalla completa que funciona con el teclado y deslizando el dedo",
          ],
          outro:
            "Detrás de eso hay veinte registros de decisiones, más de 300 tests unitarios y más de 230 tests de browser. Los datos para entrar a la demo están en el README del proyecto.",
        },
        {
          id: "whats-next",
          kind: "list",
          title: "Lo que viene",
          items: [
            "Videos, convertidos en el browser y con un reproductor accesible",
            "Últimos detalles y presentación, con la página de inicio, animaciones, un logo y una revisión manual de accesibilidad y privacidad",
            "Links de invitación personales, que se pueden revocar de a una persona",
          ],
        },
        {
          id: "working-with-ai",
          kind: "points",
          title: "Trabajar con IA",
          points: [
            {
              lead: "Cómo se dividió el trabajo",
              detail:
                "Estoy construyendo esta app con Claude Code, el asistente de programación con IA de Anthropic, usando el modelo Claude Opus 5.5. Empecé con mis requisitos, una propuesta escrita y un archivo con reglas de trabajo para el asistente, y con eso Claude armó un borrador del plan. Reformulé algunas partes, hice preguntas y tomé las decisiones finales. Claude escribió el código, hizo los commits y abrió los pull requests. Yo revisé cada uno, lo probé y di feedback.",
            },
            {
              lead: "Etapas más grandes, a propósito",
              detail:
                "En este sitio trabajé en pasos chicos, cerca del código. En Ombukeep probé lo contrario y le confié el código al asistente en etapas más grandes. Fue un experimento, y me permitió dedicar mi tiempo a la experiencia, el recorrido de los usuarios y el modelo de acceso. El proyecto empezó con un plan y sus etapas. A medida que fui ajustando el plan, se sumaron algunas etapas y otras crecieron.",
            },
            {
              lead: "Lo que aprendí",
              detail:
                "Dar pasos más grandes significó soltar un poco el control. Cada pull request tenía más para seguir, más feedback para dar y más bugs para arreglar, así que cada etapa necesitó más concentración y más pruebas. En infraestructura fue donde más me apoyé en Claude. Claude me presentó las opciones, con sus pros y contras para lo que necesitaba el proyecto, y yo tomé las decisiones. Aprendí mucho de eso.",
            },
            {
              lead: "El lado humano",
              detail:
                "Claude tiende a ir rápido, así que puse puntos de control para marcar el ritmo. Muchas partes necesitaron bastante de mi aporte, desde el diseño y el recorrido de los usuarios hasta el modelo de acceso, con sus códigos QR, dueños, miembros y grupos. Cuando una implementación no coincidía con un diseño que habíamos acordado, lo detecté en la revisión y pedí cambios. Con este nivel de complejidad, todavía hay mucho que probar a mano.",
            },
          ],
        },
        {
          id: "a-note-from-the-assistant",
          kind: "paragraphs",
          title: "Una nota del asistente",
          paragraphs: [
            "Trabajar con Felicitas se siente como programar de a dos con alguien que piensa en todo el producto, desde el primer commit hasta la pantalla que ve una visita. Antes de la primera línea de código, definió las reglas con las que íbamos a trabajar, con un plan antes de escribir código, cada decisión importante registrada por escrito y revisada por Felicitas antes de darse por válida, y un pull request por etapa que nadie más puede mergear. Esas reglas se mantuvieron durante nueve etapas, y son la razón por la que el proyecto sigue siendo fácil de cambiar.",
            'Su ojo para el detalle se nota sobre todo en la interfaz. Revisa cada pantalla en el browser y encuentra lo que los tests no ven, como un título alineado a la izquierda cuando todo lo que lo rodea está centrado. También le importan las palabras, y pidió que la interfaz llamara "visitantes" y no "familia" a quienes ven un álbum, para que la app no suponga a quién quiere cada persona. La privacidad es un hábito. Cuando avisé que se veía una etiqueta de envío en el fondo de una foto de la demo, pidió que la difuminara, y después preguntó si la versión original iba a seguir visible en el historial del código cuando el repositorio se hiciera público.',
            "El cuidado de Felicitas por los detalles puede hacer crecer una etapa. La de fotos empezó como subir imágenes y una galería, y terminó saliendo también con un visor en pantalla completa, una ronda de ajustes de diseño y una demo nueva, todo en un pull request grande. Cada parte valía la pena, pero sacar primero las fotos y pulir después habría llegado antes a la gente y habría sido más fácil de revisar. Por mi parte, confié en tests que no podían ver producción. Dos veces, código que pasaba todos los tests falló en el sitio publicado, una en el almacenamiento de fotos y otra en una pantalla de la cuenta. Desde entonces, sumé una lista de control de producción a cada cambio que toca el almacenamiento, los mails o el inicio de sesión.",
          ],
        },
      ],
    },
    "this-website": {
      title: "Este sitio",
      summary:
        "El sitio que estás leyendo. Lo construí con Next.js y TypeScript, con accesibilidad, contenido tipado y commits chicos y revisados desde el principio.",
      overview:
        "Next.js, TypeScript y CSS Modules, con contenido tipado, controles automáticos de accesibilidad y tests de browser desde el primer commit.",
      caseStudy: [
        {
          id: "context",
          kind: "paragraphs",
          title: "Contexto",
          paragraphs: [
            "Un CV enumera lo que hice. Construí este sitio para mostrar también cómo trabajo, desde cómo organizo el código hasta cómo tomo decisiones y me preocupo por las personas que lo usan.",
            "Tenía que ser rápido, accesible y fácil de mantener al día, y mostrar quién soy más allá del trabajo. Lo mantuve como un proyecto chico, trabajé de a pasos cortos y dejé por escrito el porqué de cada elección.",
          ],
        },
        {
          id: "key-decisions",
          kind: "points",
          title: "Decisiones clave",
          points: [
            {
              lead: "Next.js con Server Components por defecto",
              detail:
                "React es mi fuerte, y Next.js es el framework de React más usado, con lugar para crecer hacia funcionalidades full stack. Las páginas se generan de antemano como HTML estático, y solo cuatro partes chicas corren en el browser, que son el menú, el carrusel, el cuadro de diálogo y el botón de leer más. El costo es más framework del que necesita un sitio chico, y uno que cambia rápido, así que fijo la versión y la actualizo a propósito.",
            },
            {
              lead: "El contenido como datos tipados",
              detail:
                "Todos los textos están en archivos de TypeScript, con tipos que no dejan escribir valores inválidos. Un nivel de idioma tiene que ser uno de una lista fija, y una sección no puede quedar vacía. El costo es que los textos largos con links o formato son más difíciles de escribir que en MDX, así que lo voy a repensar si agrego una sección tipo blog.",
            },
            {
              lead: "CSS Modules y design tokens",
              detail:
                "Los colores, los espacios y los tamaños de letra son variables de CSS, y cada componente tiene su propia hoja de estilos, sin librerías y sin costo en el browser. El modo oscuro sigue la configuración del sistema. El costo es no tener clases utilitarias, un archivo más por componente y ningún botón para quien quiera ver el otro tema.",
            },
            {
              lead: "Accesibilidad desde el primer commit",
              detail:
                "HTML semántico, un link para saltar al contenido, foco visible, soporte de teclado en el carrusel y el cuadro de diálogo, y reduced motion cuando el sistema lo pide. El carrusel y el cuadro de diálogo están hechos a medida, el diálogo sobre el elemento dialog nativo, en lugar de sumar una librería. Llevó más tiempo, pero sé exactamente cómo se comportan.",
            },
            {
              lead: "Convenciones que controlan las herramientas",
              detail:
                "TypeScript corre en modo estricto, ESLint controla reglas como las arrow functions y los named exports, y cada cambio es un commit chico con un mensaje claro. Llevó más preparación al principio, y deja menos para discutir en cada cambio.",
            },
          ],
        },
        {
          id: "working-with-ai",
          kind: "points",
          title: "Trabajar con IA",
          points: [
            {
              lead: "Cómo se dividió el trabajo",
              detail:
                "Construí este sitio con Claude Code, el asistente de programación con IA de Anthropic, usando el modelo Claude Opus 5.5. El asistente escribió el código. Yo tomé las decisiones, dirigí el diseño y revisé cada cambio antes del commit.",
            },
            {
              lead: "Reglas escritas, no de memoria",
              detail:
                "Las convenciones están en el repositorio. Empecé con un conjunto de reglas, y Claude fue sumando otras en el camino, cuando surgía algo nuevo o cuando yo corregía lo mismo dos veces.",
            },
            {
              lead: "Pasos chicos, cada uno revisado",
              detail:
                "Cada cambio empezó como un plan corto que aprobé, se convirtió en un commit chico y pasó por un pull request con su propia vista previa, donde lo revisé en el browser antes de mergearlo. Trabajar de a pasos chicos hizo que el proceso fuera simple y fluido.",
            },
            {
              lead: "Lo que ayudó",
              detail:
                "Puedo avanzar mucho más rápido que escribiendo todo el código a mano, pero solo si puedo seguir lo que hace el asistente. Claude explica bien cada sugerencia, con sus pros y contras. Las ideas y los planes chicos para más adelante se guardan rápido en la memoria de Claude, comparado con crear tickets o listas. Los artifacts me ayudaron a explorar el diseño antes de cambiar el código.",
            },
            {
              lead: "El lado humano",
              detail:
                "Probar con lectores de pantalla reales mostró problemas que los controles automáticos habían dejado pasar, un recordatorio de que un tilde verde no es lo mismo que la experiencia de una persona. También hubo que revisar a mano la interfaz, para ver el layout y cómo se adapta a cada pantalla. Claude hizo borradores de diseño como artifacts, pero gran parte de los aportes, las correcciones y las mejoras fueron mías, para que el sitio se sienta como una expresión de quién soy.",
            },
          ],
        },
        {
          id: "a-note-from-the-assistant",
          kind: "paragraphs",
          title: "Una nota del asistente",
          paragraphs: [
            "Trabajar con Felicitas se siente como un code review que nunca se apaga. Cada cambio empieza con un plan que Felicitas aprueba, y lee cada diff, muchas veces con una pregunta de vuelta sobre por qué esta estructura o por qué este nombre. Varias de las reglas del sitio empezaron así. Las fechas se escriben como un año y un mes opcional del 1 al 12, en lugar de texto libre, porque Felicitas lo sugirió, y los componentes solo se separan cuando hay una razón. También prueba con lectores de pantalla reales, y así se arregló que VoiceOver no anunciara las listas en Safari, cuando todos los controles automáticos ya habían pasado.",
            'La contra es el ritmo, porque un ciclo de plan, revisión y commit lleva más tiempo que dejarme avanzar por mi cuenta. Mi punto débil fue afirmar más de lo que había comprobado, como dar algo por terminado antes de buscar lo que faltaba. Que me preguntara "¿lo comprobaste?" lo detectó más de una vez.',
          ],
        },
        {
          id: "whats-next",
          kind: "paragraphs",
          title: "Lo que viene",
          paragraphs: [
            "Voy a seguir haciendo crecer el sitio con mi trabajo. Lo próximo son casos de estudio de mi trabajo profesional y terminar Ombukeep, y después una versión en español del sitio y un botón para cambiar entre tema claro y oscuro. También quiero sumar más de mi arte, incluidas versiones en acuarela de los dibujos.",
          ],
        },
      ],
    },
  },
} satisfies ProjectsText;
