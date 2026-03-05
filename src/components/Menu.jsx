import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
    { name: "Signature Espresso", cat: "hot", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80", desc: "Double shot, rich crema, velvety finish.", price: "₹120", tag: "Bestseller", tagType: "hot" },
    { name: "Matcha Latte", cat: "hot", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80", desc: "Ceremonial matcha, oat milk foam, vanilla.", price: "₹195", tag: "New", tagType: "new" },
    { name: "Cold Brew Tonic", cat: "cold", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80", desc: "18-hour cold brew over tonic, citrus twist.", price: "₹220", tag: "Premium", tagType: "default" },
    { name: "Rose Cardamom Latte", cat: "hot", image: "https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=400&q=80", desc: "Espresso with rose water and cardamom.", price: "₹210", tag: "New", tagType: "new" },
    { name: "Butter Croissant", cat: "food", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80", desc: "72-hour dough, baked fresh every morning.", price: "₹95", tag: "Fresh Daily", tagType: "hot" },
    { name: "Brown Sugar Frappe", cat: "cold", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80", desc: "Blended espresso, brown sugar syrup, oat milk.", price: "₹250", tag: "Popular", tagType: "default" },
    { name: "Basque Cheesecake", cat: "food", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", desc: "Burnt exterior, silky cream cheese center.", price: "₹160", tag: "Chef's Pick", tagType: "default" },
    { name: "Flat White", cat: "hot", image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&q=80", desc: "Ristretto with velvety microfoam.", price: "₹175", tag: "Hot", tagType: "hot" },
];

const tabs = [
    { label: 'All', value: 'all' },
    { label: 'Hot Coffee', value: 'hot' },
    { label: 'Cold Brews', value: 'cold' },
    { label: 'Bites & Pastries', value: 'food' },
];

const tagStyles = {
    hot: 'bg-red-950/60 text-red-300 border border-red-800/40',
    new: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40',
    default: 'bg-[#4a2c12]/70 text-[#d4a853] border border-[#d4a853]/30',
};

const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' } }),
};

const MenuCard = ({ item, index }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        cardRef.current.style.setProperty('--gx', `${e.clientX - rect.left}px`);
        cardRef.current.style.setProperty('--gy', `${e.clientY - rect.top}px`);
    };
    const handleMouseLeave = () => {
        cardRef.current.style.setProperty('--gx', '50%');
        cardRef.current.style.setProperty('--gy', '50%');
    };

    return (
        <motion.div
            ref={cardRef}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative rounded-2xl overflow-hidden border border-[#f5efe6]/6 bg-[#4a2c12]/20 backdrop-blur-sm flex flex-col hover:-translate-y-1.5 hover:border-[#d4a853]/40 hover:shadow-[0_8px_30px_rgba(212,168,83,0.18)] transition-all duration-300 cursor-default"
            style={{ '--gx': '50%', '--gy': '50%' }}
        >
            {/* Radial glow */}
            <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-2xl"
                style={{ background: 'radial-gradient(circle 130px at var(--gx) var(--gy), rgba(212,168,83,0.1), transparent 80%)' }}
            />

            {/* Image */}
            <div className="relative overflow-hidden shrink-0" style={{ height: '200px' }}>
                <img
                    src={item.image} alt={item.name}
                    loading="lazy"
                    onError={(e) => { e.target.style.display = 'none'; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e06]/80 via-transparent to-transparent" />
            </div>

            {/* Body */}
            <div className="relative z-10 flex flex-col flex-1" style={{ padding: '20px' }}>
                <div className="flex items-start justify-between gap-2" style={{ marginBottom: '8px' }}>
                    <h3 className="font-['Playfair_Display'] text-[#f5efe6] text-lg leading-snug">{item.name}</h3>
                    <span className={`text-[10px] uppercase tracking-wider font-['DM_Sans'] font-semibold px-2 py-1 rounded-full shrink-0 ${tagStyles[item.tagType]}`}>
                        {item.tag}
                    </span>
                </div>

                <p className="font-['DM_Sans'] text-[#f5efe6]/50 text-sm flex-1" style={{ lineHeight: 1.6, marginBottom: '16px' }}>
                    {item.desc}
                </p>

                <div className="flex items-center justify-between border-t border-[#f5efe6]/8" style={{ marginTop: 'auto', paddingTop: '12px' }}>
                    <span className="font-['Playfair_Display'] text-[#d4a853] text-xl font-semibold">{item.price}</span>
                    <button
                        className="font-['DM_Sans'] text-[#d4a853] border border-[#d4a853]/40 hover:bg-[#d4a853] hover:text-[#1a0e06] transition-all duration-200"
                        style={{ padding: '8px 20px', borderRadius: '50px', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.04em', whiteSpace: 'nowrap', minWidth: '72px', textAlign: 'center' }}
                    >
                        Add +
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const Menu = () => {
    const [activeTab, setActiveTab] = useState('all');
    const filtered = activeTab === 'all' ? menuItems : menuItems.filter(i => i.cat === activeTab);

    return (
        <section id="menu" className="bg-[#1a0e06] relative overflow-hidden">
            <div className="absolute right-0 top-1/3 w-96 h-96 rounded-full bg-[#d4a853]/5 blur-3xl pointer-events-none" />

            <div className="section-wrapper">
                {/* Header */}
                <div className="text-center" style={{ marginBottom: '56px' }}>
                    <div className="flex items-center justify-center gap-4" style={{ marginBottom: '16px' }}>
                        <div className="w-10 h-[1px] bg-[#d4a853]" />
                        <span className="font-['DM_Sans'] text-[#d4a853] uppercase tracking-[0.2em] text-sm font-semibold">Our Offerings</span>
                        <div className="w-10 h-[1px] bg-[#d4a853]" />
                    </div>
                    <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#f5efe6]" style={{ lineHeight: 1.15 }}>
                        Crafted with <span className="italic text-[#d4a853]">Love & Precision</span>
                    </h2>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center" style={{ gap: '10px', marginBottom: '40px' }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab.value)}
                            className={`rounded-full font-['DM_Sans'] font-medium transition-all duration-300 ${activeTab === tab.value
                                ? 'bg-[#d4a853] text-[#1a0e06]'
                                : 'border border-[#f5efe6]/20 text-[#f5efe6]/60 hover:border-[#d4a853]/50 hover:text-[#d4a853]'
                                }`}
                            style={{ padding: '10px 22px', fontSize: '0.8rem', letterSpacing: '0.06em', whiteSpace: 'nowrap', minWidth: 'fit-content' }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                        style={{ gap: '20px' }}
                    >
                        {filtered.map((item, i) => (
                            <MenuCard key={item.name} item={item} index={i} />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Menu;
