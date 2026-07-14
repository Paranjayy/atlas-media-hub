import { describe, expect, it } from 'vitest'
import {
  createLibraryItem,
  filterLibrary,
  readLibrary,
  type LibraryItem,
} from './library'

const items: LibraryItem[] = [
  { id: '1', title: 'Solaris', creator: 'Andrei Tarkovsky', category: 'Film', status: 'Watched' },
  { id: '2', title: 'The Left Hand of Darkness', creator: 'Ursula K. Le Guin', category: 'Book', status: 'Reading' },
  { id: '3', title: 'Blonde', creator: 'Frank Ocean', category: 'Music', status: 'Loved' },
]

describe('filterLibrary', () => {
  it('matches title and creator without regard for case', () => {
    expect(filterLibrary(items, 'ursula', 'All')).toEqual([items[1]])
  })

  it('narrows results to the selected category', () => {
    expect(filterLibrary(items, '', 'Music')).toEqual([items[2]])
  })

  it('combines a category selection with a search', () => {
    expect(filterLibrary(items, 'sol', 'Film')).toEqual([items[0]])
  })
})

describe('createLibraryItem', () => {
  it('normalizes user input into a complete library record', () => {
    expect(createLibraryItem({ title: '  Dune  ', creator: ' Frank Herbert ', category: 'Book' }, 'new-id', 2026)).toEqual({
      id: 'new-id',
      title: 'Dune',
      creator: 'Frank Herbert',
      category: 'Book',
      status: 'Saved',
      year: '2026',
      detail: 'New addition',
      tone: 'paper',
      symbol: 'DU',
    })
  })

  it('rejects an item without a title', () => {
    expect(() => createLibraryItem({ title: ' ', creator: '', category: 'Film' }, 'id', 2026)).toThrow('Title is required')
  })
})

describe('readLibrary', () => {
  it('returns saved records when storage contains a valid array', () => {
    const storage = { getItem: () => JSON.stringify(items) }
    expect(readLibrary(storage, [])).toEqual(items)
  })

  it('falls back safely when storage is invalid', () => {
    const storage = { getItem: () => '{broken' }
    expect(readLibrary(storage, items)).toEqual(items)
  })
})
