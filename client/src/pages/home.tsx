import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Skill, Profile } from "@shared/schema";
import { Star, Code, User, Settings, Github, Linkedin, Mail } from "lucide-react";
import ModernSkillCard from "@/components/modern-skill-card";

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-muted rounded-full animate-spin"></div>
          <div className="w-16 h-16 border-4 border-transparent border-t-blue-500 rounded-full animate-spin absolute inset-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Enhanced Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-slate-950 to-slate-900"></div>
      <div className="fixed inset-0 gradient-radial opacity-30"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-16 text-center">
          <div className="animate-fade-in">
            {/* Floating Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-amber-500 rounded-2xl rotate-6 animate-float-slow opacity-20"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-amber-500 p-6 rounded-2xl animate-glow">
                <Code className="w-12 h-12 text-white" />
              </div>
            </div>
            
            {/* Title */}
            <h1 className="text-6xl font-bold text-gradient mb-6 tracking-tight" data-testid="text-title">
              {profile?.title || "Desenvolvedor de software"}
            </h1>
            
            {/* Seniority Badge */}
            <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-8">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="text-lg font-medium text-gradient-alt" data-testid="text-seniority">
                Senioridade: {profile?.seniority || "Júnior 2"}
              </span>
            </div>

            {/* Skills Level Indicators */}
            <div className="flex justify-center gap-2 mb-12">
              {[1, 2, 3, 4, 5, 6].map((level, index) => (
                <div
                  key={level}
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    index < 2 
                      ? 'bg-amber-400 animate-pulse-subtle' 
                      : 'bg-slate-700'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="container mx-auto px-6 mb-16">
          <div className="flex justify-center gap-4">
            {[
              { key: "all" as const, label: "Todas as Skills", icon: Settings },
              { key: "soft" as const, label: "SoftSkills", icon: User },
              { key: "hard" as const, label: "HardSkills", icon: Code },
            ].map((filter) => {
              const IconComponent = filter.icon;
              return (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`nav-pill px-8 py-4 rounded-full font-medium flex items-center gap-3 text-lg ${
                    activeFilter === filter.key ? 'active' : ''
                  }`}
                  data-testid={`button-filter-${filter.key}`}
                >
                  <IconComponent className="w-5 h-5" />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Skills Grid */}
        <main className="container mx-auto px-6 pb-16">
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Soft Skills Section */}
            {(activeFilter === "all" || activeFilter === "soft") && (
              <section className="animate-slide-up">
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gradient mb-3 flex items-center gap-3" data-testid="text-section-title-softskills">
                    <User className="w-8 h-8" />
                    SoftSkills
                  </h2>
                  <p className="text-xl text-muted-foreground" data-testid="text-section-description-softskills">
                    Habilidades comportamentais e interpessoais
                  </p>
                </div>

                <div className="space-y-6">
                  {softSkills.map((skill, index) => (
                    <ModernSkillCard 
                      key={skill.id} 
                      skill={skill} 
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* Hard Skills Section */}
            {(activeFilter === "all" || activeFilter === "hard") && (
              <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gradient mb-3 flex items-center gap-3" data-testid="text-section-title-hardskills">
                    <Code className="w-8 h-8" />
                    HardSkills
                  </h2>
                  <p className="text-xl text-muted-foreground" data-testid="text-section-description-hardskills">
                    Habilidades técnicas e conhecimentos específicos
                  </p>
                </div>

                <div className="space-y-6">
                  {hardSkills.map((skill, index) => (
                    <ModernSkillCard 
                      key={skill.id} 
                      skill={skill} 
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-16">
          <div className="glass-card rounded-3xl p-12 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gradient mb-4">
              Portfolio Profissional
            </h3>
            <p className="text-muted-foreground mb-8">
              Desenvolvedor de Software focado em excelência técnica e crescimento contínuo
            </p>
            
            <div className="flex justify-center gap-6">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#", label: "Email" },
              ].map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="nav-pill p-4 rounded-2xl hover:scale-110 transition-transform"
                    data-testid={`link-${social.label.toLowerCase()}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
