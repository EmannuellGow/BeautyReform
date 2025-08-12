import type { Profile } from "@shared/schema";

interface ProfileHeaderProps {
  profile?: Profile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="container mx-auto px-6 py-12">
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-secondary to-primary rounded-full mb-6 animate-float">
          <i className="fas fa-code text-3xl text-white"></i>
        </div>
        
        <h1 className="text-5xl font-bold gradient-text mb-4" data-testid="text-title">
          {profile?.title || "Desenvolvedor de Software"}
        </h1>
        
        <div className="inline-flex items-center bg-accent/20 backdrop-blur-sm rounded-full px-6 py-3 border border-accent/30">
          <i className="fas fa-star text-accent mr-2"></i>
          <span className="text-lg font-semibold text-accent" data-testid="text-seniority">
            Senioridade: {profile?.seniority || "Júnior 2"}
          </span>
        </div>
      </div>
    </header>
  );
}
