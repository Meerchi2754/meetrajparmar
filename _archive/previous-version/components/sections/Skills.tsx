import { 
  FaReact, 
  FaNodeJs, 
  FaDocker, 
  FaGitAlt, 
  FaPython,
  FaDatabase,
  FaAws
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiPostgresql, 
  SiMongodb,
  SiPrisma,
  SiExpress,
  SiSupabase,
  SiVercel
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: <FaReact className="text-4xl" />, color: 'text-cyan-500' },
      { name: 'Next.js', icon: <SiNextdotjs className="text-4xl" />, color: 'text-gray-900 dark:text-white' },
      { name: 'TypeScript', icon: <SiTypescript className="text-4xl" />, color: 'text-blue-600' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-4xl" />, color: 'text-cyan-400' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="text-4xl" />, color: 'text-green-600' },
      { name: 'Express', icon: <SiExpress className="text-4xl" />, color: 'text-gray-700 dark:text-gray-300' },
      { name: 'Python', icon: <FaPython className="text-4xl" />, color: 'text-yellow-500' },
      { name: 'Prisma ORM', icon: <SiPrisma className="text-4xl" />, color: 'text-gray-900 dark:text-white' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-4xl" />, color: 'text-blue-700' },
      { name: 'MongoDB', icon: <SiMongodb className="text-4xl" />, color: 'text-green-600' },
      { name: 'Supabase', icon: <SiSupabase className="text-4xl" />, color: 'text-green-500' },
      { name: 'SQL', icon: <FaDatabase className="text-4xl" />, color: 'text-orange-600' },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="text-4xl" />, color: 'text-orange-600' },
      { name: 'Docker', icon: <FaDocker className="text-4xl" />, color: 'text-blue-500' },
      { name: 'AWS', icon: <FaAws className="text-4xl" />, color: 'text-orange-500' },
      { name: 'Vercel', icon: <SiVercel className="text-4xl" />, color: 'text-gray-900 dark:text-white' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-container bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-900">
      <h2 className="section-title">Skills & Technologies</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
        A comprehensive toolkit for building modern, scalable, and performant web applications.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white border-b-2 border-purple-500 pb-2 inline-block">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-purple-50 dark:hover:bg-slate-700 transition-colors duration-300 group"
                >
                  <div className={`${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                    {skill.icon}
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Skills */}
      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          Also experienced with
        </h3>
        <div className="flex flex-wrap justify-center gap-3">
          {['REST APIs', 'GraphQL', 'JWT Auth', 'OAuth', 'Redis', 'Webhooks', 'CI/CD', 'Testing (Jest)', 'Agile/Scrum'].map(
            (skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium shadow hover:shadow-md transition-shadow duration-300"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
