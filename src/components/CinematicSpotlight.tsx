'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const images = [
  { src: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg", className: "col-span-2 row-span-1" }, // Large Left
  { src: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg", className: "col-span-1 row-span-2" }, // Tall Right
  { src: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg", className: "col-span-1 row-span-1" }, // Small Bottom 1
  { src: "https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg", className: "col-span-1 row-span-1" }, // Small Bottom 2
];

export default function BentoSpotlight() {
  return (
    <section className="py-24 bg-admin-primary">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* The Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-3xl group ${img.className} hidden md:block`}
            >
              <Image
                src={img.src}
                alt="Gallery Item"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay for depth */}
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
            </motion.div>
          ))}
          
          {/* Mobile Fallback: Just stacks them nicely */}
          <div className="md:hidden space-y-4">
             {images.map((img, i) => (
                <div key={i} className="relative h-64 rounded-2xl overflow-hidden">
                    <Image src={img.src} alt="Gallery" fill className="object-cover" />
                </div>
             ))}
          </div>

        </div>
      </div>
    </section>
  );
}