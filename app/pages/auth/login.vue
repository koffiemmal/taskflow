<template>
  <div class="min-h-screen flex">
    <!-- Colonne gauche - Section de bienvenue -->
    <div
      class="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-transparent"
    >
      <!-- Pattern de fond -->
      <div class="absolute inset-0">
        <NuxtImg
          :src="'/auth.png'"
          alt="Logo PAL"
          class="w-full h-full object-cover"
        />
      </div>

      <!-- Contenu -->
      <div
        class="relative z-10 flex flex-col justify-between p-12 text-white w-full"
      >
        <!-- Logo centré -->
        <!-- <div class="flex justify-center items-center">
          <NuxtImg
            :src="'/logo-pal.png'"
            alt="Logo PAL"
            class="w-[200px] h-[200px] object-contain"
          />
        </div> -->

        <!-- Contenu central avec illustration -->
        <div class="flex-1 flex flex-col justify-center items-center">
          <!-- Illustration de la main et personnage -->

          <h2 class="text-4xl lg:text-5xl font-montserrat mb-6 text-center">
            Bienvenue sur TaskFlow
          </h2>
          <p
            class="text-lg lg:text-xl font-montserrat text-teal-50 max-w-md text-center"
          >
            Pour mieux gérer vos projets en interne du PAL — tout en un seul
            endroit.
          </p>
        </div>

        <!-- Pied de page -->
        <div class="text-teal-100 text-sm font-montserrat flex justify-center">
          Gérez vos tâches RH de manière plus intelligente, plus rapide et plus
          facile
        </div>
      </div>
    </div>

    <!-- Colonne droite - Formulaire de connexion -->
    <div
      class="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-8"
    >
      <div class="w-full max-w-md">
        <!-- Logo centré -->
        <div class="flex flex-col justify-center items-center">
          <NuxtImg
            :src="'/logo-pal.png'"
            alt="Logo PAL"
            class="w-[200px] h-[200px] object-contain"
          />
        </div>
        <!-- Titre de bienvenue -->
        <h2
          class="text-3xl font-montserrat font-bold text-gray-900 text-center mb-2"
        >
          Bon retour
        </h2>
        <p class="text-gray-600 font-montserrat text-center mb-8">
          Connectez-vous à votre tableau de bord TaskFlow pour continuer à gérer
          vos projets.
        </p>

        <!-- Formulaire -->
        <div class="space-y-6">
          <!-- Champ Email -->
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-gray-700 mb-2"
            >
              Adresse e-mail
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="ex. sarah.johnson@email.com"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <!-- Champ Mot de passe -->
          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700 mb-2"
            >
              Mot de passe
            </label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Créez un mot de passe fort"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          <!-- Options -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember"
                v-model="rememberMe"
                type="checkbox"
                class="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <label for="remember" class="ml-2 text-sm text-gray-700">
                Se souvenir de moi
              </label>
            </div>
            <a
              href="/auth/forgot-password"
              class="text-sm text-primary hover:text-primary font-medium"
            >
              Mot de passe oublié ?
            </a>
          </div>

          <!-- Bouton de connexion -->
          <button
            @click="handleLogin"
            class="w-full bg-primary text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Se connecter
          </button>
        </div>

        <!-- Lien d'inscription -->
        <div class="mt-6 text-center">
          <p class="text-gray-700">
            Vous n'avez pas de compte ?
            <a
              href="/auth/register"
              class="text-primary hover:text-primary font-medium ml-1"
            >
              S'inscrire maintenant
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
const email = ref("");
const password = ref("");
const rememberMe = ref(false);

const handleLogin = () => {
  console.log("Login:", {
    email: email.value,
    password: password.value,
    rememberMe: rememberMe.value,
  });
  navigateTo("/");
  // TODO: Implémenter la logique de connexion
};
</script>
