import { useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { Award } from "../components/Award";
import { WinnerShowcase } from "../components/WinnerShowcase";
import { Award as AwardIcon, Filter, Sparkles } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  votes: number;
  juniorVotes: number;
  seniorVotes: number;
}

const initialProjects: Project[] = [
  {
    id: 1,
    title: "Application mobile de covoiturage écologique",
    description:
      "Une application qui met en relation des conducteurs et des passagers pour réduire l'empreinte carbone des déplacements quotidiens. Système de récompenses pour les utilisateurs réguliers.",
    category: "Écologie",
    votes: 42,
    juniorVotes: 25,
    seniorVotes: 17,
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
  },
];

const previousWinner: Project = {
  id: 99,
  title: "Réseau de capteurs environnementaux urbains",
  description:
    "Un réseau de capteurs IoT déployé dans toute la ville pour mesurer en temps réel la qualité de l'air, le bruit, la température et l'humidité. Les données sont accessibles via une application mobile et un tableau de bord public pour sensibiliser les citoyens et aider les décideurs.",
  category: "Écologie",
  votes: 87,
  juniorVotes: 48,
  seniorVotes: 39,
};

const teamWinnerImage = "https://drive.google.com/file/d/19nL8a_0kJCD5Vipk27dta7zcKpGRY8Nr/view?usp=sharing";

export default function Home() {
  const [projects, setProjects] = useState(initialProjects);
  const [votedProjects, setVotedProjects] = useState<Map<number, number>>(
    new Map()
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [userType, setUserType] = useState<"junior" | "senior">("junior");
  const [showUserTypeModal, setShowUserTypeModal] = useState(true);
  const MAX_AWARDS = 6;

  const categories = [
    "Tous",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const usedAwards = Array.from(votedProjects.values()).reduce(
    (sum, count) => sum + count,
    0
  );
  const remainingAwards = MAX_AWARDS - usedAwards;

  const handleVote = (id: number) => {
    if (remainingAwards > 0) {
      setProjects((prev) =>
        prev.map((project) => {
          if (project.id === id) {
            return {
              ...project,
              votes: project.votes + 1,
              juniorVotes:
                userType === "junior"
                  ? project.juniorVotes + 1
                  : project.juniorVotes,
              seniorVotes:
                userType === "senior"
                  ? project.seniorVotes + 1
                  : project.seniorVotes,
            };
          }
          return project;
        })
      );
      setVotedProjects((prev) => {
        const newMap = new Map(prev);
        const currentCount = newMap.get(id) || 0;
        newMap.set(id, currentCount + 1);
        return newMap;
      });
    }
  };

  const filteredProjects =
    selectedCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const sortedProjects = [...filteredProjects].sort(
    (a, b) => b.votes - a.votes
  );

  const totalVotes = projects.reduce((sum, project) => sum + project.votes, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-amber-50 to-yellow-50">
      {/* User Type Selection Modal */}
      {showUserTypeModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border-4 border-yellow-500">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="size-12 text-yellow-500" />
            </div>
            <h2
              className="text-3xl font-bold text-center mb-2 text-gray-900"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Bienvenue à La Sélection
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Choisissez votre profil pour commencer à voter
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setUserType("junior");
                  setShowUserTypeModal(false);
                }}
                className="px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 hover:from-yellow-500 hover:to-yellow-600 shadow-lg hover:shadow-xl border-2 border-yellow-300"
              >
                <Award type="junior" size="md" />
                Je suis Junior
              </button>
              <button
                onClick={() => {
                  setUserType("senior");
                  setShowUserTypeModal(false);
                }}
                className="px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl border-2 border-blue-400"
              >
                <Award type="senior" size="md" />
                Je suis Senior
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-red-900 via-red-800 to-black shadow-2xl border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4 mb-2">
            <AwardIcon className="size-12 text-yellow-500 drop-shadow-lg" strokeWidth={2} />
            <h1
              className="text-5xl font-bold text-white drop-shadow-lg"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              La Sélection
            </h1>
          </div>
          <p className="text-gray-200 text-lg drop-shadow" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Votez pour vos projets préférés avec vos awards
          </p>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="bg-white shadow-md border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Awards Display */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-lg font-bold text-black">
                Mes awards ({remainingAwards}/{MAX_AWARDS} restants)
              </span>
            </div>
            <div className="flex gap-2">
              {Array.from({ length: MAX_AWARDS }).map((_, i) => (
                <div
                  key={i}
                  className={i < remainingAwards ? "" : "opacity-30"}
                >
                  <Award type={userType} size="md" />
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 text-base">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-red-600"></div>
              <span className="text-gray-300">Projets totaux : </span>
              <span className="font-bold text-black">{projects.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-300">Votes totaux : </span>
              <span className="font-bold text-yellow-500">{totalVotes}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-300">Mes awards utilisés : </span>
              <span className="font-bold text-blue-400">{usedAwards}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Winner Showcase */}
        <WinnerShowcase project={previousWinner} />

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="size-6 text-gray-900" />
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Cinzel, serif' }}>
              Filtrer par catégorie
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 scale-105 border-2 border-yellow-300"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              hasVoted={votedProjects.has(project.id)}
              onVote={handleVote}
              userType={userType}
              awardCount={votedProjects.get(project.id) || 0}
              remainingAwards={remainingAwards}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl">
              Aucun projet dans cette catégorie
            </p>
          </div>
        )}
      </main>
    </div>
  );
}