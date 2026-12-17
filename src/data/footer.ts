import { mensajes, negocio, whatsappUrl } from './negocio';

export type IconoValor = 'pan' | 'parqueadero' | 'mascota' | 'domicilio';
export type IconoRed = 'facebook' | 'instagram' | 'tiktok';

export interface Valor {
  titulo: string;
  texto: string;
  icono: IconoValor;
}

export interface EnlaceFooter {
  label: string;
  href: string;
}

export interface ColumnaFooter {
  titulo: string;
  enlaces: EnlaceFooter[];
}

export interface RedSocial {
  nombre: 'Facebook' | 'Instagram' | 'TikTok';
  href: string;
  icono: IconoRed;
}

export const marca = negocio.marca;
export const eslogan = 'Sabores artesanales, para disfrutar todos los días.';

export const valores: Valor[] = [
  { titulo: 'Horneado a diario', texto: 'Pan y repostería recién salidos del horno.', icono: 'pan' },
  { titulo: 'Parqueadero gratis', texto: 'Llega con calma, tenemos espacio para ti.', icono: 'parqueadero' },
  { titulo: 'Pet friendly', texto: 'Tu mejor amigo también es bienvenido.', icono: 'mascota' },
  { titulo: 'Domicilios', texto: 'Llevamos Bukë hasta tu casa u oficina.', icono: 'domicilio' },
];

// Rutas absolutas desde la raíz (con barra final) para que funcionen igual en todas las páginas.
export const columnas: ColumnaFooter[] = [
  {
    titulo: 'Menú',
    enlaces: [
      { label: 'Ver todo el menú', href: '/menu/' },
      { label: 'Pan artesanal', href: '/pan-artesanal/' },
      { label: 'Desayunos', href: '/desayunos/' },
      { label: 'Almuerzos', href: '/almuerzos/' },
      { label: 'Tarde', href: '/menu/#tarde' },
      { label: 'Bebidas', href: '/menu/#bebidas' },
      { label: 'Repostería', href: '/menu/#reposteria' },
    ],
  },
  {
    titulo: 'Bukë',
    enlaces: [
      { label: 'Favoritos', href: '/#panaderia' },
      { label: 'Celebraciones', href: '/#celebraciones' },
      { label: 'Pet friendly', href: '/pet-friendly/' },
      { label: 'Ubicación y horarios', href: '/ubicacion/' },
    ],
  },
];

// Las redes sin URL en negocio.ts no se muestran.
const todasLasRedes: RedSocial[] = [
  { nombre: 'Facebook', href: negocio.redes.facebook, icono: 'facebook' },
  { nombre: 'Instagram', href: negocio.redes.instagram, icono: 'instagram' },
  { nombre: 'TikTok', href: negocio.redes.tiktok, icono: 'tiktok' },
];
export const redes = todasLasRedes.filter((r) => r.href);

export const whatsappHref = whatsappUrl(mensajes.domicilio);

// Sin enlaces legales: hoy no existen páginas de privacidad ni términos.
// Cuando existan, agrégalos aquí como { label, href } y el Footer los mostrará.
export const legal: EnlaceFooter[] = [];
