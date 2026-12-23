import { usePortfolioController } from './mvc/controllers/usePortfolioController';
import { useAgentController } from './mvc/controllers/useAgentController';
import { HeaderView } from './mvc/views/HeaderView';
import { HeroView } from './mvc/views/HeroView';
import { KpiGridView } from './mvc/views/KpiGridView';
import { ContributionGraphView } from './mvc/views/ContributionGraphView';
import { ProjectsView } from './mvc/views/ProjectsView';
import { ProjectDrawerView } from './mvc/views/ProjectDrawerView';
import { ExperienceSkillsView } from './mvc/views/ExperienceSkillsView';
import { AgentChatView } from './mvc/views/AgentChatView';
import { FooterView } from './mvc/views/FooterView';

export default function App() {
  const portfolio = usePortfolioController();
  const agent = useAgentController();

  const handleAskAboutProject = (projectId) => {
    agent.setSelectedScope(projectId);
    const el = document.getElementById('agent');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <HeaderView />
      <main>
        <HeroView />
        <KpiGridView
          showRevenueModal={portfolio.showRevenueModal}
          setShowRevenueModal={portfolio.setShowRevenueModal}
        />
        <ContributionGraphView />
        <ProjectsView
          categories={portfolio.categories}
          categoryCounts={portfolio.categoryCounts}
          selectedCategory={portfolio.selectedCategory}
          setSelectedCategory={portfolio.setSelectedCategory}
          searchQuery={portfolio.searchQuery}
          setSearchQuery={portfolio.setSearchQuery}
          filteredProjects={portfolio.filteredProjects}
          onSelectProject={portfolio.setActiveProject}
          onAskAboutProject={handleAskAboutProject}
        />
        <ExperienceSkillsView />
        <AgentChatView {...agent} />
      </main>
      <FooterView />
      <ProjectDrawerView
        project={portfolio.activeProject}
        onClose={() => portfolio.setActiveProject(null)}
        onAskAboutProject={handleAskAboutProject}
      />
    </div>
  );
}
