<template>
  <div class="q-pt-sm">
    <div class="q-px-md q-pb-sm text-h6">Video</div>
    <div
      v-if="annotationStore.hasVideo"
      class="row q-px-md q-pb-sm"
    >
      <div class="col">Duration</div>
      <div class="col">
        <span v-if="video.duration && video.fps"
          >{{ utils.toFixed2(video.duration) }}s @ {{ utils.toFixed2(video.fps) }}fps</span
        >
        <span v-else>-</span>
      </div>
    </div>
    <div
      v-if="annotationStore.hasVideo"
      class="row q-px-md q-pb-sm"
    >
      <div class="col">Size</div>
      <div class="col">
        <span v-if="video.width && video.height && video.frames"
          >{{ parseInt(video.width) }} &times; {{ parseInt(video.height) }}px &times; {{ parseInt(video.frames) }}
        </span>
        <span v-else>-</span>
      </div>
    </div>
    <div class="q-px-md q-pb-sm">
      <FpsControl />
      <div class="text-caption text-grey-7 q-pt-xs">Default: {{ DEFAULT_FPS }} fps</div>
    </div>
    <div class="q-px-md q-pb-md">
      <q-btn-group
        spread
        flat
      >
        <q-btn
          outline
          icon="movie"
          @click="handleOpen"
          label="open"
        ></q-btn>
        <q-btn
          outline
          icon="movie_filter"
          @click="handleOpenProcessed"
          label="process"
        >
          <q-tooltip>Import & Process (Deinterlace/Split)</q-tooltip>
        </q-btn>
        <q-btn
          outline
          icon="close"
          @click="handleClose"
          v-if="annotationStore.hasVideo"
          label="close"
        ></q-btn>
      </q-btn-group>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'

import FpsControl from '~/components/FpsControl.vue'
import { useVideo } from '~/hooks/video.js'
import utils from '~/libs/utils.js'
import { useAnnotationStore } from '~/store/annotation.js'
import { DEFAULT_FPS } from '~/store/preference.js'

const annotationStore = useAnnotationStore()
const { video } = storeToRefs(annotationStore)
const { handleOpen, handleOpenProcessed, handleClose } = useVideo()
</script>
