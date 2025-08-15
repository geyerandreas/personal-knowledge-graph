<template>
  <div>
    <h2>{{ note?.title }}</h2>
    <div class="mb-4">{{ note?.content }}</div>

    <!-- Linked Notes -->
    <div v-if="linkedNotes.length">
      <h4>Linked Notes</h4>
      <v-chip-group>
        <v-chip
          v-for="linked in linkedNotes"
          :key="linked.id"
          @click="goToNote(linked.id)"
          class="ma-1"
          outlined
          clickable
        >
          {{ linked.title }}
        </v-chip>
      </v-chip-group>
    </div>

    <!-- Backlinks -->
    <div v-if="backlinks.length" class="mt-3">
      <h4>Referenced By</h4>
      <v-chip-group>
        <v-chip
          v-for="backlink in backlinks"
          :key="backlink.id"
          @click="goToNote(backlink.id)"
          class="ma-1"
          outlined
          clickable
        >
          {{ backlink.title }}
        </v-chip>
      </v-chip-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useNotesStore } from '@/stores/notes'
import type { Note } from '@/types/notes'

const route = useRoute()
const router = useRouter()
const notesStore = useNotesStore()
const { notes } = storeToRefs(notesStore)

const noteId = route.params.id as string
const note = computed(() => notes.value.find((n) => n.id === noteId))

const linkedNotes = computed(
  () =>
    (note.value?.links || [])
      .map((id) => notes.value.find((n) => n.id === id))
      .filter(Boolean) as Note[],
)

const backlinks = computed(() => notes.value.filter((n) => (n.links || []).includes(noteId)))

function goToNote(id: string) {
  router.push({ name: 'note-view', params: { id } })
}
</script>
