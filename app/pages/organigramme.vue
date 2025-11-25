<template>
    <div class="h-full w-full">
      <div class="mb-6">
        <h1 class="text-2xl font-montserrat font-bold text-primary mb-2">
          Organigramme - Département Système d'Informations
        </h1>
        <p class="text-sm text-gray-600 font-montserrat">
          Vue hiérarchique interactive de la structure organisationnelle
        </p>
      </div>
  
      <div
        class="bg-white rounded-lg shadow-sm border border-light p-4 h-[calc(100vh-200px)]"
      >
        <ClientOnly>
          <OrganigrammeFlow v-if="nodes.length > 0" :nodes="nodes" :edges="edges" />
          <div v-else class="flex items-center justify-center h-full">
            <p class="text-gray-500 font-montserrat">
              Chargement de l'organigramme...
            </p>
          </div>
        </ClientOnly>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from "vue";
  
  // Configuration de la page
  definePageMeta({
    layout: "default",
  });
  
  // Données de l'organigramme pour le Département Système d'Informations
  const nodes = ref([]);
  const edges = ref([]);
  
  // Fonction pour créer un nœud
  const createNode = (id, label, type, position, data = {}) => {
    const nodeStyles = {
      departement: {
        background: "#001f4b",
        color: "#ffffff",
        border: "2px solid #03285D",
        width: 280,
        height: 120,
        borderRadius: "12px",
        fontSize: "16px",
        fontWeight: "bold",
      },
      service: {
        background: "#03285D",
        color: "#ffffff",
        border: "2px solid #5171A5",
        width: 240,
        height: 100,
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: "600",
      },
      division: {
        background: "#5171A5",
        color: "#ffffff",
        border: "2px solid #03285D",
        width: 200,
        height: 80,
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: "500",
      },
      section: {
        background: "#E1E1E1",
        color: "#001f4b",
        border: "2px solid #5171A5",
        width: 180,
        height: 70,
        borderRadius: "6px",
        fontSize: "12px",
        fontWeight: "500",
      },
      employe: {
        background: "#ffffff",
        color: "#001f4b",
        border: "1px solid #E1E1E1",
        width: 150,
        height: 60,
        borderRadius: "6px",
        fontSize: "11px",
        fontWeight: "400",
      },
    };
  
    const style = nodeStyles[type] || nodeStyles.employe;
  
    return {
      id,
      type: "default",
      label: data.subtitle ? `${label}\n${data.subtitle}` : label,
      position,
      style: {
        background: style.background,
        border: style.border,
        width: style.width,
        height: style.height,
        borderRadius: style.borderRadius,
        color: style.color,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "8px",
        lineHeight: "1.4",
      },
      data: {
        ...data,
        type,
        label,
      },
    };
  };
  
  // Fonction pour créer une connexion
  const createEdge = (source, target, type = "smoothstep") => {
    return {
      id: `${source}-${target}`,
      source,
      target,
      type,
      style: {
        stroke: "#5171A5",
        strokeWidth: 2,
      },
      animated: true,
    };
  };
  
  // Initialiser l'organigramme
  const initOrganigramme = () => {
    const nodesList = [];
    const edgesList = [];
  
    // Département Système d'Informations (niveau 1)
    const deptId = "dept-si";
    nodesList.push(
      createNode(
        deptId,
        "Département Système d'Informations",
        "departement",
        { x: 500, y: 50 },
        { subtitle: "Chef de Département: M. Koffi Amah" }
      )
    );
  
    // Services (niveau 2)
    const services = [
      {
        id: "service-dev",
        label: "Service Développement",
        subtitle: "Chef Service: M. Yao Tété",
        position: { x: 200, y: 220 },
      },
      {
        id: "service-infra",
        label: "Service Infrastructure",
        subtitle: "Chef Service: Mme. Ama Adjovi",
        position: { x: 500, y: 220 },
      },
      {
        id: "service-support",
        label: "Service Support Technique",
        subtitle: "Chef Service: M. Komi Mensah",
        position: { x: 800, y: 220 },
      },
    ];
  
    services.forEach((service) => {
      nodesList.push(
        createNode(service.id, service.label, "service", service.position, {
          subtitle: service.subtitle,
        })
      );
      edgesList.push(createEdge(deptId, service.id));
    });
  
    // Divisions sous Service Développement
    const divisionsDev = [
      {
        id: "div-dev-web",
        label: "Division Développement Web",
        subtitle: "Chef Division: M. Kossi Agbé",
        position: { x: 50, y: 380 },
      },
      {
        id: "div-dev-mobile",
        label: "Division Développement Mobile",
        subtitle: "Chef Division: Mme. Akoua Dossou",
        position: { x: 300, y: 380 },
      },
    ];
  
    divisionsDev.forEach((div) => {
      nodesList.push(
        createNode(div.id, div.label, "division", div.position, {
          subtitle: div.subtitle,
        })
      );
      edgesList.push(createEdge("service-dev", div.id));
    });
  
    // Divisions sous Service Infrastructure
    const divisionsInfra = [
      {
        id: "div-infra-reseau",
        label: "Division Réseaux",
        subtitle: "Chef Division: M. Yao Koffi",
        position: { x: 450, y: 380 },
      },
      {
        id: "div-infra-securite",
        label: "Division Sécurité",
        subtitle: "Chef Division: Mme. Ama Kossi",
        position: { x: 700, y: 380 },
      },
    ];
  
    divisionsInfra.forEach((div) => {
      nodesList.push(
        createNode(div.id, div.label, "division", div.position, {
          subtitle: div.subtitle,
        })
      );
      edgesList.push(createEdge("service-infra", div.id));
    });
  
    // Divisions sous Service Support
    const divisionsSupport = [
      {
        id: "div-support-helpdesk",
        label: "Division Helpdesk",
        subtitle: "Chef Division: M. Komla Mensah",
        position: { x: 950, y: 380 },
      },
      {
        id: "div-support-maintenance",
        label: "Division Maintenance",
        subtitle: "Chef Division: M. Koffi Adjo",
        position: { x: 1200, y: 380 },
      },
    ];
  
    divisionsSupport.forEach((div) => {
      nodesList.push(
        createNode(div.id, div.label, "division", div.position, {
          subtitle: div.subtitle,
        })
      );
      edgesList.push(createEdge("service-support", div.id));
    });
  
    // Sections sous Division Développement Web
    const sectionsDevWeb = [
      {
        id: "section-frontend",
        label: "Section Frontend",
        position: { x: 20, y: 520 },
      },
      {
        id: "section-backend",
        label: "Section Backend",
        position: { x: 220, y: 520 },
      },
    ];
  
    sectionsDevWeb.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-dev-web", section.id));
    });
  
    // Sections sous Division Développement Mobile
    const sectionsDevMobile = [
      {
        id: "section-ios",
        label: "Section iOS",
        position: { x: 270, y: 520 },
      },
      {
        id: "section-android",
        label: "Section Android",
        position: { x: 470, y: 520 },
      },
    ];
  
    sectionsDevMobile.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-dev-mobile", section.id));
    });
  
    // Sections sous Division Réseaux
    const sectionsReseau = [
      {
        id: "section-reseau-lan",
        label: "Section LAN/WAN",
        position: { x: 420, y: 520 },
      },
      {
        id: "section-reseau-wifi",
        label: "Section WiFi",
        position: { x: 620, y: 520 },
      },
    ];
  
    sectionsReseau.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-infra-reseau", section.id));
    });
  
    // Sections sous Division Sécurité
    const sectionsSecurite = [
      {
        id: "section-sec-firewall",
        label: "Section Firewall",
        position: { x: 670, y: 520 },
      },
      {
        id: "section-sec-monitoring",
        label: "Section Monitoring",
        position: { x: 870, y: 520 },
      },
    ];
  
    sectionsSecurite.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-infra-securite", section.id));
    });
  
    // Sections sous Division Helpdesk
    const sectionsHelpdesk = [
      {
        id: "section-helpdesk-niveau1",
        label: "Section Niveau 1",
        position: { x: 920, y: 520 },
      },
      {
        id: "section-helpdesk-niveau2",
        label: "Section Niveau 2",
        position: { x: 1120, y: 520 },
      },
    ];
  
    sectionsHelpdesk.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-support-helpdesk", section.id));
    });
  
    // Sections sous Division Maintenance
    const sectionsMaintenance = [
      {
        id: "section-maint-preventive",
        label: "Section Préventive",
        position: { x: 1170, y: 520 },
      },
      {
        id: "section-maint-corrective",
        label: "Section Corrective",
        position: { x: 1370, y: 520 },
      },
    ];
  
    sectionsMaintenance.forEach((section) => {
      nodesList.push(
        createNode(section.id, section.label, "section", section.position)
      );
      edgesList.push(createEdge("div-support-maintenance", section.id));
    });
  
    // Employés (exemples pour quelques sections)
    const employes = [
      {
        id: "emp-1",
        label: "Jean Kouassi",
        section: "section-frontend",
        position: { x: 10, y: 640 },
      },
      {
        id: "emp-2",
        label: "Marie Adjo",
        section: "section-frontend",
        position: { x: 170, y: 640 },
      },
      {
        id: "emp-3",
        label: "Paul Mensah",
        section: "section-backend",
        position: { x: 210, y: 640 },
      },
      {
        id: "emp-4",
        label: "Sophie Koffi",
        section: "section-backend",
        position: { x: 370, y: 640 },
      },
      {
        id: "emp-5",
        label: "Koffi Yao",
        section: "section-ios",
        position: { x: 260, y: 640 },
      },
      {
        id: "emp-6",
        label: "Ama Tété",
        section: "section-android",
        position: { x: 460, y: 640 },
      },
    ];
  
    employes.forEach((emp) => {
      nodesList.push(createNode(emp.id, emp.label, "employe", emp.position));
      edgesList.push(createEdge(emp.section, emp.id));
    });
  
    nodes.value = nodesList;
    edges.value = edgesList;
  };
  
  onMounted(() => {
    initOrganigramme();
  });
  </script>
  
  <style>
  /* Styles pour VueFlow */
  @import "@vue-flow/core/dist/style.css";
  @import "@vue-flow/core/dist/theme-default.css";
  
  /* Personnalisation des nœuds */
  .vue-flow__node {
    font-family: "Montserrat", sans-serif;
    white-space: pre-line;
    word-wrap: break-word;
  }
  
  .vue-flow__node-label {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    width: 100%;
    height: 100%;
    padding: 8px;
  }
  
  .vue-flow__edge-path {
    stroke: #5171a5;
    stroke-width: 2;
  }
  
  .vue-flow__controls {
    background: white;
    border: 1px solid #e1e1e1;
    border-radius: 8px;
  }
  
  .vue-flow__controls-button {
    border-bottom: 1px solid #e1e1e1;
  }
  
  .vue-flow__controls-button:hover {
    background: #f5f5f5;
  }
  
  .vue-flow__minimap {
    background: white;
    border: 1px solid #e1e1e1;
    border-radius: 8px;
  }
  </style>
  <!-- <template>
    <div>
      <h1>Organigramme</h1>
    </div>
  </template> -->