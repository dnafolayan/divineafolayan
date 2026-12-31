import { useEffect, useState } from "react";
import {
    AnimatePresence,
    type Variants,
    motion,
    useReducedMotion,
} from "framer-motion";
import ArrowIcon from "./components/ArrowIcon";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

const reveal: Variants = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
    },
};

function SectionReveal({ children }: { children: React.ReactNode }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.14 }}
            variants={reveal}
        >
            {children}
        </motion.div>
    );
}

function App() {
    const reduceMotion = useReducedMotion();
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setShowBackToTop(window.scrollY > 500);
        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    return (
        <div className="app-shell">
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <SectionReveal><About /></SectionReveal>
                <SectionReveal><Skills /></SectionReveal>
                <SectionReveal><Projects /></SectionReveal>
                <SectionReveal><Contact /></SectionReveal>
            </main>
            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        type="button"
                        aria-label="Back to top"
                        title="Back to top"
                        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: reduceMotion ? "auto" : "smooth",
                        })}
                        className="back-top"
                    >
                        <ArrowIcon direction="up" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
