import contactData from "../data/contactsdata.json";
import type { Contacts } from "../types/contacts";
import ArrowIcon from "../components/ArrowIcon";

function Contact() {
    const links: Contacts[] = contactData;

    return (
        <section id="contact" aria-labelledby="contact-title" className="section contact-section">
            <div className="page-width">
                <div className="contact-ledger">
                    <div className="contact-intro">
                        <h2 id="contact-title">Have a good problem to solve?</h2>
                        <p>I’m interested in building software, exploring new technologies, and connecting with people working on interesting problems.</p>
                    </div>
                    <ul className="contact-links">
                        {links.map((link, index) => (
                            <li key={link.label}>
                                <a href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                                    <span className="contact-index">{String(index + 1).padStart(2, "0")}</span>
                                    <span>{link.label}</span>
                                    <ArrowIcon />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <footer className="site-footer"><span>© {new Date().getFullYear()} Divine Afolayan</span><span>END OF RECORD <span className="footer-cursor" aria-hidden="true">_</span></span></footer>
            </div>
        </section>
    );
}

export default Contact;
