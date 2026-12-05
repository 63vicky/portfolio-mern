import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getUserForPortfolio } from '../services/userService';
import { getAllProjects } from '../services/projectService';
import { getAllSkills } from '../services/skillService';
import { getAllTimeline } from '../services/timelineService';

const PortfolioContext = createContext(null);

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
};

export const PortfolioProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [timelines, setTimelines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);

    const results = await Promise.allSettled([
      getUserForPortfolio(),
      getAllProjects(),
      getAllSkills(),
      getAllTimeline(),
    ]);

    const [userRes, projectsRes, skillsRes, timelineRes] = results;

    if (userRes.status === 'fulfilled') {
      setUser(userRes.value || null);
    }
    if (projectsRes.status === 'fulfilled') {
      setProjects(Array.isArray(projectsRes.value) ? projectsRes.value : []);
    }
    if (skillsRes.status === 'fulfilled') {
      setSkills(Array.isArray(skillsRes.value) ? skillsRes.value : []);
    }
    if (timelineRes.status === 'fulfilled') {
      setTimelines(Array.isArray(timelineRes.value) ? timelineRes.value : []);
    }

    const failures = results.filter((r) => r.status === 'rejected');
    if (failures.length === results.length) {
      const firstErr = failures[0].reason;
      setError(
        firstErr?.response?.data?.message ||
          firstErr?.message ||
          'Unable to load portfolio data.'
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const value = {
    user,
    projects,
    skills,
    timelines,
    loading,
    error,
    refetch: fetchAll,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};
