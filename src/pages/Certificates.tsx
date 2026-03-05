import { motion } from 'framer-motion';
import { 
  Award, Download, ExternalLink, Calendar, Building2,
  Trophy, Wrench
} from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const categoryIcons: Record<string, React.ElementType> = {
  'Technical': Wrench,
  'Sports': Trophy,
};

export default function Certificates() {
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
              My <span className="text-gradient">Certificates</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional certifications and achievements that validate my skills and knowledge
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {certificatesData.map((cert, index) => {
              const Icon = categoryIcons[cert.category] || Award;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  {/* Certificate Image */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/10 to-cyan-500/10 overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="gap-1">
                        <Icon className="w-3 h-3" />
                        {cert.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4" />
                      {cert.year}
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-1">{cert.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                      <Building2 className="w-4 h-4" />
                      {cert.issuer}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      {cert.description}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <a 
                        href={cert.image} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button variant="outline" className="w-full gap-2">
                          <ExternalLink className="w-4 h-4" />
                          View
                        </Button>
                      </a>
                      <a 
                        href={cert.image} 
                        download 
                        className="flex-1"
                      >
                        <Button className="w-full gap-2">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievement Stats */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">Certification Summary</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { 
                label: 'Total', 
                value: certificatesData.length,
                icon: Award 
              },
              { 
                label: 'Technical', 
                value: certificatesData.filter(c => c.category === 'Technical').length,
                icon: Wrench 
              },
              { 
                label: 'Sports', 
                value: certificatesData.filter(c => c.category === 'Sports').length,
                icon: Trophy 
              },
              { 
                label: 'Years', 
                value: '2023-2025',
                icon: Calendar 
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-5 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
