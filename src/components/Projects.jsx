import { useEffect, useMemo, useRef, useState } from 'react'
import './Projects.css'

const PROJECTS = [
    {
        id: 'neyora',
        number: '01',
        title: 'Neyora',
        subtitle: 'English ↔ Nepali text and speech translation',
        category: 'AI Translation / Speech',
        filterGroup: 'NLP & Analytics',
        year: '2026',
        status: 'Local Demo',
        featured: true,
        description:
            'Type or record a message in English or Nepali, translate it, and listen to the result. Neyora runs speech recognition and translation locally on a CPU.',
        highlights: [
            'Translates in both directions with IndicTrans2',
            'Transcribes recordings with faster-whisper and reads Nepali aloud with Piper',
            'Saves translation history in SQLite without storing audio',
        ],
        tags: ['IndicTrans2', 'faster-whisper', 'FastAPI', 'Next.js'],
        liveUrl: null,
        githubUrl: 'https://github.com/Maheshkarkii/Neyora',
        displayUrl: 'github.com/Maheshkarkii/Neyora',
        image: '/projects/neyora.svg',
        imageWidth: 960, imageHeight: 540,
    },
    {
        id: 'ai-pulse',
        number: '02',
        title: 'AI Pulse Newsroom',
        subtitle: 'AI news research and editorial review for X',
        category: 'Generative AI / Automation',
        filterGroup: 'GenAI & RAG',
        year: '2026',
        status: 'Local Demo',
        featured: true,
        description:
            'I built a Python newsroom that researches AI news, compares sources and drafts up to three posts a day for X. A local SQLite dashboard tracks approvals and sends edited drafts back for review.',
        highlights: [
            'Uses separate Codex sessions for research and editing',
            'Links each draft to its sources for review before posting',
            'Tests the publishing workflow with simulated X responses',
        ],
        tags: ['Python', 'Codex CLI', 'SQLite', 'OAuth 2.0'],
        video: '/projects/ai-pulse.mp4',
        displayUrl: 'AI Pulse · 16-second walkthrough',
        image: '/projects/ai-pulse.png',
        imageWidth: 1440, imageHeight: 960,
    },
    {
        id: 'intelliml',
        number: '03',
        title: 'IntelliML',
        subtitle: 'End-to-End Automated Machine Learning Platform',
        category: 'AutoML / AI',
        filterGroup: 'ML & AutoML',
        year: '2026',
        status: 'Featured',
        featured: true,
        description:
            'A team capstone building an end-to-end automated data science platform with a FastAPI backend and Node.js frontend that streamlines data preprocessing, feature engineering, model selection, training, and evaluation. I co-authored the accompanying research paper, published in IJIRTM (April 2026), with Anil Paneru, Rahul Mishra, and Ritika.',
        highlights: [
            'Automated preprocessing, feature engineering, and cross-model benchmarking pipeline',
            'Decoupled FastAPI ML engine paired with an interactive Node.js web interface',
            'Human-in-the-loop workflow controls for inspecting metrics and guiding model selection',
        ],
        tags: ['Python', 'FastAPI', 'Node.js', 'AutoML', 'scikit-learn'],
        paperUrl: 'https://www.ijirtm.com/UploadContaint/finalPaper/IJIRTMSI-10-02-2018.pdf#page=1',
        liveUrl: null,
        githubUrl: 'https://github.com/Maheshkarkii?tab=repositories',
        displayUrl: 'github.com/Maheshkarkii',
        image: '/projects/intelliml.png',
        imageWidth: 1024, imageHeight: 474,
    },
    {
        id: 'nexus-rag',
        number: '04',
        title: 'Nexus RAG',
        subtitle: 'Context-Aware Document Intelligence & Q&A',
        category: 'Generative AI / RAG',
        filterGroup: 'GenAI & RAG',
        year: '2025',
        status: 'Live Demo',
        featured: false,
        description:
            'An intelligent Retrieval-Augmented Generation assistant combining semantic vector search with LLM reasoning for real-time document retrieval and grounded Q&A.',
        highlights: [
            'Semantic chunking and vector database indexing for fast context retrieval',
            'LangChain orchestration grounding LLM responses in source documents',
            'Deployed live on Vercel for interactive document querying',
        ],
        tags: ['RAG', 'LangChain', 'Vector DB', 'LLM', 'Python', 'Vercel'],
        liveUrl: 'https://nexus-rag-mu.vercel.app/',
        githubUrl: 'https://github.com/Maheshkarkii/nexus-rag.git',
        displayUrl: 'nexus-rag-mu.vercel.app',
        image: '/projects/nexus-rag.png',
        imageWidth: 1024, imageHeight: 473,
    },
    {
        id: 'violence-detection',
        number: '05',
        title: 'Violence Detection & Alert',
        subtitle: 'Real-Time Spatiotemporal Video Surveillance',
        category: 'Deep Learning / CV',
        filterGroup: 'Computer Vision',
        year: '2025',
        status: 'Live Demo',
        featured: false,
        description:
            'A real-time surveillance and alert system using CNNs for spatial feature extraction and LSTMs for temporal sequence modeling across live video feeds.',
        highlights: [
            'Hybrid CNN + LSTM architecture capturing frame-level and temporal motion cues',
            'Automated alert triggering when anomalous violent activity is detected',
            'Web-accessible interface deployed on Render for demonstration',
        ],
        tags: ['CNN', 'LSTM', 'TensorFlow', 'OpenCV'],
        liveUrl: 'https://violence-review-demo-83v5.onrender.com',
        githubUrl: 'https://github.com/Maheshkarkii?tab=repositories',
        displayUrl: 'violence-review-demo-83v5.onrender.com',
        image: '/projects/violence-detection.png',
        imageWidth: 1024, imageHeight: 478,
    },
    {
        id: 'job-analysis',
        number: '06',
        title: 'Job Posting Data Analysis',
        subtitle: 'Hiring Trends & Market Intelligence Dashboard',
        category: 'Data Analytics / BI',
        filterGroup: 'NLP & Analytics',
        year: '2024',
        status: 'Case Study',
        featured: false,
        description:
            'Large-scale analysis of job posting datasets to uncover hiring trends, in-demand technical skills, compensation patterns, and geographic demand via interactive Power BI dashboards.',
        highlights: [
            'SQL-driven cleaning and aggregation across multi-region job listings',
            'Skill frequency and salary distribution breakdown by role seniority',
            'Interactive Power BI reporting built for clear executive storytelling',
        ],
        tags: ['Power BI', 'SQL', 'Data Analysis', 'EDA'],
        liveUrl: null,
        githubUrl: 'https://github.com/Maheshkarkii?tab=repositories',
        displayUrl: 'github.com/Maheshkarkii',
        image: '/projects/job-analysis.png',
        imageWidth: 1024, imageHeight: 1024,
    },
    {
        id: 'sentiment-analysis',
        number: '07',
        title: 'Sentiment Analysis',
        subtitle: 'Desktop NLP Text Emotion Classifier',
        category: 'NLP / Python',
        filterGroup: 'NLP & Analytics',
        year: '2024',
        status: 'Open Source',
        featured: false,
        description:
            'A Python desktop application with a Tkinter GUI that preprocesses text and classifies sentiment into positive, negative, or neutral categories using classical ML.',
        highlights: [
            'End-to-end NLP preprocessing pipeline with tokenization and vectorization',
            'Trained scikit-learn classification model for fast real-time inference',
            'Clean Tkinter desktop interface for instant text evaluation',
        ],
        tags: ['Python', 'NLP', 'Tkinter', 'scikit-learn'],
        liveUrl: null,
        githubUrl: 'https://github.com/Maheshkarkii?tab=repositories',
        displayUrl: 'github.com/Maheshkarkii',
        image: '/projects/sentiment-analysis.png',
        imageWidth: 1024, imageHeight: 1024,
    },
]

