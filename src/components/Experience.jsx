import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    { number: '01', title: 'Select & Source', desc: 'We visit farms personally, cupping hundreds of lots to find the finest beans.' },
    { number: '02', title: 'Roast In-House', desc: 'Small batches roasted every 48 hours in our on-site roastery for peak freshness.' },
    { number: '03', title: 'Craft Your Cup', desc: 'Our baristas train for 6 months before they serve a single cup to a guest.' },
    { number: '04', title: 'Served With Care', desc: 'Every cup is served with intention, warmth, and a story worth sharing.' },
];

const testimonials = [
    {
        avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80',
        quote: 'Brewnara changed how I think about coffee. The rose cardamom latte is something I dream about.',
        name: 'Priya Nair', role: 'Regular since Day 1', stars: 5, ml: '0px',
    },
    {
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
        quote: 'The cold brew tonic is addictive. My go-to work spot now.',
        name: 'Arjun Sharma', role: 'Freelance Designer', stars: 5, ml: '40px',
    },
    {
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
        quote: "Best Basque cheesecake I've had outside Spain. Paired with espresso — perfection.",
        name: 'Fatima Khan', role: 'Food Blogger', stars: 5, ml: '20px',
    },
];

const stepVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.6, delay: i * 0.14, ease: 'easeOut' } }),
};
const testimonialVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.6, delay: i * 0.18, ease: 'easeOut' } }),
};

const Experience = () => {
    return (
        <section id="experience" className="bg-[#1a0e06] relative overflow-hidden">
            <div className="absolute left-1/4 bottom-0 w-96 h-96 rounded-full bg-[#d4a853]/5 blur-3xl pointer-events-none" />

            <div className="section-wrapper">
                <div className="exp-grid grid grid-cols-1 lg:grid-cols-2 items-start" style={{ gap: '80px' }}>

                    {/* ── LEFT: Steps ── */}
                    <div>
                        <div className="flex items-center gap-4" style={{ marginBottom: '16px' }}>
                            <div className="w-10 h-[1px] bg-[#d4a853]" />
                            <span className="font-['DM_Sans'] text-[#d4a853] uppercase tracking-[0.2em] text-xs font-semibold">The Process</span>
                        </div>

                        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#f5efe6]" style={{ lineHeight: 1.15, marginBottom: '24px' }}>
                            From Bean to
                            <span className="block italic text-[#d4a853]">Beautiful Cup</span>
                        </h2>

                        <p className="font-['DM_Sans'] text-[#f5efe6]/58 text-lg" style={{ lineHeight: 1.75, marginBottom: '48px', maxWidth: '420px' }}>
                            Every cup we serve is the result of a meticulous journey — from ethical sourcing to the final pour.
                        </p>

                        <div className="flex flex-col">
                            {steps.map((step, i) => (
                                <motion.div
                                    key={step.number}
                                    custom={i}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={stepVariants}
                                    className="group flex items-start border-b border-[#f5efe6]/8 last:border-b-0"
                                    style={{ padding: '24px 0', gap: '20px' }}
                                >
                                    <span
                                        className="font-['Playfair_Display'] font-bold text-[#d4a853] opacity-[0.12] group-hover:opacity-40 transition-opacity duration-300 leading-none select-none shrink-0 text-right"
                                        style={{ fontSize: '3.5rem', width: '5rem' }}
                                    >
                                        {step.number}
                                    </span>
                                    <div className="pt-1">
                                        <h4 className="font-['Playfair_Display'] text-xl text-[#f5efe6] mb-1">{step.title}</h4>
                                        <p className="font-['DM_Sans'] text-[#f5efe6]/52 text-sm leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Testimonials ── */}
                    <div className="flex flex-col lg:pt-24" style={{ gap: '0px' }}>
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={t.name}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={testimonialVariants}
                                className="exp-testimonial hover:translate-x-2 transition-transform duration-300"
                                style={{ marginLeft: t.ml, marginBottom: '16px' }}
                            >
                                <div
                                    className="relative bg-[#4a2c12]/25 backdrop-blur-sm border border-[#f5efe6]/8 hover:border-[#d4a853]/40 rounded-2xl transition-colors duration-300"
                                    style={{ padding: '28px' }}
                                >
                                    <span className="font-['Playfair_Display'] text-7xl text-[#d4a853] absolute -top-4 left-6 leading-none select-none opacity-60">"</span>

                                    <p className="font-['Playfair_Display'] italic text-[#f5efe6]/82 text-lg leading-relaxed mb-5 pt-4">
                                        "{t.quote}"
                                    </p>

                                    <div className="flex items-center justify-between flex-wrap gap-3">
                                        <div className="flex items-center" style={{ gap: '12px', alignItems: 'center' }}>
                                            <img
                                                src={t.avatar} alt={t.name}
                                                className="rounded-full object-cover border-2 border-[#d4a853]/30 shrink-0"
                                                style={{ width: '44px', height: '44px', borderRadius: '50%' }}
                                            />
                                            <div>
                                                <p className="font-['DM_Sans'] text-[#f5efe6] text-sm font-semibold leading-tight">{t.name}</p>
                                                <p className="font-['DM_Sans'] text-[#f5efe6]/42 text-xs mt-0.5">{t.role}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-0.5">
                                            {Array.from({ length: t.stars }).map((_, si) => (
                                                <span key={si} className="text-[#d4a853] text-sm">★</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Experience;
