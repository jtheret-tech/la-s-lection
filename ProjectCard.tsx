import { TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Award } from "./Award";
import { Link } from "react-router";

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  category: string;
  votes: number;
  juniorVotes: number;
  seniorVotes: number;
  hasVoted: boolean;
  onVote: (id: number) => void;
  userType: "junior" | "senior";
  awardCount: number;
  remainingAwards: number;
}

export function ProjectCard({
  id,
  title,
  description,
  category,
  votes,
  juniorVotes,
  seniorVotes,
  hasVoted,
  onVote,
  userType,
  awardCount,
  remainingAwards,
}: ProjectCardProps) {
  const canVote = remainingAwards > 0 || hasVoted;
  
  const juniorPercentage = votes > 0 ? (juniorVotes / votes) * 100 : 0;
  const seniorPercentage = votes > 0 ? (seniorVotes / votes) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border-2 border-red-200 hover:border-yellow-500"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Left Section - Project Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block px-4 py-1.5 text-sm font-bold rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md border border-red-500">
              {category}
            </span>
            {awardCount > 0 && (
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <span className="text-sm font-semibold text-gray-300">
                  Mes awards :
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: awardCount }).map((_, i) => (
                    <Award key={i} type={userType} size="sm" />
                  ))}
                </div>
              </div>
            )}
          </div>

          <h3 className="text-2xl font-bold text-black mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{title}</h3>
          <p className="text-gray-500 text-base leading-relaxed mb-4">{description}</p>

          {/* En savoir plus button */}
          <Link
            to={`/projet/${id}`}
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-semibold transition-colors group"
          >
            En savoir plus
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Section - Votes & Action */}
        <div className="lg:w-80 flex flex-col gap-4">
          {/* Vote Gauge */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-300">Votes reçus</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="size-5 text-yellow-500" />
                <span className="text-2xl font-bold text-black">{votes}</span>
              </div>
            </div>
            
            {/* Vote Bar */}
            <div className="h-8 bg-gray-800 rounded-full overflow-hidden flex shadow-inner border border-gray-700">
              <div
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center transition-all duration-500"
                style={{ width: `${juniorPercentage}%` }}
              >
                {juniorVotes > 0 && (
                  <span className="text-xs font-bold text-gray-900 drop-shadow px-2">
                    {juniorVotes}
                  </span>
                )}
              </div>
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center transition-all duration-500"
                style={{ width: `${seniorPercentage}%` }}
              >
                {seniorVotes > 0 && (
                  <span className="text-xs font-bold text-white drop-shadow px-2">
                    {seniorVotes}
                  </span>
                )}
              </div>
            </div>
            
            {/* Legend */}
            <div className="flex gap-4 mt-2 text-xs">
              <div className="flex items-center gap-1.5">
                <Award type="junior" size="sm" />
                <span className="text-gray-400 font-medium">{juniorVotes} juniors</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award type="senior" size="sm" />
                <span className="text-gray-400 font-medium">{seniorVotes} seniors</span>
              </div>
            </div>
          </div>

          {/* Vote Button */}
          <button
            onClick={() => onVote(id)}
            disabled={!canVote}
            className={`py-3 px-6 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg text-base ${
              !canVote
                ? "bg-gray-700 text-gray-400 cursor-not-allowed border border-gray-600"
                : userType === "junior"
                ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 hover:from-yellow-500 hover:to-yellow-600 active:scale-95 hover:shadow-xl border-2 border-yellow-300"
                : "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 active:scale-95 hover:shadow-xl border-2 border-blue-400"
            }`}
          >
            <Award type={userType} size="sm" />
            {!canVote ? "Plus d'awards" : "Donner un award"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}