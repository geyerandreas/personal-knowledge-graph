<template>
  <v-card>
    <v-card-title>{{ isEdit ? 'Edit Note' : 'Add Note' }}</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="onSubmit" ref="formRef">
        <v-text-field v-model="localNote.title" label="Title" required :disabled="loading" />
        <v-textarea
          v-model="localNote.content"
          label="Content"
          rows="4"
          required
          :disabled="loading"
        />
        <v-text-field v-model="tagsString" label="Tags (comma-separated)" :disabled="loading" />

        <v-autocomplete
          v-model="localNote.links"
          :items="linkableNotes"
          :item-title="(note) => note.title"
          :item-value="(note) => note.id"
          label="Linked Notes"
          multiple
          chips
          deletable-chips
          :disabled="loading"
          clearable
        >
          <template #chip="{ item, props }">
            <v-chip v-bind="props" close @click:close="removeLink(item.value)">{{
              item.title
            }}</v-chip>
          </template>
        </v-autocomplete>

        <v-card-actions>
          <v-btn type="submit" color="primary" :loading="loading" :disabled="loading">
            {{ isEdit ? 'Save' : 'Add' }}
          </v-btn>
          <v-btn variant="text" @click="onCancel" :disabled="loading">Cancel</v-btn>
        </v-card-actions>
      </v-form>
      <v-overlay
        :model-value="loading"
        class="align-center justify-center"
        persistent
        contained
        v-if="loading"
      >
        <v-progress-circular indeterminate size="36" color="primary" />
      </v-overlay>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch, computed, defineProps, defineEmits, nextTick } from 'vue'
import type { Note } from '@/types/notes'

const props = defineProps<{
  note?: Note | null
  notes: Note[]
  loading?: boolean
}>()
const emit = defineEmits<{
  (e: 'save', note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'> | Note): void
  (e: 'cancel'): void
}>()

type NoteForm = {
  title: string
  content: string
  tags: string[]
  links: string[]
}
const blankForm: NoteForm = { title: '', content: '', tags: [], links: [] }
const localNote = ref<NoteForm>({ ...blankForm })
const tagsString = ref<string>('')

const isEdit = computed(() => !!props.note && !!props.note.id)
const formRef = ref()

// Exclude self from link candidates
const linkableNotes = computed(() =>
  props.notes.filter((n) => !props.note || n.id !== props.note.id),
)

function removeLink(id: string) {
  localNote.value.links = localNote.value.links.filter((lid) => lid !== id)
}

function resetForm() {
  if (props.note) {
    localNote.value = {
      title: props.note.title,
      content: props.note.content,
      tags: props.note.tags ? [...props.note.tags] : [],
      links: props.note.links ? [...props.note.links] : [],
    }
    tagsString.value = (props.note.tags || []).join(', ')
  } else {
    localNote.value = { ...blankForm }
    tagsString.value = ''
  }
  nextTick(() => formRef.value?.resetValidation?.())
}

watch(
  () => props.note,
  () => {
    resetForm()
  },
  { immediate: true },
)

function onSubmit() {
  localNote.value.tags = tagsString.value
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
  if (props.note?.id) {
    emit('save', {
      ...props.note,
      ...localNote.value,
      tags: localNote.value.tags,
      links: localNote.value.links,
    })
  } else {
    emit('save', { ...localNote.value, tags: localNote.value.tags, links: localNote.value.links })
  }
}

function onCancel() {
  resetForm()
  emit('cancel')
}
</script>
