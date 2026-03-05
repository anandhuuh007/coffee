import React, { useState } from 'react';
import { motion } from 'framer-motion';

const hours = [
    { day: 'Mon–Fri', time: '7:00 AM – 10:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 11:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 9:00 PM' },
];

const CTA = () => {
    const [email, setEmail] = useState('');

    return (
        <section id="cta" className="bg-[#1a0e06] relative overflow-hidden">
            {/* Radial glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(212,168,83,0.12)_0%,rgba(26,14,6,0)_70%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_60%,rgba(139,94,60,0.1)_0%,rgba(26,14,6,0)_70%)]" />
            </div>

            <div className="section-wrapper">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="relative z-10 text-center"
                    style={{ maxWidth: '680px', margin: '0 auto' }}
                >
                    {/* Label */}
                    <div className="flex items-center justify-center gap-4" style={{ marginBottom: '16px' }}>
                        <div className="w-10 h-[1px] bg-[#d4a853]" />
                        <span className="font-['DM_Sans'] text-[#d4a853] uppercase tracking-[0.2em] text-sm font-semibold">Join Us</span>
                        <div className="w-10 h-[1px] bg-[#d4a853]" />
                    </div>

                    {/* Heading */}
                    <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-[#f5efe6]" style={{ lineHeight: 1.15, marginBottom: '24px' }}>
                        Your Best Morning Starts
                        <span className="block italic text-[#d4a853]">Here</span>
                    </h2>

                    {/* Sub */}
                    <p className="font-['DM_Sans'] text-[#f5efe6]/60 text-lg leading-relaxed" style={{ maxWidth: '520px', margin: '0 auto 40px' }}>
                        Subscribe for exclusive offers, seasonal menu previews, and early access to our events. One email. Worth every word.
                    </p>

                    {/* Email Row */}
                    <div
                        className="flex flex-col sm:flex-row"
                        style={{ gap: '12px', marginBottom: '48px', maxWidth: '480px', margin: '0 auto 48px', alignItems: 'center' }}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email address"
                            className="bg-[#4a2c12]/30 border border-[#f5efe6]/15 focus:border-[#d4a853] text-[#f5efe6] font-['DM_Sans'] outline-none transition-colors duration-300"
                            style={{
                                padding: '16px 24px',
                                borderRadius: '50px',
                                fontSize: '0.9rem',
                                width: '100%',
                                minHeight: '52px',
                                color: '#f5efe6',
                                caretColor: '#d4a853',
                            }}
                        />
                        <motion.button
                            animate={{ boxShadow: ['0 0 0px rgba(212,168,83,0)', '0 0 18px rgba(212,168,83,0.45)', '0 0 0px rgba(212,168,83,0)'] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                            whileHover={{ y: -3, boxShadow: '0 0 28px rgba(212,168,83,0.6)' }}
                            className="bg-[#d4a853] text-[#1a0e06] font-['DM_Sans'] w-full sm:w-auto"
                            style={{
                                padding: '16px 36px',
                                borderRadius: '50px',
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                letterSpacing: '0.05em',
                                whiteSpace: 'nowrap',
                                minHeight: '52px',
                                minWidth: '120px',
                                flexShrink: 0,
                                border: 'none',
                                cursor: 'pointer',
                            }}
                        >
                            Join Now
                        </motion.button>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-[#f5efe6]/8" style={{ marginBottom: '40px' }} />

                    {/* Hours */}
                    <div className="cta-hours flex flex-col sm:flex-row justify-center" style={{ gap: '48px' }}>
                        {hours.map((h) => (
                            <div key={h.day} className="text-center">
                                <p className="font-['Playfair_Display'] text-[#f5efe6] text-lg font-semibold" style={{ marginBottom: '4px' }}>{h.day}</p>
                                <p className="font-['DM_Sans'] text-[#f5efe6]/45 text-sm">{h.time}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
