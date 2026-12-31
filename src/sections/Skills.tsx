import skillGroup from "../data/skillsdata.json";
import type { SkillGroup } from "../types/skills";

function Skills() {
    const skillGroups: SkillGroup[] = skillGroup;

    return (
        <section id="skills" aria-labelledby="skills-title" className="section skills-section">
            <div className="page-width">
                <div className="section-heading section-heading-inline">
                    <div>
                        <h2 id="skills-title">Tools I work with.</h2>
                    </div>
                    <p className="section-summary">Languages, frameworks, data stores, and tools across my projects.</p>
                </div>
                <div className="skills-register">
                    {skillGroups.map((group, index) => (
                        <section className="skill-entry" key={group.title} aria-labelledby={`skill-${index}`}>
                        <h3 id={`skill-${index}`}>{group.title}</h3>
                            <ul className="skill-list">
                                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
