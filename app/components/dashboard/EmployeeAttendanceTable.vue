<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-montserrat font-bold text-gray-900">
        Employee Attendance
      </h3>
      <select
        v-model="selectedPeriod"
        class="text-sm border border-light rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary font-montserrat"
      >
        <option value="month">This Month</option>
        <option value="week">This Week</option>
        <option value="today">Today</option>
      </select>
    </div>

    <!-- Statistiques -->
    <div class="grid grid-cols-4 gap-4 mb-6">
      <div class="text-center">
        <p class="text-2xl font-montserrat font-bold text-primary">
          {{ stats.onTime }}
        </p>
        <p class="text-xs text-gray-500 font-montserrat">On-Time</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-montserrat font-bold text-warning">
          {{ stats.late }}
        </p>
        <p class="text-xs text-gray-500 font-montserrat">Late</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-montserrat font-bold text-accent">
          {{ stats.onLeave }}
        </p>
        <p class="text-xs text-gray-500 font-montserrat">On Leave</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-montserrat font-bold text-red-500">
          {{ stats.absent }}
        </p>
        <p class="text-xs text-gray-500 font-montserrat">Absent</p>
      </div>
    </div>

    <!-- Tableau -->
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-light">
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Name
            </th>
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Job Title
            </th>
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Date
            </th>
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Check In
            </th>
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Check Out
            </th>
            <th
              class="text-left py-3 px-4 text-xs font-montserrat font-semibold text-gray-500 uppercase"
            >
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(employee, index) in employees"
            :key="index"
            class="border-b border-light hover:bg-light/50 transition-colors"
          >
            <td class="py-3 px-4">
              <div>
                <p class="text-sm font-montserrat font-medium text-gray-900">
                  {{ employee.name }}
                </p>
                <p class="text-xs text-gray-500 font-montserrat">
                  {{ employee.empId }}
                </p>
              </div>
            </td>
            <td class="py-3 px-4">
              <div>
                <p class="text-sm font-montserrat text-gray-700">
                  {{ employee.jobTitle }}
                </p>
                <p class="text-xs text-gray-500 font-montserrat">
                  {{ employee.department }}
                </p>
              </div>
            </td>
            <td class="py-3 px-4">
              <p class="text-sm font-montserrat text-gray-700">
                {{ employee.date }}
              </p>
            </td>
            <td class="py-3 px-4">
              <p class="text-sm font-montserrat text-gray-700">
                {{ employee.checkIn || "-" }}
              </p>
            </td>
            <td class="py-3 px-4">
              <p class="text-sm font-montserrat text-gray-700">
                {{ employee.checkOut || "-" }}
              </p>
            </td>
            <td class="py-3 px-4">
              <span
                class="inline-block px-3 py-1 rounded-full text-xs font-montserrat font-medium"
                :class="getStatusClass(employee.status)"
              >
                {{ employee.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const selectedPeriod = ref("month");

const stats = ref({
  onTime: 82,
  late: 11,
  onLeave: 6,
  absent: 3,
});

const employees = ref([
  {
    name: "Olivia Mason",
    empId: "EMP-0034",
    jobTitle: "Executive Marketing",
    department: "Marketing",
    date: "19 Jun 2035",
    checkIn: "08:55 AM",
    checkOut: "05:05 PM",
    status: "On-Time",
  },
  {
    name: "Ethan Ray",
    empId: "EMP-0179",
    jobTitle: "UI Designer",
    department: "Product Design",
    date: "19 Jun 2035",
    checkIn: "09:14 AM",
    checkOut: "06:20 PM",
    status: "Late",
  },
  {
    name: "Lina Armand",
    empId: "EMP-0312",
    jobTitle: "Lab Analyst",
    department: "R&D",
    date: "19 Jun 2035",
    checkIn: null,
    checkOut: null,
    status: "On Leave",
  },
  {
    name: "Jacob Yuen",
    empId: "EMP-0115",
    jobTitle: "Site Supervisor",
    department: "Operations",
    date: "19 Jun 2035",
    checkIn: null,
    checkOut: null,
    status: "Absent",
  },
  {
    name: "Mia Torres",
    empId: "EMP-0089",
    jobTitle: "HR Officer",
    department: "Human Resources",
    date: "19 Jun 2035",
    checkIn: "08:59 AM",
    checkOut: "05:10 PM",
    status: "On-Time",
  },
]);

const getStatusClass = (status) => {
  const classes = {
    "On-Time": "bg-primary/10 text-primary",
    Late: "bg-warning/20 text-warning",
    "On Leave": "bg-accent/20 text-accent",
    Absent: "bg-red-100 text-red-600",
  };
  return classes[status] || "bg-gray-100 text-gray-600";
};
</script>

