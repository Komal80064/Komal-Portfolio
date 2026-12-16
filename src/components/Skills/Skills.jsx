
import { motion } from "motion/react";
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVite,
  SiMysql,
  SiPostman,
  SiRedux,
  SiRedis,
  SiDocker,
  SiLangchain,
  SiLanggraph,
  SiFirebase,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { FaCss3Alt, FaJava, FaCode } from "react-icons/fa";
import { BsOpenai } from "react-icons/bs";
import { VscVscode } from "react-icons/vsc";

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const skills = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    items: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React.js", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    title: "Backend",
    description: "Developing server-side applications and RESTful APIs.",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaCode },
      { name: "Microservices", icon: FaCode },
      { name: "JWT Authentication", icon: FaCode },
    ],
  },
  {
    title: "Database",
    description: "Managing application data and caching systems.",
    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
      { name: "SQL", icon: SiMysql },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "AI & Tools",
    description: "Building AI-powered workflows and managing development.",
    items: [
      { name: "LangChain", icon: SiLangchain },
      { name: "LangGraph", icon: SiLanggraph },
      { name: "Groq API", icon: BsOpenai },
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: VscVscode },
      { name  : "Vercel" , icon : SiVercel},
      { name  : "Render" , icon : SiRender},

    ],
  },
  {
    title: "Programming & Core CS",
    description: "Programming fundamentals and computer science concepts.",
    items: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "DSA", icon: FaCode },
      { name: "OOP", icon: FaCode },
      { name: "DBMS", icon: SiMysql },
      { name: "Operating Systems", icon: FaCode },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-zinc-900 bg-black"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-8 lg:py-28">

        {/* SECTION HEADER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <motion.div
            variants={itemVariants}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-violet-400" />

            <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
              Skills & Technologies
            </span>

            <span className="h-2 w-2 rounded-full bg-violet-400" />
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[36px]"
          >
            Technologies I work with
            <br />
            <span className="bg-linear-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              across the full stack.
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-500 sm:text-base"
          >
            My technical toolkit spans frontend development, backend
            engineering, databases, AI integration and problem solving.
          </motion.p>
        </motion.div>

        {/* SKILL GROUPS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 transition-colors duration-300 hover:border-violet-500/30"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {skill.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-6 text-zinc-500">
                    {skill.description}
                  </p>
                </div>

                <span className="text-xs text-zinc-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {skill.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.name}
                      whileHover={{
                        y: -2,
                        scale: 1.02,
                      }}
                      className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black px-3 py-2 transition-colors duration-200 hover:border-violet-500/40"
                    >
                      <Icon
                        size={16}
                        className="text-zinc-400 transition-colors duration-200 group-hover:text-violet-400"
                      />

                      <span className="text-[11px] font-medium text-zinc-400">
                        {item.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
