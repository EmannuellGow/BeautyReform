import { type Skill, type InsertSkill, type Profile, type InsertProfile } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getSkills(): Promise<Skill[]>;
  getSkillsByCategory(category: string): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  getProfile(): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
}

export class MemStorage implements IStorage {
  private skills: Map<string, Skill>;
  private profiles: Map<string, Profile>;

  constructor() {
    this.skills = new Map();
    this.profiles = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize profile
    const profileId = randomUUID();
    const profile: Profile = {
      id: profileId,
      title: "Desenvolvedor de Software",
      seniority: "Júnior 2"
    };
    this.profiles.set(profileId, profile);

    // Initialize soft skills
    const softSkills: Omit<Skill, 'id'>[] = [
      {
        title: "Diagnóstico de Erros Moderados",
        category: "soft",
        subcategory: "Resolução de Problemas",
        description: "Desenvolver a capacidade de encontrar e solucionar bugs sem depender de supervisão",
        items: [
          "Desenvolver a capacidade de encontrar e solucionar bugs sem depender de supervisão",
          "Identificar a origem de um erro e sugerir uma correção"
        ],
        progress: 75,
        icon: "search",
        gradientFrom: "blue-500",
        gradientTo: "purple-600"
      },
      {
        title: "Autonomia Parcial",
        category: "soft",
        subcategory: "Autonomia",
        description: "Resolver uma tarefa sem precisar de instruções detalhadas",
        items: [
          "Resolver uma tarefa sem precisar de instruções detalhadas",
          "Capacidade de gerenciar pequenas tarefas de forma independente"
        ],
        progress: 60,
        icon: "user-check",
        gradientFrom: "green-500",
        gradientTo: "emerald-600"
      },
      {
        title: "Ajuste Rápido a Mudanças",
        category: "soft",
        subcategory: "Flexibilidade e Adaptação",
        description: "Lidar com mudanças inesperadas sem perder produtividade",
        items: [
          "Lidar com mudanças inesperadas sem perder produtividade e prazo do projeto",
          "Antecipar mudanças no projeto e se preparar para novos desafios"
        ],
        progress: 80,
        icon: "sync-alt",
        gradientFrom: "orange-500",
        gradientTo: "red-600"
      },
      {
        title: "Priorização e Eficiência",
        category: "soft",
        subcategory: "Gestão de Tempo, Autogestão e Organização",
        description: "Usar metodologias para manter a produtividade",
        items: [
          "Usar metodologias como Pomodoro para manter a produtividade",
          "Aprender a priorizar tarefas de acordo com impacto e urgência"
        ],
        progress: 70,
        icon: "tasks",
        gradientFrom: "indigo-500",
        gradientTo: "purple-600"
      }
    ];

    // Initialize hard skills
    const hardSkills: Omit<Skill, 'id'>[] = [
      {
        title: "Fundamentos de Testes",
        category: "hard",
        subcategory: "Testes e Qualidade de Código",
        description: "Criação de casos de teste e testes unitários básicos",
        items: [
          "Criação de casos de teste com base em requisitos funcionais (entrada, saída, cenário)",
          "Testes unitários básicos usando Jest, Mocha ou JUnit (funções puras, lógicas simples)"
        ],
        progress: 85,
        icon: "vial",
        gradientFrom: "emerald-500",
        gradientTo: "teal-600"
      },
      {
        title: "Consumo e Navegação Técnica",
        category: "hard",
        subcategory: "Engenharia de Software",
        description: "Utilização de documentação técnica e APIs",
        items: [
          "Utilização de documentação pronta: testar endpoints via Swagger UI ou Postman, interpretar esquemas de entrada/saída e códigos HTTP",
          "Swagger/OpenAPI (conceito e leitura), entender o propósito da documentação técnica de APIs e navegar em uma documentação existente"
        ],
        progress: 75,
        icon: "globe",
        gradientFrom: "blue-500",
        gradientTo: "cyan-600"
      },
      {
        title: "Boas Práticas e Padrões Simples",
        category: "hard",
        subcategory: "Design de Software",
        description: "Aplicação de princípios SOLID e Clean Code",
        items: [
          "Princípios SOLID (compreensão): LSP, ISP, DIP",
          "Clean Code: em prática, modularização, extração de funções, eliminação de duplicações",
          "Design Patterns: Factory, Strategy, Observer (conceito básico)",
          "Heurísticas de design: DRY (Don't Repeat Yourself)"
        ],
        progress: 65,
        icon: "code-branch",
        gradientFrom: "purple-500",
        gradientTo: "pink-600"
      }
    ];

    // Add all skills
    [...softSkills, ...hardSkills].forEach(skillData => {
      const id = randomUUID();
      const skill: Skill = { ...skillData, id };
      this.skills.set(id, skill);
    });
  }

  async getSkills(): Promise<Skill[]> {
    return Array.from(this.skills.values());
  }

  async getSkillsByCategory(category: string): Promise<Skill[]> {
    return Array.from(this.skills.values()).filter(skill => skill.category === category);
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const skill: Skill = { ...insertSkill, id };
    this.skills.set(id, skill);
    return skill;
  }

  async getProfile(): Promise<Profile | undefined> {
    return Array.from(this.profiles.values())[0];
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const id = randomUUID();
    const profile: Profile = { ...insertProfile, id };
    this.profiles.set(id, profile);
    return profile;
  }
}

export const storage = new MemStorage();
