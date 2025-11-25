<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-montserrat font-bold text-gray-900">
        {{ currentMonthName }} {{ currentYear }}
      </h3>
      <div class="flex items-center gap-2">
        <button
          @click="previousMonth"
          class="p-1 rounded-lg hover:bg-light transition-colors"
        >
          <svg
            class="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          @click="nextMonth"
          class="p-1 rounded-lg hover:bg-light transition-colors"
        >
          <svg
            class="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Jours de la semaine -->
    <div class="grid grid-cols-7 gap-1 mb-2">
      <div
        v-for="day in weekDays"
        :key="day"
        class="text-center text-xs font-montserrat font-medium text-gray-500 py-2"
      >
        {{ day }}
      </div>
    </div>

    <!-- Dates -->
    <div class="grid grid-cols-7 gap-1">
      <div
        v-for="(date, index) in calendarDays"
        :key="index"
        :class="[
          'aspect-square flex items-center justify-center text-sm font-montserrat rounded-lg transition-colors',
          date.isCurrentMonth
            ? date.isToday
              ? 'bg-primary text-white font-bold'
              : date.isHighlighted
              ? 'bg-primary/20 text-primary font-semibold'
              : 'text-gray-900 hover:bg-light cursor-pointer'
            : 'text-gray-300',
        ]"
      >
        {{ date.day }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const currentDate = ref(new Date());
const currentYear = computed(() => currentDate.value.getFullYear());
const currentMonth = computed(() => currentDate.value.getMonth());

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const currentMonthName = computed(() => monthNames[currentMonth.value]);

const calendarDays = computed(() => {
  const year = currentYear.value;
  const month = currentMonth.value;
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = (firstDay.getDay() + 6) % 7; // Lundi = 0

  const days = [];
  const today = new Date();

  // Jours du mois précédent
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    days.push({
      day: prevMonthLastDay - i,
      isCurrentMonth: false,
      isToday: false,
      isHighlighted: false,
    });
  }

  // Jours du mois actuel
  const highlightedDates = [4, 14, 20, 21, 25, 29]; // Dates à mettre en évidence
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    days.push({
      day,
      isCurrentMonth: true,
      isToday:
        date.toDateString() === today.toDateString() &&
        month === today.getMonth() &&
        year === today.getFullYear(),
      isHighlighted: highlightedDates.includes(day),
    });
  }

  // Jours du mois suivant pour compléter la grille
  const remainingDays = 42 - days.length; // 6 semaines * 7 jours
  for (let day = 1; day <= remainingDays; day++) {
    days.push({
      day,
      isCurrentMonth: false,
      isToday: false,
      isHighlighted: false,
    });
  }

  return days;
});

const previousMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1);
};

const nextMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1);
};
</script>
