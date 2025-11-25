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
        <!-- Contenu central -->
        <div class="flex-1 flex flex-col justify-center items-center">
          <h2 class="text-4xl lg:text-5xl font-montserrat mb-6 text-center">
            Création de compte
          </h2>
          <p class="text-lg lg:text-xl font-montserrat max-w-md text-center">
            Remplissez les informations pour créer votre compte TaskFlow
          </p>
        </div>

        <!-- Pied de page -->
        <div class="text-sm font-montserrat flex justify-center">
          Étape {{ currentStep }} sur {{ totalSteps }}
        </div>
      </div>
    </div>

    <!-- Colonne droite - Formulaire d'inscription -->
    <div
      class="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-1 overflow-y-auto"
    >
      <div class="w-full max-w-2xl">
        <!-- Logo centré -->
        <div class="flex justify-center mb-6">
          <NuxtImg
            :src="'/logo-pal.png'"
            alt="Logo PAL"
            class="w-[150px] h-[150px] object-contain"
          />
        </div>

        <!-- Barre de progression améliorée -->
        <div class="mb-10">
          <div class="relative">
            <!-- Ligne de progression de fond -->
            <div
              class="absolute top-6 left-0 right-0 h-1 bg-light rounded-full"
            ></div>

            <!-- Ligne de progression active -->
            <div
              class="absolute top-6 left-0 h-1 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500 ease-out"
              :style="{
                width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`,
              }"
            ></div>

            <!-- Étapes -->
            <div class="relative flex justify-between items-start">
              <div
                v-for="(step, index) in steps"
                :key="index"
                class="flex flex-col items-center flex-1"
              >
                <!-- Cercle de l'étape -->
                <div class="relative z-10">
                  <!-- Cercle externe avec animation -->
                  <div
                    v-if="index + 1 === currentStep"
                    class="absolute inset-0 rounded-full animate-ping"
                    :class="index + 1 === currentStep ? 'bg-primary/30' : ''"
                    style="animation-duration: 2s"
                  ></div>

                  <!-- Cercle principal -->
                  <div
                    :class="[
                      'relative w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-lg',
                      index + 1 < currentStep
                        ? 'bg-gradient-to-br from-primary to-secondary text-white scale-110'
                        : index + 1 === currentStep
                        ? 'bg-gradient-to-br from-primary to-secondary text-white scale-110 ring-4 ring-primary/30 shadow-xl'
                        : 'bg-light text-gray-400 scale-100',
                    ]"
                  >
                    <!-- Icône de check pour les étapes complétées -->
                    <svg
                      v-if="index + 1 < currentStep"
                      class="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <!-- Numéro pour les étapes non complétées -->
                    <span v-else class="font-montserrat font-bold">{{
                      index + 1
                    }}</span>
                  </div>
                </div>

                <!-- Label de l'étape -->
                <div class="mt-3 text-center max-w-[100px]">
                  <p
                    :class="[
                      'text-xs font-montserrat font-semibold transition-all duration-300',
                      index + 1 <= currentStep
                        ? 'text-primary'
                        : 'text-gray-400',
                    ]"
                  >
                    {{ step.title }}
                  </p>
                  <!-- Indicateur de l'étape active -->
                  <div
                    v-if="index + 1 === currentStep"
                    class="mt-1 h-1 w-8 bg-primary rounded-full mx-auto"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Formulaire par étape -->
        <div class="bg-white rounded-lg shadow-md p-8">
          <!-- Étape 1: Informations personnelles -->
          <div v-if="currentStep === 1" class="space-y-6">
            <h3 class="text-2xl font-montserrat font-bold text-gray-900 mb-6">
              Informations personnelles
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  for="lastName"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nom <span class="text-red-500">*</span>
                </label>
                <input
                  id="lastName"
                  v-model="formData.lastName"
                  type="text"
                  placeholder="Votre nom"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label
                  for="firstName"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Prénom <span class="text-red-500">*</span>
                </label>
                <input
                  id="firstName"
                  v-model="formData.firstName"
                  type="text"
                  placeholder="Votre prénom"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                for="email"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Adresse email professionnelle
                <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  placeholder="prenom.nom@togo-port.net"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all pr-32"
                  required
                />
                <span
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm"
                >
                  @togo-port.net
                </span>
              </div>
            </div>

            <div>
              <label
                for="phone"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Numéro de téléphone interne (ligne fixe)
                <span class="text-red-500">*</span>
              </label>
              <input
                id="phone"
                v-model="formData.phone"
                type="tel"
                placeholder="Ex: 1234"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            <div>
              <label
                for="status"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Statut <span class="text-red-500">*</span>
              </label>
              <select
                id="status"
                v-model="formData.status"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              >
                <option value="">Sélectionnez un statut</option>
                <option value="EMPLOYE">Employé</option>
                <option value="STAGIAIRE">Stagiaire</option>
                <option value="CONTRACTUEL">Contractuel</option>
              </select>
            </div>

            <div>
              <label
                for="photo"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Photo (optionnel)
              </label>
              <input
                id="photo"
                type="file"
                accept="image/*"
                @change="handlePhotoChange"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
              <p class="text-xs text-gray-500 mt-1">
                Format accepté: JPG, PNG. Taille max: 5MB
              </p>
            </div>
          </div>

          <!-- Étape 2: Informations professionnelles -->
          <div v-if="currentStep === 2" class="space-y-6">
            <h3 class="text-2xl font-montserrat font-bold text-gray-900 mb-6">
              Informations professionnelles
            </h3>

            <div>
              <label
                for="function"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Fonction / Poste <span class="text-red-500">*</span>
              </label>
              <input
                id="function"
                v-model="formData.function"
                type="text"
                placeholder="Ex: Développeur, Assistant, Chef division adjoint"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            <div>
              <label
                for="matricule"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Matricule (si applicable)
              </label>
              <input
                id="matricule"
                v-model="formData.matricule"
                type="text"
                placeholder="Votre matricule"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="text-sm text-blue-800">
                <strong>Note:</strong> Le niveau hiérarchique sera déterminé
                automatiquement par le créateur du compte.
              </p>
            </div>
          </div>

          <!-- Étape 3: Organisation -->
          <div v-if="currentStep === 3" class="space-y-6">
            <h3 class="text-2xl font-montserrat font-bold text-gray-900 mb-6">
              Organisation
            </h3>

            <div
              class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6"
            >
              <p class="text-sm text-yellow-800">
                <strong>⚠️ Important:</strong> L'unité associée est
                automatiquement déterminée par le chef qui crée le compte. Vous
                ne pouvez pas la modifier.
              </p>
            </div>

            <div>
              <label
                for="unite"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Unité associée
              </label>
              <input
                id="unite"
                v-model="formData.unite"
                type="text"
                disabled
                class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
              <p class="text-xs text-gray-500 mt-1">
                Pré-rempli par le créateur
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  for="departement"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Département <span class="text-red-500">*</span>
                </label>
                <select
                  id="departement"
                  v-model="formData.departement"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Sélectionnez un département</option>
                  <option value="IT">IT</option>
                  <option value="RH">Ressources Humaines</option>
                  <option value="FINANCE">Finance</option>
                  <option value="OPERATIONS">Opérations</option>
                </select>
              </div>

              <div>
                <label
                  for="service"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Service <span class="text-red-500">*</span>
                </label>
                <select
                  id="service"
                  v-model="formData.service"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="DEV">Développement</option>
                  <option value="SUPPORT">Support</option>
                  <option value="ADMIN">Administration</option>
                </select>
              </div>

              <div>
                <label
                  for="division"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Division <span class="text-red-500">*</span>
                </label>
                <select
                  id="division"
                  v-model="formData.division"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Sélectionnez une division</option>
                  <option value="DIV1">Division 1</option>
                  <option value="DIV2">Division 2</option>
                  <option value="DIV3">Division 3</option>
                </select>
              </div>

              <div>
                <label
                  for="section"
                  class="block text-sm font-medium text-gray-700 mb-2"
                >
                  Section <span class="text-red-500">*</span>
                </label>
                <select
                  id="section"
                  v-model="formData.section"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Sélectionnez une section</option>
                  <option value="SEC1">Section 1</option>
                  <option value="SEC2">Section 2</option>
                  <option value="SEC3">Section 3</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Étape 4: Rôle dans l'application -->
          <div v-if="currentStep === 4" class="space-y-6">
            <h3 class="text-2xl font-montserrat font-bold text-gray-900 mb-6">
              Rôle dans l'application
            </h3>

            <div>
              <label
                for="role"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Rôle <span class="text-red-500">*</span>
              </label>
              <select
                id="role"
                v-model="formData.role"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              >
                <option value="">Sélectionnez un rôle</option>
                <option value="EMPLOYE">EMPLOYE</option>
                <option value="CHEF_SECTION">CHEF_SECTION</option>
                <option value="CHEF_DIVISION">CHEF_DIVISION</option>
                <option value="CHEF_SERVICE">CHEF_SERVICE</option>
                <option value="CHEF_DEPARTEMENT">CHEF_DEPARTEMENT</option>
                <option value="TECHNICIEN">TECHNICIEN</option>
                <option value="STAGIAIRE">STAGIAIRE</option>
                <option value="AGENT_TERRAIN">AGENT_TERRAIN (limité)</option>
                <option value="ADMIN_SYSTEME" disabled>
                  ADMIN_SYSTEME (réservé)
                </option>
              </select>
            </div>

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="text-sm text-blue-800">
                <strong>Note:</strong> Le rôle ADMIN_SYSTEME est réservé et ne
                peut être attribué que par un administrateur système.
              </p>
            </div>
          </div>

          <!-- Étape 5: Paramètres d'accès -->
          <div v-if="currentStep === 5" class="space-y-6">
            <h3 class="text-2xl font-montserrat font-bold text-gray-900 mb-6">
              Paramètres d'accès
            </h3>

            <div>
              <label
                for="password"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Mot de passe initial <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  id="password"
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Généré automatiquement ou saisi"
                  class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary transition-colors"
                  :title="
                    showPassword
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  "
                >
                  <svg
                    v-if="showPassword"
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.97 9.97 0 015 12c0 1.01.143 1.987.41 2.931m0 0L21 21"
                    />
                  </svg>
                  <svg
                    v-else
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                @click="generatePassword"
                class="mt-2 text-sm text-primary hover:text-secondary font-medium transition-colors"
              >
                Générer un mot de passe automatiquement
              </button>
            </div>

            <div>
              <label
                for="confirmPassword"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Confirmation du mot de passe
                <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  id="confirmPassword"
                  v-model="formData.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Confirmez le mot de passe"
                  class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary transition-colors"
                  :title="
                    showConfirmPassword
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  "
                >
                  <svg
                    v-if="showConfirmPassword"
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.29 3.29m0 0A9.97 9.97 0 015 12c0 1.01.143 1.987.41 2.931m0 0L21 21"
                    />
                  </svg>
                  <svg
                    v-else
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
              <p
                v-if="
                  formData.password &&
                  formData.confirmPassword &&
                  formData.password !== formData.confirmPassword
                "
                class="text-xs text-red-500 mt-1"
              >
                Les mots de passe ne correspondent pas
              </p>
            </div>

            <div class="flex items-center">
              <input
                id="activate"
                v-model="formData.isActive"
                type="checkbox"
                class="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <label for="activate" class="ml-2 text-sm text-gray-700">
                Activer le compte immédiatement
              </label>
            </div>
          </div>

          <!-- Boutons de navigation -->
          <div class="flex justify-between mt-8">
            <button
              v-if="currentStep > 1"
              @click="previousStep"
              type="button"
              class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all"
            >
              Précédent
            </button>
            <div v-else></div>

            <button
              v-if="currentStep < totalSteps"
              @click="nextStep"
              type="button"
              class="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-secondary transition-all shadow-md hover:shadow-lg"
            >
              Suivant
            </button>
            <button
              v-else
              @click="handleSubmit"
              type="button"
              class="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-secondary transition-all shadow-md hover:shadow-lg"
            >
              Créer le compte
            </button>
          </div>
        </div>

        <!-- Lien de connexion -->
        <div class="mt-6 text-center">
          <p class="text-gray-700">
            Vous avez déjà un compte ?
            <a
              href="/auth/login"
              class="text-primary hover:text-secondary font-medium ml-1"
            >
              Se connecter
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const currentStep = ref(1);
const totalSteps = 5;

// Variables pour afficher/masquer les mots de passe
const showPassword = ref(false);
const showConfirmPassword = ref(false);

const steps = [
  { title: "Personnel", number: 1 },
  { title: "Professionnel", number: 2 },
  { title: "Organisation", number: 3 },
  { title: "Rôle", number: 4 },
  { title: "Accès", number: 5 },
];

const formData = ref({
  // Étape 1: Informations personnelles
  lastName: "",
  firstName: "",
  email: "",
  phone: "",
  status: "",
  photo: null,

  // Étape 2: Informations professionnelles
  function: "",
  matricule: "",

  // Étape 3: Organisation
  unite: "Unité principale", // Pré-rempli, non modifiable
  departement: "",
  service: "",
  division: "",
  section: "",

  // Étape 4: Rôle
  role: "",

  // Étape 5: Paramètres d'accès
  password: "",
  confirmPassword: "",
  isActive: true,
});

const nextStep = () => {
  if (validateCurrentStep()) {
    if (currentStep.value < totalSteps) {
      currentStep.value++;
    }
  }
};

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const validateCurrentStep = () => {
  // Validation basique pour chaque étape
  switch (currentStep.value) {
    case 1:
      return (
        formData.value.lastName &&
        formData.value.firstName &&
        formData.value.email &&
        formData.value.phone &&
        formData.value.status
      );
    case 2:
      return formData.value.function;
    case 3:
      return (
        formData.value.departement &&
        formData.value.service &&
        formData.value.division &&
        formData.value.section
      );
    case 4:
      return formData.value.role;
    case 5:
      return (
        formData.value.password &&
        formData.value.confirmPassword &&
        formData.value.password === formData.value.confirmPassword
      );
    default:
      return true;
  }
};

const handlePhotoChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    formData.value.photo = file;
  }
};

const generatePassword = () => {
  const length = 12;
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  formData.value.password = password;
  formData.value.confirmPassword = password;
  // Afficher automatiquement les mots de passe après génération
  showPassword.value = true;
  showConfirmPassword.value = true;
};

const handleSubmit = () => {
  if (validateCurrentStep()) {
    console.log("Données du formulaire:", formData.value);
    // TODO: Implémenter la logique de soumission
    alert("Compte créé avec succès !");
  } else {
    alert("Veuillez remplir tous les champs requis.");
  }
};
</script>
