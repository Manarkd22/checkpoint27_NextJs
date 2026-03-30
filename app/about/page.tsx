import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Mon Portfolio",
  description:
    "Learn more about me and my journey as a web and mobile developer",
};

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">About Me</h1>
          <p className="text-xl text-blue-100">
            Discover my journey, skills, and passion for web and mobile
            development
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">


          {/* Education Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
              Education
            </h2>
            <div className="space-y-8">
              <div className="bg-gray-50 dark:bg-zinc-800 p-6 rounded-lg border border-gray-200 dark:border-zinc-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Master{`'`}s Degree in Mobile Development Engineering
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  2023-2025
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Advanced study in mobile application development,
                  cross-platform frameworks, and mobile architecture patterns.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-zinc-800 p-6 rounded-lg border border-gray-200 dark:border-zinc-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Bachelor{`'`}s Degree in Management Information Systems
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  2020-2023
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Comprehensive education in IT management, database systems,
                  web development, and business information technology.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-zinc-800 p-6 rounded-lg border border-gray-200 dark:border-zinc-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Baccalaureate in Economics and Management
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">2020</p>
                <p className="text-gray-700 dark:text-gray-300">
                  Foundation in economics, business management, and
                  organizational studies.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-zinc-800 p-6 rounded-lg border border-gray-200 dark:border-zinc-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Certifications
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✓ Full-Stack Development Bootcamp - Code Academy</li>
            </ul>
          </div>

          {/* Values Section */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
              My Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-3">Quality</h3>
                <p>
                  I prioritize writing clean, maintainable code that stands the
                  test of time.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-3">Innovation</h3>
                <p>
                  {`I'm`} constantly learning and exploring new technologies to
                  solve problems creatively.
                </p>
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-3">Collaboration</h3>
                <p>
                  I believe the best solutions come from working together and
                  listening to others.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
