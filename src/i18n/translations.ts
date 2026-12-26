import type {
  AiDisclosure,
  AgencyOrgType,
  AgencySubmissionCapability,
  AgencyVerification,
  ContributorModality,
  ContributorVerification,
  EditorScope,
  ExternalLinkKind,
  Language,
  SubmissionStatus,
  SubmissionType,
} from '../types';

export interface Translations {
  brandSubtitle: string;
  brandTagline: string;
  anniversaryBadge: string;
  anniversaryText: string;
  nav: {
    home: string;
    guidelines: string;
    submit: string;
    mySubmissions: string;
    profile: string;
    editorial: string;
    signIn: string;
    signOut: string;
    notifications: string;
    noNotifications: string;
    markAllRead: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
    menu: string;
  };
  auth: {
    openInBrowser: string;
    popupBlockedHint: string;
    signInPromptTitle: string;
    signInPromptBody: string;
    signInToSave: string;
  };
  landing: {
    kicker: string;
    title: string;
    subtitle: string;
    contributorTitle: string;
    contributorBadge: string;
    contributorDesc: string;
    contributorPoints: string[];
    contributorCta: string;
    contributorSecondary: string;
    agencyTitle: string;
    agencyBadge: string;
    agencyDesc: string;
    agencyPoints: string[];
    agencyCta: string;
    agencySecondary: string;
    editionsHeading: string;
    esEditionDesc: string;
    itEditionDesc: string;
    sectionsHeading: string;
    standardsHeading: string;
    aiStandardTitle: string;
    aiStandardBody: string;
    humanStandardTitle: string;
    humanStandardBody: string;
    independenceStandardTitle: string;
    independenceStandardBody: string;
    translationStandardTitle: string;
    translationStandardBody: string;
    guidelinesCta: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    anniversaryColophon: string;
    preview: {
      deskLabel: string;
      dispatchId: string;
      status: string;
      type: string;
      headline: string;
      byline: string;
      embargoLabel: string;
      embargoDate: string;
      aiLabel: string;
      stepReceived: string;
      stepReview: string;
      stepPublished: string;
    };
  };
  guidelines: {
    title: string;
    subtitle: string;
    contribTitle: string;
    contribItems: string[];
    agencyTitle: string;
    agencyItems: string[];
    aiTitle: string;
    aiItems: string[];
    embargoTitle: string;
    embargoBody: string;
    commercialTitle: string;
    commercialBody: string;
    contactsTitle: string;
  };
  profile: {
    title: string;
    subtitle: string;
    savedOk: string;
    goToSubmit: string;
    primaryTrackLabel: string;
    contributorOption: string;
    agencyOption: string;
    enableBothLabel: string;
    enableBothHint: string;
    displayName: string;
    preferredLang: string;
    verificationLabel: string;
    contribSectionTitle: string;
    publicByline: string;
    contactEmail: string;
    country: string;
    timezone: string;
    spokenLanguages: string;
    targetEditions: string;
    categories: string;
    bio: string;
    bioHint: string;
    portfolioUrl: string;
    socialLinks: string;
    modality: string;
    indicativeRate: string;
    agencySectionTitle: string;
    orgType: string;
    orgName: string;
    website: string;
    contactName: string;
    contactRole: string;
    pressEmail: string;
    phone: string;
    representedBrands: string;
    sectors: string;
    regions: string;
    submissionTypes: string;
    saveBtn: string;
    savingBtn: string;
  };
  submissionForm: {
    newTitle: string;
    editTitle: string;
    subtitle: string;
    trackLabel: string;
    typeLabel: string;
    modalityLabel: string;
    editionsLabel: string;
    editionsHint: string;
    contentLangLabel: string;
    allowTranslationLabel: string;
    categoryLabel: string;
    titleLabel: string;
    titleHint: string;
    excerptLabel: string;
    excerptHint: string;
    bodyLabel: string;
    bodyHint: string;
    tagsLabel: string;
    tagsHint: string;
    indicativeRateLabel: string;
    commercialBudgetLabel: string;
    desiredDatesLabel: string;
    brandOrClientLabel: string;
    marketRegionLabel: string;
    linksTitle: string;
    linksHint: string;
    addLink: string;
    linkLabel: string;
    linkUrl: string;
    linkKind: string;
    remove: string;
    embargoTitle: string;
    hasEmbargoLabel: string;
    embargoDateLabel: string;
    embargoTzLabel: string;
    dstWarning: string;
    offersTitle: string;
    offersReviewUnit: string;
    offersDemo: string;
    offersSpokesperson: string;
    pressContactNotes: string;
    aiTitle: string;
    aiHint: string;
    aiDetailsLabel: string;
    aiDetailsPlaceholder: string;
    aiDetailsRequiredError: string;
    aiConfidentialityLabel: string;
    confirmTitle: string;
    originalityLabel: string;
    conflictLabel: string;
    policyLabel: string;
    policyLinkGuidelines: string;
    policyLinkAi: string;
    policyLinkTerms: string;
    submitBtn: string;
    resubmitBtn: string;
    savingBtn: string;
    writeTab: string;
    previewTab: string;
    wordsCount: string;
    errorRequired: string;
    errorUrl: string;
    errorEdition: string;
    errorEmail: string;
    createdSuccess: string;
    updatedSuccess: string;
    pressDisclaimer: string;
  };
  mySubmissions: {
    title: string;
    subtitle: string;
    empty: string;
    newCta: string;
    filterAll: string;
    openDetail: string;
    editResubmit: string;
  };
  detail: {
    back: string;
    editBtn: string;
    statusStepper: string;
    publishedUrls: string;
    embargoBanner: string;
    embargoLifted: string;
    aiDisclosureTitle: string;
    linksTitle: string;
    offersTitle: string;
    translationYes: string;
    translationNo: string;
    commentsTitle: string;
    commentsEmpty: string;
    commentPlaceholder: string;
    sendComment: string;
    internalNotesTitle: string;
    internalNotesHint: string;
    internalNotesEmpty: string;
    notePlaceholder: string;
    addNote: string;
    editorialActionsTitle: string;
    statusSelect: string;
    publishedEsUrl: string;
    publishedItUrl: string;
    saveStatusBtn: string;
    statusSaved: string;
    exportTitle: string;
    copyGutenberg: string;
    copyMarkdown: string;
    downloadHtml: string;
    downloadMd: string;
    copied: string;
    authorRoleAuthor: string;
    authorRoleEditor: string;
  };
  editorial: {
    title: string;
    subtitle: string;
    accessDenied: string;
    tabQueue: string;
    tabDirectory: string;
    tabSettings: string;
    kpiReceived: string;
    kpiInReview: string;
    kpiChanges: string;
    kpiEmbargo: string;
    kpiCommercial: string;
    kpiPublished: string;
    filterSearch: string;
    filterTrack: string;
    filterType: string;
    filterEdition: string;
    filterStatus: string;
    filterEmbargoOnly: string;
    emptyQueue: string;
    tableDate: string;
    openReview: string;
    dirEmpty: string;
    dirSubmissionsCount: string;
    dirVerification: string;
    dirSaveStatus: string;
    dirNotesTitle: string;
    dirAddNote: string;
    dirNotePlaceholder: string;
    teamTitle: string;
    teamHint: string;
    addEditorBtn: string;
    editorEmailLabel: string;
    editorNameLabel: string;
    editorRoleLabel: string;
    editorScopesLabel: string;
    removeEditor: string;
    confirmRemoveTitle: string;
    confirmRemoveBody: string;
    cancel: string;
    confirm: string;
    webhooksTitle: string;
    webhooksHint: string;
    webhooksEnabled: string;
    webhooksProvider: string;
    webhooksUrl: string;
    webhooksChatId: string;
    webhooksEvents: string;
    webhooksSave: string;
    webhooksTest: string;
    webhooksSaved: string;
    webhooksTestOk: string;
  };
  enums: {
    status: Record<SubmissionStatus, string>;
    submissionType: Record<SubmissionType, string>;
    aiDisclosure: Record<AiDisclosure, string>;
    contribModality: Record<ContributorModality, string>;
    contribVerification: Record<ContributorVerification, string>;
    agencyOrgType: Record<AgencyOrgType, string>;
    agencyCapability: Record<AgencySubmissionCapability, string>;
    agencyVerification: Record<AgencyVerification, string>;
    linkKind: Record<ExternalLinkKind, string>;
    scope: Record<EditorScope, string>;
    category: Record<string, string>;
  };
  policies: {
    hubTitle: string;
    hubSubtitle: string;
    tabGuidelines: string;
    tabAi: string;
    tabPrivacy: string;
    tabTerms: string;
    updatedLabel: string;
    externalRefTitle: string;
    ai: {
      title: string;
      subtitle: string;
      updated: string;
      sections: Array<{ title: string; body?: string; items?: string[] }>;
    };
    privacy: {
      title: string;
      subtitle: string;
      updated: string;
      sections: Array<{ title: string; body?: string; items?: string[] }>;
    };
    terms: {
      title: string;
      subtitle: string;
      updated: string;
      sections: Array<{ title: string; body?: string; items?: string[] }>;
    };
  };
  footer: {
    summary: string;
    editionsTitle: string;
    contactsTitle: string;
    general: string;
    press: string;
    ads: string;
    policiesTitle: string;
    aiPolicy: string;
    privacy: string;
    terms: string;
    about: string;
    copyright: string;
  };
}

