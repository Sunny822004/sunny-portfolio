import { motion } from 'framer-motion';
import { 
  User, MapPin, GraduationCap, Building2, 
  Target, Heart, Trophy, Plane, BookOpen, 
  Palette, Users, Clock, Brain, MessageCircle,
  Award
} from 'lucide-react';
import { aboutInfo, personalInfo, achievementsData } from '../data/portfolioData';

const softSkillIcons: Record<string, React.ElementType> = {
  'Communication': MessageCircle,
  'Leadership': Users,
  'Teamwork': Users,
  'Decision Making': Brain,
  'Time Management': Clock,
  'Adaptability': Target,
};

const hobbyIcons: Record<string, React.ElementType> = {
  'Cricket': Trophy,
  'Basketball': Trophy,
  'Volleyball': Trophy,
  'Outdoor games': Trophy,
  'Traveling/exploring': Plane,
  'Reading': BookOpen,
  'Creative activities': Palette,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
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
              About <span className="text-gradient">Me</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get to know more about my background, skills, and passions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Image & Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Profile Image */}
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl" />
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="/images/profile/about.jpeg"
                    alt={personalInfo.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Personal Details Card */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Personal Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Full Name</p>
                      <p className="font-medium text-sm">{aboutInfo.personalDetails.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="font-medium text-sm">{aboutInfo.personalDetails.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Degree</p>
                      <p className="font-medium text-sm">{aboutInfo.personalDetails.degree}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">College</p>
                      <p className="font-medium text-sm">{aboutInfo.personalDetails.college}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - About Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Professional Summary */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Professional Summary
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {aboutInfo.summary}
                </p>
              </div>

              {/* Achievements */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Key Achievements
                </h3>
                <div className="space-y-3">
                  {aboutInfo.achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <Trophy className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  Soft Skills
                </h3>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 gap-3"
                >
                  {aboutInfo.softSkills.map((skill) => {
                    const Icon = softSkillIcons[skill] || Target;
                    return (
                      <motion.div
                        key={skill}
                        variants={itemVariants}
                        className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-sm">{skill}</span>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Hobbies */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Hobbies & Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {aboutInfo.hobbies.map((hobby, index) => {
                    const Icon = hobbyIcons[hobby] || Heart;
                    return (
                      <motion.div
                        key={hobby}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-full hover:border-primary/50 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">{hobby}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Work Experience */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  Work Experience
                </h3>
                <div className="border-l-2 border-primary pl-4">
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img 
                      src="/images/gallery/audit uder me.jpeg" 
                      alt="Audit work experience" 
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <h4 className="font-semibold">Group Leader — Automobile Audit</h4>
                  <p className="text-primary text-sm">SKS Audit Company</p>
                  <p className="text-muted-foreground text-sm mt-2">
                    Leading audit teams and conducting on-site quality & process audits 
                    for automobile companies like Hero, Honda, Yamaha, and Tata.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievement Cards */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Featured Achievements</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievementsData.slice(0, 3).map((achievement, index) => (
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
                  <p className="text-sm text-muted-foreground">{achievement.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
