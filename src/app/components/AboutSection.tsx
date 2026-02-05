import { Code, Palette, Zap } from "lucide-react";

export function AboutSection() {
  const highlights = [
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code that follows best practices",
    },
    {
      icon: <Palette className="w-8 h-8 text-blue-600" />,
      title: "Creative Design",
      description: "Crafting visually appealing interfaces with attention to detail",
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Performance",
      description: "Building fast, optimized applications for the best user experience",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-4">About Me</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-gray-700 mb-6">
            I am a passionate beginner web developer who enjoys creating clean and functional web applications. 
            I have experience working with Python , HTML, CSS, JavaScript, and React, and I am always eager to learn new 
            tools and technologies.

          </p>
          <p className="text-lg text-gray-700">
            My goal is to grow as a developer by building real-world projects, contributing to open source, and continuously 
            improving my coding and design skills.

          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
