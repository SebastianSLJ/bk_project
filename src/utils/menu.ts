// Consultas sobre los productos del menú. Las usan /menu/, las páginas de desayunos, almuerzos y pan, y los datos estructurados.
import { getCollection, type CollectionEntry } from 'astro:content';
import { categorias } from '../data/categorias.mjs';

export type Producto = CollectionEntry<'productos'>['data'];
interface Categoria {
  id: string;
  orden?: string[];
  adicionesAlFinal?: boolean;
}

const esAdicion = (nombre: string) => /^adici[oó]n/i.test(nombre);

export const productosDisponibles = async (): Promise<Producto[]> =>
  (await getCollection('productos', ({ data }) => data.disponible)).map((p) => p.data);

// Orden dentro de una categoría: primero los ids de `orden` (en ese orden), luego el resto (orden del JSON)
// y, si `adicionesAlFinal`, las adiciones no listadas al final. Ver src/data/categorias.mjs.
function ordenar(c: Categoria, items: Producto[]): Producto[] {
  const orden = c.orden ?? [];
  for (const id of orden) {
    if (!items.some((p) => p.id === id)) console.warn(`[menu] "${id}" está en el orden de "${c.id}" pero no existe o no pertenece a esa categoría.`);
  }
  const rank = (p: Producto) => {
    const i = orden.indexOf(p.id);
    if (i !== -1) return i;
    return orden.length + (c.adicionesAlFinal && esAdicion(p.nombre) ? 1 : 0);
  };
  return [...items].sort((a, b) => rank(a) - rank(b)); // sort estable
}

export async function productosDe(categoriaId: string): Promise<Producto[]> {
  const categoria = categorias.find((c) => c.id === categoriaId) as Categoria | undefined;
  if (!categoria) throw new Error(`[menu] No existe la categoría "${categoriaId}".`);
  return ordenar(categoria, (await productosDisponibles()).filter((p) => p.categorias.includes(categoriaId)));
}

const esPan = (p: Producto) => p.categorias.includes('panaderia');


/** Desayunos sin los panes, que tienen su propia página. */
export const desayunos = async () => (await productosDe('desayuno')).filter((p) => !esPan(p));

// /almuerzos/ parte de la categoría "Tarde". Un plato nuevo de esa categoría aparece solo; si no es de almuerzo, agrégalo aquí.
const NO_SON_ALMUERZO = [
  'envuelto-de-mazorca',
  'porcion-de-queso-campesino-o-doble-crema',
  'caldo-de-costilla-porcion-grande',
  'caldo-de-costilla-1-2-porcion',
  'changua-porcion-grande',
  'changua-1-2-porcion',
  'cazuela-grande',
  'cazuela-1-2-porcion',
  'pancakes-con-nutella-y-fruta',
  'tostadas-francesas-x2',
  'tostadas-francesas-x2-con-adicion',
  'porcion-de-torta',
  'brownie-con-helado',
  'migao-buke',
];
// Son de panadería, pero también se piden como plato. Van al final, en /almuerzos/ y en /pan-artesanal/.
const PANES_DE_ALMUERZO = ['pastel-de-pollo', 'pastel-de-carne', 'empanada-de-carne', 'empanada-chilena'];
const PRIMERO = ['lasana-casera', 'crema-de-tomate', 'crema-de-verduras', 'crema-de-auyama', 'quiche', 'hamburguesa', 'choripan'];

export async function almuerzos(): Promise<Producto[]> {
  const tarde = await productosDe('tarde');
  for (const id of [...NO_SON_ALMUERZO, ...PANES_DE_ALMUERZO, ...PRIMERO]) {
    if (!tarde.some((p) => p.id === id)) console.warn(`[menu] /almuerzos/ menciona "${id}", que ya no está en "Tarde".`);
  }
  const platos = tarde.filter((p) => !esPan(p) && !esAdicion(p.nombre) && !NO_SON_ALMUERZO.includes(p.id));
  const rank = (p: Producto) => (PRIMERO.includes(p.id) ? PRIMERO.indexOf(p.id) : PRIMERO.length);
  return [...platos.sort((a, b) => rank(a) - rank(b)), ...tarde.filter((p) => PANES_DE_ALMUERZO.includes(p.id))];
}

export async function panes(): Promise<Producto[]> {
  const todos = await productosDe('panaderia');
  const esPlato = (p: Producto) => PANES_DE_ALMUERZO.includes(p.id);
  return [...todos.filter((p) => !esPlato(p)), ...todos.filter(esPlato)];
}
