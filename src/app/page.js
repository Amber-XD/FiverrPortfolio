'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import styles from './page.module.css';
import { CONTENT, PROFILE_LINKS } from './portfolioData';

function ProjectPreview({ type }) {
    if (type === 'schedule') {
        const rows = [
            { time: '08:30', subject: 'Algorithms & Data Structures', tag: 'LAB' },
            { time: '10:15', subject: 'Web Architecture & APIs', tag: 'LEC' },
            { time: '12:00', subject: 'Homework Tracker Sync', tag: 'DONE' },
        ];

        return (
            <div className={styles.projectPreview}>
                <div className={styles.previewBrowser}>
                    <span />
                    <span />
                    <span />
                    <small className={styles.previewUrl}>grupa-4s-schedule.vercel.app</small>
                </div>
                <div className={styles.scheduleBody}>
                    <div className={styles.scheduleHeader}>
                        <strong>GRUPA 4S // TIMETABLE</strong>
                        <span>LibSQL + Node</span>
                    </div>
                    <div className={styles.scheduleList}>
                        {rows.map((row) => (
                            <div key={row.time} className={styles.scheduleRow}>
                                <span className={styles.scheduleTime}>{row.time}</span>
                                <span className={styles.scheduleSubject}>{row.subject}</span>
                                <span className={styles.scheduleTag}>{row.tag}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'storefront') {
        return (
            <div className={styles.projectPreview}>
                <div className={styles.previewBrowser}>
                    <span />
                    <span />
                    <span />
                    <small className={styles.previewUrl}>monkey-shop / frontend</small>
                </div>
                <div className={styles.storefrontBody}>
                    <div className={styles.storefrontTop}>
                        <strong>MONKEY-SHOP</strong>
                        <span>CART (02)</span>
                    </div>
                    <div className={styles.storefrontGrid}>
                        <div className={styles.storefrontCard}>
                            <div className={styles.storefrontThumb} />
                            <span>NEW DROP</span>
                        </div>
                        <div className={styles.storefrontCard}>
                            <div className={styles.storefrontThumbAccent} />
                            <span>FEATURED</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'browser') {
        return (
            <div className={styles.projectPreview}>
                <div className={styles.previewBrowser}>
                    <span />
                    <span />
                    <span />
                    <small className={styles.previewUrl}>furniro-store.app</small>
                </div>
                <div className={styles.previewContent}>
                    <div className={styles.previewTitle}>FURNIRO</div>
                    <div className={styles.previewSubtitle}>Modern Furniture Storefront</div>
                    <div className={styles.previewBlocks}>
                        <i />
                        <i />
                        <i />
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'terminal') {
        return (
            <div className={styles.projectPreview}>
                <div className={styles.previewBrowser}>
                    <span />
                    <span />
                    <span />
                    <small className={styles.previewUrl}>GET /api/people/1</small>
                </div>
                <div className={styles.terminalBody}>
                    <div className={styles.terminalLine}>
                        <span className={styles.terminalMethod}>200 OK</span>
                        <span>swapi.dev/api/people/1/</span>
                    </div>
                    <pre className={styles.terminalCode}>
                        {`{
  "name": "Luke Skywalker",
  "homeworld": "Tatooine",
  "starships": 2
}`}
                    </pre>
                </div>
            </div>
        );
    }

    const tiles = [
        '2', '', '4', '8',
        '', '16', '32', '',
        '4', '64', '128', '16',
        '2', '8', '256', '2048',
    ];

    return (
        <div className={styles.projectPreview}>
            <div className={styles.grid2048Wrap}>
                <div className={styles.grid2048}>
                    {tiles.map((val, idx) => (
                        <div
                            key={idx}
                            className={`${styles.tile} ${val === '2048' ? styles.tileAccent : ''} ${!val ? styles.tileEmpty : ''}`}
                        >
                            {val}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Page() {
    const heroRef = useRef(null);
    const [lang, setLang] = useState('en');
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const t = CONTENT[lang];

    useEffect(() => {
        if (!heroRef.current) return;

        animate(heroRef.current.querySelectorAll('[data-animate]'), {
            translateY: [24, 0],
            opacity: [0, 1],
            duration: 800,
            delay: stagger(90),
            ease: 'outExpo',
        });
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProject(null);
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    useEffect(() => {
        document.body.style.overflow = selectedProject ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedProject]);

    const scrollTo = (id) => {
        setMobileMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
        });
    };

    const filteredProjects =
        activeFilter === 'all'
            ? t.projects.items
            : t.projects.items.filter((item) => item.category === activeFilter);

    return (
        <div className={styles.page}>
            <nav className={styles.nav}>
                <button
                    className={styles.logo}
                    onClick={() => scrollTo('home')}
                    aria-label="Scroll to top"
                >
                    M<span>.</span>
                </button>

                <div className={styles.navLinks}>
                    <button onClick={() => scrollTo('about')}>{t.nav.about}</button>
                    <button onClick={() => scrollTo('services')}>{t.nav.services}</button>
                    <button onClick={() => scrollTo('skills')}>{t.nav.skills}</button>
                    <button onClick={() => scrollTo('projects')}>{t.nav.projects}</button>
                    <button onClick={() => scrollTo('contact')}>{t.nav.contact}</button>
                </div>

                <div className={styles.navRight}>
                    <div className={styles.langSwitch} role="group" aria-label="Language switcher">
                        <button
                            className={lang === 'en' ? styles.langActive : ''}
                            onClick={() => setLang('en')}
                        >
                            EN
                        </button>
                        <button
                            className={lang === 'uk' ? styles.langActive : ''}
                            onClick={() => setLang('uk')}
                        >
                            UA
                        </button>
                    </div>

                    <span className={styles.navStatus}>
                        <span className={styles.statusDot} />
                        {t.nav.status}
                    </span>

                    <button
                        className={styles.menuButton}
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        <span className={mobileMenuOpen ? styles.menuLineTopOpen : ''} />
                        <span className={mobileMenuOpen ? styles.menuLineBottomOpen : ''} />
                    </button>
                </div>
            </nav>

            {mobileMenuOpen && (
                <div className={styles.mobileMenu}>
                    <button onClick={() => scrollTo('about')}>{t.nav.about}</button>
                    <button onClick={() => scrollTo('services')}>{t.nav.services}</button>
                    <button onClick={() => scrollTo('skills')}>{t.nav.skills}</button>
                    <button onClick={() => scrollTo('projects')}>{t.nav.projects}</button>
                    <button onClick={() => scrollTo('contact')}>{t.nav.contact}</button>
                </div>
            )}

            <main>
                {/* HERO */}
                <section id="home" ref={heroRef} className={styles.hero}>
                    <div className={styles.heroContent}>
                        <p data-animate className={styles.eyebrow}>
                            {t.hero.eyebrow}
                        </p>

                        <h1 data-animate>
                            {t.hero.name}
                            <span>.</span>
                        </h1>

                        <p data-animate className={styles.heroDescription}>
                            {t.hero.description}
                        </p>

                        <div data-animate className={styles.heroActions}>
                            <button
                                className={styles.primaryButton}
                                onClick={() => scrollTo('projects')}
                            >
                                {t.hero.primaryCta}
                                <span>↗</span>
                            </button>

                            <a
                                href={PROFILE_LINKS.fiverr}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.secondaryButton}
                            >
                                {t.hero.secondaryCta}
                            </a>
                        </div>
                    </div>

                    <div data-animate className={styles.heroSide}>
                        <div className={styles.heroNumber}>01</div>
                        <div className={styles.heroLine} />
                        <p>
                            {t.hero.locationTop}
                            <br />
                            {t.hero.locationBottom}
                        </p>
                    </div>
                </section>

                {/* ABOUT */}
                <section id="about" className={styles.section}>
                    <div className={styles.sectionLabel}>
                        <span>01</span>
                        {t.about.label}
                    </div>

                    <div className={styles.aboutGrid}>
                        <div>
                            <h2>
                                {t.about.headingTop}
                                <br />
                                <span>{t.about.headingAccent}</span>
                            </h2>

                            <div className={styles.statsRow}>
                                {t.about.stats.map((stat) => (
                                    <div key={stat.label} className={styles.statItem}>
                                        <strong>{stat.value}</strong>
                                        <span>{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.aboutText}>
                            {t.about.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SERVICES */}
                <section id="services" className={styles.section}>
                    <div className={styles.sectionLabel}>
                        <span>02</span>
                        {t.services.label}
                    </div>

                    <div className={styles.servicesGrid}>
                        {t.services.items.map((service) => (
                            <div key={service.num} className={styles.serviceCard}>
                                <span className={styles.serviceNum}>{service.num}</span>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <ul className={styles.deliverables}>
                                    {service.deliverables.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* SKILLS */}
                <section id="skills" className={styles.section}>
                    <div className={styles.sectionLabel}>
                        <span>03</span>
                        {t.skills.label}
                    </div>

                    <div className={styles.skillsGrid}>
                        {t.skills.items.map((skill) => (
                            <div key={skill.title} className={styles.skillCard}>
                                <div className={styles.skillIcon}>{skill.icon}</div>

                                <div>
                                    <h3>{skill.title}</h3>
                                    <p>{skill.description}</p>
                                </div>

                                <span className={styles.skillArrow}>↗</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* PROJECTS */}
                <section id="projects" className={styles.section}>
                    <div className={styles.projectsHeader}>
                        <div className={styles.sectionLabel}>
                            <span>04</span>
                            {t.projects.label}
                        </div>

                        <div className={styles.filterGroup} role="tablist" aria-label="Project categories">
                            {t.projects.filters.map((filter) => (
                                <button
                                    key={filter.id}
                                    role="tab"
                                    aria-selected={activeFilter === filter.id}
                                    className={`${styles.filterButton} ${
                                        activeFilter === filter.id ? styles.filterActive : ''
                                    }`}
                                    onClick={() => setActiveFilter(filter.id)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.projects}>
                        {filteredProjects.map((project) => (
                            <article key={project.id} className={styles.project}>
                                <div
                                    className={styles.projectPreviewTrigger}
                                    onClick={() => setSelectedProject(project)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            setSelectedProject(project);
                                        }
                                    }}
                                >
                                    <ProjectPreview type={project.previewType} />
                                </div>

                                <div className={styles.projectInfo}>
                                    <div>
                                        <div className={styles.projectMetaRow}>
                                            <p className={styles.projectType}>{project.type}</p>
                                            <span className={styles.projectStatus}>{project.status}</span>
                                        </div>

                                        <h3>{project.title}</h3>
                                        <p>{project.shortDescription}</p>

                                        <div className={styles.techTags}>
                                            {project.stack.map((tech) => (
                                                <span key={tech} className={styles.techTag}>
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className={styles.projectActions}>
                                        <button
                                            className={styles.projectLink}
                                            onClick={() => setSelectedProject(project)}
                                        >
                                            {t.projects.viewDetails} ↗
                                        </button>

                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={styles.projectLiveLink}
                                            >
                                                {t.projects.viewLive} ↗
                                            </a>
                                        )}

                                        {project.repoUrl && (
                                            <a
                                                href={project.repoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={styles.projectLiveLink}
                                            >
                                                {t.projects.viewRepo} ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* PROCESS */}
                <section className={styles.section}>
                    <div className={styles.sectionLabel}>
                        <span>05</span>
                        {t.process.label}
                    </div>

                    <div className={styles.processGrid}>
                        {t.process.steps.map((step) => (
                            <div key={step.num} className={styles.processStep}>
                                <span className={styles.processNum}>{step.num}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className={styles.contact}>
                    <p className={styles.eyebrow}>{t.contact.eyebrow}</p>

                    <h2>
                        {t.contact.headingTop}
                        <br />
                        <span>{t.contact.headingAccent}</span>
                    </h2>

                    <p className={styles.contactSubtitle}>{t.contact.subtitle}</p>

                    <div className={styles.contactActions}>
                        <a
                            href={PROFILE_LINKS.fiverr}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.primaryButton}
                        >
                            {t.contact.fiverrButton}
                            <span>↗</span>
                        </a>

                        <a
                            href={PROFILE_LINKS.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.secondaryButton}
                        >
                            {t.contact.githubButton} ↗
                        </a>
                    </div>

                    <div className={styles.contactFooter}>
                        <span>{t.contact.footerLeft}</span>
                        <span>{t.contact.footerRight}</span>
                    </div>
                </section>
            </main>

            <footer className={styles.footer}>
                <span>{t.footer.copyright}</span>
                <span>{t.footer.builtWith}</span>
            </footer>

            {/* PROJECT DETAIL MODAL */}
            {selectedProject && (
                <div
                    className={styles.modalBackdrop}
                    onClick={() => setSelectedProject(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-project-title"
                >
                    <div
                        className={styles.modalCard}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <div>
                                <p className={styles.projectType}>
                                    {selectedProject.type} • {selectedProject.status}
                                </p>
                                <h3 id="modal-project-title">{selectedProject.title}</h3>
                            </div>

                            <button
                                className={styles.modalClose}
                                onClick={() => setSelectedProject(null)}
                                aria-label={t.projects.closeModal}
                            >
                                ✕
                            </button>
                        </div>

                        <p className={styles.modalDescription}>{selectedProject.fullDescription}</p>

                        <div className={styles.modalSection}>
                            <h4>{t.projects.featuresTitle}</h4>
                            <ul className={styles.modalList}>
                                {selectedProject.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.modalSection}>
                            <h4>{t.projects.stackTitle}</h4>
                            <div className={styles.techTags}>
                                {selectedProject.stack.map((tech) => (
                                    <span key={tech} className={styles.techTag}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.modalFooter}>
                            {selectedProject.liveUrl && (
                                <a
                                    href={selectedProject.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.primaryButton}
                                >
                                    {selectedProject.ctaLabel}
                                    <span>↗</span>
                                </a>
                            )}

                            {selectedProject.repoUrl && (
                                <a
                                    href={selectedProject.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.secondaryButton}
                                >
                                    {t.projects.viewRepo} ↗
                                </a>
                            )}

                            <button
                                className={styles.secondaryButton}
                                onClick={() => setSelectedProject(null)}
                            >
                                {t.projects.closeModal}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
