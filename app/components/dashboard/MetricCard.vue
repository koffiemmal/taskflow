<template>
  <div
    class="bg-white rounded-lg shadow-sm border border-light overflow-hidden"
  >
    <!-- Header avec titre et menu -->
    <div class="flex items-center justify-between p-4 pb-2">
      <h3 class="text-sm font-montserrat font-medium text-gray-700">
        {{ label }}
      </h3>
      <button
        class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-light transition-colors text-gray-400"
        title="Options"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
          />
        </svg>
      </button>
    </div>

    <!-- Contenu principal avec nombre -->
    <div class="px-4 pb-4">
      <div class="flex items-baseline gap-2">
        <span class="text-4xl font-montserrat font-bold text-primary">
          {{ number }}
        </span>
        <span class="text-base font-montserrat text-gray-700">
          {{ unit }}
        </span>
      </div>
    </div>

    <!-- Bande de message en bas -->
    <div
      v-if="message"
      class="px-4 py-3 bg-primary/10 text-gray-700 text-sm font-montserrat"
    >
      <span v-html="formatMessage(message)"></span>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    default: "",
  },
});

// Extraire le nombre et l'unité de la valeur
const number = computed(() => {
  const match = props.value.match(/^([\d,+\-%]+)/);
  return match ? match[1] : props.value;
});

const unit = computed(() => {
  const match = props.value.match(/[\d,+\-%]+\s*(.+)$/);
  return match ? match[1] : "";
});

// Formater le message pour mettre en gras les parties entre **
const formatMessage = (msg) => {
  if (!msg) return "";
  return msg.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
};
</script>
