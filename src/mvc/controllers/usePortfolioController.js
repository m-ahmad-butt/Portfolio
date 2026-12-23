import { useMemo, useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '../models/projectsModel';

export function usePortfolioController() {
  const [activePage, setActivePage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [showRevenueModal, setShowRevenueModal] = useState(false);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Featured' && project.featured) ||
        project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of PROJECT_CATEGORIES) {
      if (cat === 'All') counts[cat] = PROJECTS.length;
      else if (cat === 'Featured') counts[cat] = PROJECTS.filter((p) => p.featured).length;
      else counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  return {
    activePage,
    setActivePage,
    categories: PROJECT_CATEGORIES,
    categoryCounts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredProjects,
    activeProject,
    setActiveProject,
    showRevenueModal,
    setShowRevenueModal,
  };
}
