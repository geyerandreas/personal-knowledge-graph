<template>
  <v-container>
    <v-alert
      v-if="notesStore.error"
      type="error"
      dismissible
      class="mb-4"
      @click:close="notesStore.error = null"
    >
      {{ notesStore.error }}
    </v-alert>

    <!-- Loading spinner overlay -->
    <v-overlay :model-value="notesStore.loading" class="align-center justify-center" persistent>
      <v-progress-circular indeterminate size="64" color="primary" />
    </v-overlay>
    <v-row>
      <v-col>
        <v-btn color="primary" @click="showAdd = true">Add Note</v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" sm="6" md="4" v-for="note in notesStore.notes" :key="note.id">
        <v-card>
          <v-card-title>{{ note.title }}</v-card-title>
          <v-card-text>{{ note.content }}</v-card-text>
          <v-card-text>{{ note.id }}</v-card-text>
          <v-card-actions>
            <v-btn variant="text" @click="editNote(note)">Edit</v-btn>
            <v-btn variant="text" color="error" @click="deleteNote(note.id)">Delete</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog v-model="showAdd" max-width="500px">
      <NoteEditor
        :notes="notesStore.notes"
        :loading="notesStore.loading"
        @save="addNote"
        @cancel="showAdd = false"
      />
    </v-dialog>
    <v-dialog v-model="showEdit" max-width="500px">
      <NoteEditor
        :note="editValue"
        :notes="notesStore.notes"
        :loading="notesStore.loading"
        @save="saveEdit"
        @cancel="showEdit = false"
      />
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useNotesStore } from '../stores/notes'
import type { Note } from '@/types/notes'
import NoteEditor from '@/components/NoteEditor.vue'

const notesStore = useNotesStore()
const showAdd = ref(false)
const showEdit = ref(false)
const editValue = ref<Note | null>(null)

onMounted(() => {
  notesStore.fetchNotes()
})

function addNote(note: Note) {
  notesStore.addNote(note)
  showAdd.value = false
}

function editNote(note: Note) {
  editValue.value = { ...note }
  showEdit.value = true
}

function saveEdit(note: Note) {
  notesStore.updateNote(note.id, note)
  showEdit.value = false
}

function deleteNote(id: string) {
  notesStore.deleteNote(id)
}
</script>
