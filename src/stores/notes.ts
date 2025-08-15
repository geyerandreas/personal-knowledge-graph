import type { Note } from '@/types/notes'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'

function getNow() {
  return new Date().toISOString()
}

const LOCAL_STORAGE_KEY = 'mock-notes'

// Load notes from localStorage or fallback to default
function loadNotes(): Note[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY)
  if (data) {
    try {
      return JSON.parse(data) as Note[]
    } catch {
      return []
    }
  }
  return [
    {
      id: uuidv4(),
      title: 'Welcome to your Knowledge Graph!',
      content: 'This is your first note. Edit or delete me!',
      tags: ['welcome'],
      createdAt: getNow(),
      updatedAt: getNow(),
      links: [],
    },
    {
      id: uuidv4(),
      title: 'Sample Note',
      content: 'This is a sample note. You can edit or delete it.',
      tags: ['sample'],
      createdAt: getNow(),
      updatedAt: getNow(),
      links: [],
    },
    {
      id: uuidv4(),
      title: 'Another Note',
      content: 'This is another note for testing purposes.',
      tags: ['test'],
      createdAt: getNow(),
      updatedAt: getNow(),
      links: [],
    },
    {
      id: uuidv4(),
      title: 'Important Note',
      content: 'This note contains important information.',
      tags: ['important'],
      createdAt: getNow(),
      updatedAt: getNow(),
      links: [],
    },
  ]
}

// Save notes to localStorage
function saveNotes(notes: Note[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes))
}

function maybeThrowError(action = 'Action') {
  if (Math.random() < 0.2) {
    throw new Error(`${action} failed due to a simulated network error!`)
  }
}

// In-memory mock notes, always synced with localStorage
let mockNotes: Note[] = loadNotes()

export const useNotesStore = defineStore('notes', () => {
  const notes = ref<Note[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  async function fetchNotes() {
    loading.value = true
    error.value = null
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate network delay
      maybeThrowError('Loading notes')
      mockNotes = loadNotes()
      notes.value = [...mockNotes]
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch notes.'
    } finally {
      loading.value = false // Always reached, even if error
    }
  }

  async function addNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) {
    loading.value = true
    error.value = null
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate network delay
      maybeThrowError('Adding notes')
      const now = getNow()
      const newNote: Note = {
        ...note,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      }
      mockNotes.unshift(newNote)
      saveNotes(mockNotes)
      notes.value = [...mockNotes]
    } catch (err: any) {
      error.value = err.message || 'Failed to add note.'
    } finally {
      loading.value = false // Always reached, even if error
    }
  }

  async function updateNote(id: string, update: Partial<Omit<Note, 'id' | 'createdAt'>>) {
    loading.value = true
    error.value = null
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate network delay
      maybeThrowError('Updating notes')
      mockNotes = mockNotes.map((note) =>
        note.id === id ? { ...note, ...update, updatedAt: getNow() } : note,
      )
      saveNotes(mockNotes)
      notes.value = [...mockNotes]
    } catch (err: any) {
      error.value = err.message || 'Failed to update note.'
    } finally {
      loading.value = false // Always reached, even if error
    }
  }

  async function deleteNote(id: string) {
    loading.value = true
    error.value = null
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate network delay
      maybeThrowError('Deleting notes')
      mockNotes = mockNotes.filter((note) => note.id !== id)
      saveNotes(mockNotes)
      notes.value = [...mockNotes]
    } catch (err: any) {
      error.value = err.message || 'Failed to delete note.'
    } finally {
      loading.value = false // Always reached, even if error
    }
  }

  return { notes, loading, error, fetchNotes, addNote, updateNote, deleteNote }
})
