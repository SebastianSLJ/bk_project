// PUBLIC_ALLOW_INDEXING=true solo en el despliegue del dominio real. Cualquier otro valor (o ninguno) = noindex.
export const indexable = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';
