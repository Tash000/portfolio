import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitHubIcon,
  ExternalLinkIcon,
  LockIcon,
  MailIcon,
  CheckIcon,
  StarIcon,
  LightbulbIcon,
} from './icons/Icons';
import { projectsData } from '../constants';
import { SectionHeader } from './ui';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'Robotics', label: 'Robotics' },
  { id: 'AI & Full-Stack', label: 'AI / Full-stack' },
  { id: 'Dev Tools', label: 'Dev tools' },
  { id: 'private', label: 'Private' },
];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [requestModalProject, setRequestModalProject] = useState(null);
  const [requestSent, setRequestSent] = useState(false);

  const visibleProjects = projectsData.filter((project) => project.visible !== false);

  const filteredProjects = visibleProjects.filter((project) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'featured') return project.featured;
    if (selectedCategory === 'private') return project.isPrivate;
    return project.category === selectedCategory;
  });

  const handleRequestAccess = (project) => {
    setRequestModalProject(project);
    setRequestSent(false);
  };

  const confirmRequestEmail = (project) => {
    const subject = encodeURIComponent(`Access Request: ${project.title}`);
    const body = encodeURIComponent(
      `Hi Toushif,\n\nI was reviewing your portfolio and would like to request repository access / a technical discussion for:\n\nProject: ${project.title}\nCategory: ${project.category}\n\nPlease let me know if we can connect.\n\nBest regards,`
    );
    window.location.href = `mailto:toushif.ahammad.m@gmail.com?subject=${subject}&body=${body}`;
    setRequestSent(true);
    setTimeout(() => setRequestModalProject(null), 2200);
  };

  const privateCount = visibleProjects.filter((project) => project.isPrivate).length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Build log"
          title={
            <>
              Selected <em>builds</em>.
            </>
          }
          lede="Public repositories and private hardware prototypes. Private robotics codebases can be opened after a quick request."
          aside={
            <span className="chip">
              {String(visibleProjects.length).padStart(2, '0')} systems //{' '}
              {String(privateCount).padStart(2, '0')} private
            </span>
          }
        />

        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter ${selectedCategory === cat.id ? 'filter--active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={selectedCategory === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="projects__grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                className="panel panel--hover project-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <div className="project-card__media">
                  <img
                    src={project.image}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="project-card__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`project-card__state ${
                      project.isPrivate ? '' : 'project-card__state--public'
                    }`}
                  >
                    <i />
                    {project.isPrivate ? 'Private repo' : 'Public code'}
                  </span>
                  <span className="project-card__category">{project.category}</span>
                  {project.featured && (
                    <span className="project-card__featured">
                      <StarIcon size="0.8em" /> Featured
                    </span>
                  )}
                </div>

                <div className="project-card__body">
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>

                  {project.highlights && (
                    <div className="project-card__highlight">
                      <LightbulbIcon size="0.95em" />
                      <span>{project.highlights}</span>
                    </div>
                  )}

                  <div className="project-card__tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__footer">
                    {project.isPrivate ? (
                      <button
                        type="button"
                        className="btn btn--ghost btn--sm"
                        onClick={() => handleRequestAccess(project)}
                      >
                        <LockIcon size="0.9rem" /> Request access
                      </button>
                    ) : (
                      <>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--solid btn--sm"
                        >
                          <GitHubIcon size="0.9rem" /> Source
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--ghost btn--sm btn--icon"
                            aria-label={`Open live demo of ${project.title}`}
                          >
                            <ExternalLinkIcon size="0.9rem" />
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {requestModalProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRequestModalProject(null)}
          >
            <motion.div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="access-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal__icon">
                <LockIcon size="1.2rem" />
              </div>
              <h3 id="access-title">Request code access</h3>
              <p>
                You are requesting access to{' '}
                <strong>{requestModalProject.title}</strong>. This codebase is private
                while the hardware integration or research is still in progress.
              </p>

              {requestSent ? (
                <div className="modal__success">
                  <CheckIcon size="1rem" /> Email draft opened — review and send.
                </div>
              ) : (
                <>
                  <div className="modal__actions">
                    <button
                      type="button"
                      className="btn btn--solid"
                      onClick={() => confirmRequestEmail(requestModalProject)}
                    >
                      <MailIcon size="0.95rem" /> Draft access request
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => setRequestModalProject(null)}
                    >
                      Cancel
                    </button>
                  </div>
                  <p className="modal__note">
                    OPENS YOUR EMAIL CLIENT // NO DATA IS STORED
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
