"use client";
import { useState } from "react";
import Image from "next/image";
import { projects } from "@/lib/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const project = projects.find(p => p.id === selectedProject);

  return (
    <>
      <section id="work" className={styles.projectsSection}>
        <div className={styles.projectsHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span> Selected Work
          </h2>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map(project => (
            <div key={project.id} className={styles.projectCard} onClick={() => setSelectedProject(project.id)}>
              <div className={styles.projectThumbnail}>
                <span className={styles.projectMedia}>
                  {project.video ? (
                    <video
                      src={project.video}
                      className={styles.projectVideo}
                      playsInline={true}
                      autoPlay={true}
                      loop={true}
                      muted={true}
                      controls={false}
                    />
                  ) : (
                    <Image
                      src={project.thumbnail}
                      alt="Project Thumbnail"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={styles.projectImage}
                    />
                  )}
                </span>
                <div className={styles.projectOverlay}>
                  <span>View Details</span>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectTags}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.projectTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className={styles.modal} onClick={() => setSelectedProject(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setSelectedProject(null)}>
              ✕
            </button>
            <div className={styles.modalHeader}>
              <div className={styles.modalImage}>
                {project?.video ? (
                  <video
                    src={project.video}
                    className={styles.projectVideo}
                    playsInline={true}
                    autoPlay={true}
                    loop={true}
                    muted={true}
                    controls={false}
                  />
                ) : (
                  <Image
                    src={project?.thumbnail ?? ""}
                    alt="Project Thumbnail"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className={styles.projectImage}
                  />
                )}
              </div>
              <div>
                <h2 className={styles.modalTitle}>{project?.title}</h2>
                <p className={styles.modalRole}>{project?.role}</p>
              </div>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.modalSection}>
                <h3>Overview</h3>
                <p>{project?.description}</p>
              </div>
              <div className={styles.modalSection}>
                <h3>Challenge & Solution</h3>
                <p>{project?.challenge}</p>
              </div>
              <div className={styles.modalSection}>
                <h3>Tech Stack</h3>
                <div className={styles.projectTags}>
                  {project?.tags.map((tag, i) => (
                    <span key={i} className={styles.projectTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {project?.isPrivate && <p className={styles.ndaNote}>* Source code not available due to private repo</p>}
              <div className={styles.modalLinks}>
                {project?.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.modalLink}>
                    Visit Site →
                  </a>
                )}
                {project?.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.modalLink}>
                    View Code →
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
