<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <h3 class="text-lg font-montserrat font-bold text-gray-900 mb-4">
      Recent Activities
    </h3>

    <div class="space-y-4">
      <div
        v-for="(activity, index) in activities"
        :key="index"
        class="flex items-start gap-3"
      >
        <!-- Avatar -->
        <div
          class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-montserrat font-bold text-sm flex-shrink-0"
        >
          {{ getInitials(activity.name) }}
        </div>

        <!-- Contenu -->
        <div class="flex-1">
          <p class="text-sm font-montserrat text-gray-900">
            <span class="font-semibold">{{ activity.name }}</span>
            {{ activity.action }}
          </p>
          <p class="text-xs text-gray-500 font-montserrat mt-1">
            {{ activity.date }} - {{ activity.time }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const activities = ref([
  {
    name: "Mia Torres",
    action: "approved 2 pending leave requests",
    date: "19 June 2035",
    time: "10:32 AM",
  },
  {
    name: "Ethan Ray",
    action: "updated his emergency contact details",
    date: "19 June 2035",
    time: "09:45 AM",
  },
  {
    name: "Jacob Yuen",
    action: "marked absent automatically due to no check-in",
    date: "19 June 2035",
    time: "09:15 AM",
  },
]);

const getInitials = (name) => {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};
</script>

