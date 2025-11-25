<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <h3 class="text-lg font-montserrat font-bold text-gray-900 mb-4">Tasks</h3>

    <div class="space-y-4">
      <div
        v-for="(task, index) in tasks"
        :key="index"
        class="flex items-start gap-3 p-3 rounded-lg hover:bg-light/50 transition-colors"
      >
        <input
          type="checkbox"
          :checked="task.completed"
          @change="toggleTask(index)"
          class="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
        />
        <div class="flex-1">
          <p
            :class="[
              'text-sm font-montserrat',
              task.completed ? 'text-gray-400 line-through' : 'text-gray-900',
            ]"
          >
            {{ task.title }}
          </p>
          <div class="flex items-center gap-2 mt-2">
            <span
              class="text-xs px-2 py-1 rounded font-montserrat"
              :class="getCategoryClass(task.category)"
            >
              {{ task.category }}
            </span>
            <span class="text-xs text-gray-500 font-montserrat">
              {{ task.date }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const tasks = ref([
  {
    title: "Complete pre-session survey for Leadership Track session",
    category: "Employee Development",
    date: "28 June 2035",
    completed: false,
  },
  {
    title: "Join Remote Work Compliance Briefing",
    category: "Workplace Engagement",
    date: "24 June 2035",
    completed: false,
  },
  {
    title: "Prepare Q3 recruitment planning materials",
    category: "Talent Acquisition",
    date: "23 June 2035",
    completed: true,
  },
]);

const toggleTask = (index) => {
  tasks.value[index].completed = !tasks.value[index].completed;
};

const getCategoryClass = (category) => {
  const classes = {
    "Employee Development": "bg-accent/20 text-accent",
    "Workplace Engagement": "bg-secondary/20 text-secondary",
    "Talent Acquisition": "bg-primary/20 text-primary",
  };
  return classes[category] || "bg-gray-100 text-gray-600";
};
</script>

