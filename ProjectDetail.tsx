import { useParams, Link } from "react-router";
import { ArrowLeft, Award as AwardIcon, Calendar, TrendingUp, Users, Target, Lightbulb } from "lucide-react";
import { Award } from "../components/Award";

const projectsData = [
  {
    id: 1,
    title: "Application mobile de covoiturage écologique",
    description:
      "Une application qui met en relation des conducteurs et des passagers pour réduire l'empreinte carbone des déplacements quotidiens. Système de récompenses pour les utilisateurs réguliers.",
    category: "Écologie",
    votes: 42,
    juniorVotes: 25,
    seniorVotes: 17,
    detailedDescription:
      "Ce projet vise à créer une plateforme de covoiturage nouvelle génération, axée sur la réduction de l'empreinte carbone. L'application utilisera un algorithme intelligent pour optimiser les trajets et maximiser le taux de remplissage des véhicules.",
    objectives: [
      "Réduire de 30% les émissions de CO2 liées aux déplacements quotidiens",
      "Créer une communauté de 10 000 utilisateurs actifs la première année",
      "Proposer des récompenses et avantages pour les utilisateurs réguliers",
    ],
    team: "Une équipe de 5 développeurs, 2 designers UX/UI et 1 expert en mobilité durable",
    timeline: "12 mois de développement, lancement prévu pour septembre 2026",
  },
  {
    id: 2,
    title: "Plateforme d'apprentissage en ligne gratuite",
    description:
      "Une plateforme éducative accessible à tous, proposant des cours dans divers domaines. Les experts peuvent créer et partager leurs connaissances gratuitement.",
    category: "Éducation",
    votes: 38,
    juniorVotes: 20,
    seniorVotes: 18,
    detailedDescription:
      "Cette plateforme démocratise l'accès à l'éducation en permettant à des experts de partager leurs connaissances gratuitement. Elle intègre des outils interactifs, des quiz et des certifications.",
    objectives: [
      "Offrir 100 cours de qualité dans 10 domaines différents",
      "Atteindre 50 000 apprenants inscrits",
      "Créer un réseau de 500 formateurs bénévoles",
    ],
    team: "Une équipe de 8 personnes incluant développeurs, pédagogues et créateurs de contenu",
    timeline: "18 mois de développement, phase bêta prévue pour juillet 2026",
  },
  {
    id: 3,
    title: "Jardin communautaire urbain connecté",
    description:
      "Création d'espaces verts partagés en ville avec un système IoT pour optimiser l'arrosage et suivre la croissance des plantes. Application mobile pour coordonner les bénévoles.",
    category: "Écologie",
    votes: 31,
    juniorVotes: 15,
    seniorVotes: 16,
    detailedDescription:
      "Ce projet combine technologie IoT et jardinage urbain pour créer des espaces verts intelligents et durables. Les capteurs surveillent l'humidité, la température et les nutriments du sol.",
    objectives: [
      "Installer 5 jardins connectés dans différents quartiers",
      "Mobiliser 200 bénévoles actifs",
      "Produire 2 tonnes de légumes biologiques par an",
    ],
    team: "Une équipe pluridisciplinaire de 6 personnes : ingénieurs IoT, agronomes et community managers",
    timeline: "24 mois incluant installation matérielle et développement logiciel",
  },
  {
    id: 4,
    title: "Réseau social pour artistes locaux",
    description:
      "Une plateforme dédiée aux artistes locaux pour exposer et vendre leurs œuvres. Fonctionnalités de mise en relation avec des galeries et des événements culturels.",
    category: "Culture",
    votes: 27,
    juniorVotes: 18,
    seniorVotes: 9,
    detailedDescription:
      "Un réseau social spécialement conçu pour valoriser les artistes locaux, leur permettant de présenter leur portfolio, vendre leurs créations et se connecter avec des galeries et événements culturels.",
    objectives: [
      "Rassembler 1 000 artistes locaux sur la plateforme",
      "Faciliter 100 ventes d'œuvres la première année",
      "Organiser 20 événements de mise en réseau",
    ],
    team: "Une équipe de 4 développeurs et 2 médiateurs culturels",
    timeline: "10 mois de développement, lancement prévu pour juin 2026",
  },
  {
    id: 5,
    title: "Assistant santé personnalisé par IA",
    description:
      "Application utilisant l'intelligence artificielle pour suivre les indicateurs de santé, proposer des recommandations nutritionnelles et rappeler les rendez-vous médicaux.",
    category: "Santé",
    votes: 45,
    juniorVotes: 22,
    seniorVotes: 23,
    detailedDescription:
      "Un assistant santé intelligent qui utilise l'IA pour analyser les données de santé des utilisateurs et fournir des recommandations personnalisées en matière de nutrition, d'exercice et de bien-être général.",
    objectives: [
      "Aider 10 000 utilisateurs à améliorer leurs habitudes de santé",
      "Atteindre un taux de satisfaction de 85%",
      "S'intégrer avec les principaux appareils de santé connectés",
    ],
    team: "Une équipe de 7 personnes : développeurs IA, professionnels de santé et designers",
    timeline: "15 mois de développement avec tests médicaux rigoureux",
  },
  {
    id: 6,
    title: "Bibliothèque de partage d'outils entre voisins",
    description:
      "Application permettant aux voisins de partager et d'emprunter des outils et équipements. Système de notation et de caution intégré pour la confiance.",
    category: "Social",
    votes: 23,
    juniorVotes: 10,
    seniorVotes: 13,
    detailedDescription:
      "Cette application favorise l'économie collaborative et réduit la surconsommation en permettant aux voisins de partager leurs outils et équipements. Un système de notation et de caution assure la confiance.",
    objectives: [
      "Créer une communauté de 2 000 utilisateurs dans 5 quartiers",
      "Faciliter 5 000 emprunts la première année",
      "Économiser 50 000€ en achats d'outils évités",
    ],
    team: "Une équipe de 3 développeurs et 1 expert en économie collaborative",
    timeline: "8 mois de développement, lancement pilote prévu pour mai 2026",
  },
  {
    id: 7,
    title: "Jeu éducatif sur le changement climatique",
    description:
      "Un jeu vidéo engageant qui enseigne aux enfants et adolescents les enjeux du changement climatique et les actions pour lutter contre celui-ci.",
    category: "Éducation",
    votes: 35,
    juniorVotes: 28,
    seniorVotes: 7,
    detailedDescription:
      "Un jeu vidéo éducatif immersif qui sensibilise les jeunes au changement climatique à travers des missions interactives et des défis. Le jeu combine divertissement et apprentissage scientifique.",
    objectives: [
      "Toucher 100 000 jeunes de 10 à 18 ans",
      "Obtenir une note moyenne de 4.5/5 sur les stores",
      "Être adopté par 50 établissements scolaires",
    ],
    team: "Une équipe de 10 personnes : développeurs de jeux, artistes 3D, pédagogues et climatologues",
    timeline: "18 mois de développement, sortie prévue pour décembre 2026",
  },
  {
    id: 8,
    title: "Marketplace de produits locaux zéro déchet",
    description:
      "Plateforme e-commerce dédiée aux producteurs locaux et aux produits sans emballage. Système de consigne et de livraison à vélo.",
    category: "Écologie",
    votes: 40,
    juniorVotes: 19,
    seniorVotes: 21,
    detailedDescription:
      "Une marketplace innovante qui connecte les producteurs locaux avec les consommateurs soucieux de l'environnement. Tous les produits sont sans emballage ou avec consigne, et la livraison se fait à vélo.",
    objectives: [
      "Partenariat avec 50 producteurs locaux",
      "Servir 3 000 clients réguliers",
      "Éviter 10 tonnes de déchets d'emballage par an",
    ],
    team: "Une équipe de 6 personnes : développeurs, experts logistique verte et community managers",
    timeline: "14 mois incluant développement plateforme et réseau logistique",
  },
  {
    id: 99,
    title: "Réseau de capteurs environnementaux urbains",
    description:
      "Un réseau de capteurs IoT déployé dans toute la ville pour mesurer en temps réel la qualité de l'air, le bruit, la température et l'humidité. Les données sont accessibles via une application mobile et un tableau de bord public pour sensibiliser les citoyens et aider les décideurs.",
    category: "Écologie",
    votes: 87,
    juniorVotes: 48,
    seniorVotes: 39,
    detailedDescription:
      "Ce projet lauréat du trimestre précédent a déployé un réseau intelligent de capteurs environnementaux à travers toute la ville. Les données collectées en temps réel permettent de cartographier précisément la qualité de l'air, les niveaux sonores, et les conditions météorologiques. Les citoyens peuvent consulter ces informations via une application mobile intuitive, tandis que les décideurs municipaux utilisent un tableau de bord avancé pour prendre des décisions éclairées en matière de politique environnementale.",
    objectives: [
      "Installer 100 capteurs dans toute la ville d'ici fin 2026",
      "Fournir des données en temps réel à 20 000 utilisateurs actifs",
      "Aider la municipalité à réduire la pollution de 15% en 2 ans",
      "Créer une API ouverte pour les chercheurs et développeurs",
    ],
    team: "Une équipe de 12 experts : ingénieurs IoT, data scientists, développeurs mobile/web, designers UX/UI et spécialistes en environnement",
    timeline: "Projet lauréat - En cours de déploiement depuis janvier 2026, finalisation prévue pour décembre 2026",
  },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-amber-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Projet non trouvé</h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl shadow-lg hover:from-yellow-500 hover:to-yellow-600 transition-all"
          >
            <ArrowLeft className="size-5" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const juniorPercentage = project.votes > 0 ? (project.juniorVotes / project.votes) * 100 : 0;
  const seniorPercentage = project.votes > 0 ? (project.seniorVotes / project.votes) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-900 via-red-800 to-black shadow-2xl border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-semibold mb-4 transition-colors group"
          >
            <ArrowLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
            Retour à la sélection
          </Link>
          <div className="flex items-center gap-4">
            <AwardIcon className="size-12 text-yellow-500 drop-shadow-lg" strokeWidth={2} />
            <h1
              className="text-5xl font-bold text-white drop-shadow-lg"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              La Sélection
            </h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        <div className="mb-6">
          <span className="inline-block px-4 py-2 text-sm font-bold rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md border border-red-500">
            {project.category}
          </span>
          {project.id === 99 && (
            <span className="ml-3 inline-block px-4 py-2 text-sm font-bold rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 shadow-md border border-yellow-300">
              🏆 Lauréat T4 2025
            </span>
          )}
        </div>

        {/* Title */}
        <h1
          className="text-5xl font-bold text-white mb-6"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          {project.title}
        </h1>

        {/* Vote Stats */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border-2 border-yellow-500 mb-8 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold text-gray-300">Votes reçus</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-6 text-yellow-500" />
              <span className="text-3xl font-bold text-white">{project.votes}</span>
            </div>
          </div>

          {/* Vote Bar */}
          <div className="h-10 bg-gray-800 rounded-full overflow-hidden flex shadow-inner border border-gray-700 mb-3">
            <div
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center transition-all duration-500"
              style={{ width: `${juniorPercentage}%` }}
            >
              {project.juniorVotes > 0 && (
                <span className="text-sm font-bold text-gray-900 drop-shadow px-2">
                  {project.juniorVotes}
                </span>
              )}
            </div>
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center transition-all duration-500"
              style={{ width: `${seniorPercentage}%` }}
            >
              {project.seniorVotes > 0 && (
                <span className="text-sm font-bold text-white drop-shadow px-2">
                  {project.seniorVotes}
                </span>
              )}
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Award type="junior" size="sm" />
              <span className="text-gray-300 font-medium">{project.juniorVotes} votes juniors</span>
            </div>
            <div className="flex items-center gap-2">
              <Award type="senior" size="sm" />
              <span className="text-gray-300 font-medium">{project.seniorVotes} votes seniors</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="size-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Cinzel, serif" }}>
              Description du projet
            </h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            {project.description}
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            {project.detailedDescription}
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="size-6 text-red-500" />
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Cinzel, serif" }}>
              Objectifs
            </h2>
          </div>
          <ul className="space-y-3">
            {project.objectives.map((objective, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="size-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0"></div>
                <span className="text-gray-300 text-lg">{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Team */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="size-6 text-blue-500" />
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Cinzel, serif" }}>
              Équipe
            </h2>
          </div>
          <p className="text-gray-300 text-lg">{project.team}</p>
        </div>

        {/* Timeline */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="size-6 text-green-500" />
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Cinzel, serif" }}>
              Calendrier
            </h2>
          </div>
          <p className="text-gray-300 text-lg">{project.timeline}</p>
        </div>
      </main>
    </div>
  );
}