"use client";

import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="show"
      variants={fadeUp}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-3xl mx-auto py-24 text-center"
    >
      <h2 className="text-3xl font-semibold gradient-text mb-4">
        Contact
      </h2>

      <p className="text-white/70 text-[15px] mb-6">
        Want to collaborate or just say hi?
      </p>

      <a
        href="mailto:rishichhabra666@gmail.com"
        className="btn-neon text-[15px]"
      >
        Send Email
      </a>
    </motion.section>
  );
}