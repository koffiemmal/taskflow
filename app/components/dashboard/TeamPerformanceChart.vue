<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-montserrat font-bold text-gray-900">
        Team Performance
      </h3>
      <!-- Dropdown personnalisé -->
      <div class="relative">
        <button
          @click="showDropdown = !showDropdown"
          class="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-montserrat hover:bg-primary/20 transition-colors"
        >
          <span>{{ selectedPeriodLabel }}</span>
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        <!-- Menu dropdown -->
        <div
          v-if="showDropdown"
          class="absolute right-0 mt-2 bg-white border border-light rounded-lg shadow-lg z-10 min-w-[140px]"
        >
          <button
            v-for="period in periods"
            :key="period.value"
            @click="selectPeriod(period.value)"
            class="w-full text-left px-4 py-2 text-sm font-montserrat hover:bg-light transition-colors"
            :class="
              selectedPeriod === period.value
                ? 'text-primary font-semibold'
                : 'text-gray-700'
            "
          >
            {{ period.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- KPI -->
    <div class="mb-6">
      <div class="flex items-baseline gap-3 mb-2">
        <span class="text-4xl font-montserrat font-bold text-gray-900">
          {{ performance }}%
        </span>
        <div
          class="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-lg text-sm font-montserrat"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
          <span>{{ change }}</span>
        </div>
      </div>
      <p class="text-xs text-gray-500 font-montserrat">
        Increased vs last week
      </p>
    </div>

    <!-- Graphique -->
    <div class="relative h-80 w-full">
      <svg
        class="w-full h-full"
        viewBox="0 0 600 250"
        preserveAspectRatio="xMidYMid meet"
      >
        <!-- Grille de fond -->
        <defs>
          <pattern
            id="grid"
            width="102"
            height="47.5"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 102 0 L 0 0 0 47.5"
              fill="none"
              stroke="#E1E1E1"
              stroke-width="0.5"
            />
          </pattern>
        </defs>
        <rect width="600" height="250" fill="url(#grid)" />

        <!-- Axe Y avec labels -->
        <line
          x1="60"
          y1="30"
          x2="60"
          y2="220"
          stroke="#E1E1E1"
          stroke-width="2"
        />
        <text
          v-for="(label, index) in yAxisLabels"
          :key="index"
          x="55"
          :y="30 + index * 47.5"
          class="text-xs fill-gray-500 font-montserrat"
          text-anchor="end"
          dominant-baseline="middle"
        >
          {{ label }}%
        </text>

        <!-- Axe X -->
        <line
          x1="60"
          y1="220"
          x2="570"
          y2="220"
          stroke="#E1E1E1"
          stroke-width="2"
        />

        <!-- Ligne de performance (teal/accent) -->
        <polyline
          :points="performanceLine"
          fill="none"
          stroke="#5171A5"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Points sur la ligne -->
        <circle
          v-for="(point, index) in performancePoints"
          :key="index"
          :cx="point.x"
          :cy="point.y"
          r="5"
          fill="#5171A5"
          stroke="white"
          stroke-width="2"
        />

        <!-- Point spécial pour May avec tooltip -->
        <g>
          <!-- Ligne verticale en pointillés -->
          <line
            :x1="mayPoint.x"
            :y1="30"
            :x2="mayPoint.x"
            :y2="220"
            stroke="#5171A5"
            stroke-width="1"
            stroke-dasharray="4,4"
            opacity="0.5"
          />
          <!-- Cercle du point May -->
          <circle
            :cx="mayPoint.x"
            :cy="mayPoint.y"
            r="6"
            fill="#5171A5"
            stroke="white"
            stroke-width="2"
          />
          <!-- Tooltip -->
          <rect
            :x="mayPoint.x - 45"
            :y="mayPoint.y - 35"
            width="90"
            height="30"
            rx="6"
            fill="white"
            stroke="#E1E1E1"
            stroke-width="1"
          />
          <text
            :x="mayPoint.x"
            :y="mayPoint.y - 20"
            class="text-xs fill-gray-600 font-montserrat"
            text-anchor="middle"
          >
            May 2035
          </text>
          <text
            :x="mayPoint.x"
            :y="mayPoint.y - 8"
            class="text-xs fill-accent font-montserrat font-bold"
            text-anchor="middle"
          >
            95.2%
          </text>
        </g>

        <!-- Labels des mois sur l'axe X -->
        <text
          v-for="(month, index) in months"
          :key="index"
          :x="100 + index * 85"
          y="240"
          class="text-xs fill-gray-500 font-montserrat"
          text-anchor="middle"
        >
          {{ month }}
        </text>
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const selectedPeriod = ref("6months");
const showDropdown = ref(false);
const performance = ref("89.52");
const change = ref("+3.84%");

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const yAxisLabels = ["100", "75", "50", "25", "0"];

const periods = [
  { value: "6months", label: "Last 6 Months" },
  { value: "3months", label: "Last 3 Months" },
  { value: "year", label: "This Year" },
];

const selectedPeriodLabel = computed(() => {
  return (
    periods.find((p) => p.value === selectedPeriod.value)?.label ||
    "Last 6 Months"
  );
});

const selectPeriod = (value) => {
  selectedPeriod.value = value;
  showDropdown.value = false;
};

// Dimensions du graphique (ajustées pour utiliser tout l'espace)
const chartWidth = 510; // 570 - 60 (marge gauche)
const chartHeight = 190; // 220 - 30 (marge haut)
const startX = 100;
const startY = 30;
const endY = 220;

// Données de performance selon le design
// Jan: ~45%, Feb: ~55%, Mar: ~60%, Apr: ~75%, May: 95.2%, Jun: ~80%
const performanceData = [45, 55, 60, 75, 95.2, 80];

// Calculer les points du graphique
const performancePoints = computed(() => {
  return performanceData.map((value, index) => {
    const x = startX + (index * chartWidth) / (months.length - 1);
    // Inverser Y car SVG commence en haut (0% = 180, 100% = 20)
    const y = endY - (value / 100) * chartHeight;
    return { x, y, value };
  });
});

// Point spécial pour May
const mayPoint = computed(() => {
  return performancePoints.value[4]; // May est l'index 4
});

// Ligne de performance
const performanceLine = computed(() => {
  return performancePoints.value.map((p) => `${p.x},${p.y}`).join(" ");
});

// Fermer le dropdown en cliquant à l'extérieur
const handleClickOutside = (event) => {
  if (!event.target.closest(".relative")) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>
