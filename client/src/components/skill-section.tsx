import type { Skill } from "@shared/schema";
import SkillCard from "./skill-card";

interface SkillSectionProps {
  title: string;
  description: string;
  skills: Skill[];
  icon: string;
  iconColor: string;
}

export default function SkillSection({ title, description, skills, icon, iconColor }: SkillSectionProps) {
  return (
    <section className="animate-slide-up">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-2 flex items-center" data-testid={`text-section-title-${title.toLowerCase().replace(' ', '-')}`}>
          <i className={`fas fa-${icon} ${iconColor} mr-3`}></i>
          {title}
        </h2>
        <p className="text-slate-400" data-testid={`text-section-description-${title.toLowerCase().replace(' ', '-')}`}>
          {description}
        </p>
      </div>

      <div className="space-y-6">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  );
}
