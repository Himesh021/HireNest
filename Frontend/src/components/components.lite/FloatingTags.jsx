import { motion } from "framer-motion";

const edgeTags = [
  { text: "React & TypeScript", pos: "top-16 left-[4%]", delay: 0 },
  { text: "AI & ML", pos: "top-44 left-[7%]", delay: 1.2 },
  { text: "Remote First", pos: "bottom-20 left-[5%]", delay: 0.6 },
  { text: "Full Stack", pos: "top-16 right-[5%]", delay: 0.9 },
  { text: "Product Design", pos: "top-48 right-[6%]", delay: 1.5 },
  { text: "Cloud & DevOps", pos: "bottom-20 right-[4%]", delay: 0.3 },
];

const FloatingTags = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden xl:block absolute inset-0 overflow-hidden"
    >
      {edgeTags.map((tag, i) => (
        <motion.div
          key={tag.text}
          className={`absolute ${tag.pos} px-4 py-1.5 rounded-full bg-white/90 border border-slate-200/80 text-slate-600 shadow-sm text-xs font-semibold backdrop-blur-sm`}
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: 0.85,
            y: [0, i % 2 === 0 ? -10 : 10, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: tag.delay * 0.2 },
            y: {
              duration: 5 + i * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00A264] mr-2 align-middle" />
          {tag.text}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingTags;
