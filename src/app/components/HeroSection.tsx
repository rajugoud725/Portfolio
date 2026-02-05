import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
            Hi, I'm <span className="text-blue-600">VANGALA RAJU</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600">
            Full Stack Developer
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            I create beautiful, functional, and user-friendly digital experiences.
            Passionate about clean code and intuitive design.
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <Button size="lg" className="gap-2">
              View My Work
              <ArrowRight size={20} />
            </Button>
            <Button variant="outline" size="lg">
              Contact Me
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8">
            <a
              href="https://github.com/rajugoud725"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/vangala-raju-124a14298/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:vangalaraju975@gmail.com"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
