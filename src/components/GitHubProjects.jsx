import React, { useState, useEffect } from 'react';
import { Package, Star, GitFork } from 'lucide-react';
import './GitHubProjects.css';

const GitHubProjects = ({ username = 'octocat' }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Assuming the user's github is likely what they want, using a generic or specific username.
    // Try to fetch from github API
    const fetchProjects = async () => {
      try {
        setLoading(true);
        // Replace 'octocat' with the actual username if provided or known
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
        if (!res.ok) throw new Error('Falha ao buscar repositórios');
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [username]);

  if (loading) return <div className="gh-loading">Carregando projetos do GitHub...</div>;
  if (error) return <div className="gh-error">Erro: {error}</div>;

  return (
    <div className="github-projects win95-border-inset">
      <ul className="project-list">
        {projects.map(repo => (
          <li key={repo.id} className="project-item">
            <div className="project-icon"><Package size={24} /></div>
            <div className="project-details">
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="project-name">
                {repo.name}
              </a>
              <div className="project-desc">{repo.description || 'Sem descrição.'}</div>
              <div className="project-stats" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><Star size={14} /> {repo.stargazers_count}</span> | 
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><GitFork size={14} /> {repo.forks_count}</span> | 
                {repo.language}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GitHubProjects;
