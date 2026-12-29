/**
 * Contenu de la section « À propos ».
 * Chaque chaîne de `paragraphs` est un paragraphe. Tu peux utiliser la syntaxe
 * <accent>...</accent> pour mettre un fragment en couleur d'accent.
 */
export const about = {
  /** Texte alternatif de la photo (accessibilité) */
  avatarAlt: "Portrait de Zounoogo Kourita",
  /** Chemin de la photo : dépose ton fichier dans public/ (ex: public/avatar.jpg) */
  avatar: "/avatar.png",

  paragraphs: [
    "Diplômé du Master <accent>IoT & Big Data</accent> de l’INPT (Rabat, 2026), " +
      "après une licence en mathématiques et informatique. Je m’intéresse à " +
      "l’apprentissage automatique appliqué aux signaux et aux données de " +
      "capteurs, en particulier aux <accent>interfaces cerveau-machine</accent>.",
    "Je cherche un <accent>doctorat</accent> ou un poste de <accent>ML/AI " +
      "Engineer</accent>. J’aime autant tester une hypothèse avec rigueur que " +
      "mettre un modèle en production, et je publie aussi les résultats qui ne " +
      "vont pas dans mon sens.",
    "En dehors du code, je suis chargé des finances et de la mobilisation des " +
      "ressources à la <accent>CESAM</accent>, la confédération des étudiants " +
      "africains étrangers au Maroc.",
  ],

  /** Compétences affichées en petite grille. */
  skills: [
    "Python",
    "PyTorch",
    "TensorFlow",
    "scikit-learn",
    "pandas / NumPy",
    "MNE-Python",
    "SQL",
    "Spark",
    "FastAPI",
    "Docker",
    "MLflow",
    "Next.js",
    "Git",
    "Linux",
  ],
} as const;
