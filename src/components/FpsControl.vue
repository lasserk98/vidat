<template>
  <div>
    <q-btn
      outline
      color="primary"
      icon="speed"
      :label="`fps: ${defaultFps}`"
      :disable="annotationStore.hasVideo"
      @click="openDialog"
    >
      <q-tooltip v-if="annotationStore.hasVideo">Close the video to change fps</q-tooltip>
      <q-tooltip v-else>Frames per second used for newly opened videos</q-tooltip>
    </q-btn>
    <q-dialog
      v-model="isOpen"
      persistent
    >
      <q-card style="min-width: 320px">
        <q-card-section>
          <div class="text-h6">Frames per second</div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <div class="q-pb-md">
            Usually all videos use {{ DEFAULT_FPS }} fps by default. Only change this if your dataset requires a
            different rate. The new value applies to videos opened afterwards.
          </div>
          <q-input
            dense
            outlined
            autofocus
            type="number"
            label="FPS"
            v-model.number="draftFps"
            :rules="[isValidFps]"
            @mousewheel.prevent
            @keyup.enter="handleConfirm"
          />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn
            flat
            label="Reset to default"
            @click="draftFps = DEFAULT_FPS"
          />
          <q-btn
            flat
            label="Cancel"
            @click="isOpen = false"
          />
          <q-btn
            flat
            color="primary"
            label="OK"
            :disable="isValidFps(draftFps) !== true"
            @click="handleConfirm"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

import { useAnnotationStore } from '~/store/annotation.js'
import { DEFAULT_FPS, usePreferenceStore } from '~/store/preference.js'

const MIN_FPS = 1
const MAX_FPS = 60

const annotationStore = useAnnotationStore()
const { defaultFps } = storeToRefs(usePreferenceStore())
const isOpen = ref(false)
const draftFps = ref(defaultFps.value)

const isValidFps = (fps) =>
  (Number.isInteger(fps) && fps >= MIN_FPS && fps <= MAX_FPS) || `Integer between ${MIN_FPS} and ${MAX_FPS}.`

const openDialog = () => {
  draftFps.value = defaultFps.value
  isOpen.value = true
}

const handleConfirm = () => {
  if (isValidFps(draftFps.value) !== true) return
  defaultFps.value = draftFps.value
  isOpen.value = false
}
</script>
