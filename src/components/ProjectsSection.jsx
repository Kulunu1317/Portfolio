import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "House Price Prediction using Machine Learning",
    description:
      "I recently completed a project focused on predicting house selling prices using various numerical and categorical features.",
    image: "ML.png",
    tags: ["Python"],
    demoUrl:
      "https://www.linkedin.com/posts/kulunu-wijeweera-2aa299323_machinelearning-datascience-python-activity-7371243009130266625-eWly?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFG732IBBvsJAlLgkIpsCpJwygJw__ha9Ag",
    githubUrl: "https://github.com/Kulunu1317/Machine-Learning-Course-Work.git",
  },
  {
    id: 2,
    title: "Ray spire Mobile Application",
    description:
      "Thrilled to share my latest group project in Mobile Application Development!.",
    image: "/projects/MAD.png",
    tags: ["Android (Kotlin)", "FireBase"],
    demoUrl:
      "https://www.linkedin.com/posts/kulunu-wijeweera-2aa299323_kotlin-mobileapplication-firebase-activity-7357325328484081664-oAR_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFG732IBBvsJAlLgkIpsCpJwygJw__ha9Ag",
    githubUrl: "https://github.com/Kulunu1317/Bakery-Managment-System.git",
  },
  {
    id: 3,
    title: "Smart Waste Managment with Arduino-Powered Robotics",
    description: "Efficient waste management is crucial for cleaner cities.",
    image: "/projects/Truck.png",
    tags: ["C++"],
    demoUrl:
      "https://www.linkedin.com/posts/kulunu-wijeweera-2aa299323_arduino-robotics-automation-activity-7324709810434727936-Rrpp?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFG732IBBvsJAlLgkIpsCpJwygJw__ha9Ag",
    githubUrl:
      "https://github.com/Kulunu1317/Smart-Garbage-Collecting-Vehicle-.git",
  },
  {
    id: 4,
    title: "Managment System of a Bakery Shop",
    description:
      "The management system has a user-friendly interface that allows cashiers or owners to easily navigate through the functionalities..",
    image: "/projects/EAD.png",
    tags: ["Java", "MySQL"],
    demoUrl:
      "https://www.linkedin.com/posts/kulunu-wijeweera-2aa299323_module-name-enterprise-application-development-activity-7251938852775366656-2ph8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFG732IBBvsJAlLgkIpsCpJwygJw__ha9Ag",
    githubUrl: "https://github.com/Kulunu1317/Bakery-Managment-System.git",
  },
  {
    id: 5,
    title: "Development Modern Web",
    description:
      "The management system has a user-friendly interface that allows clients or owners to easily navigate through the functionalities..",
    image: "/projects/project3.png",
    tags: ["PHP", "CSS", "MySQL"],
    demoUrl:
      "https://www.linkedin.com/posts/kulunu-wijeweera-2aa299323_module-name-development-modern-web-source-activity-7251941120199331840-MG2y?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFG732IBBvsJAlLgkIpsCpJwygJw__ha9Ag",
    githubUrl: "https://github.com/Kulunu1317/Development-Modern-Web.git",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Kulunu1317"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
