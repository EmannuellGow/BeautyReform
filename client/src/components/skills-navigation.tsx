interface SkillsNavigationProps {
  activeFilter: "all" | "soft" | "hard";
  onFilterChange: (filter: "all" | "soft" | "hard") => void;
}

export default function SkillsNavigation({ activeFilter, onFilterChange }: SkillsNavigationProps) {
  const filters = [
    { key: "all" as const, label: "Todas as Skills", icon: "th-large" },
    { key: "soft" as const, label: "Soft Skills", icon: "users" },
    { key: "hard" as const, label: "Hard Skills", icon: "cogs" },
  ];

  return (
    <nav className="container mx-auto px-6 mb-12">
      <div className="flex justify-center space-x-4">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              activeFilter === filter.key
                ? "bg-secondary/20 backdrop-blur-sm border border-secondary/30 text-secondary"
                : "bg-dark-card/40 backdrop-blur-sm border border-slate-600 text-slate-300 hover:bg-secondary/20 hover:border-secondary/30 hover:text-secondary"
            }`}
            data-testid={`button-filter-${filter.key}`}
          >
            <i className={`fas fa-${filter.icon} mr-2`}></i>
            {filter.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
