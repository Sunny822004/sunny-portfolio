import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Image as ImageIcon, User, GraduationCap, Plane, Trophy, 
  Camera, FolderOpen, Wrench
} from 'lucide-react';
import { galleryData } from '../data/portfolioData';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { Button } from '@/components/ui/button';

const categories = [
  { id: 'all', label: 'All', icon: FolderOpen },
  { id: 'Projects', label: 'Projects', icon: Wrench },
  { id: 'Sports', label: 'Sports', icon: Trophy },
  { id: 'College', label: 'College', icon: GraduationCap },
  { id: 'Travel', label: 'Travel', icon: Plane },
  { id: 'Personal', label: 'Personal', icon: User },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === 'all' 
    ? galleryData 
    : galleryData.filter(img => img.category === selectedCategory);

  const lightboxSlides = filteredImages.map(img => ({
    src: img.src,
    alt: img.caption,
  }));

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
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
              Photo <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of memories from my personal life, college, travels, and achievements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </Button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-muted"
                >
                  <img
                    src={image.src}
                    alt={image.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <span className="inline-block px-2 py-0.5 bg-primary/80 text-white text-xs rounded mb-1">
                        {image.category}
                      </span>
                      <p className="text-white text-xs font-medium line-clamp-2">{image.caption}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No photos in this category yet</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">Gallery Stats</h2>
          </motion.div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {[
              { label: 'Total', value: galleryData.length, icon: ImageIcon },
              { label: 'Projects', value: galleryData.filter(i => i.category === 'Projects').length, icon: Wrench },
              { label: 'Sports', value: galleryData.filter(i => i.category === 'Sports').length, icon: Trophy },
              { label: 'College', value: galleryData.filter(i => i.category === 'College').length, icon: GraduationCap },
              { label: 'Travel', value: galleryData.filter(i => i.category === 'Travel').length, icon: Plane },
              { label: 'Personal', value: galleryData.filter(i => i.category === 'Personal').length, icon: User },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card border border-border rounded-xl p-4 text-center"
                >
                  <Icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <div className="text-xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={lightboxSlides}
        index={currentImageIndex}
        on={{ view: ({ index }) => setCurrentImageIndex(index) }}
      />
    </div>
  );
}
