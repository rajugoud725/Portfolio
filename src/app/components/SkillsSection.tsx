export function SkillsSection() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "Html"},
        { name: "Css"},
        { name: "Javascript" },
        { name: "React.js"},
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Python"},
        { name: "Flask"},
        { name: "Django"},
        { name: "Oracle sql"},
      ],
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Git"},
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-4">Skills</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold mb-6 text-gray-900">
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex justify-between mb-2">
                      <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-sm">
                           {skill.name}
                      </span> 
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
