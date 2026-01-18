"use client";

import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { useState } from "react";
import { staggerContainer, fadeUp } from "../utils/motion";

export default function Hero() {
  const [nameDone, setNameDone] = useState(false);

  const roles = [
    "Frontend Developer",
    "Competitive Programmer",
    "Tech Explorer",
  ];

  return (
    <motion.section
      id="home"
      initial="hidden"
      whileInView="show"
      variants={staggerContainer}
      viewport={{ once: true, amount: 0.4 }}
      className="min-h-screen flex flex-col justify-center items-center gap-4 text-center relative"
    >

      {/* Profile */}
      <motion.div variants={fadeUp} className="w-[160px] h-[160px] rounded-full pfp-sweep overflow-hidden border border-neon/40 shadow-[0_0_26px_#00eaff]">
        <img src="/profile.png" className="w-full h-full object-cover" />
      </motion.div>

      {/* Name typed once */}
      <motion.h1 variants={fadeUp} className="text-4xl font-bold gradient-text glow min-h-[40px]">
        {!nameDone ? (
          <Typewriter
            options={{
              strings: ["Rishi Chhabra"],
              autoStart: true,
              loop: false,
              delay: 55,
              deleteSpeed: 0,
              cursor: "|",
            }}
            onInit={(tw) => {
              tw.callFunction(() => setNameDone(true));
            }}
          />
        ) : (
          <>Rishi Chhabra</>
        )}
      </motion.h1>

      {/* Role loop */}
      <motion.p variants={fadeUp} className="text-white/80 text-[16px] min-h-[26px]">
        <Typewriter
          options={{
            strings: roles,
            autoStart: true,
            loop: true,
            delay: 40,
            deleteSpeed: 25,
            cursor: "|",
            wrapperClassName: "slide-text",
          }}
        />
      </motion.p>

      {/* Social premium */}
      <motion.div variants={fadeUp} className="flex gap-4 mt-2">
        <a href="https://github.com/Rishichhabra24" target="_blank" className="btn-neon">GitHub</a>
        <a href="https://www.linkedin.com/in/rishi-chhabra-72a130375" target="_blank" className="btn-neon">LinkedIn</a>
        <a href="https://www.instagram.com/_rishiii_24" target="_blank" className="btn-neon">Instagram</a>
      </motion.div>
    </motion.section>
  );
}