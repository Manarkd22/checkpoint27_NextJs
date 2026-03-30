import type { Metadata } from "next";
import ProjectCard from "../src/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects | Mon Portfolio",
  description: "View my portfolio of web and mobile development projects",
};

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A responsive web platform that enables users to explore, discover, and purchase unique handmade products across various categories with a smooth user experience.",
    image: "/images/image2.png",
    link: "",
    tags: ["React", "Node.jsBootstrapngoDB", "Stripe"],
  },
  {
    id: 2,
    title: "GoDelivery Application",
    description:
      "A fast and secure mobile application that allows users to send, track, and manage parcel deliveries in real time with an intuitive user interface.",
    image: "/images/image1.jfif",
    link: "",
    tags: ["React Native", "Expo", "Fastify", "Real-Time Tracking"],
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">My Projects</h1>
          <p className="text-xl text-blue-100">
            Explore my portfolio of web and mobile applications showcasing
            various technologies and development techniques
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="border-b border-gray-200 dark:border-zinc-800 py-8 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-zinc-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Filter by Technology
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              "All",
              "Web",
              "Mobile",
              "React",
              "React Native",
              "Node.js",
              "Database",
            ].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  filter === "All"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-zinc-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-600 border border-gray-200 dark:border-zinc-600"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                image={project.image}
                link={project.link}
                tags={project.tags}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 dark:bg-zinc-800 border-t border-gray-200 dark:border-zinc-700 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Interested in collaborating?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            {`I'm`} always open to discussing new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
