import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import CoffeeCup3D from '../three/CoffeeCup3D';

const BADGE_IMG_1 = 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=80&q=80';
const BADGE_IMG_2 = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80&q=80';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};
const floatA = { y: [-10, 10, -10], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' } };
const floatB = { y: [10, -10, 10], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } };

const Hero = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 2200);
        return () => clearTimeout(t);
    }, []);

    return (
        <>
            {/* Full Page Loader */}
            <AnimatePresence>
                {loading && (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.7 } }}
                        style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#1a0e06', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px', padding: '24px' }}
                    >
                        <motion.h1
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(3rem, 8vw, 5.5rem)', color: '#d4a853', margin: 0 }}
                        >
                            Brewnara
                        </motion.h1>
                        <div style={{ width: '320px', height: '3px', background: 'rgba(139,94,60,0.3)', borderRadius: '99px', overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 2, ease: 'easeInOut' }}
                                style={{ height: '100%', background: '#d4a853', borderRadius: '99px' }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Section */}
            <section
                id="hero"
                style={{
                    position: 'relative',
                    minHeight: '100vh',
                    width: '100%',
                    background: '#1a0e06',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    paddingTop: '100px',
                    paddingLeft: '60px',
                    paddingRight: '60px',
                    boxSizing: 'border-box',
                }}
                className="max-md:!px-6 max-md:!pt-[100px] max-md:!pb-[60px]"
            >
                {/* Radial glow background */}
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 70% at 65% 50%, rgba(212,168,83,0.13) 0%, rgba(26,14,6,1) 70%)' }} />
                    <div
                        style={{
                            position: 'absolute', inset: 0, opacity: 0.04,
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                        }}
                    />
                </div>

                {/* Two-column grid */}
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '48px',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 10,
                }}
                    className="hero-grid max-lg:!grid-cols-1"
                >
                    {/* LEFT: Text */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={loading ? 'hidden' : 'visible'}
                        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', maxWidth: '560px', paddingTop: '60px', marginTop: '-60px' }}
                        className="hero-text-col"
                    >
                        {/* Eyebrow */}
                        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                            <div style={{ width: '48px', height: '1px', background: '#d4a853', flexShrink: 0 }} />
                            <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#d4a853', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', fontWeight: 600, margin: 0, whiteSpace: 'nowrap' }}>
                                Est. 2019 · Specialty Coffee
                            </p>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            variants={itemVariants}
                            style={{ fontFamily: "'Playfair Display', serif", color: '#f5efe6', lineHeight: 1.08, marginBottom: '24px', fontSize: 'clamp(3rem, 5.5vw, 5.5rem)', margin: '0 0 24px 0' }}
                        >
                            Where Every Sip Tells
                            <span style={{ display: 'block', fontStyle: 'italic', color: '#d4a853', marginTop: '8px' }}>A Story</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            variants={itemVariants}
                            style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,239,230,0.65)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '440px', margin: '0 0 40px 0' }}
                        >
                            Experience the finest hand-roasted beans sourced from ethical farms around the globe — curated for the modern coffee connoisseur.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div variants={itemVariants} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                            <button
                                style={{
                                    background: '#d4a853', color: '#1a0e06',
                                    padding: '14px 32px', borderRadius: '50px',
                                    fontFamily: 'DM Sans, sans-serif', fontWeight: 600,
                                    fontSize: '0.88rem', letterSpacing: '0.06em',
                                    whiteSpace: 'nowrap', border: 'none', cursor: 'pointer',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                }}
                                onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 0 22px rgba(212,168,83,0.45)'; }}
                                onMouseLeave={e => { e.target.style.transform = ''; e.target.style.boxShadow = ''; }}
                            >
                                Explore Menu
                            </button>
                            <button
                                style={{
                                    background: 'transparent', color: '#f5efe6',
                                    padding: '14px 32px', borderRadius: '50px',
                                    fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
                                    fontSize: '0.88rem', letterSpacing: '0.06em',
                                    whiteSpace: 'nowrap', border: '1.5px solid rgba(245,239,230,0.3)', cursor: 'pointer',
                                    transition: 'border-color 0.2s, color 0.2s',
                                }}
                                onMouseEnter={e => { e.target.style.borderColor = '#d4a853'; e.target.style.color = '#d4a853'; }}
                                onMouseLeave={e => { e.target.style.borderColor = 'rgba(245,239,230,0.3)'; e.target.style.color = '#f5efe6'; }}
                            >
                                Our Story
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT: 3D + Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: loading ? 0 : 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        style={{ position: 'relative', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'visible' }}
                        className="hero-right-col"
                    >
                        {/* 3D Canvas */}
                        <div style={{ position: 'absolute', inset: 0, transform: 'scale(1.3)', transformOrigin: 'center', cursor: 'grab' }}>
                            <Canvas camera={{ position: [0, 1.5, 4.5], fov: 45 }}>
                                <CoffeeCup3D />
                                <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 2.2} />
                            </Canvas>
                        </div>

                        {/* Badge 1 — “4.9 ★ Customer Rating” */}
                        <motion.div
                            animate={floatA}
                            style={{
                                position: 'absolute',
                                bottom: '80px', left: '-16px',
                                zIndex: 10,
                                background: '#d4a853',
                                borderRadius: '16px',
                                padding: '10px 16px',
                                boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                                display: 'flex', alignItems: 'center', gap: '10px',
                                maxWidth: '140px', width: 'fit-content',
                            }}
                            className="hero-badge-rating"
                        >
                            <img
                                src={BADGE_IMG_1} alt="Customer"
                                loading="lazy"
                                onError={(e) => { e.target.style.display = 'none'; }}
                                style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(26,14,6,0.2)', flexShrink: 0 }}
                            />
                            <div>
                                <p style={{ fontFamily: "'Playfair Display', serif", color: '#1a0e06', fontSize: '1.3rem', fontWeight: 700, margin: 0, lineHeight: 1 }}>4.9 ★</p>
                                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(26,14,6,0.72)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginTop: '3px' }}>Customer Rating</p>
                            </div>
                        </motion.div>

                        {/* Badge 2 — top-right: "Daily Specials" — positioned below navbar */}
                        <motion.div
                            animate={floatB}
                            style={{
                                position: 'absolute',
                                top: '80px', right: '-20px',
                                zIndex: 10,
                                background: 'rgba(26,14,6,0.85)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(212,168,83,0.4)',
                                borderRadius: '16px',
                                padding: '14px 18px',
                                boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                                display: 'flex', alignItems: 'center', gap: '12px',
                                maxWidth: '190px',
                            }}
                            className="hero-badge-specials"
                        >
                            <img
                                src={BADGE_IMG_2} alt="Daily Specials"
                                loading="lazy"
                                onError={(e) => { e.target.style.display = 'none'; }}
                                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(212,168,83,0.3)', flexShrink: 0 }}
                            />
                            <div>
                                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#d4a853', fontSize: '0.85rem', fontWeight: 700, margin: 0, lineHeight: 1 }}>Daily Specials</p>
                                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,239,230,0.55)', fontSize: '0.7rem', marginTop: '4px' }}>New drinks every week</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Hero;
