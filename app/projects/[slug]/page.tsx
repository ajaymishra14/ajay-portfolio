import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found | Ajay Mishra" };
  return {
    title: project.title + " — Project | Ajay Mishra",
    description: project.summary,
    openGraph: { title: project.title + " — Ajay Mishra", description: project.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const previous = projects[(currentIndex - 1 + projects.length) % projects.length];
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="detail-page">
      <header className="site-header">
        <nav className="nav shell" aria-label="Project navigation">
          <Link className="brand" href="/">AM<span>®</span></Link>
          <div className="nav-links"><Link href="/#work">Selected work</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link></div>
          <Link className="nav-cta" href="/#all-projects">All projects <span>↗</span></Link>
        </nav>
      </header>

      <section className="detail-hero shell">
        <Link className="back-link" href="/#all-projects">← Back to all projects</Link>
        <div className="detail-kicker"><span>{project.number} / PROJECT</span><span>{project.category}</span><span>{project.status}</span></div>
        <h1>{project.title}<span>.</span></h1>
        <p className="detail-summary">{project.summary}</p>
        <div className="detail-actions">
          {project.links.map((link) => (
            <a className="button button-dark" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
          ))}
          {project.links.length === 0 && <span className="link-pending">Public demo / repository link not listed yet.</span>}
        </div>
        <div className="detail-art" aria-hidden="true"><span>{project.number}</span><i /><b>{project.category.toUpperCase()}</b></div>
      </section>

      <section className="detail-content shell">
        <div className="detail-overview">
          <p className="eyebrow">OVERVIEW</p>
          <div><h2>What it is</h2><p>{project.description}</p></div>
        </div>
        <div className="detail-columns">
          <section className="detail-block">
            <p className="eyebrow">TECHNOLOGY</p>
            <h2>Tools & stack</h2>
            <div className="detail-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
          <section className="detail-block">
            <p className="eyebrow">PROJECT NOTES</p>
            <h2>Areas of work</h2>
            <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>
        <div className="detail-note">
          <span className="eyebrow">TRANSPARENCY NOTE</span>
          <p>This page describes the project scope and current direction. Its status is shown above; only the external destinations listed on this page are linked.</p>
        </div>
        <div className="project-pagination">
          <Link href={"/projects/" + previous.slug}><span>← Previous</span><strong>{previous.title}</strong></Link>
          <Link href={"/projects/" + next.slug}><span>Next project →</span><strong>{next.title}</strong></Link>
        </div>
      </section>
      <footer className="footer shell">
        <Link className="footer-brand" href="/">AM<span>®</span></Link>
        <span>© {new Date().getFullYear()} Ajay Mishra</span>
        <Link href="/#all-projects">All projects ↑</Link>
      </footer>
    </main>
  );
}
