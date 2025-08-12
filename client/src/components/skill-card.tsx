import type { Skill } from "@shared/schema";

interface SkillCardProps {
  skill: Skill;
}

const iconMap: Record<string, string> = {
  "search": "fas fa-search",
  "user-check": "fas fa-user-check",
  "sync-alt": "fas fa-sync-alt",
  "tasks": "fas fa-tasks",
  "vial": "fas fa-vial",
  "globe": "fas fa-globe",
  "code-branch": "fas fa-code-branch",
};

const getProgressColor = (progress: number) => {
  if (progress >= 80) return "text-green-400";
  if (progress >= 60) return "text-yellow-400";
  if (progress >= 40) return "text-orange-400";
  return "text-red-400";
};

const getProgressBgColor = (progress: number) => {
  if (progress >= 80) return "bg-green-500/20";
  if (progress >= 60) return "bg-yellow-500/20";
  if (progress >= 40) return "bg-orange-500/20";
  return "bg-red-500/20";
};

export default function SkillCard({ skill }: SkillCardProps) {
  const iconClass = iconMap[skill.icon] || "fas fa-code";
  const progressColorClass = getProgressColor(skill.progress);
  const progressBgColorClass = getProgressBgColor(skill.progress);

  return (
    <div className="skill-card bg-gradient-to-br from-dark-card/60 to-dark-surface/40 backdrop-blur-sm rounded-2xl p-6 border border-slate-600/30 shadow-xl">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className={`w-12 h-12 bg-gradient-to-br from-${skill.gradientFrom} to-${skill.gradientTo} rounded-xl flex items-center justify-center mr-4`}>
            <i className={`${iconClass} text-white text-lg`}></i>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-100" data-testid={`text-skill-title-${skill.id}`}>
              {skill.title}
            </h3>
            <span className="text-sm text-secondary font-medium" data-testid={`text-skill-subcategory-${skill.id}`}>
              {skill.subcategory}
            </span>
          </div>
        </div>
        <div className={`flex items-center ${progressBgColorClass} px-3 py-1 rounded-full`}>
          <div className={`w-2 h-2 ${progressColorClass.replace('text-', 'bg-')} rounded-full mr-2`}></div>
          <span className={`text-xs ${progressColorClass} font-medium`} data-testid={`text-progress-${skill.id}`}>
            {skill.progress}%
          </span>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        {skill.items.map((item, index) => (
          <div key={index} className="flex items-center text-slate-300">
            <i className="fas fa-check-circle text-green-400 mr-3 text-sm"></i>
            <span className="text-sm" data-testid={`text-skill-item-${skill.id}-${index}`}>
              {item}
            </span>
          </div>
        ))}
      </div>

      <div className="w-full bg-slate-700 rounded-full h-2">
        <div 
          className={`progress-bar bg-gradient-to-r from-${skill.gradientFrom} to-${skill.gradientTo} h-2 rounded-full transition-all duration-1000 ease-in-out`}
          style={{ width: `${skill.progress}%` }}
          data-testid={`progress-bar-${skill.id}`}
        ></div>
      </div>
    </div>
  );
}
