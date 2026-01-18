"use client";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="show"
      variants={fadeUp}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-3xl mx-auto py-24 text-center leading-relaxed"
    >
      <h2 className="text-3xl font-semibold gradient-text mb-4">About Me</h2>
      <p className="text-white/75 text-[15px]">
        I’m a web developer who loves building clean, fast, and user-focused experiences.
        Solving DSA problems sharpens my logic and approach to software design.
        <br/><br/>
        My core skills include JavaScript, Java, Tailwind CSS, Python, and Git.
      </p>
    </motion.section>
  );
}