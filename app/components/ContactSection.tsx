"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Mail, User, X, XIcon } from "lucide-react";

const textParts = [
  {
    id: "name",
    text: "Vineet",
  },
  {
    id: "twitter",
    text: "@2OP",
  },
  {
    id: "email",
    text: "@",
  },
  {
    id: "website",
    text: "vineetop.com",
  },
];

const socials = [
  {
    id: "name",
    icon: User,
  },
  {
    id: "twitter",
    icon: XIcon,
  },
  {
    id: "email",
    icon: Mail,
  },
  {
    id: "website",
    icon: Globe,
  },
];

export default function ContactSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="flex min-h-screen items-center justify-center gap-20 bg-black text-white">
      {/* TEXT */}
      <div className="text-7xl font-bold tracking-tight">
        {textParts.map((part) => {
          const isActive = active === part.id;

          const shouldBlur = active !== null && active !== part.id;

          return (
            <motion.span
              key={part.id}
              animate={{
                opacity: shouldBlur ? 0.15 : 1,
                filter: shouldBlur ? "blur(8px)" : "blur(0px)",
                scale: isActive ? 1.08 : 1,
              }}
              transition={{
                duration: 0.25,
              }}
              className="inline-block"
            >
              {part.text}
            </motion.span>
          );
        })}
      </div>

      {/* ICONS */}
      <div className="flex flex-col gap-6">
        {socials.map((social) => {
          const Icon = social.icon;

          return (
            <motion.button
              key={social.id}
              onMouseEnter={() => setActive(social.id)}
              onMouseLeave={() => setActive(null)}
              whileHover={{
                scale: 1.15,
              }}
              className="rounded-full border border-zinc-700 p-4"
            >
              <Icon size={24} />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
