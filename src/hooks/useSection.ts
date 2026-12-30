import { useParams } from 'react-router-dom';

/** Finds the entry named in the URL. Returns undefined for an unknown address. */
export function useSection<T extends { id: string }>(items: readonly T[]): T | undefined {
  const { section } = useParams();
  if (!section) return items[0];
  return items.slice(1).find(item => item.id === section);
}
