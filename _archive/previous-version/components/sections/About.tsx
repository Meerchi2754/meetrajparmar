import { HiDownload, HiMail } from 'react-icons/hi';
import { FaGraduationCap, FaCode, FaLightbulb } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="section-container bg-white dark:bg-slate-900">
      <h2 className="section-title">About Me</h2>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Introduction */}
          <div className="text-center space-y-4">
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              I&apos;m a <span className="font-semibold text-purple-600 dark:text-purple-400">Full Stack Developer</span> and{' '}
              <span className="font-semibold text-purple-600 dark:text-purple-400">AI Enthusiast</span> based in Surat, Gujarat. 
              With a passion for creating elegant solutions to complex problems, I specialize in building 
              modern web applications that are both powerful and user-friendly.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-xl text-center group hover:shadow-lg transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaGraduationCap className="text-3xl text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Education</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Computer Science Engineering background with focus on modern web technologies
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-xl text-center group hover:shadow-lg transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaCode className="text-3xl text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Experience</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Built 4+ production-ready projects with modern tech stack and best practices
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-xl text-center group hover:shadow-lg transition-all duration-300">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaLightbulb className="text-3xl text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Interests</h3>
              <p className="text-gray-600 dark:text-gray-300">
                AI/ML, Cloud Computing, Open Source, and exploring cutting-edge web technologies
              </p>
            </div>
          </div>

          {/* What I Do */}
          <div className="mt-12 space-y-4">
            <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
              What I Do
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Design and develop full-stack web applications',
                'Build RESTful APIs and integrate third-party services',
                'Implement responsive and accessible UI/UX',
                'Optimize application performance and scalability',
                'Deploy and maintain cloud-based solutions',
                'Collaborate with teams using Agile methodology',
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-slate-800 rounded-lg"
                >
                  <svg
                    className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a href="/#contact" className="btn-primary inline-flex items-center gap-2">
              <HiMail className="text-xl" />
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-secondary inline-flex items-center gap-2"
            >
              <HiDownload className="text-xl" />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