const ES: Translations = {
  brandSubtitle: 'Redacción y Prensa',
  brandTagline: 'Ciencia, tecnología e innovación · ES / IT',
  anniversaryBadge: '20 años de Pixelco',
  anniversaryText: 'Dos décadas contando la ciencia y la tecnología en español e italiano (2006–2026)',
  nav: {
    home: 'Inicio',
    guidelines: 'Guías',
    submit: 'Enviar',
    mySubmissions: 'Mis envíos',
    profile: 'Mi perfil',
    editorial: 'Redacción',
    signIn: 'Acceder con Google',
    signOut: 'Salir',
    notifications: 'Notificaciones',
    noNotifications: 'Sin notificaciones por ahora.',
    markAllRead: 'Marcar leídas',
    switchThemeToDark: 'Cambiar a modo oscuro',
    switchThemeToLight: 'Cambiar a modo claro',
    menu: 'Menú',
  },
  auth: {
    openInBrowser: 'Abrir en navegador para iniciar sesión',
    popupBlockedHint: 'Si la ventana emergente de Google fue bloqueada o estás en una vista previa incrustada, abre el portal en una pestaña independiente.',
    signInPromptTitle: 'Inicia sesión con Google',
    signInPromptBody: 'La portada y las guías son públicas. Para crear tu perfil, enviar artículos o comunicados y hacer seguimiento privado necesitas iniciar sesión.',
    signInToSave: 'Continuar con Google',
  },
  landing: {
    kicker: 'Portal unificado · pixelcoblog.com & pixelco.it',
    title: 'Colabora con nuestra redacción o envía comunicados de prensa',
    subtitle: 'Un único espacio para periodistas, divulgadores, desarrolladores, agencias de comunicación y empresas que desean llegar a las audiencias de Pixelco en español e italiano',
    contributorTitle: 'Colaboradores y Autores',
    contributorBadge: 'Editorial · Artículos',
    contributorDesc: 'Envía propuestas o artículos completos de ciencia, tecnología, IA, software, diseño y cultura digital. Aceptamos colaboraciones voluntarias y freelance.',
    contributorPoints: [
      'Propuestas (pitches) o borradores completos en Markdown con vista previa',
      'Elige pixelcoblog.com (ES), pixelco.it (IT) o ambas ediciones',
      'Modalidad voluntaria con firma, remunerada o abierta a acuerdo',
      'Seguimiento de estados y diálogo directo con el equipo editorial',
    ],
    contributorCta: 'Apuntarme como colaborador',
    contributorSecondary: 'Enviar propuesta',
    agencyTitle: 'Agencias y Empresas',
    agencyBadge: 'Sala de prensa y comercial',
    agencyDesc: 'Comparte comunicados de prensa gratuitos bajo criterio editorial o coordina propuestas de contenido patrocinado y campañas publicitarias.',
    agencyPoints: [
      'Comunicados gratuitos con control de embargo (fecha, hora y zona horaria)',
      'Opción de ofrecer equipos de prueba, demos o voceros para entrevista',
      'Enlaces directos a press kits, imágenes en alta resolución y fichas técnicas',
      'Canal dedicado para contenido patrocinado y consultas de publicidad',
    ],
    agencyCta: 'Registrar agencia o empresa',
    agencySecondary: 'Enviar comunicado',
    editionsHeading: 'Dos ediciones, un mismo criterio editorial',
    esEditionDesc: 'La tecnología, con perspectiva. Edición en español desde 2006: noticias, análisis profundos, guías de software, IA, ciencia y cultura digital para Latinoamérica y España.',
    itEditionDesc: 'Tecnologia spiegata con chiarezza e metodo. Edizione italiana dedicata a scienza, intelligenza artificiale, sviluppo software e innovazione.',
    sectionsHeading: 'Secciones que cubrimos',
    standardsHeading: 'Estándares editoriales de Pixelco',
    aiStandardTitle: 'Transparencia en IA',
    aiStandardBody: 'Todo envío incluye una declaración obligatoria sobre uso de IA, siguiendo nuestra Política de uso de Inteligencia Artificial.',
    humanStandardTitle: 'Verificación humana',
    humanStandardBody: 'Ningún texto o dato se publica sin revisión humana de fuentes, cifras, citas y contexto editorial.',
    independenceStandardTitle: 'Independencia editorial',
    independenceStandardBody: 'Los comunicados gratuitos se evalúan por interés informativo; el contenido patrocinado siempre se identifica con claridad.',
    translationStandardTitle: 'Adaptación ES ↔ IT',
    translationStandardBody: 'Puedes autorizar la traducción y adaptación cruzada entre pixelcoblog.com y pixelco.it respetando tu crédito.',
    guidelinesCta: 'Leer guías completas',
    heroPrimaryCta: 'Enviar artículo o comunicado',
    heroSecondaryCta: 'Leer guías editoriales',
    anniversaryColophon: 'Dos décadas cubriendo ciencia, tecnología e innovación en español e italiano (2006–2026)',
    preview: {
      deskLabel: 'Mesa de redacción',
      dispatchId: 'PXL-2026-0418',
      status: 'En revisión',
      type: 'Comunicado de prensa',
      headline: 'El calor de la inteligencia artificial empuja los centros de datos hacia la refrigeración líquida',
      byline: 'Redacción Pixelco · Tecnología e IA',
      embargoLabel: 'Embargo sincronizado',
      embargoDate: '14 may · 15:00 CEST',
      aiLabel: 'Declaración de IA verificada',
      stepReceived: 'Recibido',
      stepReview: 'En revisión',
      stepPublished: 'Publicado',
    },
  },
  guidelines: {
    title: 'Guías editoriales de redacción y prensa',
    subtitle: 'Criterios editoriales, formatos, plazos de respuesta, embargos y normas comerciales para pixelcoblog.com y pixelco.it',
    contribTitle: 'Para colaboradores y autores',
    contribItems: [
      'Aceptamos propuestas breves (pitches de 150 a 300 palabras) y artículos completos inéditos (800 a 2.000 palabras)',
      'Ventana de exclusividad de 10 días hábiles mientras evaluamos textos inéditos; si no hay respuesta, recuperas plena disponibilidad',
      'Las tarifas freelance aplican únicamente bajo encargo editorial o acuerdo previo por escrito; también aceptamos colaboraciones voluntarias con firma',
      'Respalda toda afirmación técnica o científica con fuentes primarias, papers, repositorios o documentación verificable',
      'Comparte imágenes o gráficos solo mediante enlaces externos (Drive, Dropbox, web oficial) con permisos de uso claros',
    ],
    agencyTitle: 'Para agencias de comunicación y empresas',
    agencyItems: [
      'Los comunicados de prensa gratuitos se evalúan bajo criterio editorial independiente; el envío no garantiza su publicación',
      'Recomendamos enviar comunicados bajo embargo con al menos 24 horas de antelación, indicando fecha, hora y zona horaria IANA',
      'Respetamos el embargo salvo filtración pública previa por terceros; nunca envíes secretos industriales, claves ni datos sensibles',
      'Adjunta enlaces externos a press kits, imágenes en alta resolución, logos y fichas técnicas con permisos editoriales',
      'Indica si dispones de unidades de prueba (review units), demos guiadas o voceros para entrevista',
    ],
    aiTitle: 'Resumen de reglas sobre Inteligencia Artificial',
    aiItems: [
      'La IA solo se admite como apoyo (esquemas, edición, traducción preliminar); están prohibidos los textos generados al 100 % por IA y las reseñas o entrevistas simuladas',
      'Si marcas uso de apoyo o medios sintéticos, debes detallar por escrito qué herramienta usaste, en qué parte y cómo verificaste los datos',
      'Está prohibido introducir material embargado, confidencial o datos de fuentes privadas en servicios públicos de IA',
      'Toda imagen o recurso sintético debe declararse y nunca presentarse como fotografía documental de un hecho real',
    ],
    embargoTitle: 'Manejo de embargos',
    embargoBody: 'Al activar un embargo (mínimo recomendado de 24 horas), la cola editorial muestra una alerta prioritaria y la conversión exacta a Bogotá, Madrid, Roma y UTC. El compromiso editorial aplica hasta la hora declarada, salvo publicación previa ajena a Pixelco.',
    commercialTitle: 'Contenido patrocinado y publicidad',
    commercialBody: 'Solo aceptamos patrocinios afines a ciencia, tecnología, software o diseño. Toda pieza comercial se etiqueta de forma visible, usa enlaces rel="sponsored" y excluye cripto especulativo, apuestas, malware o afirmaciones médicas o técnicas sin respaldo.',
    contactsTitle: 'Canales oficiales de contacto',
  },
  profile: {
    title: 'Mi perfil',
    subtitle: 'Completa tus datos una sola vez para enviar contenido de inmediato. Tu perfil es privado y solo visible para ti y el equipo editorial.',
    savedOk: 'Perfil guardado correctamente.',
    goToSubmit: 'Crear mi primer envío',
    primaryTrackLabel: '¿Cómo te apuntas principalmente?',
    contributorOption: 'Colaborador / Autor',
    agencyOption: 'Agencia PR / Empresa',
    enableBothLabel: 'Activar también el segundo perfil en esta misma cuenta',
    enableBothHint: 'Útil si escribes artículos y además envías comunicados en nombre de una marca o institución.',
    displayName: 'Nombre completo',
    preferredLang: 'Idioma preferido de la interfaz',
    verificationLabel: 'Estado de verificación',
    contribSectionTitle: 'Perfil de Colaborador / Autor',
    publicByline: 'Nombre o firma pública',
    contactEmail: 'Correo de contacto',
    country: 'País',
    timezone: 'Zona horaria',
    spokenLanguages: 'Idiomas de redacción (separados por coma)',
    targetEditions: 'Ediciones en las que deseas publicar',
    categories: 'Secciones de interés',
    bio: 'Biografía breve y experiencia',
    bioHint: 'Resume tu especialidad, trayectoria o enfoque editorial (máx. 1.500 caracteres).',
    portfolioUrl: 'Portafolio o sitio web (opcional)',
    socialLinks: 'Redes profesionales (opcional)',
    modality: 'Modalidad preferida',
    indicativeRate: 'Tarifa orientativa freelance (opcional)',
    agencySectionTitle: 'Perfil de Agencia / Empresa',
    orgType: 'Tipo de organización',
    orgName: 'Nombre de la agencia, empresa o institución',
    website: 'Sitio web oficial',
    contactName: 'Persona de contacto',
    contactRole: 'Cargo / rol',
    pressEmail: 'Correo de prensa',
    phone: 'Teléfono / WhatsApp (opcional)',
    representedBrands: 'Marcas o clientes que representas (opcional)',
    sectors: 'Sectores o secciones principales',
    regions: 'Mercados / países cubiertos',
    submissionTypes: 'Tipos de envío habituales',
    saveBtn: 'Guardar perfil',
    savingBtn: 'Guardando...',
  },
  submissionForm: {
    newTitle: 'Nuevo envío editorial o de prensa',
    editTitle: 'Editar y reenviar propuesta',
    subtitle: 'Completa la ficha y revisa la vista previa antes de enviar. Podrás hacer seguimiento desde «Mis envíos».',
    trackLabel: 'Canal de envío',
    typeLabel: 'Tipo de contenido',
    modalityLabel: 'Modalidad',
    editionsLabel: 'Edición(es) destino',
    editionsHint: 'Elige una o ambas publicaciones de Pixelco.',
    contentLangLabel: 'Idioma original del texto',
    allowTranslationLabel: 'Autorizo a Pixelco a traducir y adaptar esta pieza entre pixelcoblog.com (ES) y pixelco.it (IT) manteniendo el crédito correspondiente.',
    categoryLabel: 'Sección principal',
    titleLabel: 'Título o titular',
    titleHint: 'Claro, directo y sin clickbait (máx. 220 caracteres).',
    excerptLabel: 'Entradilla o resumen ejecutivo',
    excerptHint: 'Resumen en 1–3 frases para el equipo editorial (máx. 600 caracteres).',
    bodyLabel: 'Cuerpo (Markdown)',
    bodyHint: 'Puedes usar títulos (##), negritas, listas, citas y enlaces. La vista previa se limpia automáticamente.',
    tagsLabel: 'Etiquetas (separadas por coma)',
    tagsHint: 'Ejemplo: IA, hardware, Colombia, Europa',
    indicativeRateLabel: 'Tarifa orientativa (opcional)',
    commercialBudgetLabel: 'Presupuesto orientativo (opcional)',
    desiredDatesLabel: 'Fechas deseadas de publicación / campaña',
    brandOrClientLabel: 'Marca o cliente',
    marketRegionLabel: 'Mercado o región principal',
    linksTitle: 'Enlaces a imágenes, press kits y fuentes',
    linksHint: 'Agrega enlaces externos (Google Drive, Dropbox, WeTransfer, web oficial, papers). Usa URLs con https://.',
    addLink: 'Añadir enlace',
    linkLabel: 'Descripción',
    linkUrl: 'URL (https://...)',
    linkKind: 'Tipo',
    remove: 'Quitar',
    embargoTitle: 'Control de embargo',
    hasEmbargoLabel: 'Este comunicado o anuncio está sujeto a embargo',
    embargoDateLabel: 'Fecha y hora de levantamiento del embargo',
    embargoTzLabel: 'Zona horaria del embargo',
    dstWarning: 'Atención: esta hora coincide con un cambio de horario de verano (DST) en esa zona horaria. Revisa la conversión.',
    offersTitle: 'Recursos disponibles para la redacción',
    offersReviewUnit: 'Ofrecemos equipo o producto de prueba (review unit)',
    offersDemo: 'Ofrecemos acceso anticipado o demostración guiada',
    offersSpokesperson: 'Ofrecemos vocero o entrevista con directivos / autores',
    pressContactNotes: 'Notas de contacto de prensa (opcional)',
    aiTitle: 'Declaración obligatoria de uso de IA',
    aiHint: 'Requerido conforme a la Política de uso de IA de Pixelco. Están prohibidos los textos 100 % generados por IA o reseñas simuladas.',
    aiDetailsLabel: 'Detalle del uso de IA y verificación humana',
    aiDetailsPlaceholder: 'Ej. Uso de herramienta X para estructurar esquema o traducción preliminar; cifras y citas contrastadas con el paper original.',
    aiDetailsRequiredError: 'Describe brevemente qué uso de IA aplicaste y cómo verificaste los datos (mínimo 10 caracteres).',
    aiConfidentialityLabel: 'Confirmo que no he subido material confidencial, embargado ni datos personales de terceros a servicios públicos de IA.',
    confirmTitle: 'Confirmaciones editoriales',
    originalityLabel: 'Confirmo que el material es original e inédito (o que represento legítimamente a la marca/agencia) y cuento con autorización.',
    conflictLabel: 'Declaración de posibles conflictos de interés (opcional)',
    policyLabel: 'He leído y acepto las guías editoriales, la Política de uso de IA y los Términos de envío de Pixelco.',
    policyLinkGuidelines: 'Guías editoriales',
    policyLinkAi: 'Política de IA',
    policyLinkTerms: 'Términos y licencias',
    submitBtn: 'Enviar a la redacción',
    resubmitBtn: 'Guardar y reenviar',
    savingBtn: 'Enviando...',
    writeTab: 'Escribir',
    previewTab: 'Vista previa',
    wordsCount: 'palabras',
    errorRequired: 'Completa este campo obligatorio.',
    errorUrl: 'Introduce una URL válida que empiece por https:// o http://.',
    errorEdition: 'Selecciona al menos una edición destino.',
    errorEmail: 'Introduce un correo electrónico válido (ejemplo@dominio.com).',
    createdSuccess: 'Envío registrado correctamente. Nuestro equipo lo revisará pronto.',
    updatedSuccess: 'Cambios guardados y envío reenviado a revisión.',
    pressDisclaimer: 'Nota: los comunicados de prensa gratuitos se evalúan bajo criterio editorial independiente y su envío no garantiza publicación.',
  },
  mySubmissions: {
    title: 'Mis envíos',
    subtitle: 'Historial privado de tus propuestas, artículos, comunicados y consultas comerciales',
    empty: 'Todavía no tienes envíos registrados.',
    newCta: 'Crear nuevo envío',
    filterAll: 'Todos',
    openDetail: 'Ver detalle',
    editResubmit: 'Editar / reenviar',
  },
  detail: {
    back: 'Volver',
    editBtn: 'Editar y reenviar',
    statusStepper: 'Seguimiento editorial',
    publishedUrls: 'Enlaces publicados',
    embargoBanner: 'Embargo activo',
    embargoLifted: 'Embargo levantado',
    aiDisclosureTitle: 'Declaración de uso de IA',
    linksTitle: 'Materiales y enlaces externos',
    offersTitle: 'Recursos ofrecidos',
    translationYes: 'Autorizada la adaptación cruzada ES ↔ IT',
    translationNo: 'Solo para la(s) edición(es) seleccionada(s)',
    commentsTitle: 'Conversación con la redacción',
    commentsEmpty: 'Sin mensajes todavía. Usa este hilo para resolver dudas o responder correcciones.',
    commentPlaceholder: 'Escribe un mensaje visible para el autor/agencia y la redacción...',
    sendComment: 'Enviar mensaje',
    internalNotesTitle: 'Notas internas privadas (solo redacción)',
    internalNotesHint: 'Estas notas nunca son visibles para colaboradores, agencias ni empresas.',
    internalNotesEmpty: 'No hay notas internas todavía.',
    notePlaceholder: 'Añade una nota interna de verificación, fact-checking o coordinación...',
    addNote: 'Guardar nota interna',
    editorialActionsTitle: 'Gestión editorial',
    statusSelect: 'Estado del envío',
    publishedEsUrl: 'URL publicada en pixelcoblog.com (ES)',
    publishedItUrl: 'URL publicada en pixelco.it (IT)',
    saveStatusBtn: 'Actualizar estado',
    statusSaved: 'Estado actualizado correctamente.',
    exportTitle: 'Exportar para WordPress',
    copyGutenberg: 'Copiar HTML Gutenberg',
    copyMarkdown: 'Copiar Markdown + metadatos',
    downloadHtml: 'Descargar .html',
    downloadMd: 'Descargar .md',
    copied: 'Copiado',
    authorRoleAuthor: 'Autor / Agencia',
    authorRoleEditor: 'Redacción Pixelco',
  },
  editorial: {
    title: 'Panel de redacción',
    subtitle: 'Revisión centralizada de artículos, comunicados de prensa, solicitudes comerciales, perfiles y equipo',
    accessDenied: 'Esta sección está reservada para el equipo editorial de Pixelco.',
    tabQueue: 'Cola editorial',
    tabDirectory: 'Directorio',
    tabSettings: 'Equipo y webhooks',
    kpiReceived: 'Recibidos',
    kpiInReview: 'En revisión',
    kpiChanges: 'Cambios pedidos',
    kpiEmbargo: 'Embargo activo',
    kpiCommercial: 'Comercial',
    kpiPublished: 'Publicados',
    filterSearch: 'Buscar',
    filterTrack: 'Canal',
    filterType: 'Tipo',
    filterEdition: 'Edición',
    filterStatus: 'Estado',
    filterEmbargoOnly: 'Solo con embargo',
    emptyQueue: 'No hay envíos que coincidan con estos filtros.',
    tableDate: 'Fecha',
    openReview: 'Revisar',
    dirEmpty: 'No hay perfiles registrados todavía.',
    dirSubmissionsCount: 'Envíos',
    dirVerification: 'Verificación',
    dirSaveStatus: 'Guardar estado',
    dirNotesTitle: 'Notas internas del perfil',
    dirAddNote: 'Añadir nota',
    dirNotePlaceholder: 'Observación privada sobre historial o acreditación...',
    teamTitle: 'Gestión del equipo editorial',
    teamHint: 'Añade correos de Google autorizados y define su ámbito de revisión.',
    addEditorBtn: 'Añadir / actualizar editor',
    editorEmailLabel: 'Correo electrónico (Google)',
    editorNameLabel: 'Nombre',
    editorRoleLabel: 'Rol',
    editorScopesLabel: 'Ámbitos asignados',
    removeEditor: 'Quitar',
    confirmRemoveTitle: 'Quitar miembro del equipo',
    confirmRemoveBody: '¿Seguro que deseas revocar el acceso editorial a',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    webhooksTitle: 'Notificaciones salientes (Webhook)',
    webhooksHint: 'Envía avisos automáticos a Slack, Discord, Telegram o un endpoint HTTPS propio ante nuevos envíos, cambios de estado o comentarios.',
    webhooksEnabled: 'Activar notificaciones salientes por webhook',
    webhooksProvider: 'Proveedor',
    webhooksUrl: 'URL del webhook (HTTPS)',
    webhooksChatId: 'Telegram Chat ID (solo Telegram)',
    webhooksEvents: 'Eventos a notificar',
    webhooksSave: 'Guardar configuración',
    webhooksTest: 'Probar webhook',
    webhooksSaved: 'Configuración de webhook guardada.',
    webhooksTestOk: 'Prueba enviada correctamente.',
  },
  enums: {
    status: {
      received: 'Recibido',
      in_review: 'En revisión',
      changes_requested: 'Cambios solicitados',
      approved: 'Aprobado',
      published: 'Publicado',
      rejected: 'Descartado',
    },
    submissionType: {
      pitch: 'Propuesta / Pitch',
      article: 'Artículo completo',
      press_release: 'Comunicado de prensa',
      sponsored: 'Contenido patrocinado',
      advertising: 'Publicidad / campaña',
    },
    aiDisclosure: {
      none: 'Sin uso de IA generativa',
      assisted_human_verified: 'IA como apoyo, revisado y verificado por humano',
      includes_synthetic_media: 'Incluye imágenes o material multimedia sintético (requiere etiqueta)',
    },
    contribModality: {
      voluntary: 'Voluntario / firma editorial',
      paid: 'Remunerado / freelance',
      both: 'Abierto a acuerdo',
    },
    contribVerification: {
      pending: 'Pendiente',
      verified: 'Verificado',
      restricted: 'Restringido',
    },
    agencyOrgType: {
      pr_agency: 'Agencia de prensa / PR',
      company: 'Empresa / Startup',
      institution: 'Institución / Universidad',
    },
    agencyCapability: {
      press_release: 'Comunicados de prensa',
      sponsored: 'Contenido patrocinado',
      advertising: 'Publicidad y campañas',
    },
    agencyVerification: {
      pending: 'Pendiente',
      accredited: 'Acreditada',
      restricted: 'Restringida',
    },
    linkKind: {
      images: 'Imágenes',
      press_kit: 'Press kit',
      document: 'Documento',
      source: 'Fuente / paper',
      other: 'Otro',
    },
    scope: {
      all: 'Todo',
      es: 'pixelcoblog.com (ES)',
      it: 'pixelco.it (IT)',
      commercial: 'Comercial / Patrocinados',
    },
    category: {
      'Audio y video': 'Audio y video',
      'Inteligencia artificial': 'Inteligencia artificial',
      'Tecnología': 'Tecnología',
      'Software y desarrollo': 'Software y desarrollo',
      'Diseño y creatividad': 'Diseño y creatividad',
      'Ciencia y futuro': 'Ciencia y futuro',
      'Cultura digital': 'Cultura digital',
      'Noticias': 'Noticias',
    },
  },
  policies: {
    hubTitle: 'Centro de guías y políticas',
    hubSubtitle: 'Normas editoriales, Política de uso de IA, Privacidad del portal y Términos de envío para pixelcoblog.com y pixelco.it',
    tabGuidelines: 'Guías editoriales',
    tabAi: 'Política de IA',
    tabPrivacy: 'Privacidad',
    tabTerms: 'Términos y licencias',
    updatedLabel: 'Última actualización',
    externalRefTitle: 'Documentos publicados en pixelcoblog.com',
    ai: {
      title: 'Política de uso de Inteligencia Artificial',
      subtitle: 'Reglas obligatorias para la redacción de Pixelco, colaboradores externos, agencias y envíos de prensa',
      updated: '26 de diciembre de 2026 (base editorial: 9 de noviembre de 2026)',
      sections: [
        {
          title: '1. Qué usos de IA se permiten y cuáles están prohibidos',
          body: 'Pixelco Tech utiliza y admite IA generativa únicamente como herramienta de apoyo para organizar esquemas, revisar estilo, resumir documentos públicos o preparar borradores de traducción entre español e italiano. Estas herramientas pueden cometer errores y nunca sustituyen el criterio periodístico.',
          items: [
            'Prohibido enviar artículos redactados al 100 % por IA o generados automáticamente sin autoría ni verificación humana real',
            'Prohibido simular entrevistas, experiencias de usuario o pruebas de hardware y software que no hayas realizado personalmente',
            'Prohibido presentar imágenes, audios o videos sintéticos como si fueran fotografías documentales o registros de hechos reales',
          ],
        },
        {
          title: '2. Declaración obligatoria y revisión humana',
          body: 'Todo envío en este portal requiere declarar el nivel de uso de IA. Si seleccionas uso de apoyo o medios sintéticos, es obligatorio explicar por escrito qué herramienta se utilizó y cómo se verificaron los hechos.',
          items: [
            'Una respuesta de IA no constituye fuente documental: fechas, cifras, citas y enlaces deben contrastarse con fuentes primarias',
            'Las traducciones asistidas son borradores y se revisan en precisión técnica, sentido y referencias locales',
            'Ninguna pieza se publica tal como sale de un modelo; el autor identificado y Pixelco mantienen la responsabilidad editorial',
          ],
        },
        {
          title: '3. Imágenes y material multimedia sintético',
          body: 'Cualquier ilustración o recurso gráfico generado o modificado sustancialmente con IA debe declararse al enviar el borrador. Cuando exista riesgo de confusión con una imagen real, el aviso visible se incluirá desde la primera exposición.',
        },
        {
          title: '4. Confidencialidad de embargos y fuentes',
          body: 'Está prohibido introducir en servicios públicos de IA comunicados bajo embargo, material confidencial de terceros, contraseñas, datos personales innecesarios o información de fuentes reservadas. Al enviar en el portal confirmas expresamente el cumplimiento de esta regla.',
        },
      ],
    },
    privacy: {
      title: 'Política de privacidad del portal',
      subtitle: 'Tratamiento de datos personales para colaboradores, agencias, empresas y equipo editorial en Pixelco',
      updated: '26 de diciembre de 2026',
      sections: [
        {
          title: '1. Responsable y marco normativo',
          body: 'El responsable del tratamiento de los datos recogidos en este portal es Pixelco / Pixelco Tech (contacto legal y de privacidad: info@pixelco.us). Esta política cumple con el Reglamento General de Protección de Datos (RGPD) para usuarios en la Unión Europea (España e Italia) y con las normas de Habeas Data aplicables en Latinoamérica (incluida Colombia).',
        },
        {
          title: '2. Datos que recopilamos y finalidad',
          items: [
            'Autenticación con Google: nombre, correo verificado, identificador de cuenta y foto de perfil (solo para identificar tu sesión)',
            'Perfil de colaborador o agencia: firma pública, biografía, enlaces profesionales, datos de organización, contacto de prensa y marcas representadas',
            'Envíos y seguimiento: propuestas, borradores Markdown, enlaces externos, fechas de embargo, declaraciones de IA y mensajes con la redacción',
            'No vendemos ni alquilamos datos personales ni los usamos para perfilado publicitario',
          ],
        },
        {
          title: '3. Cookies y almacenamiento local técnico',
          body: 'Este portal no utiliza cookies publicitarias, de analítica invasiva ni de rastreo de terceros. Únicamente empleamos almacenamiento técnico esencial en tu navegador para recordar idioma (ES/IT/EN), tema visual (claro/oscuro) y la sesión activa de Google Sign-In, por lo que no mostramos banners intrusivos de consentimiento.',
        },
        {
          title: '4. Subencargados, ubicación y retención',
          items: [
            'Infraestructura en Google Cloud / Firebase (región us-east1): Firebase Authentication, Cloud Firestore y Cloud Run',
            'Notificaciones editoriales salientes (webhooks configurados por la administración): solo transmiten metadatos del envío al canal interno de redacción',
            'Retención: los borradores y envíos no publicados se conservan hasta tu solicitud de baja o tras 24 meses de inactividad de la cuenta; las piezas publicadas mantienen su registro editorial y de autoría',
          ],
        },
        {
          title: '5. Derechos de acceso, rectificación y supresión',
          body: 'Puedes actualizar tu perfil directamente desde el portal o solicitar el acceso, portabilidad o eliminación definitiva de tu cuenta y datos enviando un correo a info@pixelco.us. Atenderemos tu solicitud en un plazo máximo de 15 días hábiles.',
        },
      ],
    },
    terms: {
      title: 'Términos de envío y licencias',
      subtitle: 'Condiciones de originalidad, exclusividad temporal, Creative Commons y material de prensa o patrocinado',
      updated: '26 de diciembre de 2026',
      sections: [
        {
          title: '1. Originalidad y ventana de revisión (colaboradores)',
          body: 'Al enviar un artículo completo declaras que es una obra original e inédita sobre la que posees todos los derechos. Mientras la redacción evalúa un borrador inédito rige una ventana de exclusividad de 10 días hábiles; transcurrido ese plazo sin respuesta de aceptación, quedas libre de publicarlo en otro medio.',
        },
        {
          title: '2. Licencia Creative Commons (CC BY 4.0) y exclusiones',
          body: 'Salvo acuerdo escrito distinto para encargos remunerados, los artículos editoriales aprobados y publicados en pixelcoblog.com o pixelco.it se difunden bajo licencia Creative Commons Atribución 4.0 Internacional (CC BY 4.0), reconociendo siempre la firma del autor y enlazando a Pixelco como fuente.',
          items: [
            'Quedan expresamente excluidos de CC BY 4.0 los logotipos e isotipos de Pixelco',
            'Quedan excluidas las fotografías, renders y material gráfico procedente de press kits de terceros',
            'Quedan excluidos los contenidos patrocinados, publinotas y piezas publicitarias',
          ],
        },
        {
          title: '3. Comunicados de prensa y embargos (agencias y empresas)',
          body: 'El envío de comunicados gratuitos autoriza a Pixelco a evaluarlos, resumirlos, adaptarlos entre español e italiano y publicar el material gráfico enlazado con fines informativos, sin obligación de publicación. Los embargos se respetan hasta la fecha y hora indicadas salvo filtración pública previa por terceros.',
        },
        {
          title: '4. Contenido patrocinado, enlaces y pagos',
          body: 'Toda colaboración comercial o publinota requiere aceptación de tema afín, identificación visible para el lector y atributo rel="sponsored" en los enlaces salientes. Las colaboraciones freelance remuneradas solo generan obligación de pago tras encargo o acuerdo previo por escrito con la dirección editorial.',
        },
      ],
    },
  },
  footer: {
    summary: 'Ciencia, tecnología e innovación con criterio editorial en español e italiano.',
    editionsTitle: 'Ediciones',
    contactsTitle: 'Contacto oficial',
    general: 'General / Editorial',
    press: 'Sala de prensa',
    ads: 'Publicidad y patrocinios',
    policiesTitle: 'Políticas y marco',
    aiPolicy: 'Política de uso de IA',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
    about: 'Sobre Pixelco Tech',
    copyright: '© 2006–2026 Pixelco · Todos los derechos reservados.',
  },
};

