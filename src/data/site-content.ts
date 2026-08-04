export type Review = {
  name: string;
  text: string;
  rating: number;
  source?: string;
  date?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  specialty?: string;
  image?: string;
};

export type Promotion = {
  title: string;
  description: string;
  validUntil?: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

// Opiniones públicas reales compartidas por el cliente desde Google.
export const reviews: Review[] = [
  {
    name: "Arely Patiño Alvarado",
    text: "Excelente trato, muy agradecidos por la atención hacia nuestra perrita Lana. 100% recomendado.",
    rating: 5,
    source: "Google",
    date: "Hace un mes",
  },
  {
    name: "Aldo Martínez Vázquez",
    text: "Muy buena atención de parte del personal y excelente cuidado de mi mascota.",
    rating: 5,
    source: "Google",
    date: "Hace 4 meses",
  },
  {
    name: "Wawiis Olvera",
    text: "Excelente trato y servicio. Llevé a consulta general a mi conejo y recibí una excelente explicación sobre sus cuidados.",
    rating: 5,
    source: "Google",
    date: "Hace un mes",
  },
  {
    name: "José Roberto Serrato Ruiz",
    text: "Muy agradecido con ellos; atendieron muy bien a mi perro y tienen tacto para el cliente y para el animalito.",
    rating: 5,
    source: "Google",
    date: "Hace un mes",
  },
  {
    name: "Fernando Sifuentes",
    text: "Excelente servicio. Nos han apoyado en el proceso de gestación de nuestra mascota y han resuelto nuestras dudas de forma clara y amable.",
    rating: 5,
    source: "Google",
    date: "Hace 5 meses",
  },
  {
    name: "Maribel Ruiz",
    text: "Excelente trato.",
    rating: 5,
    source: "Google",
    date: "Hace 6 meses",
  },
];
// Agrega aquí al equipo solo cuando existan nombres, puestos y datos confirmados.
export const team: TeamMember[] = [];
// Las promociones solo se muestran cuando este arreglo contiene información vigente.
export const promotions: Promotion[] = [];

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/sala-rayos-x.jpg",
    alt: "Sala de rayos X de Veterinaria Animal House",
    title: "Sala de rayos X",
    description: "Equipo de imagen disponible en la clínica para apoyar la valoración veterinaria.",
  },
  {
    src: "/images/gallery/equipo-laboratorio.jpg",
    alt: "Equipo de laboratorio de Veterinaria Animal House",
    title: "Laboratorio clínico",
    description: "Herramientas de laboratorio para complementar el diagnóstico de cada paciente.",
  },
  {
    src: "/images/gallery/paciente-cabrito.jpg",
    alt: "Cabrito durante una consulta en Veterinaria Animal House",
    title: "Atención para distintas especies",
    description: "Consulta y valoración para mascotas convencionales y animales exóticos.",
  },
  {
    src: "/images/gallery/paciente-cachorro.jpg",
    alt: "Cachorro atendido en Veterinaria Animal House",
    title: "Pacientes que nos visitan",
    description: "Cuidado cercano y un trato tranquilo durante cada consulta.",
  },
  {
    src: "/images/gallery/memorial-mascota.jpg",
    alt: "Memorial para mascota preparado en Veterinaria Animal House",
    title: "Acompañamiento con empatía",
    description: "Atención respetuosa para las familias en cada etapa de la vida de su mascota.",
  },
  {
    src: "/images/gallery/rayos-x-veterinario.jpg",
    alt: "Veterinario utilizando el equipo de rayos X",
    title: "Estudios de imagen",
    description: "Personal preparado para realizar estudios de rayos X dentro de la clínica.",
  },
  {
    src: "/images/gallery/paciente-perrito.jpg",
    alt: "Perro sonriente en la sala de Veterinaria Animal House",
    title: "Cuidado para perros",
    description: "Consulta, prevención, diagnóstico y seguimiento en un mismo lugar.",
  },
  {
    src: "/images/gallery/atencion-ave-rayos-x.jpg",
    alt: "Equipo veterinario atendiendo un ave en la sala de rayos X",
    title: "Atención para aves",
    description: "Valoración especializada y trabajo en equipo para pacientes exóticos.",
  },
  {
    src: "/images/gallery/historia-mavis.jpg",
    alt: "Historia de recuperación de Mavis compartida por Veterinaria Animal House",
    title: "La historia de Mavis",
    description: "Una paciente que recibió atención quirúrgica y regresó a casa con su familia.",
  },
  {
    src: "/images/gallery/radiografia-craneo.jpg",
    alt: "Radiografía veterinaria de cráneo",
    title: "Diagnóstico por rayos X",
    description: "Imágenes que ayudan al equipo médico a complementar la revisión clínica.",
  },
  {
    src: "/images/gallery/radiografia-cuerpo.jpg",
    alt: "Radiografía veterinaria de cuerpo completo",
    title: "Estudios veterinarios",
    description: "Equipo disponible para obtener información útil durante el diagnóstico.",
  },
  {
    src: "/images/gallery/horario-domingos.jpg",
    alt: "Anuncio del horario de atención de Veterinaria Animal House los domingos",
    title: "También abrimos los domingos",
    description: "Atención los domingos de 12:00 p. m. a 8:00 p. m.",
  },
];

