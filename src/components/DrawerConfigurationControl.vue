<template>
  <div class="q-pt-sm">
    <div class="q-px-md q-pb-sm text-h6">Configuration</div>
    <div class="q-px-md q-pb-md">
      <q-btn-group
        spread
        flat
      >
        <q-btn
          outline
          icon="file_upload"
          label="load"
          @click="handleLoad"
        ></q-btn>
      </q-btn-group>
    </div>
  </div>
</template>

<script setup>
import { useConfiguration } from '~/hooks/configuration.js'

const { handleLoad } = useConfiguration()
</script>
