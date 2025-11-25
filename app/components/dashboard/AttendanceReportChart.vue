<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-montserrat font-bold text-gray-900">
        Attendance Report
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
          class="absolute right-0 mt-2 bg-white border border-light rounded-lg shadow-lg z-10 min-w-[120px]"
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

    <!-- KPI avec badge -->
    <div class="mb-6">
      <div class="flex items-baseline gap-3">
        <span class="text-4xl font-montserrat font-bold text-gray-900">
          {{ attendanceRate }}%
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
      <p class="text-xs text-gray-500 font-montserrat mt-1">Attendance Rate</p>
    </div>

    <!-- Heatmap Grid -->
    <div class="space-y-1.5">
      <div
        v-for="(timeSlot, timeIndex) in timeSlots"
        :key="timeIndex"
        class="flex items-center gap-3"
      >
        <!-- Label des heures à gauche -->
        <div class="w-24 text-xs font-montserrat text-gray-600 text-right">
          {{ timeSlot }}
        </div>
        <!-- Grille des jours -->
        <div class="flex-1 grid grid-cols-5 gap-1.5">
          <div
            v-for="(day, dayIndex) in weekDays"
            :key="dayIndex"
            :class="[
              'h-10 rounded transition-colors',
              getAttendanceColor(timeIndex, dayIndex),
            ]"
            :title="`${day} ${timeSlot}`"
          ></div>
        </div>
      </div>
    </div>

    <!-- Labels des jours en bas -->
    <div class="flex items-center gap-3 mt-2">
      <div class="w-24"></div>
      <div class="flex-1 grid grid-cols-5 gap-1.5">
        <div
          v-for="day in weekDays"
          :key="day"
          class="text-center text-xs font-montserrat text-gray-600"
        >
          {{ day }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const selectedPeriod = ref("month");
const showDropdown = ref(false);
const attendanceRate = ref("92");
const change = ref("+1.54%");

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const timeSlots = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
];

const periods = [
  { value: "month", label: "This Month" },
  { value: "week", label: "This Week" },
  { value: "year", label: "This Year" },
];

const selectedPeriodLabel = computed(() => {
  return (
    periods.find((p) => p.value === selectedPeriod.value)?.label || "This Month"
  );
});

const selectPeriod = (value) => {
  selectedPeriod.value = value;
  showDropdown.value = false;
};

// Données d'attendance selon le design
// Dark Green: 8:00 AM et 8:30 AM pour tous les jours
// Medium Green: 9:00 AM pour Tue, Thu; 9:30 AM pour Wed
// Light Green: 9:00 AM pour Mon, Wed, Fri; 9:30 AM pour Mon, Tue, Thu, Fri; 10:00 AM pour Wed, Thu, Fri; 10:30 AM pour Wed
// White: 10:00 AM pour Mon, Tue; 10:30 AM pour Mon, Tue, Thu, Fri
const attendanceData = [
  // 8:00 AM - Dark Green pour tous
  ["bg-primary", "bg-primary", "bg-primary", "bg-primary", "bg-primary"],
  // 8:30 AM - Dark Green pour tous
  ["bg-primary", "bg-primary", "bg-primary", "bg-primary", "bg-primary"],
  // 9:00 AM - Medium pour Tue, Thu; Light pour Mon, Wed, Fri
  ["bg-accent/40", "bg-accent", "bg-accent/40", "bg-accent", "bg-accent/40"],
  // 9:30 AM - Medium pour Wed; Light pour Mon, Tue, Thu, Fri
  ["bg-accent/40", "bg-accent/40", "bg-accent", "bg-accent/40", "bg-accent/40"],
  // 10:00 AM - Light pour Wed, Thu, Fri; White pour Mon, Tue
  ["bg-light", "bg-light", "bg-accent/40", "bg-accent/40", "bg-accent/40"],
  // 10:30 AM - Light pour Wed; White pour Mon, Tue, Thu, Fri
  ["bg-light", "bg-light", "bg-accent/40", "bg-light", "bg-light"],
];

const getAttendanceColor = (timeIndex, dayIndex) => {
  return attendanceData[timeIndex]?.[dayIndex] || "bg-light";
};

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
