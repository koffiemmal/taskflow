<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-montserrat font-bold text-gray-900">Schedules</h3>
      <!-- Dropdown personnalisé -->
      <div class="relative">
        <button
          @click="showDropdown = !showDropdown"
          class="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-montserrat hover:bg-primary/20 transition-colors"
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
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{{ selectedDateLabel }}</span>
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
            v-for="date in dateOptions"
            :key="date.value"
            @click="selectDate(date.value)"
            class="w-full text-left px-4 py-2 text-sm font-montserrat hover:bg-light transition-colors"
            :class="
              selectedDate === date.value
                ? 'text-primary font-semibold'
                : 'text-gray-700'
            "
          >
            {{ date.label }}
          </button>
        </div>
      </div>
    </div>
    <hr class="my-4 border-light"></hr>

    <!-- Liste des événements -->
    <div class="space-y-2">
      <div
        v-for="(schedule, index) in schedules"
        :key="index"
        class="bg-light rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <!-- Catégorie -->
        <p
          class="text-xs font-montserrat font-medium mb-2"
          :class="getCategoryColor(schedule.category)"
        >
          {{ schedule.category }}
        </p>

        <!-- Titre -->
        <h4 class="text-sm font-montserrat font-bold text-gray-900 mb-3">
          {{ schedule.title }}
        </h4>

        <!-- Détails : Lieu et Heure -->
        <div class="flex items-center gap-3 mb-3">
          <span
            class="inline-flex items-center px-3 py-1 rounded-lg text-xs font-montserrat bg-primary/10 text-primary"
          >
            {{ schedule.location }}
          </span>
          <span class="text-xs text-gray-500 font-montserrat">
            {{ schedule.time }}
          </span>
        </div>

        <!-- Participants -->
        <div class="flex items-center justify-end gap-2">
          <div class="flex -space-x-2">
            <div
              v-for="(avatar, i) in schedule.avatars"
              :key="i"
              class="w-8 h-8 rounded-full border-2 border-white bg-primary flex items-center justify-center text-white text-xs font-montserrat font-bold overflow-hidden"
            >
              <img
                v-if="avatar.image"
                :src="avatar.image"
                :alt="avatar.name"
                class="w-full h-full object-cover"
              />
              <span v-else>{{ avatar.initials }}</span>
            </div>
          </div>
          <div
            v-if="schedule.additionalAttendees > 0"
            class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-montserrat font-bold"
          >
            +{{ schedule.additionalAttendees }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const selectedDate = ref("today");
const showDropdown = ref(false);

const dateOptions = [
  { value: "today", label: "21 Jun" },
  { value: "tomorrow", label: "22 Jun" },
  { value: "week", label: "This Week" },
];

const selectedDateLabel = computed(() => {
  return (
    dateOptions.find((d) => d.value === selectedDate.value)?.label || "21 Jun"
  );
});

const selectDate = (value) => {
  selectedDate.value = value;
  showDropdown.value = false;
};

const schedules = ref([
  {
    category: "Talent Acquisition",
    title: "Interview - Product Designer Candidate",
    location: "Meeting Room C",
    time: "09:00 AM",
    avatars: [
      { initials: "JD", name: "John Doe" },
      { initials: "SM", name: "Sarah Miller" },
      { initials: "AL", name: "Alex Lee" },
    ],
    additionalAttendees: 3,
  },
  {
    category: "Employee Development",
    title: "Mid-Year Performance Review - Design Dept",
    location: "Notion Review Sheet",
    time: "01:00 PM",
    avatars: [
      { initials: "JD", name: "John Doe" },
      { initials: "MB", name: "Mike Brown" },
      { initials: "AH", name: "Aisha Hassan" },
    ],
    additionalAttendees: 21,
  },
  {
    category: "Workplace Engagement",
    title: "Quarterly Policy Review Meeting",
    location: "Conference Room 1A",
    time: "03:00 PM",
    avatars: [
      { initials: "MB", name: "Mike Brown" },
      { initials: "EW", name: "Emma Wilson" },
      { initials: "LS", name: "Lisa Smith" },
    ],
    additionalAttendees: 2,
  },
]);

const getCategoryColor = (category) => {
  const colors = {
    "Talent Acquisition": "text-primary",
    "Employee Development": "text-primary",
    "Workplace Engagement": "text-primary",
  };
  return colors[category] || "text-gray-500";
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
