// Fuente única de los datos del negocio. Footer, ubicación, botones, metadatos y datos estructurados leen de aquí.
// Si un dato no está confirmado, va en docs/seo/SEO_PENDIENTES.md y no en este archivo.

export type Dia = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface Horario {
  /** Texto visible. */
  etiqueta: string;
  /** Días para los datos estructurados. Los festivos solo van en el texto visible. */
  dias: Dia[];
  /** Formato 24 horas, HH:MM. */
  abre: string;
  cierra: string;
}

export const negocio = {
  /** Nombre corto: títulos y textos. */
  marca: 'Bukë',
  /** Nombre completo: datos estructurados. Debe ser idéntico al del perfil de Google Business. */
  nombre: 'Bukë - Artesanos del Pan',
  nombresAlternos: ['Bukë', 'Buke', 'Panadería Bukë', 'Panadería Buke'],
  sede: 'Bukë Chía',

  direccion: {
    calle: 'Km 2',
    municipio: 'Chía',
    departamento: 'Cundinamarca',
    pais: 'CO',
  },
  referencia: '200 m antes del C.C. Fontanar',
  coordenadas: { lat: 4.880111, lng: -74.037445 },

  /** Un solo número para llamadas y WhatsApp. Indicativo + número, sin "+" ni espacios. */
  telefono: '573219851910',
  telefonoVisible: '321 985 1910',

  horarios: [
    { etiqueta: 'Lunes a jueves', dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], abre: '07:00', cierra: '19:00' },
    { etiqueta: 'Viernes y sábado', dias: ['Friday', 'Saturday'], abre: '07:00', cierra: '20:00' },
    { etiqueta: 'Domingos y festivos', dias: ['Sunday'], abre: '07:00', cierra: '19:00' },
  ] as Horario[],

  redes: {
    facebook: 'https://www.facebook.com/panaderiabuke/',
    instagram: 'https://www.instagram.com/panaderiabuke/',
    /** Vacío = no se muestra. */
    tiktok: '',
  },
};

const { calle, municipio, departamento } = negocio.direccion;
export const direccionVisible = `${calle}, ${municipio}, ${departamento}`;

/** "19:00" -> "7:00 p.m." */
export const hora12 = (hora: string) => {
  const [h, m] = hora.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`;
};
export const rangoHoras = (h: Horario) => `${hora12(h.abre)} a ${hora12(h.cierra)}`;

const { lat, lng } = negocio.coordenadas;
export const telUrl = `tel:+${negocio.telefono}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${lat},${lng}&output=embed`;

export const mensajes = {
  domicilio: 'Hola, quiero hacer un pedido a domicilio.',
  reserva: 'Hola, quiero reservar una mesa en Bukë Chía.',
};

export const whatsappUrl = (mensaje: string = mensajes.domicilio) =>
  `https://wa.me/${negocio.telefono}?text=${encodeURIComponent(mensaje)}`;