export const siteContent = {
  name: "Veterinaria Animal House",
  shortName: "Animal House",
  eyebrow: "Veterinaria · Estética · Farmacia",
  description:
    "Atención veterinaria cercana para perros, gatos y animales exóticos, con consulta, cirugía, diagnóstico, hospitalización y estética en un mismo lugar.",
  experienceYears: 8,
  whatsapp: {
    countryCodeConfirmed: false,
    number: "528122562261",
    display: "+52 812 256 2261",
    message:
      "Hola, vi la página web de Veterinaria Animal House y me gustaría recibir información. ¿Podrían apoyarme?",
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Galería", href: "#galeria" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Opiniones", href: "#opiniones" },
    { label: "Preguntas", href: "#preguntas" },
    { label: "Contacto", href: "#contacto" },
  ],
  hero: {
    title: "Cuidado veterinario para todo tipo de mascotas",
    subtitle:
      "Consulta, cirugía, diagnóstico y atención para perros, gatos y animales exóticos en un mismo lugar.",
    supportingText:
      "Más de 8 años brindando atención cercana, seguimiento personalizado y servicios veterinarios completos.",
  },
  quickFacts: [
    { value: "8 años", label: "de experiencia", icon: "heart" },
    { value: "Exóticos", label: "atención especializada", icon: "feather" },
    { value: "Diagnóstico", label: "rayos X y ultrasonido", icon: "scan" },
    { value: "Todos los días", label: "horarios amplios", icon: "calendar" },
  ],
  featuredServices: [
    {
      number: "01",
      title: "Cirugías para perros y gatos",
      description:
        "Valoración, atención y seguimiento para procedimientos quirúrgicos de perros y gatos.",
      cta: "Solicitar información",
      icon: "surgery",
    },
    {
      number: "02",
      title: "Consulta de animales exóticos",
      description:
        "Atención para aves, conejos, roedores, reptiles, tortugas, serpientes y otras especies.",
      cta: "Consultar disponibilidad",
      icon: "exotic",
    },
    {
      number: "03",
      title: "Laboratorio y diagnóstico",
      description:
        "Apoyo diagnóstico mediante análisis de sangre, estudios coprológicos, ultrasonido y rayos X.",
      cta: "Enviar WhatsApp",
      icon: "diagnostic",
    },
  ],
  additionalServices: [
    { title: "Consulta general", icon: "stethoscope" },
    { title: "Vacunación", icon: "shield" },
    { title: "Desparasitación", icon: "sparkle" },
    { title: "Esterilización", icon: "medical" },
    { title: "Hospitalización", icon: "bed" },
    { title: "Medicina preventiva", icon: "heart" },
    { title: "Cirugías", icon: "surgery" },
    { title: "Visitas a domicilio", icon: "home" },
    { title: "Estética canina y felina", icon: "scissors" },
    { title: "Farmacia veterinaria", icon: "medicine" },
    { title: "Venta de alimento", icon: "bowl" },
  ],
  pets: [
    { name: "Perros", icon: "dog" },
    { name: "Gatos", icon: "cat" },
    { name: "Aves", icon: "bird" },
    { name: "Conejos", icon: "rabbit" },
    { name: "Cuyos y roedores", icon: "rodent" },
    { name: "Reptiles", icon: "reptile" },
    { name: "Tortugas", icon: "turtle" },
    { name: "Serpientes", icon: "snake" },
    { name: "Animales exóticos", icon: "exotic" },
  ],
  diagnostics: [
    { title: "Ultrasonido", description: "Apoyo visual para la valoración veterinaria.", icon: "ultrasound" },
    { title: "Rayos X", description: "Equipo de imagen disponible en la clínica.", icon: "xray" },
    { title: "Análisis de sangre", description: "Estudios de laboratorio para apoyar el diagnóstico.", icon: "blood" },
    { title: "Estudios coprológicos", description: "Análisis disponibles según la valoración de tu mascota.", icon: "lab" },
  ],
  facilities: ["Hospitalización", "Estética", "Farmacia veterinaria"],
  reasons: [
    "Seguimiento personalizado",
    "Atención cercana",
    "Servicios para diferentes especies",
    "Equipo de diagnóstico",
    "Instalaciones adecuadas",
    "Precios justos",
    "Atención todos los días",
  ],
  emergency: {
    title: "¿Tienes una urgencia?",
    text: "Comunícate con nosotros antes de acudir para confirmar disponibilidad.",
    note: "La recepción de mensajes está disponible las 24 horas; la atención y respuesta dependen de disponibilidad.",
  },
  hours: [
    { days: "Lunes a sábado", time: "9:00 a. m. – 10:30 p. m." },
    { days: "Domingo", time: "12:00 p. m. – 8:00 p. m." },
  ],
  faq: [
    {
      question: "¿Cuánto cuesta la consulta?",
      answer:
        "El costo puede variar según el tipo de atención que necesite tu mascota. Escríbenos por WhatsApp para recibir información actualizada.",
    },
    {
      question: "¿Atienden urgencias?",
      answer:
        "Sí, atendemos urgencias según disponibilidad. Te recomendamos comunicarte antes de acudir.",
    },
    {
      question: "¿Necesito agendar una cita?",
      answer:
        "Es recomendable agendar o confirmar disponibilidad por WhatsApp antes de visitarnos.",
    },
    {
      question: "¿Aceptan pagos con tarjeta?",
      answer:
        "Comunícate con nosotros para confirmar los métodos de pago disponibles.",
      pendingConfirmation: true,
    },
    {
      question: "¿Atienden animales exóticos?",
      answer:
        "Sí. Atendemos aves, conejos, roedores, reptiles, tortugas, serpientes y otras especies. Recomendamos consultar disponibilidad antes de acudir.",
    },
    {
      question: "¿Abren los domingos?",
      answer: "Sí. Los domingos atendemos de 12:00 p. m. a 8:00 p. m.",
    },
    {
      question: "¿Tienen productos para pulgas y garrapatas?",
      answer:
        "Contamos con farmacia veterinaria. Escríbenos para consultar disponibilidad y recibir orientación profesional.",
    },
  ],
  social: {
    tiktokHandle: "@veterinaria.animal16",
    tiktokUrl: "https://www.tiktok.com/@veterinaria.animal16",
    facebookName: "Veterinaria Animal House",
    facebookUrl: "https://www.facebook.com/profile.php?id=100063624850822&sk=about",
  },
  location: {
    city: "Ciudad Apodaca, Nuevo León",
    address: "Av. Mercurio 126, Nuevo Las Puentes I, 66612 Ciudad Apodaca, N.L.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Veterinaria%20Animal%20House%2C%20Av.%20Mercurio%20126%2C%20Nuevo%20Las%20Puentes%20I%2C%2066612%20Ciudad%20Apodaca%2C%20N.L.",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Veterinaria%20Animal%20House%2C%20Av.%20Mercurio%20126%2C%20Nuevo%20Las%20Puentes%20I%2C%2066612%20Ciudad%20Apodaca%2C%20N.L.&output=embed",
  },
  assets: {
    logo: "/images/logo-animal-house.jpg",
    hero: "/images/hero-veterinario-iguanas.jpg",
  },
  seo: {
    title: "Veterinaria Animal House en Apodaca | Mascotas y animales exóticos",
    description:
      "Consulta, cirugía, laboratorio, rayos X, ultrasonido y atención para perros, gatos y animales exóticos en Veterinaria Animal House, Ciudad Apodaca.",
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL ??
      "https://pagina-veterinaria-daniel.andrich1001.chatgpt.site",
  },
  pending: [
    "Logotipo real",
    "Integrantes del equipo",
    "Métodos de pago",
    "Confirmación del código de país del WhatsApp",
  ],
} as const;

export const whatsappUrl = `https://wa.me/${siteContent.whatsapp.number}?text=${encodeURIComponent(
  siteContent.whatsapp.message,
)}`;
