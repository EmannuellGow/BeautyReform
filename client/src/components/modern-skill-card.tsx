import type { Skill } from "@shared/schema";
import { CheckCircle, Circle } from "lucide-react";

interface ModernSkillCardProps {
  skill: Skill;
  index: number;
}

const iconMap: Record<string, string> = {
  "search": "🔍",
  "user-check": "✅", 
  "sync-alt": "🔄",
  "tasks": "📋",
  "vial": "🧪",
  "globe": "🌐",
  "code-branch": "🌳",
};

const getProgressColor = (progress: number) => {
  if (progress >= 80) return "from-emerald-500 to-green-600";
  if (progress >= 60) return "from-amber-500 to-yellow-600";
  if (progress >= 40) return "from-orange-500 to-red-500";
  return "from-red-500 to-pink-600";
};

const getProgressTextColor = (progress: number) => {
  if (progress >= 80) return "text-emerald-400";
  if (progress >= 60) return "text-amber-400";
  if (progress >= 40) return "text-orange-400";
  return "text-red-400";
};

export default function ModernSkillCard({ skill, index }: ModernSkillCardProps) {
  const progressGradient = getProgressColor(skill.progress);
  const progressTextColor = getProgressTextColor(skill.progress);
  const skillIcon = iconMap[skill.icon] || "⚙️";

  return (
    <div 
      className="glass-card interactive-card p-8 rounded-3xl group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
              {skillIcon}
            </div>
            <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity blur-sm"></div>
          </div>
          
          {/* Title and Category */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-gradient transition-colors" data-testid={`text-skill-title-${skill.id}`}>
              {skill.title}
            </h3>
            <span className="text-blue-400 font-medium text-sm uppercase tracking-wider" data-testid={`text-skill-subcategory-${skill.id}`}>
              {skill.subcategory}
            </span>
          </div>
        </div>

        {/* Progress Badge */}
        <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-700/50">
          <Circle className={`w-3 h-3 ${progressTextColor} fill-current`} />
          <span className={`text-lg font-bold ${progressTextColor}`} data-testid={`text-progress-${skill.id}`}>
            {skill.progress}%
          </span>
        </div>
      </div>

      {/* Skills Items */}
      <div className="space-y-4 mb-8">
        {skill.items.map((item, itemIndex) => (
          <div key={itemIndex} className="flex items-start gap-3 group-hover:translate-x-1 transition-transform">
            <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground leading-relaxed" data-testid={`text-skill-item-${skill.id}-${itemIndex}`}>
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Progresso</span>
          <span className={`text-sm font-bold ${progressTextColor}`}>{skill.progress}%</span>
        </div>
        
        <div className="relative h-3 bg-slate-800/50 rounded-full overflow-hidden">
          <div 
            className={`progress-modern h-full bg-gradient-to-r ${progressGradient} rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse`}
            style={{ width: `${skill.progress}%` }}
            data-testid={`progress-bar-${skill.id}`}
          />
          
          {/* Glow effect */}
          <div 
            className={`absolute inset-0 bg-gradient-to-r ${progressGradient} rounded-full opacity-50 blur-sm transition-opacity group-hover:opacity-75`}
            style={{ width: `${skill.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}