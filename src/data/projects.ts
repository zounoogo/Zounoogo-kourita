import type { ProjectItem } from "@/lib/types";

/**
 * Section « Développement ».
 *
 * Pour AJOUTER un projet : copie un objet ci-dessous et adapte les champs.
 *
 * Vidéo (`videoUrl`, optionnel), type détecté automatiquement :
 *   - Fichier local  → "/projects/ma-demo.mp4"  (lecteur HTML5 natif)
 *   - YouTube        → "https://youtu.be/<ID>"
 *   - Vimeo          → "https://vimeo.com/<ID>"
 *
 * Captures (`images`, optionnel), grille + plein écran au clic.
 *   Dépose les fichiers dans public/projects/<slug>/ .
 */
export const projects: ProjectItem[] = [
  // =====================================================================
  //  FINANCE-ASSISTANT, projet personnel (RAG, recherche d'information)
  // =====================================================================
  {
    slug: "finance-assistant",
    title: "finance-assistant : recherche et réponses sourcées sur des documents financiers",
    description:
      "Recherche lexicale (BM25), dense et hybride sur des passages financiers " +
      "en anglais et en français, puis réponses avec citations (RAG) dont les " +
      "citations et les nombres sont vérifiés. Encodeur affiné puis converti " +
      "en ONNX int8 pour servir l’API sur une instance gratuite de 512 Mo. " +
      "Évaluation complète et porte qualité qui bloque les régressions. Sur le " +
      "corpus français, l’affinage fait passer le nDCG@10 de la recherche dense " +
      "de 0,353 à 0,563, mais BM25 seul reste meilleur (0,695) : ce résultat " +
      "est publié tel quel.",
    stack: ["Python", "FastAPI", "BM25", "FAISS", "sentence-transformers", "ONNX Runtime", "MLflow", "DVC", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/zounoogo/finance-assistant",
    demoUrl: "https://finance-assistant-o6rd.onrender.com",
    images: [
      { src: "/projects/finance-assistant/demo.png", alt: "Page d’accueil de la démo finance-assistant : champ de question et exemples", caption: "Démo en ligne (le réveil de l’instance gratuite prend environ une minute)" },
      { src: "/projects/finance-assistant/architecture.png", alt: "Schéma : question, BM25 et encodeur ONNX, fusion RRF, réponse Gemini et vérification", caption: "Recherche hybride puis réponse sourcée" },
    ],
    featured: true,
  },

  // =====================================================================
  //  CHURN-SERVICE, projet personnel (MLOps)
  // =====================================================================
  {
    slug: "churn-service",
    title: "churn-service : prédiction de résiliation, de la base de données à l’API",
    description:
      "Chaîne complète sur le jeu Telco Customer Churn (7 043 clients) : données " +
      "dans PostgreSQL, régression logistique comparée à un réseau PyTorch, " +
      "expériences et registre de modèles avec MLflow, API FastAPI dans Docker " +
      "avec déploiement continu, et détection de dérive avec Evidently. Le " +
      "modèle le plus simple a été retenu : ROC-AUC 0,840 contre 0,839 pour le " +
      "réseau de neurones.",
    stack: ["Python", "PostgreSQL", "scikit-learn", "PyTorch", "MLflow", "FastAPI", "Docker", "Evidently", "Render"],
    githubUrl: "https://github.com/zounoogo/churn-service",
    demoUrl: "https://churn-service-465y.onrender.com/docs",
    images: [
      { src: "/projects/churn-service/swagger.png", alt: "Documentation interactive de l’API de prédiction", caption: "API FastAPI en ligne" },
      { src: "/projects/churn-service/drift_report.png", alt: "Rapport Evidently de dérive des données", caption: "Détection de dérive avec Evidently" },
    ],
    featured: true,
  },

  // =====================================================================
  //  P300, application d’expérience EEG
  // =====================================================================
  {
    slug: "p300-task",
    title: "Application d’expérience P300 : stimuli visuels et marqueurs EEG synchronisés",
    description:
      "Application Python pour une expérience oddball visuelle : configuration " +
      "de la session, essais d’entraînement, blocs de stimuli aléatoires, " +
      "marqueurs envoyés par Lab Streaming Layer pour être alignés avec le " +
      "signal EEG dans LabRecorder, et journal de chaque essai en CSV et JSON.",
    stack: ["Python", "Lab Streaming Layer", "OpenBCI", "EEG", "P300"],
    githubUrl: "https://github.com/zounoogo/P300_task",
    images: [
      { src: "/projects/p300/chaine.png", alt: "Schéma : application P300 et OpenBCI GUI vers LabRecorder, puis fichier XDF", caption: "Chaîne d’enregistrement" },
    ],
  },

  // =====================================================================
  //  EDGE PQC, volet ingénierie du projet de R&D (réel)
  // =====================================================================
  {
    slug: "edge-pqc-platform",
    title: "Edge PQC : banc d’essai IoT pour la cryptographie post-quantique",
    description:
      "30 capteurs simulés publient en MQTT vers une passerelle qui chiffre et signe chaque message deux fois, en classique et en post-quantique. Un serveur Flask déchiffre, vérifie et compare les deux voies sur un tableau de bord.",
    stack: [
      "Python",
      "Flask",
      "paho-mqtt",
      "cryptography",
      "pqcrypto",
      "psutil",
      "SQLite",
      "MQTT",
      "Chart.js",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/zounoogo/edge-pqc",
    images: [
      {
        src: "/projects/edge-pqc/dashboard.jpg",
        alt: "Tableau de bord de performance : contrôle des simulations et du gateway",
        caption: "Tableau de bord central, contrôle des simulations et du gateway",
      },
      {
        src: "/projects/edge-pqc/benchmark-latence-cpu.jpg",
        alt: "Graphiques comparant la latence et l’utilisation CPU du chiffrement classique et post-quantique",
        caption: "Comparaison latence (ms) et CPU (%), classique vs post-quantique",
      },
      {
        src: "/projects/edge-pqc/benchmark-taille.jpg",
        alt: "Graphique comparant la taille des messages chiffrés classique et post-quantique",
        caption: "Taille des messages chiffrés, le PQC est ~8× plus volumineux",
      },
      {
        src: "/projects/edge-pqc/mesures-detaillees.jpg",
        alt: "Tableau des 50 dernières mesures détaillées de performance",
        caption: "Historique des mesures (latence, CPU, mémoire, tailles)",
      },
      {
        src: "/projects/edge-pqc/donnees-dechiffrees.jpg",
        alt: "Aperçu JSON des dernières données de capteurs déchiffrées, voie classique et voie PQC",
        caption: "Vérification : données déchiffrées identiques sur les deux voies",
      },
    ],
    links: [
      { label: "Rapport de R&D (section Recherche)", url: "#research" },
    ],
    featured: true,
  },

  // =====================================================================
  //  ABSENCEIQ, stage INPT (réel) : OCR des fiches d’absence papier
  // =====================================================================
  {
    slug: "absenceiq",
    title: "AbsenceIQ : lecture de feuilles d’absence par OCR (stage INPT)",
    description:
      "Une photo d’une feuille d’absence papier devient des données exploitables. L’OCR tourne dans le navigateur, un score hybride retrouve les noms malgré les erreurs de lecture, et l’application envoie des alertes par e-mail avec un rapport PDF.",
    stack: [
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Tesseract.js",
      "OCR",
      "Bootstrap 5",
      "jsPDF",
      "EmailJS",
      "Canvas API",
      "bcrypt",
    ],
    githubUrl: "https://github.com/zounoogo/Stage-Agent-As-a-service",
    // TODO: uploader la vidéo de démo sur YouTube puis renseigner le lien ici
    // (le type YouTube est détecté automatiquement) :
    // videoUrl: "https://youtu.be/<ID>",
    images: [
      {
        src: "/projects/absenceiq/interface.jpg",
        alt: "Tableau de bord d’AbsenceIQ : configuration de la liste d’élèves, upload d’image, configuration des e-mails et zone de résultats",
        caption: "Tableau de bord, configuration, analyse et résultats",
      },
      {
        src: "/projects/absenceiq/workflow.png",
        alt: "Schéma du workflow en 7 étapes : authentification, import des listes, capture et préprocessing, OCR, correspondance, export PDF et notifications",
        caption: "Workflow complet, de l’authentification aux notifications",
      },
      {
        src: "/projects/absenceiq/exemple-fiche-absence.jpg",
        alt: "Exemple de fiche d’absence utilisée en entrée : colonnes Nom Prénom, Date et Motif",
        caption: "Exemple de document d’entrée (fiche d’absence d’une classe)",
      },
    ],
    links: [
      {
        label: "Rapport de stage (PDF)",
        url: "/projects/absenceiq/rapport-stage-absenceiq.pdf",
      },
    ],
  },

  // =====================================================================
  //  ALMAYA, projet client full-stack : place de marché touristique
  // =====================================================================
  {
    slug: "almaya",
    title: "ALMAYA : place de marché de services touristiques",
    description:
      "Application React et Node/Express pour une petite entreprise au Maroc : catalogue, panier, commande par WhatsApp et espace d’administration. Comptes avec vérification d’e-mail et cookie JWT. J’ai aussi fait l’audit de sécurité de mon propre code.",
    stack: [
      "React",
      "React Router",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "bcrypt",
      "Nodemailer",
      "Bootstrap 5",
      "Railway",
      "Vercel",
      "REST API",
    ],
    githubUrl: "https://github.com/zounoogo/Almaya",
    // (application plus déployée, pas de demoUrl)
    images: [
      {
        src: "/projects/almaya/architecture.png",
        alt: "Schéma d’architecture 3-tiers : SPA React sur Vercel, API Express sur Railway, base MySQL managée, plus Gmail SMTP et lien profond WhatsApp",
        caption:
          "Architecture 3-tiers, React/Vercel, Express/Railway, MySQL, + SMTP Gmail et WhatsApp",
      },
      {
        src: "/projects/almaya/accueil.jpg",
        alt: "Page d’accueil connectée : grille des catégories de services avec, en vue administrateur, les boutons d’ajout / édition / suppression",
        caption: "Accueil (session administrateur), catégories et contrôles CRUD",
      },
      {
        src: "/projects/almaya/destinations.jpg",
        alt: "Page « Explorez nos destinations » : grille de villes marocaines avec vignettes",
        caption: "Catalogue par destination",
      },
      {
        src: "/projects/almaya/offres-categorie.jpg",
        alt: "Liste des offres d’une catégorie : cartes avec image, prix en dirhams, durée, sélecteur de quantité et ajout au panier",
        caption: "Offres d’une catégorie, ajout au panier et action admin « Ajouter une offre »",
      },
      {
        src: "/projects/almaya/panier.jpg",
        alt: "Page panier : tableau des articles avec prix, quantités, totaux, et bouton « Envoyer votre commande par WhatsApp »",
        caption: "Panier persisté côté serveur, finalisation par WhatsApp",
      },
      {
        src: "/projects/almaya/admin-creation-offre.jpg",
        alt: "Formulaire d’administration de création d’offre, pré-rempli pour la catégorie Guide Touristique",
        caption: "Espace admin, formulaire de création d’offre (route protégée par rôle)",
      },
    ],
    links: [
      {
        label: "Rapport d’audit de l’application (PDF)",
        url: "/projects/almaya/rapport-application-almaya.pdf",
      },
    ],
  },

  // =====================================================================
  //  DOMOTIQUE CLOUD, projet du cours « Protocoles & communications IoT »
  // =====================================================================
  {
    slug: "domotique-cloud-pubsub",
    title: "Supervision domotique avec Google Cloud Pub/Sub",
    description:
      "Des données de température et d’humidité simulées sont publiées sur Pub/Sub et affichées en temps réel avec Streamlit, avec une latence d’environ 50 ms. Le projet a été revu après l’arrêt de Google Cloud IoT Core.",
    stack: [
      "Python",
      "Google Cloud Pub/Sub",
      "Streamlit",
      "pandas",
      "pycryptodome",
      "JSON",
      "Service account GCP",
    ],
    githubUrl: "https://github.com/zounoogo/domotique-cloud-pubsub",
    images: [
      {
        src: "/projects/domotique-cloud/dashboard-streamlit.png",
        alt: "Tableau de bord Streamlit traçant température et humidité en temps réel",
        caption: "Tableau de bord Streamlit, température & humidité en direct",
      },
      {
        src: "/projects/domotique-cloud/publisher-subscriber-console.png",
        alt: "Consoles du publisher et du subscriber échangeant des messages JSON via Pub/Sub",
        caption: "Publisher / subscriber : messages JSON échangés via Pub/Sub",
      },
      {
        src: "/projects/domotique-cloud/config-pubsub-gcp.png",
        alt: "Console Google Cloud : abonnement Pub/Sub domotique-subscriber actif",
        caption: "Console GCP, topic et abonnement Pub/Sub configurés",
      },
    ],
    links: [
      {
        label: "Présentation du projet (PDF)",
        url: "/projects/domotique-cloud/presentation.pdf",
      },
      { label: "Projet de R&D lié (section Recherche)", url: "#research" },
    ],
  },

  // =====================================================================
  //  VIDÉOSURVEILLANCE SIMULÉE, projet du cours « Protocoles & communications IoT »
  // =====================================================================
  {
    slug: "videosurveillance-blynk",
    title: "Vidéosurveillance simulée avec alertes Blynk",
    description:
      "Des caméras virtuelles génèrent des événements. Chaque détection envoie une notification Blynk et s’affiche dans un journal web en Flask. La version étendue gère 4 caméras et plusieurs niveaux de gravité.",
    stack: [
      "Python",
      "Flask",
      "Jinja2",
      "API REST Blynk Cloud",
      "requests",
      "threading",
      "HTML/CSS",
    ],
    githubUrl: "https://github.com/zounoogo/blynk-video-surveillance-sim",
    images: [
      {
        src: "/projects/videosurveillance-blynk/interface-web-alertes.png",
        alt: "Interface web Flask affichant le journal horodaté des alertes de la caméra virtuelle",
        caption: "Interface web Flask, journal des alertes + bouton de simulation",
      },
    ],
    links: [
      {
        label: "Présentation du projet (PDF)",
        url: "/projects/videosurveillance-blynk/presentation.pdf",
      },
    ],
  },
];
