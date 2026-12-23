import { usePortfolioController } from './mvc/controllers/usePortfolioController';
import { useAgentController } from './mvc/controllers/useAgentController';
import { SidebarView } from './mvc/views/SidebarView';
import { HomePageView } from './mvc/views/HomePageView';
import { KpiGridView } from './mvc/views/KpiGridView';
import { ContributionGraphView } from './mvc/views/ContributionGraphView';
import { ProjectsView } from './mvc/views/ProjectsView';
import { ProjectDrawerView } from './mvc/views/ProjectDrawerView';
import { ExperienceSkillsView } from './mvc/views/ExperienceSkillsView';
import { AgentChatView } from './mvc/views/AgentChatView';

export default function App() {
  const portfolio = usePortfolioController();
  const agent = useAgentController();

  const handleAskAboutProject = (projectId) => {
    agent.setSelectedScope(projectId);
    portfolio.setActivePage('agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeSearch = (query) => {
    portfolio.setSearchQuery(query);
    portfolio.setSelectedCategory('All');
    portfolio.setActivePage('projects');
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50/40 text-zinc-950 lg:flex-row">
      <SidebarView
        activePage={portfolio.activePage}
        setActivePage={portfolio.setActivePage}
      />

      <main className="min-w-0 flex-1">
        {portfolio.activePage === 'home' && (
          <HomePageView
            onNavigate={portfolio.setActivePage}
            onSearchProjects={handleHomeSearch}
          />
        )}

        {portfolio.activePage === 'kpis' && (
          <>
            <KpiGridView
              showRevenueModal={portfolio.showRevenueModal}
              setShowRevenueModal={portfolio.setShowRevenueModal}
            />
            <ContributionGraphView />
          </>
        )}

        {portfolio.activePage === 'projects' && (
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
        )}

        {portfolio.activePage === 'experience' && <ExperienceSkillsView />}

        {portfolio.activePage === 'agent' && <AgentChatView {...agent} />}
      </main>

      <ProjectDrawerView
        project={portfolio.activeProject}
        onClose={() => portfolio.setActiveProject(null)}
        onAskAboutProject={handleAskAboutProject}
      />
    </div>
  );
}
