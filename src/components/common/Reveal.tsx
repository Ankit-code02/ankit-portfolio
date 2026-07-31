import { motion } from "framer-motion";

type RevealProps = {
    children: React.ReactNode;
    onReveal?: () => void;
};

export default function Reveal({ children, onReveal }: RevealProps) {
  return (
    <motion.div
        onViewportEnter={() => onReveal?.()}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
            once: true,
            amount: 0.08,
            margin: "0px 0px -120px 0px",
        }}
        transition={{
            duration: 0.55,
        }}
    >
      {children}
    </motion.div>
  );
}