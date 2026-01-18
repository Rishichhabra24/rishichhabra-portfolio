"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/motion";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial="hidden"
      whileInView="show"
      variants={staggerContainer}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-4xl mx-auto py-24 text-center"
    >
      <motion.h2 variants={fadeUp} className="text-3xl font-semibold gradient-text mb-8">
        Projects
      </motion.h2>

      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">

        {/* Card 1 */}
        <motion.div
          variants={fadeUp}
          className="project-card w-[260px] text-center"
        >
          <h3 className="text-lg font-semibold text-neon">COMING UP NEXT</h3>
          <p className="text-white/70 text-[14px]">&lt; under development &gt;</p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          variants={fadeUp}
          className="project-card w-[260px] text-center"
        >
          <h3 className="text-lg font-semibold text-neon">COMING UP NEXT</h3>
          <p className="text-white/70 text-[14px]">&lt; under development &gt;</p>
        </motion.div>

      </div>
    </motion.section>
  );
}