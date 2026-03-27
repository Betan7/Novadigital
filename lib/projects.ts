export interface ProjectDetail {
  id: string;
  title: string;
  shortDesc: string;
  category: string;
  badge: string;
  icon: string;
  gradient: string;
  tech: string[];
  // Extended detail info
  client: string;
  year: string;
  duration: string;
  fullDesc: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  features: string[];
  images: { emoji: string; caption: string }[];
}

export const PROJECTS: ProjectDetail[] = [
  {
    id: "erp-empresarial",
    title: "Sistema ERP Empresarial",
    shortDesc:
      "Plataforma integral de gestión para empresa manufacturera con módulos de inventario, ventas y RRHH.",
    category: "web",
    badge: "Web App",
    icon: "🏢",
    gradient: "linear-gradient(135deg,#7c3aed,#3b82f6)",
    tech: ["React", "Node.js", "PostgreSQL"],
    client: "Manufactura del Pacífico S.A.S",
    year: "2024",
    duration: "6 meses",
    fullDesc:
      "Desarrollamos un sistema ERP completo desde cero para una empresa manufacturera en Cali con más de 150 empleados. El sistema centraliza todos los procesos del negocio: gestión de inventario en tiempo real, módulo de ventas y CRM, recursos humanos, nómina automática y reportes ejecutivos con dashboards interactivos.",
    challenge:
      "La empresa manejaba sus operaciones con múltiples hojas de Excel desconectadas entre sí, lo que generaba errores costosos, pérdida de información y procesos manuales que consumían horas de trabajo diario. Necesitaban una solución unificada que cualquier empleado pudiera usar sin entrenamiento técnico extenso.",
    solution:
      "Construimos una plataforma web modular con arquitectura de microservicios. Cada módulo puede funcionar de forma independiente, lo que permite escalar según las necesidades. Implementamos una UI intuitiva basada en diseño centrado en el usuario, con permisos por roles, notificaciones automáticas y API REST para integraciones futuras.",
    results: [
      { label: "Reducción de errores", value: "94%" },
      { label: "Ahorro en tiempo operativo", value: "12h/día" },
      { label: "Usuarios activos", value: "150+" },
      { label: "ROI en primer año", value: "3.2x" },
    ],
    features: [
      "Gestión de inventario en tiempo real con alertas de stock",
      "CRM con seguimiento de clientes y oportunidades de venta",
      "Módulo de RRHH y nómina automática",
      "Reportes ejecutivos y dashboards interactivos",
      "Control de acceso por roles y permisos",
      "Integración con facturación electrónica DIAN",
      "App móvil complementaria para supervisores",
    ],
    images: [
      { emoji: "📊", caption: "Dashboard ejecutivo con métricas en tiempo real" },
      { emoji: "📦", caption: "Módulo de inventario con control de stock" },
      { emoji: "👥", caption: "Panel de RRHH y gestión de empleados" },
    ],
  },
  {
    id: "bot-facturacion-dian",
    title: "Bot de Facturación DIAN",
    shortDesc:
      "Automatización del proceso de facturación electrónica con integración directa a la plataforma DIAN Colombia.",
    category: "auto",
    badge: "Automatización",
    icon: "🤖",
    gradient: "linear-gradient(135deg,#06b6d4,#10b981)",
    tech: ["Python", "Selenium", "API DIAN"],
    client: "Distribuciones JM Ltda.",
    year: "2024",
    duration: "2 meses",
    fullDesc:
      "Desarrollamos un bot de automatización empresarial (RPA) que se integra directamente con el sistema de la DIAN para emitir, validar y consultar facturas electrónicas de forma automática. El sistema procesa cientos de facturas diarias sin intervención humana, cumpliendo con todos los estándares fiscales colombianos.",
    challenge:
      "El equipo contable destinaba más de 5 horas diarias al proceso manual de facturación electrónica: ingresar datos, generar PDFs, enviar correos de validación y registrar en la DIAN. Además, los errores humanos generaban devoluciones y multas.",
    solution:
      "Implementamos un sistema RPA con Python que se conecta al ERP existente de la empresa, extrae los datos de venta, genera automáticamente las facturas en formato XML según la norma de la DIAN, las valida, obtiene el CUFE (Código Único de Factura Electrónica) y las envía al cliente por correo. Todo el proceso ocurre en segundos.",
    results: [
      { label: "Facturas procesadas/día", value: "500+" },
      { label: "Tiempo ahorrado", value: "5h/día" },
      { label: "Tasa de error", value: "0%" },
      { label: "Ahorro mensual", value: "$8M COP" },
    ],
    features: [
      "Integración directa con la API de la DIAN",
      "Generación automática de XML según norma UBL 2.1",
      "Obtención y validación del CUFE automática",
      "Envío automático de factura al cliente por correo",
      "Panel de monitoreo con estado de cada factura",
      "Alertas inmediatas ante rechazos o errores",
      "Reportes diarios de facturación consolidados",
    ],
    images: [
      { emoji: "⚡", caption: "Bot procesando facturas en tiempo real" },
      { emoji: "📋", caption: "Panel de monitoreo y estado de facturas" },
      { emoji: "📨", caption: "Envío automático por correo al cliente" },
    ],
  },
  {
    id: "app-ecommerce",
    title: "App E-Commerce",
    shortDesc:
      "Aplicación de comercio electrónico con catálogo dinámico, pasarela de pago y seguimiento de pedidos en tiempo real.",
    category: "app",
    badge: "App Móvil",
    icon: "🛒",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    tech: ["Flutter", "Firebase", "Stripe"],
    client: "Tienda Natura Colombia",
    year: "2023",
    duration: "4 meses",
    fullDesc:
      "Diseñamos y desarrollamos una aplicación móvil completa de e-commerce para una tienda de productos naturales en Medellín. La app está disponible en iOS y Android, cuenta con catálogo dinámico de más de 500 productos, carrito de compras, pagos en línea y seguimiento de pedidos en tiempo real.",
    challenge:
      "La tienda solo vendía de forma presencial y quería expandirse digitalmente sin una inversión enorme en infraestructura. Necesitaban una app intuitiva que sus clientes (principalmente adultos mayores de 35 años) pudieran usar fácilmente, con métodos de pago confiables y entregas coordinadas.",
    solution:
      "Desarrollamos la app con Flutter para tener una sola base de código para iOS y Android. Usamos Firebase para el backend en tiempo real (inventario, pedidos, notificaciones push). Integramos Stripe para pagos seguros y una API de geolocalización para el seguimiento de domicilios. El diseño priorizó la simplicidad y accesibilidad.",
    results: [
      { label: "Ventas digitales en 3 meses", value: "+340%" },
      { label: "Calificación en stores", value: "4.8 ⭐" },
      { label: "Descargas primer mes", value: "2.800+" },
      { label: "Tasa de conversión", value: "6.2%" },
    ],
    features: [
      "Catálogo con más de 500 productos y búsqueda inteligente",
      "Carrito de compras con guardado automático",
      "Pagos seguros con tarjeta, PSE y efectivo OXXO",
      "Seguimiento de pedido en tiempo real con mapa",
      "Notificaciones push personalizadas",
      "Programa de fidelidad con puntos y descuentos",
      "Panel de administración para gestionar el catálogo",
    ],
    images: [
      { emoji: "🛍️", caption: "Catálogo de productos con filtros y búsqueda" },
      { emoji: "💳", caption: "Checkout seguro con múltiples métodos de pago" },
      { emoji: "📍", caption: "Seguimiento del pedido en tiempo real" },
    ],
  },
  {
    id: "asistente-ia-clinica",
    title: "Asistente IA para Clínica",
    shortDesc:
      "Chatbot inteligente para agendamiento de citas, consulta de resultados y atención al paciente 24/7.",
    category: "ia",
    badge: "Inteligencia Artificial",
    icon: "💬",
    gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    tech: ["GPT-4", "LangChain", "WhatsApp API"],
    client: "Clínica Salud Integral Bogotá",
    year: "2024",
    duration: "3 meses",
    fullDesc:
      "Implementamos un asistente conversacional inteligente integrado a WhatsApp para una clínica privada en Bogotá. El chatbot atiende pacientes las 24 horas, agenda y modifica citas, da información sobre especialistas, envía recordatorios automáticos y permite consultar resultados de exámenes de forma segura.",
    challenge:
      "La clínica recibía más de 300 llamadas y mensajes de WhatsApp diarios para agendar citas, el 70% de ellos en horas no laborales. El equipo de recepción estaba saturado, los pacientes esperaban hasta 15 minutos en línea y muchas citas se perdían por falta de seguimiento.",
    solution:
      "Construimos un asistente con GPT-4 y LangChain que entiende lenguaje natural en español colombiano. Se integra con el sistema de agenda de la clínica y con la API oficial de WhatsApp Business. El bot maneja flujos complejos de conversación: agendar, reagendar, cancelar, consultar disponibilidad por especialista y enviar recordatorios 24h antes.",
    results: [
      { label: "Citas agendadas por el bot", value: "85%" },
      { label: "Tiempo de respuesta promedio", value: "< 3 seg" },
      { label: "Satisfacción del paciente", value: "4.9/5" },
      { label: "Reducción de llamadas", value: "78%" },
    ],
    features: [
      "Agendamiento, modificación y cancelación de citas 24/7",
      "Consulta de disponibilidad por especialista y fecha",
      "Recordatorios automáticos 24h y 2h antes de la cita",
      "Consulta segura de resultados de laboratorio",
      "Escalado automático a agente humano cuando es necesario",
      "Integración con Google Calendar y sistema HIS de la clínica",
      "Panel de análisis de conversaciones y métricas del bot",
    ],
    images: [
      { emoji: "💬", caption: "Conversación natural en WhatsApp con el paciente" },
      { emoji: "📅", caption: "Agendamiento inteligente con disponibilidad en tiempo real" },
      { emoji: "📊", caption: "Dashboard de métricas y rendimiento del asistente" },
    ],
  },
  {
    id: "lms-educativo",
    title: "LMS Educativo Online",
    shortDesc:
      "Plataforma de aprendizaje con cursos, evaluaciones automáticas, certificados y reportes de progreso.",
    category: "web",
    badge: "Plataforma",
    icon: "📚",
    gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    tech: ["Next.js", "Django", "AWS"],
    client: "Academia TechPro Colombia",
    year: "2023",
    duration: "5 meses",
    fullDesc:
      "Diseñamos y desarrollamos una plataforma LMS (Learning Management System) completa para una academia de tecnología que ofrece cursos de programación, diseño y marketing digital. La plataforma soporta video, ejercicios interactivos, evaluaciones automáticas y emite certificados verificables con blockchain.",
    challenge:
      "La academia dictaba sus cursos por Zoom y compartía materiales por Drive y grupos de WhatsApp, lo que hacía muy difícil hacer seguimiento del progreso, evaluar a los estudiantes y mantener el compromiso de los alumnos. Además, los certificados emitidos en PDF podían ser fácilmente falsificados.",
    solution:
      "Construimos una plataforma LMS con Next.js en el frontend y Django REST Framework en el backend, desplegada en AWS con CloudFront para distribución global del video. Desarrollamos un sistema de evaluaciones automáticas, seguimiento de progreso por lección, foros de discusión y certificados NFT verificables en blockchain de Polygon.",
    results: [
      { label: "Estudiantes activos", value: "1.500+" },
      { label: "Cursos publicados", value: "42" },
      { label: "Tasa de finalización", value: "+65%" },
      { label: "NPS de la plataforma", value: "78" },
    ],
    features: [
      "Reproductor de video con controles de velocidad y apuntes",
      "Ejercicios interactivos de código en el navegador",
      "Evaluaciones automáticas con retroalimentación inteligente",
      "Certificados verificables con blockchain (Polygon)",
      "Foros de discusión por lección con moderación IA",
      "Panel del instructor con análisis de engagement",
      "App móvil para consumir contenido offline",
    ],
    images: [
      { emoji: "🎬", caption: "Reproductor de video con funciones avanzadas de aprendizaje" },
      { emoji: "📝", caption: "Sistema de evaluaciones con retroalimentación automática" },
      { emoji: "🏆", caption: "Certificados verificables con tecnología blockchain" },
    ],
  },
  {
    id: "dashboard-analytics",
    title: "Dashboard de Analytics",
    shortDesc:
      "Panel de control con datos en tiempo real, gráficas interactivas e integración con múltiples fuentes.",
    category: "auto",
    badge: "Dashboard",
    icon: "📊",
    gradient: "linear-gradient(135deg,#10b981,#3b82f6)",
    tech: ["Vue.js", "Python", "BigQuery"],
    client: "Grupo Retail Express",
    year: "2024",
    duration: "3 meses",
    fullDesc:
      "Desarrollamos un dashboard analytics empresarial centralizado para una cadena de retail con 12 puntos de venta en Colombia. La plataforma consolida datos de ventas, inventario, tráfico web, redes sociales y publicidad pagada en un único panel con visualizaciones en tiempo real y alertas automáticas.",
    challenge:
      "Los directivos de la empresa consultaban más de 8 plataformas diferentes cada mañana (Google Analytics, Meta Ads, plataforma de ventas, inventario, etc.) para tomar decisiones. Sin una visión consolidada, las decisiones se tomaban de forma tardía y con información incompleta.",
    solution:
      "Creamos un pipeline de datos con Python que extrae información de todas las fuentes (APIs de Meta, Google, sistema POS, CRM), la transforma y la almacena en BigQuery. El dashboard en Vue.js consulta BigQuery en tiempo real y presenta la información en gráficas interactivas con filtros por fecha, tienda y categoría. Incluye sistema de alertas automáticas por correo y WhatsApp.",
    results: [
      { label: "Fuentes de datos integradas", value: "11" },
      { label: "Tiempo de decisión", value: "-70%" },
      { label: "Datos procesados/día", value: "2M+ registros" },
      { label: "Usuarios del dashboard", value: "35 directivos" },
    ],
    features: [
      "Integración con 11 fuentes de datos simultáneas",
      "Gráficas interactivas con drill-down por categoría",
      "Alertas automáticas por umbrales configurables",
      "Comparativas año a año y proyecciones con IA",
      "Exportación a PDF y Excel con un clic",
      "Acceso desde móvil con diseño responsive",
      "Control de acceso: cada rol ve solo sus métricas",
    ],
    images: [
      { emoji: "📈", caption: "Vista consolidada de ventas multi-tienda en tiempo real" },
      { emoji: "🔔", caption: "Sistema de alertas automáticas por indicadores clave" },
      { emoji: "🗂️", caption: "Integración simultánea de 11 fuentes de datos" },
    ],
  },
];
