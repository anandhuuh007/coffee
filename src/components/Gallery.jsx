import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const galleryItems = [
    { label: 'Warm Interiors', sub: 'Reclaimed wood & warm lighting', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80' },
    { label: 'Garden Corner', sub: '50+ plants, natural light', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80' },
    { label: 'Book Nook', sub: '200+ books to browse', image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80' },
    { label: 'Live Music', sub: 'Every Friday evening', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80' },
    { label: 'Brew Bar', sub: 'Watch your coffee being made', image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80' },
];

const Gallery = () => {
    const constraintsRef = useRef(null);

    return (
        <section id="gallery" className="bg-[#1a0e06] overflow-hidden relative" style={{ padding: '120px 0' }}>
            <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-[600px] h-60 rounded-full bg-[#d4a853]/4 blur-3xl pointer-events-none" />

            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="text-center px-6"
                style={{ marginBottom: '48px' }}
            >
                <div className="flex items-center justify-center gap-4" style={{ marginBottom: '16px' }}>
                    <div className="w-10 h-[1px] bg-[#d4a853]" />
                    <span className="font-['DM_Sans'] text-[#d4a853] uppercase tracking-[0.2em] text-sm font-semibold">The Atmosphere</span>
                    <div className="w-10 h-[1px] bg-[#d4a853]" />
                </div>
                <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#f5efe6]" style={{ lineHeight: 1.15 }}>
                    A Space That <span className="italic text-[#d4a853]">Inspires You</span>
                </h2>
            </motion.div>

            {/* Drag Strip */}
            <div ref={constraintsRef} className="overflow-hidden w-full">
                <motion.div
                    drag="x"
                    dragConstraints={constraintsRef}
                    dragElastic={0.08}
                    dragTransition={{ bounceStiffness: 200, bounceDamping: 30 }}
                    className="flex w-max cursor-grab active:cursor-grabbing select-none"
                    style={{ gap: '16px', padding: '0 5%' }}
                >
                    {galleryItems.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' }}
                            whileHover={{ scale: 1.03 }}
                            className="relative flex-shrink-0 overflow-hidden border border-[#d4a853]/15"
                            style={{ width: '280px', borderRadius: '20px', aspectRatio: '3/4', minWidth: '280px' }}
                        >
                            <img
                                src={item.image} alt={item.label}
                                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                                draggable="false"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e06]/85 via-[#1a0e06]/20 to-transparent pointer-events-none" />
                            <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none" style={{ padding: '20px' }}>
                                <div className="w-8 h-[1px] bg-[#d4a853] mb-2 opacity-70" />
                                <h3 className="font-['Playfair_Display'] text-[#f5efe6] text-2xl font-bold leading-snug" style={{ marginBottom: '6px' }}>{item.label}</h3>
                                <p className="font-['DM_Sans'] text-[#f5efe6]/55 text-sm">{item.sub}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Drag hint */}
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="font-['DM_Sans'] text-[#f5efe6]/28 text-sm tracking-widest"
                style={{ marginTop: '20px', textAlign: 'center' }}
            >
                ← drag to explore →
            </motion.p>
        </section>
    );
};

export default Gallery;
