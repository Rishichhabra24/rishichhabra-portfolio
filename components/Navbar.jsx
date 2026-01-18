"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [hide, setHide] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const cur = window.scrollY;
      setActive(currentSection());
      if (cur > lastY && cur > 200) setHide(true);
      else setHide(false);
      setLastY(cur);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  const currentSection = () => {
    for (let item of navItems) {
      const section = document.getElementById(item.id);
      if (!section) continue;
      const rect = section.getBoundingClientRect();
      if (rect.top <= 260 && rect.bottom >= 260) return item.id;
    }
    return "home";
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop - 60,
      behavior: "smooth",
    });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hide ? -80 : 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full backdrop-blur-lg border-b border-white/10 z-[100] flex justify-center"
    >
      <div className="flex gap-6 py-3 text-sm font-medium">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`relative transition ${
              active === item.id ? "text-neon font-semibold" : "text-white/65 hover:text-white"
            }`}
          >
            {item.label}
            {active === item.id && (
              <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-neon rounded-full shadow-neon" />
            )}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}