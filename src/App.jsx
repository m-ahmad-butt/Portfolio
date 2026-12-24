import { usePortfolioController } from './mvc/controllers/usePortfolioController';
import { useAgentController } from './mvc/controllers/useAgentController';
import { EditorialHeaderView } from './mvc/views/EditorialHeaderView';
import { HomePageView } from './mvc/views/HomePageView';
import { KpiGridView } from './mvc/views/KpiGridView';
import { ContributionGraphView } from './mvc/views/ContributionGraphView';
import { DemosGalleryView } from './mvc/views/DemosGalleryView';
import { ProjectsView } from './mvc/views/ProjectsView';
import { ProjectDrawerView } from './mvc/views/ProjectDrawerView';
import { ExperienceSkillsView } from './mvc/views/ExperienceSkillsView';
import { TaOrgView } from './mvc/views/TaOrgView';
import { AgentChatView } from './mvc/views/AgentChatView';

export default function App() {
  const portfolio = usePortfolioController();
  const agent = useAgentController();

  const handleAskAboutProject = (projectId) => {
    agent.setSelectedScope(projectId);
    portfolio.setActivePage('agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-zinc-950">
      {portfolio.activePage !== 'home' && portfolio.activePage !== 'agent' && (
        <EditorialHeaderView
          activePage={portfolio.activePage}
          onNavigate={portfolio.setActivePage}
        />
      )}

      <main className="min-w-0 flex-1">
        {portfolio.activePage === 'home' && (
          <HomePageView onNavigate={portfolio.setActivePage} />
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

        {portfolio.activePage === 'demos' && (
          <DemosGalleryView onSelectProject={portfolio.setActiveProject} />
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

        {portfolio.activePage === 'ta-org' && (
          <TaOrgView onSelectProject={portfolio.setActiveProject} />
        )}

        {portfolio.activePage === 'experience' && <ExperienceSkillsView />}

        {portfolio.activePage === 'agent' && (
          <AgentChatView {...agent} onBackHome={() => portfolio.setActivePage('home')} />
        )}
      </main>

      <ProjectDrawerView
        project={portfolio.activeProject}
        onClose={() => portfolio.setActiveProject(null)}
        onAskAboutProject={handleAskAboutProject}
      />
    </div>
  );
}
