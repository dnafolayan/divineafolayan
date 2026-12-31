import { motion, useReducedMotion, type Variants } from "framer-motion";
import projectData from "../data/projectsdata.json";
import type { Project } from "../types/projects";
import ArrowIcon from "../components/ArrowIcon";

const projects: Project[] = projectData;

const sequence: Variants = {
    hidden: {},
    visible: {
        transition: { delayChildren: 0.12, staggerChildren: 0.075 },
    },
};

const line: Variants = {
    hidden: { opacity: 0, x: -12, filter: "blur(3px)" },
    visible: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
    },
};

function Hero() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="hero" aria-labelledby="hero-title" className="hero">
            <div className="page-width">
                <motion.div
                    className="ledger-spread"
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    variants={sequence}
                >
                    <motion.section className="profile-record" aria-labelledby="hero-title" variants={line}>
                        <div className="record-meta">
                            <span>PROFILE</span>
                            <span>DIVINE / NG</span>
                        </div>
                        <div className="profile-body">
                            <h1 id="hero-title">Divine<br />Afolayan<span className="title-period">.</span></h1>
                            <p className="profile-role">Backend engineer <span aria-hidden="true">/</span> Nigeria</p>
                            <p className="hero-lede">I build reliable APIs, developer tools, and intelligent systems that make complex things feel simple.</p>
                            <p className="availability"><span className="availability-light" aria-hidden="true" />Available for opportunities</p>
                            <div className="hero-actions">
                                <a className="button-primary" href="#projects">Explore projects <ArrowIcon /></a>
                                <a className="button-quiet" href="https://github.com/dnafolayan" target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
                            </div>
                        </div>
                        <div className="profile-foot"><span>BASE / NIGERIA</span><span>BACKEND · SYSTEMS · PRODUCT</span></div>
                    </motion.section>
                    <motion.section className="work-register" aria-labelledby="selected-work-title" variants={line}>
                        <div className="register-head">
                            <div>
                                <h2 id="selected-work-title">Project register</h2>
                            </div>
                            <span className="register-count">{String(projects.length).padStart(2, "0")} / RECORDS</span>
                        </div>
                        <div className="register-columns" aria-hidden="true">
                            <span>ENTRY</span><span>PROJECT</span><span>STACK</span><span>OPEN</span>
                        </div>
                        <motion.div className="register-rows" variants={sequence}>
                            {projects.map((project) => (
                                <motion.a
                                    key={project.id}
                                    className="register-row"
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variants={line}
                                    aria-label={`Open ${project.title} repository on GitHub`}
                                >
                                    <span className="row-index">{String(project.id).padStart(2, "0")}</span>
                                    <span className="row-title">{project.title}</span>
                                    <span className="row-stack">{project.technologies.slice(0, 2).join(" · ")}</span>
                                    <span className="row-open"><ArrowIcon /></span>
                                </motion.a>
                            ))}
                        </motion.div>
                        <a className="register-all" href="#projects">Open project notes <ArrowIcon /></a>
                    </motion.section>
                </motion.div>
                <div className="hero-bottomline"><span>PORTFOLIO / INDEX</span><span>SCROLL TO INSPECT ↓</span></div>
            </div>
        </section>
    );
}

export default Hero;
