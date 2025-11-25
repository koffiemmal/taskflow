<template>
  <div class="space-y-6">
    <!-- Première ligne : Métriques principales -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <DashboardMetricCard
        value="128 Employees"
        label="Total Employees"
        message="You're part of a **growing team!**"
      />
      <DashboardMetricCard
        value="92%"
        label="Attendance"
        message="Your attendance this month is looking solid"
      />
      <DashboardMetricCard
        value="2 Requests"
        label="Leave Requests"
        message="You've submitted 2 leave requests this month"
      />
      <DashboardMetricCard
        value="+12%"
        label="Job Applicants"
        message="Your team has 37 new applicants"
      />
    </div>

    <!-- Deuxième ligne : Calendrier, Rapport d'attendance, Performance -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <DashboardCalendarWidget />
      <DashboardAttendanceReportChart />
      <DashboardTeamPerformanceChart />
    </div>

    <!-- Troisième ligne : Horaires, Satisfaction, Statut d'emploi -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <DashboardSchedulesList />
      <DashboardEmployeeSatisfactionGauge />
      <DashboardEmploymentStatusChart />
    </div>

    <!-- Quatrième ligne : Tableau d'attendance, Tâches, Activités récentes -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <DashboardEmployeeAttendanceTable />
      </div>
      <div class="space-y-6">
        <DashboardTasksList />
        <DashboardRecentActivities />
      </div>
    </div>
  </div>
</template>

<script setup>
// Les composants sont auto-importés par Nuxt 3
// Si ça ne fonctionne pas, utilisez: DashboardMetricCard, DashboardCalendarWidget, etc.
</script>
