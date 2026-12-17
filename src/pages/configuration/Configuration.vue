<template>
  <div
    style="max-width: 800px; margin: 0 auto"
    class="q-gutter-md"
  >
    <div class="row">
      <div class="text-h5">Configuration</div>
      <q-space></q-space>
      <q-btn-group flat>
        <q-btn
          outline
          icon="publish"
          label="load"
          @click="handleLoad"
        ></q-btn>
        <q-btn
          outline
          color="primary"
          icon="get_app"
          label="save"
          @click="handleSave"
        ></q-btn>
      </q-btn-group>
    </div>
    <ObjectLabelTable />
    <ActionLabelTable />
    <SkeletonTypeTable />
  </div>
</template>

<script setup>
import { useConfiguration } from '~/hooks/configuration.js'

import ActionLabelTable from './ActionLabelTable.vue'
import ObjectLabelTable from './ObjectLabelTable.vue'
import SkeletonTypeTable from './SkeletonTypeTable.vue'

const { handleLoad, handleSave } = useConfiguration()
</script>
