<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <h3 class="text-lg font-montserrat font-bold text-gray-900 mb-4">
      Employment Status
    </h3>

    <div class="mb-6">
      <p class="text-2xl font-montserrat font-bold text-gray-900">
        {{ totalEmployees }} Employees
      </p>
    </div>

    <!-- Bar Chart -->
    <div class="space-y-3">
      <div
        v-for="(status, index) in employmentStatuses"
        :key="index"
        class="space-y-1"
      >
        <div class="flex items-center justify-between text-sm">
          <span class="font-montserrat text-gray-700">{{ status.type }}</span>
          <div class="flex items-center gap-2">
            <span class="font-montserrat font-bold text-gray-900">
              {{ status.percentage }}%
            </span>
            <span class="text-xs text-gray-500 font-montserrat">
              - {{ status.count }} Employees
            </span>
          </div>
        </div>
        <div class="h-6 bg-light rounded-full overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-500"
            :class="status.color"
            :style="{ width: status.percentage + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const totalEmployees = ref(128);

const employmentStatuses = ref([
  {
    type: "Full-Time",
    percentage: 68,
    count: 87,
    color: "bg-primary",
  },
  {
    type: "Part-Time",
    percentage: 15,
    count: 19,
    color: "bg-secondary",
  },
  {
    type: "Freelance",
    percentage: 10,
    count: 13,
    color: "bg-accent",
  },
  {
    type: "Internship",
    percentage: 7,
    count: 9,
    color: "bg-gray-400",
  },
]);
</script>