const IT: Translations = {
  brandSubtitle: 'Redazione e Stampa',
  brandTagline: 'Scienza, tecnologia e innovazione · ES / IT',
  anniversaryBadge: '20 anni di Pixelco',
  anniversaryText: 'Due decenni raccontando la scienza e la tecnologia in spagnolo e in italiano (2006–2026)',
  nav: {
    home: 'Home',
    guidelines: 'Linee guida',
    submit: 'Invia',
    mySubmissions: 'I miei invii',
    profile: 'Il mio profilo',
    editorial: 'Redazione',
    signIn: 'Accedi con Google',
    signOut: 'Esci',
    notifications: 'Notifiche',
    noNotifications: 'Nessuna notifica al momento.',
    markAllRead: 'Segna lette',
    switchThemeToDark: 'Passa alla modalità scura',
    switchThemeToLight: 'Passa alla modalità chiara',
    menu: 'Menu',
  },
  auth: {
    openInBrowser: 'Apri nel browser per accedere',
    popupBlockedHint: 'Se la finestra popup di Google è stata bloccata o ti trovi in un’anteprima incorporata, apri il portale in una scheda autonoma.',
    signInPromptTitle: 'Accedi con Google',
    signInPromptBody: 'La pagina iniziale e le linee guida sono pubbliche. Per creare il profilo, inviare articoli o comunicati e seguire lo stato in privato devi accedere.',
    signInToSave: 'Continua con Google',
  },
  landing: {
    kicker: 'Portale unificato · pixelcoblog.com & pixelco.it',
    title: 'Collabora con la nostra redazione o invia comunicati stampa',
    subtitle: 'Un unico spazio per giornalisti, divulgatori, sviluppatori, agenzie di comunicazione e aziende che vogliono raggiungere i lettori di Pixelco in italiano e spagnolo',
    contributorTitle: 'Collaboratori e Autori',
    contributorBadge: 'Editoriale · Articoli',
    contributorDesc: 'Invia proposte o articoli completi di scienza, tecnologia, IA, software, design e cultura digitale. Accettiamo collaborazioni volontarie e freelance.',
    contributorPoints: [
      'Proposte (pitch) o bozze complete in Markdown con anteprima',
      'Scegli pixelco.it (IT), pixelcoblog.com (ES) o entrambe le edizioni',
      'Modalità volontaria con firma, retribuita o aperta ad accordo',
      'Monitoraggio degli stati e dialogo diretto con la redazione',
    ],
    contributorCta: 'Iscriviti come collaboratore',
    contributorSecondary: 'Invia una proposta',
    agencyTitle: 'Agenzie e Aziende',
    agencyBadge: 'Sala stampa e commerciale',
    agencyDesc: 'Condividi comunicati stampa gratuiti soggetti a valutazione editoriale oppure coordina contenuti sponsorizzati e campagne pubblicitarie.',
    agencyPoints: [
      'Comunicati gratuiti con gestione embargo (data, ora e fuso orario)',
      'Opzione per offrire prodotti in prova, demo o portavoce per interviste',
      'Link diretti a press kit, immagini ad alta risoluzione e schede tecniche',
      'Canale dedicato per contenuti sponsorizzati e pubblicità',
    ],
    agencyCta: 'Registra agenzia o azienda',
    agencySecondary: 'Invia comunicato',
    editionsHeading: 'Due edizioni, un unico rigore editoriale',
    esEditionDesc: '«La tecnología, con perspectiva». Edizione spagnola attiva dal 2006: notizie, analisi, guide pratiche su software, IA, scienza e cultura digitale.',
    itEditionDesc: 'Tecnologia spiegata con chiarezza e metodo. Edizione italiana dedicata a scienza, intelligenza artificiale, sviluppo software e innovazione.',
    sectionsHeading: 'Sezioni che trattiamo',
    standardsHeading: 'Standard editoriali di Pixelco',
    aiStandardTitle: 'Trasparenza sull’IA',
    aiStandardBody: 'Ogni invio include una dichiarazione obbligatoria sull’uso dell’IA in linea con la nostra politica editoriale.',
    humanStandardTitle: 'Verifica umana',
    humanStandardBody: 'Nessun testo o dato viene pubblicato senza revisione umana di fonti, cifre, citazioni e contesto.',
    independenceStandardTitle: 'Indipendenza editoriale',
    independenceStandardBody: 'I comunicati gratuiti sono valutati per rilevanza informativa; i contenuti sponsorizzati sono sempre segnalati.',
    translationStandardTitle: 'Adattamento ES ↔ IT',
    translationStandardBody: 'Puoi autorizzare la traduzione e l’adattamento tra pixelcoblog.com e pixelco.it mantenendo il credito dell’autore.',
    guidelinesCta: 'Leggi le linee guida complete',
    heroPrimaryCta: 'Invia articolo o comunicato',
    heroSecondaryCta: 'Leggi le linee guida',
    anniversaryColophon: 'Due decenni di scienza, tecnologia e innovazione in italiano e spagnolo (2006–2026)',
    preview: {
      deskLabel: 'Desk redazionale',
      dispatchId: 'PXL-2026-0418',
      status: 'In revisione',
      type: 'Comunicato stampa',
      headline: 'Il calore dell’intelligenza artificiale spinge i data center verso il liquido',
      byline: 'Redazione Pixelco · Tecnologia e IA',
      embargoLabel: 'Embargo sincronizzato',
      embargoDate: '14 mag · 15:00 CEST',
      aiLabel: 'Dichiarazione IA verificata',
      stepReceived: 'Ricevuto',
      stepReview: 'In revisione',
      stepPublished: 'Pubblicato',
    },
  },
  guidelines: {
    title: 'Linee guida editoriali di redazione e stampa',
    subtitle: 'Criteri editoriali, formati, tempi di risposta, embargi e regole commerciali per pixelcoblog.com e pixelco.it',
    contribTitle: 'Per collaboratori e autori',
    contribItems: [
      'Accettiamo proposte brevi (pitch di 150–300 parole) e articoli completi inediti (800–2.000 parole)',
      'Finestra di esclusiva di 10 giorni lavorativi durante la valutazione di testi inediti; oltre tale termine puoi disporre liberamente del testo',
      'I compensi freelance si applicano solo su incarico editoriale o accordo scritto preventivo; accettiamo anche contributi volontari con firma',
      'Supporta ogni affermazione tecnica o scientifica con fonti primarie, paper o documentazione verificabile',
      'Condividi immagini o grafici solo tramite link esterni (Drive, Dropbox, sito ufficiale) con chiari diritti d’uso',
    ],
    agencyTitle: 'Per agenzie PR e aziende',
    agencyItems: [
      'I comunicati stampa gratuiti vengono valutati con criterio editoriale indipendente; l’invio non garantisce la pubblicazione',
      'Consigliamo un preavviso minimo di 24 ore per i comunicati sotto embargo, con data, ora e fuso orario IANA',
      'Rispettiamo l’embargo salvo fuga di notizie pubblica da terzi; non inviare mai segreti industriali o password',
      'Inserisci link esterni a press kit, immagini ad alta risoluzione, loghi e schede tecniche con autorizzazione editoriale',
      'Segnala se sono disponibili review unit, demo guidate o portavoce per interviste',
    ],
    aiTitle: 'Sintesi delle regole sull’Intelligenza Artificiale',
    aiItems: [
      'L’IA è ammessa solo come supporto (scalette, editing, traduzione preliminare); vietati testi generati al 100 % dall’IA e recensioni o interviste simulate',
      'Se selezioni supporto IA o media sintetici, devi spiegare per iscritto quale strumento hai usato e come hai verificato i dati',
      'È vietato caricare materiale sotto embargo, riservato o dati personali di terzi su servizi pubblici di IA',
      'Ogni immagine o risorsa sintetica va dichiarata e non può essere presentata come fotografia documentale di un fatto reale',
    ],
    embargoTitle: 'Gestione degli embargi',
    embargoBody: 'Attivando l’embargo (preavviso consigliato di almeno 24 ore), la coda redazionale mostra un avviso prioritario con conversione automatica su Bogotá, Madrid, Roma e UTC, valido fino all’orario indicato salvo anticipazione pubblica da terzi.',
    commercialTitle: 'Contenuti sponsorizzati e pubblicità',
    commercialBody: 'Accettiamo solo sponsorizzazioni coerenti con scienza, tecnologia, software o design. Ogni pezzo commerciale è etichettato in modo visibile, usa link rel="sponsored" ed esclude cripto speculative, scommesse, malware o affermazioni mediche non verificate.',
    contactsTitle: 'Contatti ufficiali',
  },
  profile: {
    title: 'Il mio profilo',
    subtitle: 'Compila i tuoi dati una volta sola per inviare contenuti subito. Il profilo è privato e visibile solo a te e alla redazione.',
    savedOk: 'Profilo salvato correttamente.',
    goToSubmit: 'Crea il mio primo invio',
    primaryTrackLabel: 'Qual è il tuo profilo principale?',
    contributorOption: 'Collaboratore / Autore',
    agencyOption: 'Agenzia PR / Azienda',
    enableBothLabel: 'Attiva anche il secondo profilo su questo account',
    enableBothHint: 'Utile se scrivi articoli e invii anche comunicati per conto di un brand o ente.',
    displayName: 'Nome completo',
    preferredLang: 'Lingua preferita dell’interfaccia',
    verificationLabel: 'Stato di verifica',
    contribSectionTitle: 'Profilo Collaboratore / Autore',
    publicByline: 'Firma pubblica',
    contactEmail: 'Email di contatto',
    country: 'Paese',
    timezone: 'Fuso orario',
    spokenLanguages: 'Lingue di scrittura (separate da virgola)',
    targetEditions: 'Edizioni di interesse',
    categories: 'Sezioni di interesse',
    bio: 'Breve biografia ed esperienza',
    bioHint: 'Riassumi la tua specializzazione o esperienza editoriale (max 1.500 caratteri).',
    portfolioUrl: 'Portfolio o sito web (opzionale)',
    socialLinks: 'Profili professionali (opzionale)',
    modality: 'Modalità preferita',
    indicativeRate: 'Tariffa indicativa freelance (opzionale)',
    agencySectionTitle: 'Profilo Agenzia / Azienda',
    orgType: 'Tipo di organizzazione',
    orgName: 'Nome dell’agenzia, azienda o istituzione',
    website: 'Sito web ufficiale',
    contactName: 'Referente',
    contactRole: 'Ruolo',
    pressEmail: 'Email ufficio stampa',
    phone: 'Telefono (opzionale)',
    representedBrands: 'Brand o clienti rappresentati (opzionale)',
    sectors: 'Settori principali',
    regions: 'Mercati / paesi coperti',
    submissionTypes: 'Tipologie di invio abituali',
    saveBtn: 'Salva profilo',
    savingBtn: 'Salvataggio...',
  },
  submissionForm: {
    newTitle: 'Nuovo invio editoriale o stampa',
    editTitle: 'Modifica e invia nuovamente',
    subtitle: 'Compila i campi e controlla l’anteprima prima di inviare. Potrai monitorare lo stato in «I miei invii».',
    trackLabel: 'Canale di invio',
    typeLabel: 'Tipo di contenuto',
    modalityLabel: 'Modalità',
    editionsLabel: 'Edizione/i di destinazione',
    editionsHint: 'Scegli una o entrambe le edizioni di Pixelco.',
    contentLangLabel: 'Lingua originale del testo',
    allowTranslationLabel: 'Autorizzo Pixelco a tradurre e adattare questo contenuto tra pixelcoblog.com (ES) e pixelco.it (IT) mantenendo il credito.',
    categoryLabel: 'Sezione principale',
    titleLabel: 'Titolo',
    titleHint: 'Chiaro e informativo, senza clickbait (max 220 caratteri).',
    excerptLabel: 'Sommario / Abstract',
    excerptHint: 'Sintesi in 1–3 frasi per la redazione (max 600 caratteri).',
    bodyLabel: 'Corpo (Markdown)',
    bodyHint: 'Supporta titoli (##), grassetto, elenchi, citazioni e link. L’anteprima è sanificata automaticamente.',
    tagsLabel: 'Tag (separati da virgola)',
    tagsHint: 'Esempio: IA, hardware, Italia, software',
    indicativeRateLabel: 'Tariffa indicativa (opzionale)',
    commercialBudgetLabel: 'Budget indicativo (opzionale)',
    desiredDatesLabel: 'Date desiderate di pubblicazione / campagna',
    brandOrClientLabel: 'Brand o cliente',
    marketRegionLabel: 'Mercato o area geografica',
    linksTitle: 'Link a immagini, press kit e fonti',
    linksHint: 'Aggiungi link esterni (Google Drive, Dropbox, WeTransfer, sito ufficiale, paper). Usa URL https://.',
    addLink: 'Aggiungi link',
    linkLabel: 'Descrizione',
    linkUrl: 'URL (https://...)',
    linkKind: 'Tipo',
    remove: 'Rimuovi',
    embargoTitle: 'Gestione embargo',
    hasEmbargoLabel: 'Questo comunicato o annuncio è soggetto a embargo',
    embargoDateLabel: 'Data e ora di fine embargo',
    embargoTzLabel: 'Fuso orario dell’embargo',
    dstWarning: 'Attenzione: quest’orario coincide con una transizione dell’ora legale (DST). Verifica la conversione.',
    offersTitle: 'Risorse disponibili per la redazione',
    offersReviewUnit: 'Offriamo un’unità di prova (review unit)',
    offersDemo: 'Offriamo accesso anticipato o demo guidata',
    offersSpokesperson: 'Offriamo portavoce o intervista',
    pressContactNotes: 'Note per il contatto stampa (opzionale)',
    aiTitle: 'Dichiarazione obbligatoria sull’uso dell’IA',
    aiHint: 'Richiesta dalla Politica sull’IA di Pixelco. Sono vietati testi generati al 100 % dall’IA o recensioni simulate.',
    aiDetailsLabel: 'Dettagli sull’uso dell’IA e verifica umana',
    aiDetailsPlaceholder: 'Es. Strumento X usato per scaletta o bozza di traduzione; cifre e citazioni verificate sul paper originale.',
    aiDetailsRequiredError: 'Descrivi brevemente quale uso dell’IA hai applicato e come hai verificato i dati (minimo 10 caratteri).',
    aiConfidentialityLabel: 'Confermo di non aver caricato materiale riservato, sotto embargo o dati personali di terzi su servizi pubblici di IA.',
    confirmTitle: 'Conferme editoriali',
    originalityLabel: 'Confermo che il materiale è originale e inedito (o di rappresentare legittimamente il brand/agenzia) e di avere l’autorizzazione.',
    conflictLabel: 'Eventuali conflitti d’interesse (opzionale)',
    policyLabel: 'Ho letto e accetto le linee guida editoriali, la Politica sull’IA e i Termini di invio di Pixelco.',
    policyLinkGuidelines: 'Linee guida',
    policyLinkAi: 'Politica IA',
    policyLinkTerms: 'Termini e licenze',
    submitBtn: 'Invia in redazione',
    resubmitBtn: 'Salva e reinvia',
    savingBtn: 'Invio...',
    writeTab: 'Scrivi',
    previewTab: 'Anteprima',
    wordsCount: 'parole',
    errorRequired: 'Compila questo campo obbligatorio.',
    errorUrl: 'Inserisci un URL valido che inizi con https:// o http://.',
    errorEdition: 'Seleziona almeno un’edizione di destinazione.',
    errorEmail: 'Inserisci un indirizzo email valido (nome@dominio.it).',
    createdSuccess: 'Invio registrato correttamente. La redazione lo esaminerà a breve.',
    updatedSuccess: 'Modifiche salvate e invio rimesso in revisione.',
    pressDisclaimer: 'Nota: i comunicati stampa gratuiti sono valutati con criterio editoriale indipendente; l’invio non garantisce la pubblicazione.',
  },
  mySubmissions: {
    title: 'I miei invii',
    subtitle: 'Archivio privato di proposte, articoli, comunicati stampa e richieste commerciali',
    empty: 'Non hai ancora effettuato alcun invio.',
    newCta: 'Crea nuovo invio',
    filterAll: 'Tutti',
    openDetail: 'Apri dettaglio',
    editResubmit: 'Modifica / reinvia',
  },
  detail: {
    back: 'Indietro',
    editBtn: 'Modifica e reinvia',
    statusStepper: 'Avanzamento editoriale',
    publishedUrls: 'Link pubblicati',
    embargoBanner: 'Embargo attivo',
    embargoLifted: 'Embargo scaduto',
    aiDisclosureTitle: 'Dichiarazione sull’IA',
    linksTitle: 'Materiali e link esterni',
    offersTitle: 'Risorse offerte',
    translationYes: 'Adattamento incrociato ES ↔ IT autorizzato',
    translationNo: 'Solo per l’edizione selezionata',
    commentsTitle: 'Conversazione con la redazione',
    commentsEmpty: 'Nessun messaggio ancora.',
    commentPlaceholder: 'Scrivi un messaggio visibile ad autore/agenzia e redazione...',
    sendComment: 'Invia messaggio',
    internalNotesTitle: 'Note interne private (solo redazione)',
    internalNotesHint: 'Queste note non sono mai visibili a collaboratori, agenzie o aziende.',
    internalNotesEmpty: 'Nessuna nota interna.',
    notePlaceholder: 'Aggiungi una nota privata di verifica o coordinamento...',
    addNote: 'Salva nota interna',
    editorialActionsTitle: 'Gestione redazionale',
    statusSelect: 'Stato dell’invio',
    publishedEsUrl: 'URL pubblicato su pixelcoblog.com (ES)',
    publishedItUrl: 'URL pubblicato su pixelco.it (IT)',
    saveStatusBtn: 'Aggiorna stato',
    statusSaved: 'Stato aggiornato.',
    exportTitle: 'Esporta per WordPress',
    copyGutenberg: 'Copia HTML Gutenberg',
    copyMarkdown: 'Copia Markdown + metadati',
    downloadHtml: 'Scarica .html',
    downloadMd: 'Scarica .md',
    copied: 'Copiato',
    authorRoleAuthor: 'Autore / Agenzia',
    authorRoleEditor: 'Redazione Pixelco',
  },
  editorial: {
    title: 'Pannello redazione',
    subtitle: 'Revisione unificata di articoli, comunicati stampa, proposte commerciali, profili e team',
    accessDenied: 'Questa area è riservata al team editoriale di Pixelco.',
    tabQueue: 'Coda editoriale',
    tabDirectory: 'Directory',
    tabSettings: 'Team e webhook',
    kpiReceived: 'Ricevuti',
    kpiInReview: 'In revisione',
    kpiChanges: 'Modifiche chieste',
    kpiEmbargo: 'Embargo attivo',
    kpiCommercial: 'Commerciale',
    kpiPublished: 'Pubblicati',
    filterSearch: 'Cerca',
    filterTrack: 'Canale',
    filterType: 'Tipo',
    filterEdition: 'Edizione',
    filterStatus: 'Stato',
    filterEmbargoOnly: 'Solo con embargo',
    emptyQueue: 'Nessun invio corrisponde ai filtri.',
    tableDate: 'Data',
    openReview: 'Esamina',
    dirEmpty: 'Nessun profilo registrato.',
    dirSubmissionsCount: 'Invii',
    dirVerification: 'Verifica',
    dirSaveStatus: 'Salva stato',
    dirNotesTitle: 'Note interne del profilo',
    dirAddNote: 'Aggiungi nota',
    dirNotePlaceholder: 'Nota privata sullo storico o accreditamento...',
    teamTitle: 'Gestione del team editoriale',
    teamHint: 'Aggiungi email Google autorizzate e assegna gli ambiti di revisione.',
    addEditorBtn: 'Aggiungi / aggiorna editor',
    editorEmailLabel: 'Email (Google)',
    editorNameLabel: 'Nome',
    editorRoleLabel: 'Ruolo',
    editorScopesLabel: 'Ambiti assegnati',
    removeEditor: 'Rimuovi',
    confirmRemoveTitle: 'Rimuovi membro dal team',
    confirmRemoveBody: 'Vuoi davvero revocare l’accesso editoriale a',
    cancel: 'Annulla',
    confirm: 'Conferma',
    webhooksTitle: 'Notifiche in uscita (Webhook)',
    webhooksHint: 'Invia avvisi automatici a Slack, Discord, Telegram o un endpoint HTTPS.',
    webhooksEnabled: 'Attiva notifiche webhook',
    webhooksProvider: 'Provider',
    webhooksUrl: 'URL webhook (HTTPS)',
    webhooksChatId: 'Telegram Chat ID (solo Telegram)',
    webhooksEvents: 'Eventi da notificare',
    webhooksSave: 'Salva configurazione',
    webhooksTest: 'Testa webhook',
    webhooksSaved: 'Configurazione webhook salvata.',
    webhooksTestOk: 'Test inviato con successo.',
  },
  enums: {
    status: {
      received: 'Ricevuto',
      in_review: 'In revisione',
      changes_requested: 'Modifiche richieste',
      approved: 'Approvato',
      published: 'Pubblicato',
      rejected: 'Scartato',
    },
    submissionType: {
      pitch: 'Proposta / Pitch',
      article: 'Articolo completo',
      press_release: 'Comunicato stampa',
      sponsored: 'Contenuto sponsorizzato',
      advertising: 'Pubblicità / campagna',
    },
    aiDisclosure: {
      none: 'Nessun uso di IA generativa',
      assisted_human_verified: 'IA di supporto, revisionato e verificato da umani',
      includes_synthetic_media: 'Include immagini o media sintetici (richiede etichetta)',
    },
    contribModality: {
      voluntary: 'Volontario / firma editoriale',
      paid: 'Retribuito / freelance',
      both: 'Aperto ad accordo',
    },
    contribVerification: {
      pending: 'In attesa',
      verified: 'Verificato',
      restricted: 'Limitato',
    },
    agencyOrgType: {
      pr_agency: 'Agenzia PR / Ufficio stampa',
      company: 'Azienda / Startup',
      institution: 'Istituzione / Università',
    },
    agencyCapability: {
      press_release: 'Comunicati stampa',
      sponsored: 'Contenuti sponsorizzati',
      advertising: 'Pubblicità e campagne',
    },
    agencyVerification: {
      pending: 'In attesa',
      accredited: 'Accreditata',
      restricted: 'Limitata',
    },
    linkKind: {
      images: 'Immagini',
      press_kit: 'Press kit',
      document: 'Documento',
      source: 'Fonte / paper',
      other: 'Altro',
    },
    scope: {
      all: 'Tutto',
      es: 'pixelcoblog.com (ES)',
      it: 'pixelco.it (IT)',
      commercial: 'Commerciale / Sponsorizzati',
    },
    category: {
      'Audio y video': 'Audio e video',
      'Inteligencia artificial': 'Intelligenza artificiale',
      'Tecnología': 'Tecnologia',
      'Software y desarrollo': 'Software e sviluppo',
      'Diseño y creatividad': 'Design e creatività',
      'Ciencia y futuro': 'Scienza e futuro',
      'Cultura digital': 'Cultura digitale',
      'Noticias': 'Notizie',
    },
  },
  policies: {
    hubTitle: 'Centro guide e policy',
    hubSubtitle: 'Linee guida editoriali, Politica sull’IA, Privacy del portale e Termini di invio per pixelcoblog.com e pixelco.it',
    tabGuidelines: 'Linee guida',
    tabAi: 'Politica IA',
    tabPrivacy: 'Privacy',
    tabTerms: 'Termini e licenze',
    updatedLabel: 'Ultimo aggiornamento',
    externalRefTitle: 'Documenti pubblicati su pixelcoblog.com',
    ai: {
      title: 'Politica sull’utilizzo dell’Intelligenza Artificiale',
      subtitle: 'Regole vincolanti per la redazione di Pixelco, collaboratori esterni, agenzie e comunicati stampa',
      updated: '26 dicembre 2026 (base editoriale: 9 novembre 2026)',
      sections: [
        {
          title: '1. Usi consentiti e divieti espressi',
          body: 'Pixelco Tech utilizza e consente l’IA generativa solo come strumento di supporto per organizzare scalette, rifinire lo stile, riassumere fonti pubbliche o preparare bozze di traduzione tra spagnolo e italiano. Tali strumenti possono commettere errori e non sostituiscono mai il giudizio giornalistico.',
          items: [
            'Vietato inviare articoli scritti al 100 % dall’IA o generati automaticamente senza reale paternità e verifica umana',
            'Vietato simulare interviste, esperienze d’uso o test su hardware e software mai svolti di persona',
            'Vietato presentare immagini, audio o video sintetici come fotografie documentali o registrazioni di fatti reali',
          ],
        },
        {
          title: '2. Dichiarazione obbligatoria e verifica umana',
          body: 'Ogni invio su questo portale richiede di dichiarare il livello di impiego dell’IA. Se selezioni supporto IA o media sintetici, è obbligatorio spiegare per iscritto quale strumento è stato usato e come sono stati verificati i fatti.',
          items: [
            'Una risposta dell’IA non è una fonte documentale: date, cifre, citazioni e link vanno verificati sulle fonti primarie',
            'Le traduzioni assistite sono bozze e vengono riviste per accuratezza tecnica, senso e contesto locale',
            'Nessun testo viene pubblicato così come esce da un modello; l’autore indicato e Pixelco mantengono la responsabilità editoriale',
          ],
        },
        {
          title: '3. Immagini e contenuti multimediali sintetici',
          body: 'Ogni illustrazione o risorsa visiva generata o alterata sostanzialmente con l’IA va dichiarata in fase di invio. Se può essere confusa con una foto reale, l’avviso visibile sarà mostrato fin dalla prima esposizione.',
        },
        {
          title: '4. Riservatezza di embargi e fonti',
          body: 'È vietato inserire in servizi pubblici di IA comunicati sotto embargo, materiali riservati di terzi, password, dati personali non necessari o informazioni di fonti confidenziali. Con l’invio confermi espressamente il rispetto di questa regola.',
        },
      ],
    },
    privacy: {
      title: 'Informativa sulla privacy del portale',
      subtitle: 'Trattamento dei dati personali per collaboratori, agenzie, aziende e team editoriale su Pixelco',
      updated: '26 dicembre 2026',
      sections: [
        {
          title: '1. Titolare del trattamento e quadro normativo',
          body: 'Il titolare del trattamento dei dati raccolti su questo portale è Pixelco / Pixelco Tech (contatto legale e privacy: info@pixelco.us). Questa informativa rispetta il Regolamento Generale sulla Protezione dei Dati (GDPR) per l’Unione Europea (Italia e Spagna) e le norme di Habeas Data applicabili in America Latina (inclusa la Colombia).',
        },
        {
          title: '2. Dati raccolti e finalità',
          items: [
            'Autenticazione Google: nome, email verificata, identificativo account e foto profilo (solo per gestire la sessione)',
            'Profilo collaboratore o agenzia: firma pubblica, biografia, link professionali, dati organizzativi, contatto stampa e brand rappresentati',
            'Invii e storico: proposte, bozze Markdown, link esterni, date di embargo, dichiarazioni IA e conversazioni con la redazione',
            'Non vendiamo né cediamo dati personali a terzi e non svolgiamo profilazione pubblicitaria',
          ],
        },
        {
          title: '3. Cookie e archiviazione tecnica locale',
          body: 'Questo portale non utilizza cookie pubblicitari, di profilazione o di tracciamento di terze parti. Usiamo esclusivamente archiviazione tecnica essenziale nel browser per memorizzare lingua (ES/IT/EN), tema (chiaro/scuro) e sessione Google Sign-In, senza banner invasivi.',
        },
        {
          title: '4. Sub-responsabili, sede dei server e conservazione',
          items: [
            'Infrastruttura Google Cloud / Firebase (regione us-east1): Firebase Authentication, Cloud Firestore e Cloud Run',
            'Notifiche redazionali interne (webhook configurati dall’amministrazione): trasmettono solo i metadati essenziali dell’invio al canale redazionale',
            'Conservazione: bozze e invii non pubblicati restano archiviati fino alla tua richiesta di cancellazione o per massimo 24 mesi di inattività dell’account; gli articoli pubblicati mantengono il registro editoriale e di paternità',
          ],
        },
        {
          title: '5. Diritti di accesso, rettifica e cancellazione',
          body: 'Puoi modificare il tuo profilo dal portale o richiedere accesso, portabilità o cancellazione definitiva dell’account e dei dati scrivendo a info@pixelco.us. Evadiamo ogni richiesta entro massimo 15 giorni lavorativi.',
        },
      ],
    },
    terms: {
      title: 'Termini di invio e licenze',
      subtitle: 'Condizioni di originalità, esclusiva temporanea, Creative Commons e materiali stampa o sponsorizzati',
      updated: '26 dicembre 2026',
      sections: [
        {
          title: '1. Originalità e finestra di revisione (collaboratori)',
          body: 'Inviando un articolo completo dichiari che si tratta di un’opera originale e inedita di cui detieni tutti i diritti. Durante la valutazione editoriale vige una finestra di esclusiva di 10 giorni lavorativi; trascorso tale periodo senza risposta di accettazione, puoi pubblicarlo altrove.',
        },
        {
          title: '2. Licenza Creative Commons (CC BY 4.0) ed esclusioni',
          body: 'Salvo diverso accordo scritto per incarichi retribuiti, gli articoli editoriali approvati e pubblicati su pixelcoblog.com o pixelco.it sono distribuiti con licenza Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0), citando sempre l’autore e il link a Pixelco.',
          items: [
            'Sono espressamente esclusi da CC BY 4.0 i loghi e gli isotipi di Pixelco',
            'Sono escluse le fotografie, i render e i materiali grafici provenienti da press kit di terzi',
            'Sono esclusi i contenuti sponsorizzati, i publiredazionali e le campagne pubblicitarie',
          ],
        },
        {
          title: '3. Comunicati stampa ed embargi (agenzie e aziende)',
          body: 'L’invio di comunicati gratuiti autorizza Pixelco a valutarli, riassumerli, adattarli tra spagnolo e italiano e utilizzare i materiali grafici collegati a fini informativi, senza obbligo di pubblicazione. Gli embargi vengono rispettati fino alla data e ora indicate salvo pubblicazione anticipata da terzi.',
        },
        {
          title: '4. Contenuti sponsorizzati, link e compensi',
          body: 'Ogni collaborazione commerciale richiede coerenza tematica, chiara etichetta per il lettore e attributo rel="sponsored" sui link in uscita. Le collaborazioni freelance retribuite maturano compenso solo previo incarico o accordo scritto con la direzione editoriale.',
        },
      ],
    },
  },
  footer: {
    summary: 'Scienza, tecnologia e innovazione spiegate con chiarezza e metodo.',
    editionsTitle: 'Edizioni',
    contactsTitle: 'Contatti ufficiali',
    general: 'Generale / Redazione',
    press: 'Ufficio stampa',
    ads: 'Pubblicità e sponsorizzazioni',
    policiesTitle: 'Policy e trasparenza',
    aiPolicy: 'Politica IA',
    privacy: 'Informativa privacy',
    terms: 'Termini del servizio',
    about: 'Chi siamo',
    copyright: '© 2006–2026 Pixelco · Tutti i diritti riservati.',
  },
};

