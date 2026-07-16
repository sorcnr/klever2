import { motion, useScroll } from 'framer-motion';

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-klever-gold-primary z-[200] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
