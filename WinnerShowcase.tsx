import { Award as AwardIcon, Calendar, TrendingUp, Award } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface WinnerShowcaseProps {
  project: {
    id: number;
    title: string;
    description: string;
    category: string;
    votes: number;
    juniorVotes: number;
    seniorVotes: number;
  };
  teamImage: string;
}

export function WinnerShowcase({ project, teamImage }: WinnerShowcaseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-3">
          <AwardIcon className="size-8 text-yellow-600" />
          <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Cinzel, serif' }}>
            Lauréat du Trimestre Précédent
          </h2>
          <AwardIcon className="size-8 text-yellow-600" />
        </div>
        <div className="flex items-center justify-center gap-2 text-gray-700">
          <Calendar className="size-5" />
          <span className="text-sm font-semibold">T4 2025</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-yellow-500">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="relative h-80 lg:h-auto">
            <ImageWithFallback
              src={teamImage}
              alt="Équipe gagnante avec le trophée"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>

          {/* Content Section */}
          <div className="p-8 bg-gradient-to-br from-gray-900 via-red-950 to-black">
            <div className="mb-3">
              <span className="inline-block px-4 py-2 text-sm font-bold rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 shadow-lg">
                {project.category}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
              {project.title}
            </h3>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <TrendingUp className="size-5 text-yellow-400" />
                <span className="text-white font-bold text-xl">{project.votes}</span>
                <span className="text-gray-300 text-sm">votes</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/20">
                  <Award type="junior" size="sm" />
                  <span className="text-yellow-400 font-bold">{project.juniorVotes}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/20">
                  <Award type="senior" size="sm" />
                  <span className="text-blue-400 font-bold">{project.seniorVotes}</span>
                </div>
              </div>
            </div>

            <Link
              to={`/projet/${project.id}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl shadow-lg hover:from-yellow-500 hover:to-yellow-600 transition-all hover:shadow-xl hover:scale-105"
            >
              Découvrir le projet lauréat
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}