const EN: Translations = {
  brandSubtitle: 'Desk & Press',
  brandTagline: 'Science, technology & innovation · ES / IT',
  anniversaryBadge: '20 years of Pixelco',
  anniversaryText: 'Two decades covering science and technology in Spanish and Italian (2006–2026)',
  nav: {
    home: 'Home',
    guidelines: 'Guidelines',
    submit: 'Submit',
    mySubmissions: 'My submissions',
    profile: 'My profile',
    editorial: 'Editorial desk',
    signIn: 'Sign in with Google',
    signOut: 'Sign out',
    notifications: 'Notifications',
    noNotifications: 'No notifications yet.',
    markAllRead: 'Mark all read',
    switchThemeToDark: 'Switch to dark theme',
    switchThemeToLight: 'Switch to light theme',
    menu: 'Menu',
  },
  auth: {
    openInBrowser: 'Open in Browser to Sign In',
    popupBlockedHint: 'If the Google popup was blocked or you are in an embedded preview, open the portal in a standalone tab.',
    signInPromptTitle: 'Sign in with Google',
    signInPromptBody: 'The homepage and editorial guidelines are public. Sign in to create your profile, submit articles or press releases, and track review status privately.',
    signInToSave: 'Continue with Google',
  },
  landing: {
    kicker: 'Unified portal · pixelcoblog.com & pixelco.it',
    title: 'Write for our newsroom or send press releases',
    subtitle: 'One portal for journalists, contributors, PR agencies, and companies reaching Pixelco readers in Spanish and Italian',
    contributorTitle: 'Contributors & Authors',
    contributorBadge: 'Editorial · Articles',
    contributorDesc: 'Pitch stories or submit full articles covering science, technology, AI, software, design, and digital culture.',
    contributorPoints: [
      'Pitches or full Markdown drafts with live sanitized preview',
      'Target pixelcoblog.com (ES), pixelco.it (IT), or both editions',
      'Voluntary byline, paid freelance, or open to discussion',
      'Real-time status tracking and direct feedback from editors',
    ],
    contributorCta: 'Join as a contributor',
    contributorSecondary: 'Send a pitch',
    agencyTitle: 'Agencies & Companies',
    agencyBadge: 'Pressroom & commercial',
    agencyDesc: 'Submit free press releases for editorial consideration or inquire about sponsored content and advertising campaigns.',
    agencyPoints: [
      'Free press releases with embargo scheduling (date, time & time zone)',
      'Flag availability of review units, demos, or spokespeople',
      'Link external press kits, high-resolution images, and fact sheets',
      'Dedicated path for sponsored content and advertising inquiries',
    ],
    agencyCta: 'Register agency or company',
    agencySecondary: 'Send press release',
    editionsHeading: 'Two editions, one editorial standard',
    esEditionDesc: '“La tecnología, con perspectiva” — Spanish edition since 2006: news, in-depth analysis, software guides, AI, science, and digital culture.',
    itEditionDesc: '“Tecnologia spiegata con chiarezza e metodo” — Italian edition covering science, AI, software engineering, and innovation.',
    sectionsHeading: 'Editorial sections',
    standardsHeading: 'Pixelco editorial standards',
    aiStandardTitle: 'AI transparency',
    aiStandardBody: 'Every submission includes a mandatory AI usage disclosure aligned with Pixelco’s AI policy.',
    humanStandardTitle: 'Human verification',
    humanStandardBody: 'Nothing is published without human verification of sources, figures, quotes, and editorial context.',
    independenceStandardTitle: 'Editorial independence',
    independenceStandardBody: 'Free press releases are judged on news value; sponsored pieces are always clearly labeled.',
    translationStandardTitle: 'ES ↔ IT adaptation',
    translationStandardBody: 'Optionally authorize translation and adaptation between pixelcoblog.com and pixelco.it with proper attribution.',
    guidelinesCta: 'Read full guidelines',
    heroPrimaryCta: 'Submit article or press release',
    heroSecondaryCta: 'Read editorial guidelines',
    anniversaryColophon: 'Two decades covering science, technology, and innovation in Spanish and Italian (2006–2026)',
    preview: {
      deskLabel: 'Newsroom desk',
      dispatchId: 'PXL-2026-0418',
      status: 'In review',
      type: 'Press release',
      headline: 'AI heat pushes data centers toward liquid cooling',
      byline: 'Pixelco Desk · Technology & AI',
      embargoLabel: 'Synced embargo',
      embargoDate: 'May 14 · 15:00 CEST',
      aiLabel: 'AI disclosure verified',
      stepReceived: 'Received',
      stepReview: 'In review',
      stepPublished: 'Published',
    },
  },
  guidelines: {
    title: 'Editorial & pressroom guidelines',
    subtitle: 'Editorial standards, formats, response windows, embargoes, and commercial rules for pixelcoblog.com and pixelco.it',
    contribTitle: 'For contributors & authors',
    contribItems: [
      'We accept concise pitches (150–300 words) and full original, unpublished articles (800–2,000 words)',
      'A 10-business-day exclusivity window applies while we review unpublished drafts; if no reply is sent, rights return fully to you',
      'Paid freelance rates apply only upon written commission or prior agreement; we also welcome voluntary byline contributions',
      'Back up technical and scientific claims with primary sources, papers, or verifiable documentation',
      'Share images and graphics only via external links (Drive, Dropbox, official pressroom) with clear usage rights',
    ],
    agencyTitle: 'For PR agencies & companies',
    agencyItems: [
      'Free press releases are reviewed under independent editorial judgment; submission does not guarantee publication',
      'We recommend at least 24 hours advance notice for embargoed releases, including exact date, time, and IANA time zone',
      'Embargoes are honored until the specified lift time unless leaked publicly by third parties; never send trade secrets or passwords',
      'Include external links to press kits, high-res visuals, logos, and fact sheets with editorial clearance',
      'Indicate whether review units, guided demos, or executive spokespeople are available',
    ],
    aiTitle: 'AI usage rules summary',
    aiItems: [
      'Generative AI is allowed only as a supporting aid (outlines, copy-editing, draft translation); 100% AI-generated articles and simulated reviews or interviews are prohibited',
      'If you select AI-assisted or synthetic media, you must explain in writing which tool was used and how facts were verified',
      'Uploading embargoed materials, confidential information, or third-party personal data to public AI services is prohibited',
      'Synthetic imagery or media must be disclosed and never presented as documentary photography of real events',
    ],
    embargoTitle: 'Embargo handling',
    embargoBody: 'Enabling an embargo (24h minimum notice recommended) flags the submission in the editorial queue with automatic conversion across Bogotá, Madrid, Rome, and UTC, honored unless disclosed publicly elsewhere first.',
    commercialTitle: 'Sponsored content & advertising',
    commercialBody: 'Sponsored pieces are accepted only for aligned topics (science, tech, software, design). Every commercial piece is clearly labeled, uses rel="sponsored" links, and excludes speculative crypto, gambling, malware, or unverified medical/technical claims.',
    contactsTitle: 'Official contacts',
  },
  profile: {
    title: 'My profile',
    subtitle: 'Set up your profile once and submit right away. Profiles are strictly private to you and the Pixelco editorial team.',
    savedOk: 'Profile saved successfully.',
    goToSubmit: 'Create my first submission',
    primaryTrackLabel: 'How are you mainly joining?',
    contributorOption: 'Contributor / Author',
    agencyOption: 'PR Agency / Company',
    enableBothLabel: 'Also enable the second profile on this account',
    enableBothHint: 'Handy if you write articles and also send press releases for a brand or organization.',
    displayName: 'Full name',
    preferredLang: 'Preferred interface language',
    verificationLabel: 'Verification status',
    contribSectionTitle: 'Contributor / Author Profile',
    publicByline: 'Public byline',
    contactEmail: 'Contact email',
    country: 'Country',
    timezone: 'Time zone',
    spokenLanguages: 'Writing languages (comma-separated)',
    targetEditions: 'Target editions',
    categories: 'Topics of interest',
    bio: 'Short bio & experience',
    bioHint: 'Summarize your expertise and background (max 1,500 characters).',
    portfolioUrl: 'Portfolio or website (optional)',
    socialLinks: 'Professional profiles (optional)',
    modality: 'Preferred collaboration mode',
    indicativeRate: 'Indicative freelance rate (optional)',
    agencySectionTitle: 'Agency / Company Profile',
    orgType: 'Organization type',
    orgName: 'Agency, company, or institution name',
    website: 'Official website',
    contactName: 'Primary contact name',
    contactRole: 'Role / title',
    pressEmail: 'Press email',
    phone: 'Phone (optional)',
    representedBrands: 'Represented brands / clients (optional)',
    sectors: 'Primary sectors / beats',
    regions: 'Markets / regions covered',
    submissionTypes: 'Typical submission types',
    saveBtn: 'Save profile',
    savingBtn: 'Saving...',
  },
  submissionForm: {
    newTitle: 'New editorial or press submission',
    editTitle: 'Edit & resubmit',
    subtitle: 'Fill in the details and inspect the preview before submitting. Track progress anytime in My Submissions.',
    trackLabel: 'Submission track',
    typeLabel: 'Content type',
    modalityLabel: 'Collaboration / tier',
    editionsLabel: 'Target edition(s)',
    editionsHint: 'Select one or both Pixelco editions.',
    contentLangLabel: 'Original text language',
    allowTranslationLabel: 'I authorize Pixelco to translate and adapt this piece between pixelcoblog.com (ES) and pixelco.it (IT) with credit.',
    categoryLabel: 'Primary section',
    titleLabel: 'Headline / title',
    titleHint: 'Clear, direct, no clickbait (max 220 characters).',
    excerptLabel: 'Excerpt / executive summary',
    excerptHint: '1–3 sentence summary for editors (max 600 characters).',
    bodyLabel: 'Body (Markdown)',
    bodyHint: 'Supports headings (##), bold, lists, quotes, and links. Preview is sanitized automatically.',
    tagsLabel: 'Tags (comma-separated)',
    tagsHint: 'Example: AI, hardware, Europe, Latin America',
    indicativeRateLabel: 'Indicative rate (optional)',
    commercialBudgetLabel: 'Estimated budget (optional)',
    desiredDatesLabel: 'Desired publish / campaign dates',
    brandOrClientLabel: 'Brand or client',
    marketRegionLabel: 'Primary market / region',
    linksTitle: 'External images, press kits & sources',
    linksHint: 'Add https:// links (Google Drive, Dropbox, WeTransfer, official pressroom, papers).',
    addLink: 'Add link',
    linkLabel: 'Label',
    linkUrl: 'URL (https://...)',
    linkKind: 'Kind',
    remove: 'Remove',
    embargoTitle: 'Embargo control',
    hasEmbargoLabel: 'This press release or announcement is under embargo',
    embargoDateLabel: 'Embargo lift date & time',
    embargoTzLabel: 'Embargo time zone',
    dstWarning: 'Warning: this time falls in a DST transition gap or overlap. Verify the converted times below.',
    offersTitle: 'Available newsroom resources',
    offersReviewUnit: 'Review unit available for testing',
    offersDemo: 'Early access or guided demo available',
    offersSpokesperson: 'Spokesperson / executive interview available',
    pressContactNotes: 'Press contact notes (optional)',
    aiTitle: 'Mandatory AI usage disclosure',
    aiHint: 'Required under Pixelco’s AI policy. 100% AI-generated copy and simulated reviews or interviews are not accepted.',
    aiDetailsLabel: 'AI usage details and human verification',
    aiDetailsPlaceholder: 'E.g., Tool X used for outline or draft translation; all figures and quotes checked against the primary paper.',
    aiDetailsRequiredError: 'Please explain how AI was used and how facts were verified (at least 10 characters).',
    aiConfidentialityLabel: 'I confirm I did not upload confidential, embargoed, or third-party personal data to public AI services.',
    confirmTitle: 'Editorial confirmations',
    originalityLabel: 'I confirm this material is original and unpublished (or that I legitimately represent the brand/agency) and hold usage rights.',
    conflictLabel: 'Potential conflicts of interest (optional)',
    policyLabel: 'I have read and agree to Pixelco’s editorial guidelines, AI usage policy, and submission terms.',
    policyLinkGuidelines: 'Editorial guidelines',
    policyLinkAi: 'AI policy',
    policyLinkTerms: 'Terms & licensing',
    submitBtn: 'Submit to newsroom',
    resubmitBtn: 'Save & resubmit',
    savingBtn: 'Submitting...',
    writeTab: 'Write',
    previewTab: 'Preview',
    wordsCount: 'words',
    errorRequired: 'Please complete this required field.',
    errorUrl: 'Enter a valid URL starting with https:// or http://.',
    errorEdition: 'Select at least one target edition.',
    errorEmail: 'Enter a valid email address (you@example.com).',
    createdSuccess: 'Submission received. Our editors will review it shortly.',
    updatedSuccess: 'Changes saved and resubmitted for review.',
    pressDisclaimer: 'Note: free press releases are assessed independently; submission does not guarantee publication.',
  },
  mySubmissions: {
    title: 'My submissions',
    subtitle: 'Private history of your pitches, articles, press releases, and commercial inquiries',
    empty: 'You have not submitted anything yet.',
    newCta: 'Create new submission',
    filterAll: 'All',
    openDetail: 'View details',
    editResubmit: 'Edit / resubmit',
  },
  detail: {
    back: 'Back',
    editBtn: 'Edit & resubmit',
    statusStepper: 'Editorial progress',
    publishedUrls: 'Published links',
    embargoBanner: 'Active embargo',
    embargoLifted: 'Embargo lifted',
    aiDisclosureTitle: 'AI usage disclosure',
    linksTitle: 'External assets & sources',
    offersTitle: 'Offered resources',
    translationYes: 'Cross-edition ES ↔ IT adaptation authorized',
    translationNo: 'Selected edition(s) only',
    commentsTitle: 'Conversation with editors',
    commentsEmpty: 'No messages yet.',
    commentPlaceholder: 'Write a message visible to author/agency and editors...',
    sendComment: 'Send message',
    internalNotesTitle: 'Private internal notes (editors only)',
    internalNotesHint: 'Never visible to contributors, agencies, or companies.',
    internalNotesEmpty: 'No internal notes yet.',
    notePlaceholder: 'Add a private fact-check or coordination note...',
    addNote: 'Save internal note',
    editorialActionsTitle: 'Editorial actions',
    statusSelect: 'Submission status',
    publishedEsUrl: 'Published URL on pixelcoblog.com (ES)',
    publishedItUrl: 'Published URL on pixelco.it (IT)',
    saveStatusBtn: 'Update status',
    statusSaved: 'Status updated.',
    exportTitle: 'Export for WordPress',
    copyGutenberg: 'Copy Gutenberg HTML',
    copyMarkdown: 'Copy Markdown + frontmatter',
    downloadHtml: 'Download .html',
    downloadMd: 'Download .md',
    copied: 'Copied',
    authorRoleAuthor: 'Author / Agency',
    authorRoleEditor: 'Pixelco Desk',
  },
  editorial: {
    title: 'Editorial desk',
    subtitle: 'Centralized review for articles, press releases, commercial inquiries, profiles, and team permissions',
    accessDenied: 'This area is restricted to the Pixelco editorial team.',
    tabQueue: 'Queue',
    tabDirectory: 'Directory',
    tabSettings: 'Team & webhooks',
    kpiReceived: 'Received',
    kpiInReview: 'In review',
    kpiChanges: 'Changes req.',
    kpiEmbargo: 'Active embargo',
    kpiCommercial: 'Commercial',
    kpiPublished: 'Published',
    filterSearch: 'Search',
    filterTrack: 'Track',
    filterType: 'Type',
    filterEdition: 'Edition',
    filterStatus: 'Status',
    filterEmbargoOnly: 'Embargo only',
    emptyQueue: 'No submissions match your filters.',
    tableDate: 'Date',
    openReview: 'Review',
    dirEmpty: 'No profiles registered yet.',
    dirSubmissionsCount: 'Submissions',
    dirVerification: 'Verification',
    dirSaveStatus: 'Save status',
    dirNotesTitle: 'Private profile notes',
    dirAddNote: 'Add note',
    dirNotePlaceholder: 'Private note on accreditation or history...',
    teamTitle: 'Editorial team permissions',
    teamHint: 'Add authorized Google emails and assign review scopes.',
    addEditorBtn: 'Add / update editor',
    editorEmailLabel: 'Email address (Google)',
    editorNameLabel: 'Name',
    editorRoleLabel: 'Role',
    editorScopesLabel: 'Assigned scopes',
    removeEditor: 'Remove',
    confirmRemoveTitle: 'Remove team member',
    confirmRemoveBody: 'Revoke editorial access for',
    cancel: 'Cancel',
    confirm: 'Confirm',
    webhooksTitle: 'Outgoing webhook alerts',
    webhooksHint: 'Notify Slack, Discord, Telegram, or an HTTPS endpoint on new submissions, status changes, or comments.',
    webhooksEnabled: 'Enable outgoing webhook notifications',
    webhooksProvider: 'Provider',
    webhooksUrl: 'Webhook URL (HTTPS)',
    webhooksChatId: 'Telegram Chat ID (Telegram only)',
    webhooksEvents: 'Events to notify',
    webhooksSave: 'Save settings',
    webhooksTest: 'Test webhook',
    webhooksSaved: 'Webhook settings saved.',
    webhooksTestOk: 'Test notification delivered.',
  },
  enums: {
    status: {
      received: 'Received',
      in_review: 'In review',
      changes_requested: 'Changes requested',
      approved: 'Approved',
      published: 'Published',
      rejected: 'Rejected',
    },
    submissionType: {
      pitch: 'Pitch / Proposal',
      article: 'Full article',
      press_release: 'Press release',
      sponsored: 'Sponsored content',
      advertising: 'Advertising / campaign',
    },
    aiDisclosure: {
      none: 'No generative AI used',
      assisted_human_verified: 'AI-assisted, human-reviewed & verified',
      includes_synthetic_media: 'Includes synthetic imagery or media (requires labeling)',
    },
    contribModality: {
      voluntary: 'Voluntary / byline credit',
      paid: 'Paid / freelance',
      both: 'Open to terms',
    },
    contribVerification: {
      pending: 'Pending',
      verified: 'Verified',
      restricted: 'Restricted',
    },
    agencyOrgType: {
      pr_agency: 'PR Agency',
      company: 'Company / Startup',
      institution: 'Institution / University',
    },
    agencyCapability: {
      press_release: 'Press releases',
      sponsored: 'Sponsored content',
      advertising: 'Advertising & campaigns',
    },
    agencyVerification: {
      pending: 'Pending',
      accredited: 'Accredited',
      restricted: 'Restricted',
    },
    linkKind: {
      images: 'Images',
      press_kit: 'Press kit',
      document: 'Document',
      source: 'Source / paper',
      other: 'Other',
    },
    scope: {
      all: 'All',
      es: 'pixelcoblog.com (ES)',
      it: 'pixelco.it (IT)',
      commercial: 'Commercial / Sponsored',
    },
    category: {
      'Audio y video': 'Audio & video',
      'Inteligencia artificial': 'Artificial intelligence',
      'Tecnología': 'Technology',
      'Software y desarrollo': 'Software & development',
      'Diseño y creatividad': 'Design & creativity',
      'Ciencia y futuro': 'Science & future',
      'Cultura digital': 'Digital culture',
      'Noticias': 'News',
    },
  },
  policies: {
    hubTitle: 'Guidelines & policy center',
    hubSubtitle: 'Editorial standards, AI usage policy, portal privacy notice, and submission terms for pixelcoblog.com and pixelco.it',
    tabGuidelines: 'Editorial guidelines',
    tabAi: 'AI policy',
    tabPrivacy: 'Privacy',
    tabTerms: 'Terms & licensing',
    updatedLabel: 'Last updated',
    externalRefTitle: 'Published documents on pixelcoblog.com',
    ai: {
      title: 'AI Usage Policy',
      subtitle: 'Binding rules for Pixelco editors, external contributors, PR agencies, and press submissions',
      updated: 'December 26, 2026 (editorial baseline: November 9, 2026)',
      sections: [
        {
          title: '1. Permitted support vs. prohibited uses',
          body: 'Pixelco Tech uses and permits generative AI strictly as a supporting tool to structure outlines, refine copy, summarize public documents, or draft translations between Spanish and Italian. AI tools make mistakes and never replace journalistic judgment.',
          items: [
            'Submitting 100% AI-generated articles without genuine human authorship and verification is prohibited',
            'Simulating interviews, user experiences, or hardware/software tests not personally conducted is prohibited',
            'Presenting synthetic images, audio, or video as documentary photography or real-event recordings is prohibited',
          ],
        },
        {
          title: '2. Mandatory disclosure and human verification',
          body: 'Every submission requires an AI usage declaration. Whenever AI assistance or synthetic media is selected, you must explain in writing which tool was used and how facts were verified.',
          items: [
            'AI output is not a documentary source: dates, statistics, quotes, and links must be checked against primary sources',
            'Assisted translations are drafts and must be reviewed for technical accuracy, meaning, and local context',
            'Nothing is published raw from a model; the credited author and Pixelco retain editorial accountability',
          ],
        },
        {
          title: '3. Synthetic imagery and multimedia',
          body: 'Any illustration or visual asset generated or substantially altered with AI must be disclosed upon submission. Where confusion with real photography is possible, a visible label is shown from first exposure.',
        },
        {
          title: '4. Confidentiality of embargoes and sources',
          body: 'Uploading embargoed press releases, confidential third-party materials, passwords, unnecessary personal data, or protected source information into public AI services is prohibited. By submitting, you confirm compliance with this rule.',
        },
      ],
    },
    privacy: {
      title: 'Portal Privacy Policy',
      subtitle: 'Personal data handling for contributors, PR agencies, companies, and editors using Pixelco Desk & Press',
      updated: 'December 26, 2026',
      sections: [
        {
          title: '1. Data controller and legal framework',
          body: 'The data controller for this portal is Pixelco / Pixelco Tech (privacy and legal contact: info@pixelco.us). This notice complies with the EU General Data Protection Regulation (GDPR) for users in Spain and Italy and applicable Latin American Habeas Data laws (including Colombia).',
        },
        {
          title: '2. Data collected and purpose',
          items: [
            'Google Sign-In: name, verified email, account ID, and profile picture (strictly for authentication)',
            'Contributor or agency profile: public byline, bio, professional links, organization details, press contact, and represented brands',
            'Submissions & workflow: pitches, Markdown drafts, external links, embargo schedules, AI disclosures, and editor threads',
            'We never sell or rent personal data or use it for advertising profiling',
          ],
        },
        {
          title: '3. Cookies and essential local storage',
          body: 'This portal uses no advertising, analytics, or third-party tracking cookies. Only essential browser storage is used to remember interface language (ES/IT/EN), theme preference (light/dark), and your active Google Sign-In session, eliminating intrusive consent banners.',
        },
        {
          title: '4. Subprocessors, hosting region, and retention',
          items: [
            'Google Cloud / Firebase infrastructure (us-east1 region): Firebase Authentication, Cloud Firestore, and Cloud Run',
            'Outgoing editorial webhooks (admin-configured): transmit only submission metadata to internal newsroom channels',
            'Retention: unpublished drafts and submissions are kept until deletion request or 24 months of account inactivity; published pieces retain editorial and byline records',
          ],
        },
        {
          title: '5. Access, correction, and deletion rights',
          body: 'You can edit your profile anytime in the portal or request access, portability, or permanent account and data deletion by emailing info@pixelco.us. Requests are fulfilled within at most 15 business days.',
        },
      ],
    },
    terms: {
      title: 'Submission Terms & Licensing',
      subtitle: 'Originality, review exclusivity window, Creative Commons licensing, press releases, and sponsored content rules',
      updated: 'December 26, 2026',
      sections: [
        {
          title: '1. Originality and review window (contributors)',
          body: 'By submitting a full article you warrant it is an original, unpublished work to which you hold full rights. A 10-business-day exclusivity window applies during editorial review; if no acceptance decision is sent within that window, you are free to publish elsewhere.',
        },
        {
          title: '2. Creative Commons (CC BY 4.0) and exclusions',
          body: 'Unless otherwise agreed in writing for commissioned work, approved editorial articles published on pixelcoblog.com or pixelco.it are licensed under Creative Commons Attribution 4.0 International (CC BY 4.0), with credit to the author and a link to Pixelco.',
          items: [
            'Pixelco wordmarks, logos, and isotipos are expressly excluded from CC BY 4.0',
            'Third-party press kit photography, renders, and brand graphics are excluded',
            'Sponsored content, advertorials, and advertising campaigns are excluded',
          ],
        },
        {
          title: '3. Press releases and embargoes (agencies & companies)',
          body: 'Submitting free press releases grants Pixelco permission to evaluate, summarize, adapt between Spanish and Italian, and publish linked press assets for news coverage, without guaranteeing publication. Embargoes are honored until the lift time unless leaked publicly by third parties.',
        },
        {
          title: '4. Sponsored content, links, and freelance fees',
          body: 'Commercial collaborations require topic alignment, visible reader labeling, and rel="sponsored" on outbound links. Paid freelance fees apply only under a prior written commission or agreement with Pixelco editors.',
        },
      ],
    },
  },
  footer: {
    summary: 'Science, technology, and innovation covered with editorial rigor in Spanish and Italian.',
    editionsTitle: 'Editions',
    contactsTitle: 'Official contacts',
    general: 'Editorial / General',
    press: 'Pressroom',
    ads: 'Advertising & sponsors',
    policiesTitle: 'Policies',
    aiPolicy: 'AI usage policy',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    about: 'About Pixelco Tech',
    copyright: '© 2006–2026 Pixelco · All rights reserved.',
  },
};

export const TRANSLATIONS: Record<Language, Translations> = { es: ES, it: IT, en: EN };

export function detectInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'es' || q === 'it' || q === 'en') return q;
    const saved = localStorage.getItem('pixelco-lang');
    if (saved === 'es' || saved === 'it' || saved === 'en') return saved;
    const nav = (navigator.language || 'es').toLowerCase();
    if (nav.startsWith('it')) return 'it';
    if (nav.startsWith('en')) return 'en';
  } catch {
    // ignore storage errors
  }
  return 'es';
}
