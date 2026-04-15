import React from "react";

const Skills = () => {

  const skills = [
    "React",
    "JavaScript",
    "Node.js",
    "MySQL",
    "CSS",
    "HTML"
  ];

  return (
    <section className="py-20 bg-gray-100">

      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-6 py-3 bg-white shadow-md rounded-lg text-lg font-medium hover:bg-blue-500 hover:text-white transition"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;