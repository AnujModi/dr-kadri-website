interface Item { id: string }

/** The first entry of each data set is its landing page; the rest get their own URL. */
export const sectionPath = (base: string, items: readonly Item[], id: string) =>
  id === items[0].id ? base : `${base}/${id}`;