const FILTER_TABS = ['All', 'GenAI & RAG', 'ML & AutoML', 'Computer Vision', 'NLP & Analytics']

function ExternalArrowIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
        </svg>
    )
}

function GitHubIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
    )
}

function ProjectCard({ project, isFeaturedLayout, onSelect }) {
    const isLive = Boolean(project.liveUrl)

    return (
        <article
            className={`projects__card ${isFeaturedLayout ? 'projects__card--featured' : ''}`}
        >
            {/* Visual Mockup */}
            <div
                className="projects__monitor-trigger"
                onClick={() => onSelect(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelect(project)
                    }
                }}
                aria-label={`Inspect ${project.title} details`}
                data-cursor="hover"
            >
                <div className="projects__monitor-frame">
                    <div className="projects__laptop-topbar">
                        <div className="projects__laptop-dots">
                            <span className="projects__laptop-dot projects__laptop-dot--red" />
                            <span className="projects__laptop-dot projects__laptop-dot--yellow" />
                            <span className="projects__laptop-dot projects__laptop-dot--green" />
                        </div>
                        <div className="projects__laptop-url">{project.displayUrl}</div>
                        <span className="projects__laptop-index">{project.number}</span>
                        <span className="projects__inspect-pill">
                            Quick View
                            <ExternalArrowIcon />
                        </span>
                    </div>

                    <div className="projects__laptop-screen">
                        <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            className="projects__card-image"
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>

            {/* Project Content */}
            <div className="projects__card-body">
                <div className="projects__card-meta">
                    <div className="projects__card-meta-left">
                        <span className="projects__card-category">{project.category}</span>
                        <span className="projects__meta-sep" aria-hidden="true">·</span>
                        <span className="projects__card-year">{project.year}</span>
                    </div>
                    <span className={`projects__status-badge ${isLive ? 'projects__status-badge--live' : ''}`}>
                        {isLive && <span className="projects__live-dot" aria-hidden="true" />}
                        {project.status}
                    </span>
                </div>

                <h3 className="projects__card-title">
                    <button
                        type="button"
                        className="projects__title-btn"
                        onClick={() => onSelect(project)}
                        data-cursor="hover"
                    >
                        {project.title}
                    </button>
                </h3>

                {isFeaturedLayout && (
                    <p className="projects__card-subtitle">{project.subtitle}</p>
                )}

                <p className="projects__card-desc">{project.description}</p>

                {isFeaturedLayout && (
                    <ul className="projects__highlights">
                        {project.highlights.map((item) => (
                            <li key={item} className="projects__highlight-item">
                                {item}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="projects__card-footer">
                    <div className="projects__card-tags">
                        {project.tags.map((tag) => (
                            <span key={tag} className="projects__tag">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="projects__actions">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--primary"
                                data-cursor="hover"
                            >
                                <span>Live Demo</span>
                                <ExternalArrowIcon />
                            </a>
                        )}
                        {project.paperUrl && (
                            <a
                                href={project.paperUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--primary"
                                data-cursor="hover"
                            >
                                <span>Research Paper (2026)</span>
                                <ExternalArrowIcon />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--ghost"
                                data-cursor="hover"
                            >
                                <GitHubIcon />
                                <span>Source</span>
                            </a>
                        )}
                        <button
                            type="button"
                            className="projects__action-btn projects__action-btn--text"
                            onClick={() => onSelect(project)}
                            data-cursor="hover"
                        >
                            {project.video ? 'Watch demo' : 'Details'}
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

function ProjectModal({ project, onClose }) {
    useEffect(() => {
        if (!project) return
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [project, onClose])

    if (!project) return null

    const isLive = Boolean(project.liveUrl)

    return (
        <div
            className="projects-modal__backdrop"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
        >
            <div className="projects-modal__panel" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="projects-modal__close"
                    onClick={onClose}
                    aria-label="Close project details"
                    data-cursor="hover"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className="projects-modal__preview">
                    <div className="projects__laptop-topbar">
                        <div className="projects__laptop-dots">
                            <span className="projects__laptop-dot projects__laptop-dot--red" />
                            <span className="projects__laptop-dot projects__laptop-dot--yellow" />
                            <span className="projects__laptop-dot projects__laptop-dot--green" />
                        </div>
                        <div className="projects__laptop-url">{project.displayUrl}</div>
                        <span className="projects__laptop-index">{project.number}</span>
                    </div>
                    <div className="projects-modal__image-wrap">
                        {project.video ? (
                            <video controls playsInline preload="metadata" poster={project.image}
                                src={project.video} aria-label={`${project.title} silent walkthrough`} />
                        ) : (
                            <img src={project.image} alt={`${project.title} preview`} className="projects-modal__image" />
                        )}
                    </div>
                </div>

                <div className="projects-modal__content">
                    <div className="projects__card-meta">
                        <div className="projects__card-meta-left">
                            <span className="projects__card-category">{project.category}</span>
                            <span className="projects__meta-sep" aria-hidden="true">·</span>
                            <span className="projects__card-year">{project.year}</span>
                        </div>
                        <span className={`projects__status-badge ${isLive ? 'projects__status-badge--live' : ''}`}>
                            {isLive && <span className="projects__live-dot" aria-hidden="true" />}
                            {project.status}
                        </span>
                    </div>

                    <h3 id="project-modal-title" className="projects-modal__title">{project.title}</h3>
                    <p className="projects-modal__subtitle">{project.subtitle}</p>
                    <p className="projects-modal__desc">{project.description}</p>

                    <div className="projects-modal__section">
                        <h4 className="projects-modal__section-label">Key Highlights</h4>
                        <ul className="projects__highlights">
                            {project.highlights.map((item) => (
                                <li key={item} className="projects__highlight-item">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="projects-modal__section">
                        <h4 className="projects-modal__section-label">Tech Stack</h4>
                        <div className="projects__card-tags">
                            {project.tags.map((tag) => (
                                <span key={tag} className="projects__tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="projects-modal__actions">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--primary"
                                data-cursor="hover"
                            >
                                <span>Open Live App</span>
                                <ExternalArrowIcon />
                            </a>
                        )}
                        {project.paperUrl && (
                            <a
                                href={project.paperUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--primary"
                                data-cursor="hover"
                            >
                                <span>Research Paper (2026)</span>
                                <ExternalArrowIcon />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="projects__action-btn projects__action-btn--ghost"
                                data-cursor="hover"
                            >
                                <GitHubIcon />
                                <span>View Repository</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function Projects() {
    const sectionRef = useRef(null)
    const [activeFilter, setActiveFilter] = useState('All')
    const [selectedProject, setSelectedProject] = useState(() =>
        PROJECTS.find(p => p.video && window.location.hash === '#' + p.id) ?? null
    )

    function closeProject() {
        if (selectedProject?.video && window.location.hash === '#' + selectedProject.id) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search + '#03')
            sectionRef.current?.scrollIntoView()
        }
        setSelectedProject(null)
    }

    const counts = useMemo(() => {
        const map = { All: PROJECTS.length }
        for (const tab of FILTER_TABS) {
            if (tab !== 'All') {
                map[tab] = PROJECTS.filter((p) => p.filterGroup === tab).length
            }
        }
        return map
    }, [])

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') return PROJECTS
        return PROJECTS.filter((p) => p.filterGroup === activeFilter)
    }, [activeFilter])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible')
                })
            },
            { threshold: 0.05 }
        )
        const elements = sectionRef.current?.querySelectorAll('.animate-in')
        elements?.forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])

    return (
        <section className="projects" ref={sectionRef} id="03">
            <div className="projects__header animate-in">
                <h2 className="projects__heading">
                    <span className="projects__number">03 —</span> Selected Works
                </h2>
                <p className="projects__intro">
                    Production-minded systems across generative AI, automated machine learning,
                    computer vision, and data analytics.
                </p>
            </div>

            {/* Category Filter Bar */}
            <div className="projects__toolbar animate-in" role="tablist" aria-label="Filter projects by domain">
                <div className="projects__filters">
                    {FILTER_TABS.map((tab) => {
                        const isActive = activeFilter === tab
                        return (
                            <button
                                key={tab}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`projects__filter-btn ${isActive ? 'projects__filter-btn--active' : ''}`}
                                onClick={() => setActiveFilter(tab)}
                                data-cursor="hover"
                            >
                                <span>{tab}</span>
                                <span className="projects__filter-count">{counts[tab]}</span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Projects Grid */}
            <div className="projects__grid">
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        isFeaturedLayout={activeFilter === 'All' && project.featured}
                        onSelect={setSelectedProject}
                    />
                ))}
            </div>

            {/* GitHub Archive CTA */}
            <div className="projects__archive-cta animate-in">
                <a
                    href="https://github.com/Maheshkarkii?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects__archive-link"
                    data-cursor="hover"
                >
                    <GitHubIcon />
                    <span>Explore all repositories on GitHub</span>
                    <ExternalArrowIcon />
                </a>
            </div>

            <ProjectModal project={selectedProject} onClose={closeProject} />
        </section>
    )
}

export default Projects
