import React from 'react';
import { motion } from 'framer-motion';

const statCards = [
    {
        id: 1,
        img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80',
        number: '12+',
        label: 'Countries Sourced From',
        tall: true,
    },
    {
        id: 2,
        img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
        number: '500+',
        label: 'Daily Cups Brewed',
        tall: false,
    },
    {
        id: 3,
        img: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400&q=80',
        number: '8',
        label: 'Awards Won',
        tall: false,
    },
];

const features = [
    {
        img: 'https://images.unsplash.com/photo-1592415499556-74fcb9f18667?w=100&q=80',
        title: 'Ethically Sourced',
        desc: 'Direct trade with farmers who share our values.',
    },
    {
        img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80',
        title: 'Roasted In-House',
        desc: 'Small batches roasted every 48 hours for peak freshness.',
    },
    {
        img: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=100&q=80',
        title: 'Zero Waste Goal',
        desc: 'Compostable packaging and reusable programs.',
    },
];

const cardVariants = {
    hidden: { opacity: 0, x: -48 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.65, delay: i * 0.15, ease: 'easeOut' } }),
};
const rightVariants = {
    hidden: { opacity: 0, x: 48 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.15 + i * 0.1, ease: 'easeOut' } }),
};

const imgProps = (alt) => ({
    alt,
    loading: 'lazy',
    onError: (e) => { e.target.style.display = 'none'; },
    style: { objectFit: 'cover', width: '100%', height: '100%' },
});

const About = () => {
    return (
        <section id="about" className="bg-[#1a0e06] relative overflow-hidden">
            <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#d4a853]/5 blur-3xl pointer-events-none" />

            <div className="section-wrapper">
                <div className="about-main-grid grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '80px' }}>

                    {/* LEFT: Stat Cards */}
                    <div className="about-stat-grid grid grid-cols-2 grid-rows-2" style={{ gap: '16px', height: '520px' }}>

                        {/* Card 1 — tall */}
                        <motion.div
                            custom={0} initial="hidden" whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }} variants={cardVariants}
                            className="about-stat-card-tall row-span-2 rounded-2xl overflow-hidden relative group hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_rgba(212,168,83,0.5),0_8px_30px_rgba(212,168,83,0.15)] transition-all duration-300 cursor-default"
                            style={{ minHeight: '340px' }}
                        >
                            <img src={statCards[0].img} className="absolute inset-0" {...imgProps(statCards[0].label)} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e06]/90 via-[#1a0e06]/40 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 z-10" style={{ padding: '28px' }}>
                                <p className="font-['DM_Sans'] text-[#d4a853] text-xs uppercase tracking-[0.18em] font-semibold mb-1">Sourced</p>
                                <h3 className="font-['Playfair_Display'] text-5xl text-[#f5efe6] font-bold leading-none mb-1">{statCards[0].number}</h3>
                                <p className="font-['DM_Sans'] text-[#f5efe6]/70 text-sm">{statCards[0].label}</p>
                            </div>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div
                            custom={1} initial="hidden" whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }} variants={cardVariants}
                            className="about-stat-card-sm rounded-2xl overflow-hidden relative group hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_rgba(212,168,83,0.5),0_8px_30px_rgba(212,168,83,0.15)] transition-all duration-300 cursor-default"
                            style={{ minHeight: '160px' }}
                        >
                            <img src={statCards[1].img} className="absolute inset-0" {...imgProps(statCards[1].label)} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e06]/85 via-[#1a0e06]/30 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 z-10" style={{ padding: '28px' }}>
                                <h3 className="font-['Playfair_Display'] text-4xl text-[#f5efe6] font-bold leading-none mb-1">{statCards[1].number}</h3>
                                <p className="font-['DM_Sans'] text-[#f5efe6]/65 text-xs">{statCards[1].label}</p>
                            </div>
                        </motion.div>

                        {/* Card 3 */}
                        <motion.div
                            custom={2} initial="hidden" whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }} variants={cardVariants}
                            className="about-stat-card-sm rounded-2xl overflow-hidden relative group hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_rgba(212,168,83,0.5),0_8px_30px_rgba(212,168,83,0.15)] transition-all duration-300 cursor-default"
                            style={{ minHeight: '160px' }}
                        >
                            <img src={statCards[2].img} className="absolute inset-0" {...imgProps(statCards[2].label)} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e06]/85 via-[#1a0e06]/30 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 z-10" style={{ padding: '28px' }}>
                                <h3 className="font-['Playfair_Display'] text-4xl text-[#f5efe6] font-bold leading-none mb-1">{statCards[2].number}</h3>
                                <p className="font-['DM_Sans'] text-[#f5efe6]/65 text-xs">{statCards[2].label}</p>
                            </div>
                        </motion.div>

                    </div>

                    {/* RIGHT: Text */}
                    <motion.div
                        initial="hidden" whileInView="visible"
                        viewport={{ once: true, amount: 0.25 }} variants={rightVariants}
                        className="flex flex-col justify-center"
                    >
                        <div className="flex items-center gap-4" style={{ marginBottom: '16px' }}>
                            <div className="w-10 h-[1px] bg-[#d4a853]" />
                            <span className="font-['DM_Sans'] text-[#d4a853] uppercase tracking-[0.2em] text-xs font-semibold">Our Story</span>
                        </div>

                        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#f5efe6]" style={{ lineHeight: 1.15, marginBottom: '24px' }}>
                            Passion in Every
                            <span className="block italic text-[#d4a853]">Precious Drop</span>
                        </h2>

                        <p className="font-['DM_Sans'] text-[#f5efe6]/60 text-lg" style={{ lineHeight: 1.8, marginBottom: '16px' }}>
                            Brewnara was born from a simple belief — coffee is more than a drink. It's a ritual, a connection, a moment worth slowing down for. Since 2019, we've been on a mission to bring extraordinary cups to everyday lives.
                        </p>
                        <p className="font-['DM_Sans'] text-[#f5efe6]/60 text-lg" style={{ lineHeight: 1.8, marginBottom: '40px' }}>
                            We work directly with small-batch farmers across 12 countries, building relationships rooted in respect, transparency, and a shared love for the craft.
                        </p>

                        <div className="flex flex-col" style={{ gap: '20px' }}>
                            {features.map((f, i) => (
                                <motion.div
                                    key={f.title}
                                    custom={i} initial="hidden" whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }} variants={featureVariants}
                                    className="flex items-start"
                                    style={{ gap: '16px', padding: '16px 0', borderBottom: i < features.length - 1 ? '1px solid rgba(245,239,230,0.06)' : 'none' }}
                                >
                                    <img
                                        src={f.img}
                                        className="rounded-xl border border-[#d4a853]/20"
                                        {...imgProps(f.title)}
                                        style={{ objectFit: 'cover', width: '48px', height: '48px', flexShrink: 0, borderRadius: '12px', border: '1px solid rgba(212,168,83,0.2)' }}
                                    />
                                    <div>
                                        <h4 className="font-['DM_Sans'] font-semibold text-[#f5efe6] text-sm mb-1">{f.title}</h4>
                                        <p className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm leading-relaxed">{f.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
