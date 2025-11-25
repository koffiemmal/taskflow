<template>
  <div class="bg-white rounded-lg shadow-sm border border-light p-6">
    <h3 class="text-lg font-montserrat font-bold text-gray-900 mb-6">
      Employee Satisfaction
    </h3>

    <!-- Étoiles en haut, centrées -->
    <div class="flex flex-col items-center mb-6">
      <div class="flex items-center gap-1 mb-2">
        <span
          v-for="n in 5"
          :key="n"
          class="text-2xl"
          :class="
            n <= Math.floor(props.overallStars)
              ? 'text-warning'
              : n === Math.ceil(props.overallStars) &&
                props.overallStars % 1 !== 0
              ? 'text-warning opacity-50'
              : 'text-gray-300'
          "
        >
          ★
        </span>
      </div>
      <p class="text-sm font-montserrat font-bold text-gray-900">
        {{ props.overallStars }}/5
      </p>
    </div>

    <!-- Gauge au centre -->
    <div class="flex flex-col items-center mb-6">
      <div class="relative w-full max-w-xs h-40 mb-4">
        <svg viewBox="0 0 300 150" class="w-full h-full">
          <!-- Marques de l'échelle -->
          <g v-for="i in 11" :key="i">
            <line
              :x1="getMarkX(i)"
              :y1="getMarkY(i)"
              :x2="getMarkX(i) + 8 * Math.cos(getMarkAngle(i))"
              :y2="getMarkY(i) + 8 * Math.sin(getMarkAngle(i))"
              stroke="#E1E1E1"
              stroke-width="1.5"
            />
          </g>

          <!-- Arc de fond -->
          <path
            d="M 30 120 A 120 120 0 0 1 270 120"
            fill="none"
            stroke="#E1E1E1"
            stroke-width="12"
          />

          <!-- Arc de satisfaction avec gradient -->
          <defs>
            <linearGradient
              id="satisfactionGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" style="stop-color: #001f4b; stop-opacity: 1" />
              <stop
                offset="100%"
                style="stop-color: #5171a5; stop-opacity: 1"
              />
            </linearGradient>
          </defs>
          <path
            :d="satisfactionArc"
            fill="none"
            stroke="url(#satisfactionGradient)"
            stroke-width="12"
            stroke-linecap="round"
          />

          <!-- Aiguille -->
          <line
            :x1="needleX1"
            :y1="needleY1"
            :x2="needleX2"
            :y2="needleY2"
            stroke="#001f4b"
            stroke-width="4"
            stroke-linecap="round"
          />
          <!-- Cercle au centre de l'aiguille -->
          <circle cx="150" cy="120" r="6" fill="#001f4b" />
        </svg>
      </div>
      <div class="text-center">
        <p class="text-4xl font-montserrat font-bold text-gray-900">
          {{ props.satisfaction }}%
        </p>
        <p class="text-sm text-gray-500 font-montserrat mt-1">
          Employee Satisfied
        </p>
      </div>
    </div>

    <!-- Message -->
    <div
      v-if="displayMessage"
      class="bg-primary/10 text-primary p-3 rounded-lg mb-6"
    >
      <p
        class="text-sm font-montserrat"
        v-html="formatMessage(displayMessage)"
      ></p>
    </div>

    <!-- Catégories -->
    <div class="space-y-4">
      <div
        v-for="(category, index) in props.categories"
        :key="index"
        class="flex items-center justify-between"
      >
        <div class="flex-1">
          <p class="text-sm font-montserrat text-gray-700 mb-2">
            {{ category.name }}
          </p>
          <div class="flex items-center gap-1">
            <span
              v-for="n in 5"
              :key="n"
              class="text-lg"
              :class="
                n <= Math.floor(category.stars)
                  ? 'text-warning'
                  : n === Math.ceil(category.stars) && category.stars % 1 !== 0
                  ? 'text-warning opacity-50'
                  : 'text-gray-300'
              "
            >
              ★
            </span>
          </div>
        </div>
        <div class="text-right">
          <p class="text-sm font-montserrat font-bold text-gray-900">
            {{ category.percentage }}% Satisfaction
          </p>
          <p class="text-xs text-gray-500 font-montserrat mt-1">
            {{ category.stars }}/5
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

// Props pour rendre le composant dynamique
const props = defineProps({
  satisfaction: {
    type: Number,
    default: 73,
  },
  change: {
    type: String,
    default: "6%",
  },
  overallStars: {
    type: Number,
    default: 4.2,
  },
  message: {
    type: String,
    default: "",
  },
  categories: {
    type: Array,
    default: () => [
      { name: "Compensation & Benefits", percentage: 78, stars: 4.5 },
      { name: "Work Culture", percentage: 74, stars: 4.3 },
      { name: "Work-Life Balance", percentage: 71, stars: 4.1 },
      {
        name: "Career Growth Opportunities",
        percentage: 68,
        stars: 3.9,
      },
    ],
  },
});

// Message par défaut si non fourni
const displayMessage = computed(() => {
  if (props.message) {
    return props.message;
  }
  return `That's an **increase of ${props.change}** from last month`;
});

// Formater le message pour mettre en gras les parties entre **
const formatMessage = (msg) => {
  if (!msg) return "";
  return msg.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
};

// Dimensions du gauge
const centerX = 150;
const centerY = 120;
const radius = 120;
const startAngle = -180;
const endAngle = 0;

// Calculer les positions des marques
const getMarkAngle = (index) => {
  // 11 marques de 0% à 100% (0, 10, 20, ..., 100)
  const percentage = ((index - 1) / 10) * 100;
  const angle = startAngle + (percentage / 100) * (endAngle - startAngle);
  return (angle * Math.PI) / 180;
};

const getMarkX = (index) => {
  const angle = getMarkAngle(index);
  return centerX + radius * Math.cos(angle);
};

const getMarkY = (index) => {
  const angle = getMarkAngle(index);
  return centerY + radius * Math.sin(angle);
};

// Calcul de l'arc pour le gauge
const satisfactionArc = computed(() => {
  const percentage = props.satisfaction;
  const angle = startAngle + (percentage / 100) * (endAngle - startAngle);
  const start = polarToCartesian(centerX, centerY, radius, startAngle);
  const end = polarToCartesian(centerX, centerY, radius, angle);

  const largeArcFlag = percentage > 50 ? 1 : 0;

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
});

// Position de l'aiguille
const needleX1 = computed(() => {
  const percentage = props.satisfaction;
  const angle = startAngle + (percentage / 100) * (endAngle - startAngle);
  const angleRad = (angle * Math.PI) / 180;
  return centerX + (radius - 20) * Math.cos(angleRad);
});

const needleY1 = computed(() => {
  const percentage = props.satisfaction;
  const angle = startAngle + (percentage / 100) * (endAngle - startAngle);
  const angleRad = (angle * Math.PI) / 180;
  return centerY + (radius - 20) * Math.sin(angleRad);
});

const needleX2 = centerX;
const needleY2 = centerY;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}
</script>
