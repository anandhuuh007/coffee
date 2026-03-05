import React from 'react';
import { motion } from 'framer-motion';

const columnVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
    }),
};

const Footer = () => {
    return (
        <footer className="brewnara-footer bg-[#1a0e06] border-t border-[#d4a853]/10" style={{ padding: '64px 5% 32px' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

                {/* 4-Column Grid */}
                <div className="footer-grid grid grid-cols-2 md:grid-cols-4" style={{ gap: '40px', marginBottom: '48px' }}>

                    {/* Col 1 — Brand */}
                    <motion.div
                        custom={0} initial="hidden" whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }} variants={columnVariants}
                        className="col-span-2 md:col-span-1"
                    >
                        <a
                            href="/"
                            style={{ fontFamily: "'Dancing Script', cursive", fontSize: '2rem', letterSpacing: '0.03em', color: '#d4a853', display: 'block', marginBottom: '12px', lineHeight: 1 }}
                        >
                            Brewnara
                        </a>
                        <p className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm leading-relaxed" style={{ maxWidth: '260px' }}>
                            A specialty coffee house rooted in craft, community, and the quiet joy of a perfect cup.
                        </p>
                    </motion.div>

                    {/* Col 2 — Menu */}
                    <motion.div
                        custom={1} initial="hidden" whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }} variants={columnVariants}
                    >
                        <h4 className="font-['DM_Sans'] text-[#d4a853] text-xs uppercase font-semibold" style={{ letterSpacing: '0.15em', marginBottom: '20px' }}>Menu</h4>
                        <ul className="flex flex-col" style={{ gap: '12px' }}>
                            {['Hot Coffee', 'Cold Brews', 'Pastries', 'Seasonal'].map(item => (
                                <li key={item}>
                                    <a href="#menu" className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm hover:text-[#f5efe6] transition-colors duration-200">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Col 3 — Visit */}
                    <motion.div
                        custom={2} initial="hidden" whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }} variants={columnVariants}
                    >
                        <h4 className="font-['DM_Sans'] text-[#d4a853] text-xs uppercase font-semibold" style={{ letterSpacing: '0.15em', marginBottom: '20px' }}>Visit</h4>
                        <ul className="flex flex-col" style={{ gap: '12px' }}>
                            <li className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm leading-snug">
                                12, Church Street, Indiranagar<br />Bengaluru – 560038
                            </li>
                            <li>
                                <a href="tel:+918012345678" className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm hover:text-[#f5efe6] transition-colors duration-200">
                                    +91 80 1234 5678
                                </a>
                            </li>
                            <li>
                                <a href="mailto:hello@brewnara.in" className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm hover:text-[#f5efe6] transition-colors duration-200">
                                    hello@brewnara.in
                                </a>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Col 4 — Follow */}
                    <motion.div
                        custom={3} initial="hidden" whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }} variants={columnVariants}
                    >
                        <h4 className="font-['DM_Sans'] text-[#d4a853] text-xs uppercase font-semibold" style={{ letterSpacing: '0.15em', marginBottom: '20px' }}>Follow</h4>
                        <ul className="flex flex-col" style={{ gap: '12px' }}>
                            {[{ label: 'Instagram', href: '#' }, { label: 'Facebook', href: '#' }, { label: 'Zomato', href: '#' }, { label: 'Google Maps', href: '#' }].map(link => (
                                <li key={link.label}>
                                    <a href={link.href} className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm hover:text-[#f5efe6] transition-colors duration-200">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#f5efe6]/8" style={{ paddingTop: '24px' }}>
                    <p className="font-['DM_Sans'] text-[#f5efe6]/35 text-xs">© 2025 Brewnara. All rights reserved.</p>
                    <p className="font-['DM_Sans'] text-[#f5efe6]/35 text-xs">
                        Built with ❤️ by <span className="text-[#d4a853] font-semibold">Duoweb</span>
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
