"use client";
import { useWelcomeMessage } from "@/hooks/uiHooks";
import { motion } from "framer-motion";

const WelcomeMessage = () => {
  const { active, firstName, firstLetterName } = useWelcomeMessage();

  return (
    active && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="hidden md:flex justify-center items-center gap-2.5"
      >
        <p className="text-[#8C7B6E] text-sm">
          Hola,{" "}
          <span className="text-[#2A2520] font-semibold">{firstName}</span>
        </p>
        <div className="bg-[#F0701C] rounded-full h-8 w-8 flex justify-center items-center shadow-sm">
          <p className="text-white text-xs font-bold">{firstLetterName}</p>
        </div>
      </motion.div>
    )
  );
};

export { WelcomeMessage };
