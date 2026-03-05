import { motion } from 'framer-motion';
import { 
  GraduationCap, School, Award, ExternalLink, 
  MapPin, Calendar, TrendingUp, Building2 
} from 'lucide-react';
import { educationData, academicSummary } from '../data/portfolioData';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  School,
  Award,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    }
  },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: { 
    scaleY: 1,
    transition: {
      duration: 1,
      ease: 'easeInOut' as const,
    }
  },
};

export default function Education() {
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
              My <span className="text-gradient">Education</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A journey of continuous learning and growth through academic excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Academic Summary Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <div className="text-3xl font-bold text-gradient mb-1">{academicSummary.ssc.percentage}%</div>
              <div className="text-sm font-medium">SSC (10th)</div>
              <div className="text-xs text-muted-foreground">{academicSummary.ssc.year}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <School className="w-7 h-7 text-primary" />
              </div>
              <div className="text-3xl font-bold text-gradient mb-1">{academicSummary.hsc.percentage}%</div>
              <div className="text-sm font-medium">HSC (12th)</div>
              <div className="text-xs text-muted-foreground">{academicSummary.hsc.year}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-xl p-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div className="text-3xl font-bold text-gradient mb-1">BE IT</div>
              <div className="text-sm font-medium">Pursuing</div>
              <div className="text-xs text-muted-foreground">{academicSummary.be.year}</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative"
          >
            {/* Timeline Line - Desktop */}
            <motion.div 
              variants={lineVariants}
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top hidden md:block"
              style={{ transform: 'translateX(-50%)' }}
            />
            
            {/* Timeline Line - Mobile */}
            <motion.div 
              variants={lineVariants}
              className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top md:hidden"
            />

            {/* Education Cards */}
            <div className="space-y-12 md:space-y-16">
              {educationData.map((edu, index) => {
                const Icon = iconMap[edu.icon] || GraduationCap;
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={edu.id}
                    variants={itemVariants}
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.2, type: 'spring', stiffness: 200 }}
                      className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg z-10"
                      style={{ transform: 'translateX(-50%)', marginTop: '24px' }}
                    />

                    {/* Content Card */}
                    <div className={`ml-14 md:ml-0 md:w-[45%] ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <motion.div
                        whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        transition={{ duration: 0.3 }}
                        className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-xl transition-all"
                      >
                        {/* Header */}
                        <div className={`flex items-start gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className={`flex-1 ${isEven ? 'md:text-right' : ''}`}>
                            <h3 className="text-lg font-semibold">{edu.level}</h3>
                            <p className="text-primary text-sm">{edu.field}</p>
                          </div>
                          {edu.percentage && (
                            <div className="flex items-center gap-1 text-primary bg-primary/10 px-3 py-1 rounded-full">
                              <TrendingUp className="w-4 h-4" />
                              <span className="font-semibold text-sm">{edu.percentage}%</span>
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className={`space-y-2 mb-4 ${isEven ? 'md:text-right' : ''}`}>
                          <a
                            href={edu.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm group"
                          >
                            <Building2 className="w-4 h-4" />
                            <span className="group-hover:underline">{edu.institution}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </a>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{edu.year}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <MapPin className="w-4 h-4" />
                            <span>{edu.location}</span>
                          </div>
                        </div>

                        {/* Achievement */}
                        <div className={`pt-4 border-t border-border ${isEven ? 'md:text-right' : ''}`}>
                          <p className="text-sm text-muted-foreground">
                            {edu.achievement}
                          </p>
                        </div>

                        {/* Action Button */}
                        <div className={`mt-4 ${isEven ? 'md:text-right' : ''}`}>
                          <a
                            href={edu.website}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="outline" size="sm" className="gap-2">
                              Visit Institute
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </a>
                        </div>
                      </motion.div>
                    </div>

                    {/* Empty space for alternating layout */}
                    <div className="hidden md:block md:w-[45%]" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Institutions Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">My Institutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Proud to be associated with these esteemed educational institutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.a
              href="https://www.sipnaengg.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sipna College of Engineering & Technology</h3>
              <p className="text-muted-foreground mb-4">Amravati, Maharashtra</p>
              <Button variant="outline" className="gap-2">
                Visit Website
                <ExternalLink className="w-4 h-4" />
              </Button>
            </motion.a>

            <motion.a
              href="https://mahahsscboard.in/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <School className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Maharashtra State Board</h3>
              <p className="text-muted-foreground mb-4">Secondary & Higher Secondary Education</p>
              <Button variant="outline" className="gap-2">
                Visit Website
                <ExternalLink className="w-4 h-4" />
              </Button>
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
}
