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
    confirmTitle: string;
    originalityLabel: string;
    conflictLabel: string;
    policyLabel: string;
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
  anniversaryBadge: '20 AÑOS DE PIXELCO',
  anniversaryText: 'Dos décadas contando la ciencia y la tecnología en español e italiano (2006–2026).',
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
    subtitle: 'Un único espacio para periodistas, divulgadores, desarrolladores, agencias de comunicación y empresas que desean llegar a las audiencias de Pixelco en español e italiano.',
    contributorTitle: 'Colaboradores y Autores',
    contributorBadge: 'Editorial · Artículos',
    contributorDesc: 'Envía propuestas o artículos completos de ciencia, tecnología, IA, software, diseño y cultura digital. Aceptamos colaboraciones voluntarias y freelance.',
    contributorPoints: [
      'Propuestas (pitches) o borradores completos en Markdown con vista previa.',
      'Elige pixelcoblog.com (ES), pixelco.it (IT) o ambas ediciones.',
      'Modalidad voluntaria con firma, remunerada o abierta a acuerdo.',
      'Seguimiento de estados y diálogo directo con el equipo editorial.',
    ],
    contributorCta: 'Apuntarme como colaborador',
    contributorSecondary: 'Enviar propuesta',
    agencyTitle: 'Agencias y Empresas',
    agencyBadge: 'Sala de prensa y comercial',
    agencyDesc: 'Comparte comunicados de prensa gratuitos bajo criterio editorial o coordina propuestas de contenido patrocinado y campañas publicitarias.',
    agencyPoints: [
      'Comunicados gratuitos con control de embargo (fecha, hora y zona horaria).',
      'Opción de ofrecer equipos de prueba, demos o voceros para entrevista.',
      'Enlaces directos a press kits, imágenes en alta resolución y fichas técnicas.',
      'Canal dedicado para contenido patrocinado y consultas de publicidad.',
    ],
    agencyCta: 'Registrar agencia o empresa',
    agencySecondary: 'Enviar comunicado',
    editionsHeading: 'Dos ediciones, un mismo criterio editorial',
    esEditionDesc: 'Edición en español desde 2006. Noticias, análisis profundos, guías prácticas de software, IA, ciencia y cultura digital para Latinoamérica y España.',
    itEditionDesc: 'Edizione italiana. Tecnologia spiegata con chiarezza e metodo: scienza, intelligenza artificiale, sviluppo software e innovazione per i lettori in Italia.',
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
  },
  guidelines: {
    title: 'Guías editoriales y política de envíos',
    subtitle: 'Cómo evaluamos artículos, propuestas, comunicados de prensa y consultas comerciales en pixelcoblog.com y pixelco.it.',
    contribTitle: 'Para colaboradores y autores',
    contribItems: [
      'Aceptamos tanto propuestas breves (pitches) como artículos completos originales e inéditos.',
      'Indica si buscas publicación voluntaria con firma, tarifa freelance orientativa o acuerdo según formato.',
      'Respalda tus afirmaciones técnicas o científicas con fuentes primarias, papers o documentación verificable.',
      'Incluye imágenes o material gráfico solo mediante enlaces externos (Drive, Dropbox, web oficial) con permisos de uso claros.',
    ],
    agencyTitle: 'Para agencias de comunicación y empresas',
    agencyItems: [
      'Los comunicados de prensa gratuitos son recibidos y evaluados bajo criterio editorial; el envío no garantiza su publicación.',
      'Señala con precisión cualquier fecha y hora de embargo junto con su zona horaria (ej. Europe/Madrid, Europe/Rome o America/Bogota).',
      'Adjunta enlaces externos a press kits, imágenes en alta resolución, logos o fichas técnicas.',
      'Puedes indicar si ofreces unidades de prueba (review units), demostraciones guiadas o voceros para entrevista.',
    ],
    aiTitle: 'Política de uso de Inteligencia Artificial',
    aiItems: [
      'Pixelco utiliza IA únicamente como herramienta de apoyo y exige verificación y responsabilidad editorial humana.',
      'Las respuestas de IA no constituyen fuentes documentales: los datos, fechas, citas y estadísticas deben contrastarse con fuentes originales.',
      'Las traducciones automáticas son borradores que se revisan en sentido, claridad y referencias locales.',
      'Cualquier ilustración, imagen o recurso sintético debe declararse para su etiquetado visible desde la primera exposición.',
    ],
    embargoTitle: 'Manejo de embargos',
    embargoBody: 'Cuando activas un embargo, nuestro equipo ve una alerta destacada en la cola de revisión junto con la conversión automática a Bogotá, Madrid, Roma y UTC. Aun así, recuerda no incluir información confidencial sensible en campos públicos ni contraseñas.',
    commercialTitle: 'Contenido patrocinado y publicidad',
    commercialBody: 'Las propuestas de contenido patrocinado (publinotas) y campañas publicitarias se tramitan por un canal comercial diferenciado y siempre se etiquetan de forma transparente para el lector conforme al código ético de Pixelco.',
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
    aiHint: 'Requerido conforme a la Política de uso de Inteligencia Artificial de Pixelco.',
    aiDetailsLabel: 'Detalle breve del uso de IA (opcional, recomendado si aplica)',
    confirmTitle: 'Confirmaciones editoriales',
    originalityLabel: 'Confirmo que el material es original o cuento con derechos y autorización para compartirlo con Pixelco.',
    conflictLabel: 'Declaración de posibles conflictos de interés (opcional)',
    policyLabel: 'He leído y acepto las guías editoriales y la Política de uso de IA de Pixelco.',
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
    subtitle: 'Historial privado de tus propuestas, artículos, comunicados y consultas comerciales.',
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
    embargoBanner: 'EMBARGO ACTIVO',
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
    copied: '¡Copiado!',
    authorRoleAuthor: 'Autor / Agencia',
    authorRoleEditor: 'Redacción Pixelco',
  },
  editorial: {
    title: 'Panel de redacción',
    subtitle: 'Revisión centralizada de artículos, comunicados de prensa, solicitudes comerciales, perfiles y equipo.',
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
    filterSearch: 'Buscar título, autor o marca...',
    filterTrack: 'Canal',
    filterType: 'Tipo',
    filterEdition: 'Edición',
    filterStatus: 'Estado',
    filterEmbargoOnly: 'Solo con embargo',
    emptyQueue: 'No hay envíos que coincidan con estos filtros.',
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
  anniversaryBadge: '20 ANNI DI PIXELCO',
  anniversaryText: 'Due decenni raccontando la scienza e la tecnologia in spagnolo e in italiano (2006–2026).',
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
    subtitle: 'Un unico spazio per giornalisti, divulgatori, sviluppatori, agenzie di comunicazione e aziende che vogliono raggiungere i lettori di Pixelco in italiano e spagnolo.',
    contributorTitle: 'Collaboratori e Autori',
    contributorBadge: 'Editoriale · Articoli',
    contributorDesc: 'Invia proposte o articoli completi di scienza, tecnologia, IA, software, design e cultura digitale. Accettiamo collaborazioni volontarie e freelance.',
    contributorPoints: [
      'Proposte (pitch) o bozze complete in Markdown con anteprima.',
      'Scegli pixelco.it (IT), pixelcoblog.com (ES) o entrambe le edizioni.',
      'Modalità volontaria con firma, retribuita o aperta ad accordo.',
      'Monitoraggio degli stati e dialogo diretto con la redazione.',
    ],
    contributorCta: 'Iscriviti come collaboratore',
    contributorSecondary: 'Invia una proposta',
    agencyTitle: 'Agenzie e Aziende',
    agencyBadge: 'Sala stampa e commerciale',
    agencyDesc: 'Condividi comunicati stampa gratuiti soggetti a valutazione editoriale oppure coordina contenuti sponsorizzati e campagne pubblicitarie.',
    agencyPoints: [
      'Comunicati gratuiti con gestione embargo (data, ora e fuso orario).',
      'Opzione per offrire prodotti in prova, demo o portavoce per interviste.',
      'Link diretti a press kit, immagini ad alta risoluzione e schede tecniche.',
      'Canale dedicato per contenuti sponsorizzati e pubblicità.',
    ],
    agencyCta: 'Registra agenzia o azienda',
    agencySecondary: 'Invia comunicato',
    editionsHeading: 'Due edizioni, un unico rigore editoriale',
    esEditionDesc: 'Edizione in lingua spagnola attiva dal 2006. Notizie, analisi, guide pratiche su software, IA, scienza e cultura digitale.',
    itEditionDesc: 'Edizione italiana. Tecnologia spiegata con chiarezza e metodo: scienza, intelligenza artificiale, sviluppo software e innovazione.',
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
  },
  guidelines: {
    title: 'Linee guida editoriali e policy di invio',
    subtitle: 'Come valutiamo articoli, proposte, comunicati stampa e richieste commerciali su pixelcoblog.com e pixelco.it.',
    contribTitle: 'Per collaboratori e autori',
    contribItems: [
      'Accettiamo sia proposte brevi (pitch) sia articoli completi originali e inediti.',
      'Indica se desideri pubblicazione volontaria con firma, tariffa freelance indicativa o accordo.',
      'Supporta affermazioni tecniche e scientifiche con fonti primarie o documentazione verificabile.',
      'Includi immagini solo tramite link esterni (Drive, Dropbox, sito ufficiale) con diritti d’uso chiari.',
    ],
    agencyTitle: 'Per agenzie PR e aziende',
    agencyItems: [
      'I comunicati stampa gratuiti vengono valutati dalla redazione; l’invio non garantisce la pubblicazione.',
      'Indica sempre data, ora e fuso orario di eventuali embargi (es. Europe/Rome, Europe/Madrid, America/Bogota).',
      'Inserisci link esterni a press kit, immagini ad alta risoluzione, loghi e schede tecniche.',
      'Segnala se sono disponibili review unit, demo guidate o portavoce per interviste.',
    ],
    aiTitle: 'Politica di utilizzo dell’Intelligenza Artificiale',
    aiItems: [
      'Pixelco impiega l’IA solo come supporto e richiede revisione e responsabilità editoriale umana.',
      'Le risposte dell’IA non sono fonti documentali: dati, date e statistiche vanno verificati su fonti originali.',
      'Le traduzioni automatiche sono bozze sempre riviste per chiarezza e riferimenti locali.',
      'Ogni immagine o contenuto sintetico va dichiarato per essere etichettato in modo visibile.',
    ],
    embargoTitle: 'Gestione degli embargi',
    embargoBody: 'Attivando l’embargo, la redazione visualizza un avviso evidenziato nella coda di revisione con conversione automatica su Bogotá, Madrid, Roma e UTC.',
    commercialTitle: 'Contenuti sponsorizzati e pubblicità',
    commercialBody: 'Le proposte commerciali e le campagne pubblicitarie passano attraverso un flusso dedicato e sono sempre chiaramente distinte dal giornalismo indipendente.',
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
    aiHint: 'Richiesta secondo la Politica di utilizzo dell’IA di Pixelco.',
    aiDetailsLabel: 'Dettagli brevi sull’uso dell’IA (opzionale)',
    confirmTitle: 'Conferme editoriali',
    originalityLabel: 'Confermo che il materiale è originale o che dispongo dei diritti necessari per condividerlo con Pixelco.',
    conflictLabel: 'Eventuali conflitti d’interesse (opzionale)',
    policyLabel: 'Ho letto e accetto le linee guida editoriali e la politica sull’IA di Pixelco.',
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
    subtitle: 'Archivio privato di proposte, articoli, comunicati stampa e richieste commerciali.',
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
    embargoBanner: 'EMBARGO ATTIVO',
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
    copied: 'Copiato!',
    authorRoleAuthor: 'Autore / Agenzia',
    authorRoleEditor: 'Redazione Pixelco',
  },
  editorial: {
    title: 'Pannello redazione',
    subtitle: 'Revisione unificata di articoli, comunicati stampa, proposte commerciali, profili e team.',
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
    filterSearch: 'Cerca titolo, autore o brand...',
    filterTrack: 'Canale',
    filterType: 'Tipo',
    filterEdition: 'Edizione',
    filterStatus: 'Stato',
    filterEmbargoOnly: 'Solo con embargo',
    emptyQueue: 'Nessun invio corrisponde ai filtri.',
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
  anniversaryBadge: '20 YEARS OF PIXELCO',
  anniversaryText: 'Two decades covering science and technology in Spanish and Italian (2006–2026).',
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
    subtitle: 'One portal for journalists, contributors, PR agencies, and companies reaching Pixelco readers in Spanish and Italian.',
    contributorTitle: 'Contributors & Authors',
    contributorBadge: 'Editorial · Articles',
    contributorDesc: 'Pitch stories or submit full articles covering science, technology, AI, software, design, and digital culture.',
    contributorPoints: [
      'Pitches or full Markdown drafts with live sanitized preview.',
      'Target pixelcoblog.com (ES), pixelco.it (IT), or both editions.',
      'Voluntary byline, paid freelance, or open to discussion.',
      'Real-time status tracking and direct feedback from editors.',
    ],
    contributorCta: 'Join as a contributor',
    contributorSecondary: 'Send a pitch',
    agencyTitle: 'Agencies & Companies',
    agencyBadge: 'Pressroom & commercial',
    agencyDesc: 'Submit free press releases for editorial consideration or inquire about sponsored content and advertising campaigns.',
    agencyPoints: [
      'Free press releases with embargo scheduling (date, time & time zone).',
      'Flag availability of review units, demos, or spokespeople.',
      'Link external press kits, high-resolution images, and fact sheets.',
      'Dedicated path for sponsored content and advertising inquiries.',
    ],
    agencyCta: 'Register agency or company',
    agencySecondary: 'Send press release',
    editionsHeading: 'Two editions, one editorial standard',
    esEditionDesc: 'Spanish edition since 2006. News, analysis, and practical guides on software, AI, science, and digital culture.',
    itEditionDesc: 'Italian edition. Technology explained with clarity and method: science, AI, software engineering, and innovation.',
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
  },
  guidelines: {
    title: 'Editorial guidelines & submission policy',
    subtitle: 'How Pixelco evaluates articles, pitches, press releases, and commercial proposals for pixelcoblog.com and pixelco.it.',
    contribTitle: 'For contributors & authors',
    contribItems: [
      'We accept concise story pitches and full original, unpublished articles.',
      'Specify whether you prefer voluntary byline credit, an indicative freelance rate, or open terms.',
      'Back up technical and scientific claims with primary sources or verifiable documentation.',
      'Share images and media via external links (Drive, Dropbox, official pressroom) with clear usage rights.',
    ],
    agencyTitle: 'For PR agencies & companies',
    agencyItems: [
      'Free press releases are reviewed under independent editorial judgment; submission does not guarantee publication.',
      'Clearly specify any embargo date, time, and IANA time zone.',
      'Include external links to press kits, high-res visuals, logos, and fact sheets.',
      'Indicate whether review units, guided demos, or executive spokespeople are available.',
    ],
    aiTitle: 'AI usage policy',
    aiItems: [
      'AI is treated strictly as a supporting tool; human review and editorial accountability remain mandatory.',
      'AI output is not a documentary source—facts, dates, quotes, and figures must be verified against originals.',
      'Machine translations are drafts reviewed for accuracy, clarity, and local context.',
      'Synthetic images or media must be disclosed so they can be visibly labeled from first exposure.',
    ],
    embargoTitle: 'Embargo handling',
    embargoBody: 'Enabling an embargo flags the submission inside the editorial queue with automatic conversion across Bogotá, Madrid, Rome, and UTC.',
    commercialTitle: 'Sponsored content & advertising',
    commercialBody: 'Sponsored posts and advertising inquiries follow a separate commercial track and are always labeled transparently for readers.',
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
    aiHint: 'Required under Pixelco’s AI usage policy.',
    aiDetailsLabel: 'Brief AI usage details (optional)',
    confirmTitle: 'Editorial confirmations',
    originalityLabel: 'I confirm this material is original or that I hold the rights to share it with Pixelco.',
    conflictLabel: 'Potential conflicts of interest (optional)',
    policyLabel: 'I have read and agree to Pixelco’s editorial guidelines and AI usage policy.',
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
    subtitle: 'Private history of your pitches, articles, press releases, and commercial inquiries.',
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
    embargoBanner: 'ACTIVE EMBARGO',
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
    copied: 'Copied!',
    authorRoleAuthor: 'Author / Agency',
    authorRoleEditor: 'Pixelco Desk',
  },
  editorial: {
    title: 'Editorial desk',
    subtitle: 'Centralized review for articles, press releases, commercial inquiries, profiles, and team permissions.',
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
    filterSearch: 'Search title, author, or brand...',
    filterTrack: 'Track',
    filterType: 'Type',
    filterEdition: 'Edition',
    filterStatus: 'Status',
    filterEmbargoOnly: 'Embargo only',
    emptyQueue: 'No submissions match your filters.',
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
