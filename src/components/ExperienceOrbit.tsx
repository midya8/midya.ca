import { motion } from "motion/react";
import { profile } from "../data/profile";
import { SectionHeader } from "./SectionHeader";

export function ExperienceOrbit() {
  return (
    <section className="section" id="experience">
      <SectionHeader
        number="02"
        eyebrow="Professional history"
        title="Professional journey"
        description="A concise view of the organizations that have been part of my professional journey."
      />

      <ol className="orbit-timeline">
        {profile.experience.map((entry, index) => (
          <motion.li
            key={`${entry.organization}-${entry.period}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <article className="orbit-card">
              <p className="orbit-card__period">{entry.period}</p>
              <div className="orbit-card__body">
                <h3>{entry.organization}</h3>
                <p className="orbit-card__place">{entry.location}</p>
              </div>
              {entry.active ? <em className="orbit-card__status">Current</em> : null}
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
