import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Skill, Profile } from "@shared/schema";
import ProfileHeader from "@/components/profile-header";
import SkillsNavigation from "@/components/skills-navigation";
import SkillSection from "@/components/skill-section";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<"all" | "soft" | "hard">("all");

  const { data: skills, isLoading: skillsLoading } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
  });

  const { data: profile, isLoading: profileLoading } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const softSkills = skills?.filter(skill => skill.category === "soft") || [];
  const hardSkills = skills?.filter(skill => skill.category === "hard") || [];

  const isLoading = skillsLoading || profileLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
      </div>
    );
  }

  return (
    <div className="bg-dark-bg font-inter text-slate-100 min-h-screen">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-gradient-to-br from-dark-bg via-slate-900 to-dark-surface"></div>
      <div className="fixed inset-0 opacity-50">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23334155' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="relative z-10">
        <ProfileHeader profile={profile} />
        
        <SkillsNavigation 
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <main className="container mx-auto px-6 pb-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {(activeFilter === "all" || activeFilter === "soft") && (
              <SkillSection
                title="Soft Skills"
                description="Habilidades comportamentais e interpessoais"
                skills={softSkills}
                icon="users"
                iconColor="text-secondary"
              />
            )}
            
            {(activeFilter === "all" || activeFilter === "hard") && (
              <SkillSection
                title="Hard Skills"
                description="Habilidades técnicas e conhecimentos específicos"
                skills={hardSkills}
                icon="cogs"
                iconColor="text-accent"
              />
            )}
          </div>
        </main>

        <footer className="container mx-auto px-6 py-8 text-center">
          <div className="border-t border-slate-600/30 pt-8">
            <p className="text-slate-400">Portfolio Profissional - Desenvolvedor de Software</p>
            <div className="flex justify-center space-x-6 mt-4">
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors" data-testid="link-github">
                <i className="fab fa-github text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors" data-testid="link-linkedin">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors" data-testid="link-email">
                <i className="fas fa-envelope text-xl"></i>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
