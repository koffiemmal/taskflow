<template>
  <div class="w-full h-full">
    <VueFlow
      :nodes="nodes"
      :edges="edges"
      :default-viewport="{ zoom: 0.8 }"
      :min-zoom="0.2"
      :max-zoom="2"
      :fit-view-on-init="true"
    >
      <Background pattern-color="#E1E1E1" :gap="20" />
      <Controls />
      <MiniMap />
    </VueFlow>
  </div>
</template>

<script setup>
import { VueFlow, Background, Controls, MiniMap } from "@vue-flow/core";

const props = defineProps({
  nodes: {
    type: Array,
    required: true,
    default: () => [],
  },
  edges: {
    type: Array,
    required: true,
    default: () => [],
  },
});
</script>
