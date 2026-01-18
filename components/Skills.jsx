"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../utils/motion";

const skills = [
  { name: "JavaScript", icon: "🟨" },
  { name: "Python", icon: "🐍" },
  { name: "Java", icon: "☕" },
  { name: "Tailwind CSS", icon: "🌬️" },
  { name: "Git", icon: "🔧" },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial="hidden"
      whileInView="show"
      variants={staggerContainer}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-3xl mx-auto py-24 text-center"
    >
      <motion.h2 variants={fadeUp} className="text-3xl font-semibold gradient-text mb-6">
        Skills
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((s, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="btn-neon flex items-center gap-2 px-4 py-2 text-[14px]"
          >
            <span>{s.icon}</span>
            <span>{s.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}