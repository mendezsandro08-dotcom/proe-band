export const sitio = {
  nombre: "PROE - BAND",
  tipo: "Real (empresa de servicios y suministros industriales)",
  queHace:
    "Suministro, empalme, fabricación y mantenimiento técnico de bandas transportadoras y de transmisión de potencia para industrias alimentarias, mineras, agrícolas, canteras y plantas de manufactura.",
  paraQuien:
    "industrias alimentarias, mineras, agrícolas, canteras y plantas de manufactura.",
  personalidad: ["Robusta", "confiable", "técnica"],
  eslogan: "Solidez y tracción que mueven tu industria.",
  descripcion:
    "Bandas transportadoras y de transmisión industrial. Asesoría técnica, empalmes y suministros de alta durabilidad para tu industria. Contáctanos hoy.",

  colores: {
    fondo: "#FFFFFF",
    superficie: "#F3F5F8",
    texto: "#252B33",
    "texto-suave": "#4A5568",
    borde: "#CBD5E1",
    marca: "#173765",
    "marca-contraste": "#FFFFFF",
  },

  tipografias: {
    titulos: "Montserrat",
    grosoresTitulos: [600, 700],
    texto: "Inter",
    grosoresTexto: [400, 500],
  },

  forma: {
    radio: "8px",
    borde: "1px",
    sombra: "0 4px 12px rgb(0 0 0 / 0.12)",
    anchoMaximo: "max-w-7xl",
  },

  animacion: "sutil",

  logo: {
    archivo: "/pack/logos/logo-proe-band.svg",
    alt: "PROE - BAND",
  },

  menu: [
    { texto: "Inicio", ruta: "/" },
    { texto: "Productos", ruta: "/productos" },
    { texto: "Servicios", ruta: "/servicios" },
    { texto: "Contacto", ruta: "/contacto" },
  ],

  paginas: {
    inicio: {
      ruta: "/",
      menu: "Inicio",
      tituloPestana: "PROE - BAND | Bandas Industriales y Transporte",
    },
    productos: {
      ruta: "/productos",
      menu: "Productos",
      tituloPestana: "Catálogo de Bandas | PROE - BAND",
    },
    servicios: {
      ruta: "/servicios",
      menu: "Servicios",
      tituloPestana: "Servicios Técnicos y Empalmes | PROE - BAND",
    },
    contacto: {
      ruta: "/contacto",
      menu: "Contacto",
      tituloPestana: "Contacto y Cotizaciones | PROE - BAND",
    },
  },

  navegacion: {
    tipoMenu: "desplegable",
    encabezadoFijo: true,
    botonCta: {
      texto: "Cotizar ahora",
      ruta: "/contacto",
    },
  },

  contacto: {
    telefono: "0995094698",
    telefonoInternacional: "+593 99 509 4698",
    correo: "contacto@proeband.com",
    horario:
      "Lunes a Sábado de 08:00 a 18:00 (Soporte de emergencia para industrias)",
    redes: [
      {
        nombre: "Facebook",
        url: "https://www.facebook.com/share/1KDj3fUkWT/?mibextid=wwXIfr",
      },
    ],
    pie: "© 2026 PROE - BAND. Todos los derechos reservados. Soluciones integrales en bandas industriales.",
  },
};
