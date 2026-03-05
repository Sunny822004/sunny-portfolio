import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { 
  Download, FileText, Mail, Github, Linkedin, 
  Instagram, ChevronDown, Sparkles,
  BookOpen, ArrowRight, Trophy 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo, achievementsData, projectsData } from '../data/portfolioData';

export default function Home() {
  const featuredProject = projectsData.find(p => p.id === 'electric-bicycle');

  const handleDownloadPortfolio = () => {
    window.open('/documents/resume.pdf', '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-cyan-500/5" />
        
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -50, 0],
              rotate: [0, 180, 360] 
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              x: [0, -100, 0], 
              y: [0, 50, 0],
              rotate: [360, 180, 0] 
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                Welcome to my portfolio
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                Hi, I&apos;m{' '}
                <span className="text-gradient">{personalInfo.displayName}</span>
              </h1>

              <div className="text-xl sm:text-2xl text-muted-foreground mb-6 h-12">
                <TypeAnimation
                  sequence={[
                    'IT Student',
                    2000,
                    'Web Developer',
                    2000,
                    'Java Programmer',
                    2000,
                    'Problem Solver',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-primary font-semibold"
                />
              </div>

              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                {personalInfo.shortIntro}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <Link to="/documents/resume.pdf" target="_blank">
                  <Button size="lg" className="gap-2">
                    <FileText className="w-5 h-5" />
                    View Resume
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2"
                  onClick={handleDownloadPortfolio}
                >
                  <Download className="w-5 h-5" />
                  Download Portfolio
                </Button>
                <Link to="/contact">
                  <Button size="lg" variant="secondary" className="gap-2">
                    <Mail className="w-5 h-5" />
                    Hire Me
                  </Button>
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 justify-center lg:justify-start">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>

            {/* Right content - Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl scale-110" />
                
                {/* Profile image container */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
                >
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
                    <img
                      src="/images/profile/home.jpeg"
                      alt={personalInfo.displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating badges */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute -top-2 -right-2 bg-card border border-border rounded-xl p-3 shadow-lg"
                  >
                    <div className="text-2xl font-bold text-primary">BE</div>
                    <div className="text-xs text-muted-foreground">IT Student</div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute -bottom-2 -left-2 bg-card border border-border rounded-xl p-3 shadow-lg"
                  >
                    <div className="text-2xl font-bold text-primary">2+</div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Work Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Highlighting my best projects and achievements
            </p>
          </motion.div>

          {/* Featured Project Card */}
          {featuredProject && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl overflow-hidden mb-12"
            >
              <div className="grid lg:grid-cols-2">
                {/* Project Image */}
                <div className="relative aspect-video lg:aspect-auto bg-gradient-to-br from-primary/20 to-cyan-500/20 overflow-hidden">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full mb-2">
                      {featuredProject.category}
                    </span>
                    <h3 className="text-white text-xl font-bold">{featuredProject.title}</h3>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-4">{featuredProject.title}</h3>
                  <p className="text-muted-foreground mb-6">
                    {featuredProject.description}
                  </p>

                  {/* Quick Facts */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="text-primary font-bold">25 km/h</div>
                      <div className="text-xs text-muted-foreground">Top Speed</div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="text-primary font-bold">30 km</div>
                      <div className="text-xs text-muted-foreground">Range</div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="text-primary font-bold">2 hr</div>
                      <div className="text-xs text-muted-foreground">Charge Time</div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="text-primary font-bold">DIPEX 2023</div>
                      <div className="text-xs text-muted-foreground">Award</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Link to="/projects">
                      <Button className="gap-2">
                        <BookOpen className="w-4 h-4" />
                        Read Case Study
                      </Button>
                    </Link>
                    <Link to="/certificates">
                      <Button variant="outline" className="gap-2">
                        <Trophy className="w-4 h-4" />
                        View Certificate
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Download Portfolio CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6 flex items-center gap-4 hover:border-primary transition-colors cursor-pointer"
              onClick={handleDownloadPortfolio}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Download className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Download Full Portfolio</h4>
                <p className="text-sm text-muted-foreground">Get my complete resume and portfolio in PDF format</p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </motion.div>

            {/* Hire Me CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-xl p-6 flex items-center gap-4 hover:border-primary transition-colors cursor-pointer"
            >
              <Link to="/contact" className="flex items-center gap-4 w-full">
                <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-7 h-7 text-green-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Hire Me / Collaborate</h4>
                  <p className="text-sm text-muted-foreground">Open for internships, freelance projects, and collaborations</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievement Highlights */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Recent <span className="text-gradient">Achievements</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievementsData.slice(0, 3).map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm text-primary font-medium mb-2">{achievement.year}</div>
                <h3 className="font-semibold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.subtitle}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/projects">
              <Button variant="outline" className="gap-2">
                View All Achievements
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Projects', value: '2+' },
              { label: 'Certificates', value: '6+' },
              { label: 'Achievements', value: '3+' },
              { label: 'Experience', value: 'Student' },
            ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-card border border-border rounded-xl"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>

            ))}
        </div>
        </div>
      </section>
    </div>
  );
}