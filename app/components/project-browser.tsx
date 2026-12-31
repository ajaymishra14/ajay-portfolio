"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { projects } from "../data/projects";

const filters = [
  "All",
  "AI",
  "Web",
  "Engineering",
  "Research",
  "Games",
  "Startups",
];

function matchesFilter(category: string, filter: string) {
  if (filter === "All") return true;
  if (filter === "AI") return /AI|Artificial Intelligence/i.test(category);
  if (filter === "Web") return /Web|Communication|Social/i.test(category);
  if (filter === "Engineering") return /Programming Languages|Web & Communication/i.test(category);
  if (filter === "Research") return /Research|Real-world Systems/i.test(category);
  if (filter === "Games") return /Game/i.test(category);
  if (filter === "Startups") return /Startup|Marketplace|AI Product/i.test(category);
  return true;
}

export default function ProjectBrowser() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch = matchesFilter(project.category, activeFilter);
      const searchMatch =
        !normalized ||
        [project.title, project.summary, project.category, project.status, ...project.stack]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [activeFilter, query]);

  return (
    <div className="project-browser">
      <div className="project-tools">
        <div className="filter-list" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              className={activeFilter === filter ? "filter-chip active" : "filter-chip"}
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="project-search">
          <span className="sr-only">Search projects</span>
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or technologies"
          />
        </label>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.slug}>
            <Link className="project-card-main" href={"/projects/" + project.slug} aria-label={"Explore " + project.title}>
              <div className="project-card-top">
                <span className="project-index">{project.number} / 12</span>
                <span className="project-status">{project.status}</span>
              </div>
              <div className="project-art" aria-hidden="true">
                <span className="project-art-mark">{project.number}</span>
                <span className="project-art-line" />
                <span className="project-art-category">{project.category}</span>
              </div>
              <div className="project-card-copy">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-card-bottom">
                <span>Explore project</span>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
            <div className="project-card-links">
              {project.links.map((link) => (
                <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
                  {link.kind === "github" ? "GitHub ↗" : link.kind === "live" ? "Live ↗" : "Docs ↗"}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      {visibleProjects.length === 0 && (
        <div className="empty-projects">
          <p>No projects match that search.</p>
          <button type="button" onClick={() => { setActiveFilter("All"); setQuery(""); }}>Clear filters</button>
        </div>
      )}
      <p className="project-count">Showing {visibleProjects.length} of {projects.length} projects</p>
    </div>
  );
}
