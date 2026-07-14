export type MediaCategory = 'All' | 'Film' | 'Book' | 'Music' | 'Series' | 'Game' | 'Article'

export type LibraryItem = {
  id: string
  title: string
  creator: string
  category: Exclude<MediaCategory, 'All'>
  status: string
}

export type VisualLibraryItem = LibraryItem & {
  year: string
  detail: string
  tone: string
  symbol: string
}

type LibraryInput = Pick<LibraryItem, 'title' | 'creator' | 'category'>
type StorageReader = Pick<Storage, 'getItem'>

const categoryTones: Record<LibraryInput['category'], string> = {
  Film: 'sun',
  Book: 'paper',
  Music: 'coral',
  Series: 'lime',
  Game: 'night',
  Article: 'paper',
}

export function createLibraryItem(
  input: LibraryInput,
  id: string,
  year: number,
): VisualLibraryItem {
  const title = input.title.trim()
  const creator = input.creator.trim() || 'Unknown creator'

  if (!title) throw new Error('Title is required')

  return {
    id,
    title,
    creator,
    category: input.category,
    status: 'Saved',
    year: String(year),
    detail: 'New addition',
    tone: categoryTones[input.category],
    symbol: title.slice(0, 2).toUpperCase(),
  }
}

export function readLibrary<T extends LibraryItem>(
  storage: StorageReader,
  fallback: T[],
): T[] {
  try {
    const stored = storage.getItem('atlas-library')
    if (!stored) return fallback
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? (parsed as T[]) : fallback
  } catch {
    return fallback
  }
}

export function filterLibrary<T extends LibraryItem>(
  items: T[],
  query: string,
  category: MediaCategory,
): T[] {
  const normalizedQuery = query.trim().toLowerCase()

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.creator.toLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesQuery
  })
}
