import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GitHubIcon,
  ExternalLinkIcon,
  LockIcon,
  MailIcon,
  CheckIcon,
  StarIcon,
  LightbulbIcon,
  CloseIcon,
} from './icons/Icons';
import { projectsData } from '../constants';
import { SectionHeader } from './FlowUI';

const CATEGORIES = [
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

  const privateCount = visibleProjects.filter((project) => project.isPrivate).length;

  useEffect(() => {
    if (!requestModalProject) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setRequestModalProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [requestModalProject]);

  const openRequest = (project) => {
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
    setTimeout(() => setRequestModalProject(null), 2400);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Builds"
          title={
            <>
              Selected <em>systems</em>.
            </>
          }
          lede="Public repositories and private hardware prototypes. Private robotics codebases can be unlocked with a quick request."
          aside={
            <span className="chip">
              {String(visibleProjects.length).padStart(2, '0')} builds //{' '}
              {String(privateCount).padStart(2, '0')} private
            </span>
          }
        />

        <div className="filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter ${
                selectedCategory === category.id ? 'filter--active' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWide =
                project.id === 'humanoid-assistant' &&
                (selectedCategory === 'all' || selectedCategory === 'featured');

              return (
                <motion.article
                  layout
                  key={project.id}
                  className={`project glass glass--hover ${isWide ? 'project--wide' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, delay: index * 0.035 }}
                >
                  <div className="project__media">
                    <img
                      src={project.image}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="project__veil" aria-hidden="true" />
                    <span className="project__index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`project__state ${
                        project.isPrivate ? '' : 'project__state--public'
                      }`}
                    >
                      <i />
                      {project.isPrivate ? 'Private' : 'Public'}
                    </span>
                    <span className="project__cat">{project.category}</span>
                    {project.featured && (
                      <span className="project__featured">
                        <StarIcon size="0.75em" /> Featured
                      </span>
                    )}
                  </div>

                  <div className="project__body">
                    <h3 className="project__title">{project.title}</h3>
                    <p className="project__desc">{project.description}</p>

                    {project.highlights && (
                      <p className="project__highlight">
                        <LightbulbIcon size="0.95em" />
                        <span>{project.highlights}</span>
                      </p>
                    )}

                    <div className="project__tags">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project__foot">
                      {project.isPrivate ? (
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => openRequest(project)}
                        >
                          <LockIcon size="0.85rem" /> Request access
                        </button>
                      ) : (
                        <>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--primary btn--sm"
                          >
                            <GitHubIcon size="0.85rem" /> Source
                          </a>
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn--ghost btn--sm btn--icon"
                              aria-label={`Open live demo of ${project.title}`}
                            >
                              <ExternalLinkIcon size="0.85rem" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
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
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal__close"
                onClick={() => setRequestModalProject(null)}
                aria-label="Close dialog"
              >
                <CloseIcon size="0.95rem" />
              </button>

              <div className="modal__icon">
                <LockIcon size="1.15rem" />
              </div>
              <h3 id="access-title">Unlock this build?</h3>
              <p>
                You are requesting access to{' '}
                <strong>{requestModalProject.title}</strong>. The codebase stays
                private while hardware integration or research is in progress.
              </p>

              {requestSent ? (
                <div className="modal__success">
                  <CheckIcon size="1rem" /> Draft opened — review and send.
                </div>
              ) : (
                <>
                  <div className="modal__actions">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => confirmRequestEmail(requestModalProject)}
                    >
                      <MailIcon size="0.9rem" /> Draft access request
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
                    OPENS YOUR EMAIL CLIENT // NOTHING IS STORED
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
