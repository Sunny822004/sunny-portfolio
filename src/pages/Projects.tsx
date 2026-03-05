import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, Github, Code2, Play, BookOpen, 
  ChevronRight, Layers, Zap, Target, Trophy,
  Download, Wrench, Gauge
} from 'lucide-react';
import { projectsData, achievementsData } from '../data/portfolioData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ProjectCaseStudyProps {
  project: typeof projectsData[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function ProjectCaseStudy({ project, isOpen, onClose }: ProjectCaseStudyProps) {
  if (!project) return null;

  const isElectricBicycle = project.id === 'electric-bicycle';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient">
            {project.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Featured Image */}
          <div className="aspect-video rounded-xl overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Project Overview
            </h3>
            <p className="text-muted-foreground">{project.longDescription}</p>
          </div>

          {isElectricBicycle && project.caseStudy && (
            <>
              {/* Problem Statement */}
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Problem Statement
                </h3>
                <p className="text-muted-foreground">{project.caseStudy.problemStatement}</p>
              </div>

              {/* Approach */}
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-primary" />
                  Approach & Solution
                </h3>
                <p className="text-muted-foreground mb-3">{project.caseStudy.approach}</p>
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specs */}
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.caseStudy.technicalSpecs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Role */}
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-primary" />
                  My Role
                </h3>
                <p className="text-muted-foreground">{project.caseStudy.role}</p>
              </div>

              {/* Lessons Learned */}
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Lessons Learned
                </h3>
                <p className="text-muted-foreground">{project.caseStudy.lessonsLearned}</p>
              </div>
            </>
          )}

          {/* Simon Says specific content */}
          {!isElectricBicycle && (
            <>
              {/* Technologies */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-primary" />
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-primary" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t">
            {project.liveDemo && (
              <a 
                href={project.liveDemo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full gap-2">
                  <Play className="w-4 h-4" />
                  Live Demo
                </Button>
              </a>
            )}
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" className="w-full gap-2">
                  <Github className="w-4 h-4" />
                  View Code
                </Button>
              </a>
            )}
            {isElectricBicycle && (
              <a 
                href="/images/certificates/dipex-2023.jpg" 
                download
                className="flex-1"
              >
                <Button variant="outline" className="w-full gap-2">
                  <Download className="w-4 h-4" />
                  Certificate
                </Button>
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  const openCaseStudy = (project: typeof projectsData[0]) => {
    setSelectedProject(project);
    setCaseStudyOpen(true);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Showcasing my work in web development, hardware projects, and more
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {projectsData.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
              >
                {/* Project Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {project.liveDemo && (
                      <a 
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" className="gap-2">
                          <Play className="w-4 h-4" />
                          Live Demo
                        </Button>
                      </a>
                    )}
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" variant="outline" className="gap-2">
                          <Github className="w-4 h-4" />
                          Code
                        </Button>
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 gap-2"
                      onClick={() => openCaseStudy(project)}
                    >
                      <BookOpen className="w-4 h-4" />
                      Case Study
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              Key <span className="text-gradient">Achievements</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Milestones and recognitions from my journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievementsData.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl overflow-hidden card-hover"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-cyan-500/10 overflow-hidden">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">{achievement.year}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{achievement.subtitle}</p>
                  
                  {/* Quick Facts */}
                  <div className="space-y-1 mb-4">
                    {achievement.quickFacts.slice(0, 2).map((fact, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">{fact.label}:</span>
                        <span className="font-medium">{fact.value}</span>
                      </div>
                    ))}
                  </div>

                  <a 
                    href={achievement.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="w-full gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Certificate
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-8 md:p-12 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Github className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">More on GitHub</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-6">
              Explore all my projects, contributions, and open-source work on GitHub.
            </p>
            <a 
              href="https://github.com/Sunny822004"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="gap-2">
                <Github className="w-5 h-5" />
                View GitHub Profile
                <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Case Study Modal */}
      <ProjectCaseStudy 
        project={selectedProject}
        isOpen={caseStudyOpen}
        onClose={() => setCaseStudyOpen(false)}
      />
    </div>
  );
}
