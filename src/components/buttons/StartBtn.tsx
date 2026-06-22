"use client";
import { useStartBtnHook } from "@/hooks/uiHooks";
import { motion } from "framer-motion";

const StartBtn = () => {
  const start = useStartBtnHook();
  return (
    <motion.button
      className="bg-[#F0701C] text-white px-10 py-3 rounded-xl text-lg font-bold hover:bg-[#D55F0F] transition mt-2 shadow-lg shadow-[#F0701C]/25"
      onClick={start}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
    >
      Comenzar
    </motion.button>
  );
};

export { StartBtn };
