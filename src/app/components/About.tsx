import { Code2, Palette, Rocket } from "lucide-react";
import { Card } from "./ui/card";

export function About() {
  const skills = [
    {
      icon: Code2,
      title: "Development",
      description: "Building robust web applications with modern technologies like React, TypeScript, and Node.js",
    },
    {
      icon: Palette,
      title: "Design",
      description: "Creating intuitive user interfaces with a focus on aesthetics and user experience",
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Optimizing for speed, accessibility, and seamless cross-platform experiences",
    },
  ];

  return (
    <section className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-4">About Me</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm a passionate developer with a keen eye for design. I love turning complex problems 
          into simple, beautiful, and intuitive solutions.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl mb-2">{skill.title}</h3>
                <p className="text-muted-foreground">{skill.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
