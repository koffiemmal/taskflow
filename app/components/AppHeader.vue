<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Overlay pour mobile -->
    <div
      v-if="isOpen && isMobile"
      @click="toggleSidebar"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
    ></div>

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed lg:static z-50 h-screen bg-white border-r border-light transition-all duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        isCollapsed ? 'w-20' : 'w-64',
      ]"
    >
      <!-- Header avec logo -->
      <div class="flex items-center justify-between p-4 border-b border-light">
        <div v-if="!isCollapsed" class="flex items-center gap-3">
          <NuxtImg
            :src="'/logo-pal.png'"
            alt="Logo PAL"
            class="w-10 h-10 object-contain"
          />
          <h1 class="text-xl font-montserrat font-bold text-primary">
            TaskFlow
          </h1>
        </div>
        <div v-else class="flex justify-center w-full">
          <NuxtImg
            :src="'/logo-pal.png'"
            alt="Logo PAL"
            class="w-10 h-10 object-contain"
          />
        </div>
        <!-- Bouton toggle pour desktop -->
        <button
          @click="toggleCollapse"
          class="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-light transition-colors text-gray-600"
          title="Réduire/Agrandir"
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
              :d="isCollapsed ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'"
            />
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <div class="flex flex-col justify-between h-[95%] gap-4">
        <nav class="flex-1 overflow-y-auto py-4">
          <ul class="space-y-1 px-2">
            <li v-for="item in navigationItems" :key="item.name">
              <NuxtLink
                :to="item.path"
                :class="[
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-montserrat',
                  isActive(item.path)
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-700 hover:bg-light hover:text-primary',
                  isCollapsed ? 'justify-center' : '',
                ]"
                @click="handleMobileClose"
              >
                <!-- Icône -->
                <span
                  :class="[
                    'flex-shrink-0 w-5 h-5',
                    isActive(item.path) ? 'text-white' : 'text-gray-500',
                  ]"
                >
                  <!-- Dashboard -->
                  <svg
                    v-if="item.icon === 'DashboardIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                  <!-- Mes tâches -->
                  <svg
                    v-else-if="item.icon === 'MyTasksIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                  <!-- Projets -->
                  <svg
                    v-else-if="item.icon === 'ProjectsIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <!-- Tâches -->
                  <svg
                    v-else-if="item.icon === 'TasksIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <!-- Organigramme -->
                  <svg
                    v-else-if="item.icon === 'OrganigramIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <!-- Calendar -->
                  <svg
                    v-else-if="item.icon === 'CalendarIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <!-- Gantt -->
                  <svg
                    v-else-if="item.icon === 'GanttIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <!-- Audits -->
                  <svg
                    v-else-if="item.icon === 'AuditsIcon'"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </span>
                <!-- Texte (masqué si collapsed) -->
                <span v-if="!isCollapsed" class="flex-1 font-medium text-sm">
                  {{ item.name }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Footer avec utilisateur (optionnel) -->
        <div v-if="!isCollapsed" class="p-4 border-t border-light">
          <div
            class="bg-primary text-white p-4 rounded-lg flex flex-col gap-2 mb-5"
          >
            <p class="text-md font-bold">
              Ayez une visibilité d'ensemble de votre Département
            </p>
            <p class="text-sm font-montserrat font-light">
              Vous pouvez consulter les performances de votre équipe, les congés
              des employés, les absences, etc.
            </p>
            <button class="bg-warning text-primary px-4 py-2 rounded-lg">
              Tester la vison 360°
            </button>
          </div>

          <!-- <div class="flex items-center justify-between gap-3">
          <div
            class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
      </div>
          <div class="flex-1 min-w-0">
            <p
              class="text-sm font-montserrat font-medium text-gray-900 truncate"
            >
              Utilisateur
            </p>
            <p class="text-xs text-gray-500 truncate">user@togo-port.net</p>
    </div>
        </div> -->
        </div>
      </div>
    </aside>

    <!-- Contenu principal -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header top -->
      <header
        class="bg-light border-b border-light h-20 flex items-center justify-between px-4 lg:px-8 py-4"
      >
        <!-- Section gauche : Salutation -->
        <div class="flex items-center gap-4 flex-1">
          <!-- Bouton toggle mobile -->
          <button
            @click="toggleSidebar"
            class="lg:hidden p-2 rounded-lg hover:bg-light transition-colors text-gray-600"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div class="flex flex-col">
            <p class="text-sm text-gray-400 font-montserrat">
              Hello {{ userName }}!
            </p>
            <h2 class="text-xl font-montserrat font-bold text-gray-900">
              {{ greeting }}
            </h2>
          </div>
        </div>

        <!-- Section centre : Barre de recherche -->
        <div class="hidden md:flex flex-1 max-w-md mx-8">
          <div class="relative w-full">
            <div
              class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
            >
              <svg
                class="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search anything"
              class="w-full pl-12 pr-4 py-3 bg-white border border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-700 placeholder-gray-400 font-montserrat"
            />
          </div>
        </div>

        <!-- Section droite : Actions et profil -->
        <div class="flex items-center gap-3">
          <!-- Bouton Paramètres -->
          <button
            class="w-10 h-10 bg-white border border-light rounded-lg flex items-center justify-center hover:bg-light transition-colors text-gray-600"
            title="Paramètres"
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
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>

          <!-- Bouton Notifications -->
          <button
            class="relative w-10 h-10 bg-white border border-light rounded-lg flex items-center justify-center hover:bg-light transition-colors text-gray-600"
            title="Notifications"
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <!-- Badge de notification -->
            <span
              class="absolute top-2 right-2 w-2.5 h-2.5 bg-warning rounded-full border-2 border-white"
            ></span>
          </button>

          <!-- Profil utilisateur -->
          <div class="flex items-center gap-3 pl-3 border-l border-light">
            <div
              class="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden"
            >
              <!-- Image de profil ou initiales -->
              <img
                v-if="userAvatar"
                :src="userAvatar"
                :alt="userName"
                class="w-full h-full object-cover"
              />
              <span v-else class="text-white font-montserrat font-bold text-sm">
                {{ getUserInitials(userName) }}
              </span>
            </div>
            <div class="hidden lg:block">
              <p class="text-sm font-montserrat font-bold text-gray-900">
                {{ userName }}
              </p>
              <p class="text-xs text-gray-400 font-montserrat">User</p>
            </div>
          </div>
        </div>
      </header>

      <!-- Contenu -->
      <main class="flex-1 overflow-y-auto bg-light p-4 lg:p-6">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

// État de la sidebar
const isOpen = ref(false);
const isCollapsed = ref(false);
const isMobile = ref(false);

// Navigation items avec icônes
const navigationItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: "DashboardIcon",
  },
  {
    name: "Mes tâches",
    path: "/my-tasks",
    icon: "MyTasksIcon",
  },
  {
    name: "Projets",
    path: "/projects",
    icon: "ProjectsIcon",
  },
  {
    name: "Tâches",
    path: "/tasks",
    icon: "TasksIcon",
  },
  {
    name: "Organigramme",
    path: "/organigramme",
    icon: "OrganigramIcon",
  },
  {
    name: "Calendrier",
    path: "/calendar",
    icon: "CalendarIcon",
  },
  {
    name: "Gantt",
    path: "/gantt",
    icon: "GanttIcon",
  },
  {
    name: "Audits",
    path: "/audits",
    icon: "AuditsIcon",
  },
];

// Vérifier si un lien est actif
const isActive = (path) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

// Titre de la page actuelle
const currentPageTitle = computed(() => {
  const item = navigationItems.find((item) => isActive(item.path));
  return item ? item.name : "Dashboard";
});

// Données utilisateur
const userName = ref("Davis Levin");
const userAvatar = ref(null); // null pour utiliser les initiales, ou une URL d'image

// Salutation selon l'heure
const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return "Good Morning";
  } else if (hour < 18) {
    return "Good Afternoon";
  } else {
    return "Good Evening";
  }
});

// Fonction pour obtenir les initiales
const getUserInitials = (name) => {
  if (!name) return "U";
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Toggle sidebar mobile
const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};

// Toggle collapse desktop
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
};

// Fermer sur mobile après clic
const handleMobileClose = () => {
  if (isMobile.value) {
    isOpen.value = false;
  }
};

// Détecter la taille de l'écran
const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024;
  if (!isMobile.value) {
    isOpen.value = true;
  }
};

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
  // Ouvrir par défaut sur desktop
  if (window.innerWidth >= 1024) {
    isOpen.value = true;
  }
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
});
</script>
