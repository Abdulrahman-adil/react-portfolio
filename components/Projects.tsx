import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
  Youtube,
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { InteractiveTiltCard } from './MotionPrimitives';
import {
  Lang,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  UI_COPY,
} from '../data/portfolioData';

interface ProjectsProps {
  lang: Lang;
}

const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const { projects: copy } = UI_COPY;

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  const countByCategory = (cat: ProjectCategory) =>
    cat === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((item) => item.category === cat).length;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <AnimatedSection id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">{copy.kicker[lang]}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
            <p className="section-subtitle">{copy.subtitle[lang]}</p>
          </div>

          <div className="projects-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Project categories">
              {copy.filters.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    id={`filter-${filter.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`filter-tab ${isActive ? 'is-active' : ''}`}
                  >
                    <span>{filter.label[lang]}</span>
                    <span className="filter-count">{countByCategory(filter.id)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <InteractiveTiltCard
                key={`${activeCategory}-${project.id}`}
                className="project-card project-card-enter"
                maxTilt={4}
                style={{ '--stagger': `${idx * 65}ms` } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="project-media-btn"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${copy.viewDetails[lang]}: ${project.title[lang]}`}
                >
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    className="project-img"
                  />
                  <div className="project-meta-overlay">
                    <span className="project-cat-badge">
                      {project.categoryLabel[lang]}
                    </span>
                    <span className="project-year-badge">{project.year}</span>
                  </div>
                </button>

                <div className="project-body">
                  <div className="project-title-row">
                    <button
                      type="button"
                      className="project-title"
                      onClick={() => setSelectedProject(project)}
                    >
                      {project.title[lang]}
                    </button>

                    <div className="project-links">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-link"
                          aria-label={`GitHub repository for ${project.title.en}`}
                          title={copy.modal.sourceCode[lang]}
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.youtubeUrl && (
                        <a
                          href={project.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-link"
                          aria-label={`YouTube video for ${project.title.en}`}
                          title={copy.modal.watchCourse[lang]}
                        >
                          <Youtube size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-link"
                          aria-label={`Live site for ${project.title.en}`}
                          title={copy.modal.liveDemo[lang]}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="project-summary">{project.summary[lang]}</p>

                  <div className="project-footer">
                    <div className="tag-row" style={{ marginTop: 0, paddingTop: 0 }}>
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      id={`open-project-${project.id}`}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="details-trigger"
                    >
                      <span>{copy.viewDetails[lang]}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Interactive Project Case-Study Modal */}
      {selectedProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel">
            <button
              id="close-project-modal"
              type="button"
              onClick={() => setSelectedProject(null)}
              className="modal-close"
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title[lang]}
              className="modal-hero-img"
            />

            <div className="modal-content">
              <div>
                <div className="modal-meta">
                  <span>{selectedProject.categoryLabel[lang]}</span>
                  <span>·</span>
                  <span>{selectedProject.year}</span>
                  <span>·</span>
                  <span>{selectedProject.role[lang]}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="modal-title"
                  style={{ marginTop: '0.4rem' }}
                >
                  {selectedProject.title[lang]}
                </h3>
                <p className="project-summary" style={{ marginTop: '0.6rem' }}>
                  {selectedProject.summary[lang]}
                </p>
              </div>

              <div className="modal-grid">
                <div className="modal-block">
                  <div className="modal-block-label">{copy.modal.challenge[lang]}</div>
                  <p>{selectedProject.challenge[lang]}</p>
                </div>
                <div className="modal-block">
                  <div className="modal-block-label">{copy.modal.solution[lang]}</div>
                  <p>{selectedProject.solution[lang]}</p>
                </div>
              </div>

              <div>
                <div className="modal-block-label" style={{ marginBottom: '0.7rem' }}>
                  {copy.modal.highlights[lang]}
                </div>
                <ul className="modal-highlights">
                  {selectedProject.highlights[lang].map((point, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tag-row" style={{ marginTop: 0 }}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} />
                    <span>{copy.modal.liveDemo[lang]}</span>
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Github size={16} />
                    <span>{copy.modal.sourceCode[lang]}</span>
                  </a>
                )}
                {selectedProject.youtubeUrl && (
                  <a
                    href={selectedProject.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Youtube size={16} />
                    <span>{copy.modal.watchCourse[lang]}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
