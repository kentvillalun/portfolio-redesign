"use client";

import { motion } from "framer-motion";

export const Wrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
      transition={{ duration: 0.4, ease: "easeOut"}}
    >
      {children}
    </motion.div>
  );
};
