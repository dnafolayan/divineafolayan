import portrait from "../assets/me.jpg";
import ArrowIcon from "../components/ArrowIcon";
import BlurHashImage from "../components/BlurHashImage";

function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="section about-section">
            <div className="page-width">
                <div className="section-heading">
                    <h2 id="about-title">Good systems make hard work feel simple.</h2>
                </div>
                <div className="about-layout">
                    <figure className="portrait-record">
                        <BlurHashImage src={portrait} alt="Divine Afolayan" hash="003uo}" />
                        <figcaption><span>DIVINE AFOLAYAN</span><span>BASED IN NIGERIA</span></figcaption>
                    </figure>
                    <div className="about-copy">
                        <p>I enjoy designing reliable APIs, learning how distributed systems fit together, and building tools that are straightforward to use.</p>
                        <p>My work spans Go, Python, JavaScript, and modern databases, with a growing interest in AI engineering.</p>
                        <a className="text-link" href="#contact">Start a conversation <ArrowIcon /></a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
