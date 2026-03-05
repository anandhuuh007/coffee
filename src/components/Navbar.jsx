import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const navLinks = ['About', 'Menu', 'Experience', 'Gallery'];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const onOver = (e) => setIsHovering(!!(e.target.closest('a') || e.target.closest('button')));
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0 },
  };
  const mobileMenuVariants = {
    hidden: { opacity: 0, y: '-100%' },
    visible: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.5, staggerChildren: 0.1, delayChildren: 0.2 } },
    exit: { opacity: 0, y: '-100%', transition: { type: 'tween', duration: 0.4 } },
  };
  const mobileItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* Custom Cursor */}
      <div className="pointer-events-none fixed inset-0 hidden lg:block" style={{ zIndex: 2000 }}>
        <motion.div
          className="fixed left-0 top-0 w-3 h-3 bg-[#d4a853] rounded-full pointer-events-none"
          animate={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }}
          transition={{ type: 'tween', ease: 'backOut', duration: 0 }}
        />
        <motion.div
          className="fixed left-0 top-0 border border-[#d4a853] rounded-full pointer-events-none"
          animate={{
            x: mousePosition.x - (isHovering ? 24 : 18),
            y: mousePosition.y - (isHovering ? 24 : 18),
            width: isHovering ? 48 : 36,
            height: isHovering ? 48 : 36,
          }}
          transition={{ type: 'tween', ease: 'backOut', duration: 0.15 }}
        />
      </div>

      {/* Navbar */}
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className="brewnara-nav"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '72px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          padding: '0 60px',
          transition: 'background 0.3s, border-color 0.3s',
          background: isScrolled ? 'rgba(26,14,6,0.88)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(212,168,83,0.2)' : '1px solid transparent',
        }}
      >
        {/* Logo */}
        <motion.a
          href="/"
          variants={itemVariants}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: '1.9rem',
            color: '#d4a853',
            letterSpacing: '0.03em',
            marginRight: 'auto',
            lineHeight: 1,
            textDecoration: 'none',
          }}
        >
          Brewnara
        </motion.a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center" style={{ gap: '2.5rem' }}>
          {navLinks.map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              variants={itemVariants}
              className="group relative font-['DM_Sans'] text-[#f5efe6] hover:text-[#d4a853] transition-colors"
              style={{ fontSize: '0.92rem', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              {link}
              <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-[#d4a853] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}

          {/* Visit Us CTA */}
          <motion.button
            variants={itemVariants}
            className="bg-[#d4a853] text-[#1a0e06] font-['DM_Sans'] hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(212,168,83,0.5)] transition-all duration-300"
            style={{
              padding: '10px 28px',
              borderRadius: '50px',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Visit Us
          </motion.button>
        </div>

        {/* Hamburger — mobile */}
        <button
          className="md:hidden text-[#d4a853] z-50 relative flex flex-col justify-center items-center"
          style={{ width: '32px', height: '32px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <div style={{ width: '24px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <span style={{ display: 'block', height: '2px', width: '100%', background: '#d4a853', transition: 'all 0.3s', transform: isOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
            <span style={{ display: 'block', height: '2px', width: '100%', background: '#d4a853', transition: 'all 0.3s', opacity: isOpen ? 0 : 1 }} />
            <span style={{ display: 'block', height: '2px', width: '100%', background: '#d4a853', transition: 'all 0.3s', transform: isOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
          </div>
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            style={{ position: 'fixed', inset: 0, zIndex: 999, background: '#1a0e06', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', textAlign: 'center', width: '100%', maxWidth: '340px', padding: '0 24px' }}>
              {navLinks.map((link) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  variants={mobileItemVariants}
                  onClick={() => setIsOpen(false)}
                  className="font-['Playfair_Display'] text-[#f5efe6] hover:text-[#d4a853] transition-colors"
                  style={{ fontSize: '2.5rem', textDecoration: 'none' }}
                >
                  {link}
                </motion.a>
              ))}
              <motion.button
                variants={mobileItemVariants}
                onClick={() => setIsOpen(false)}
                style={{ background: '#d4a853', color: '#1a0e06', padding: '16px 32px', borderRadius: '50px', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '1.1rem', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                Visit Us
              </motion.button>
            </div>
            <motion.div variants={mobileItemVariants} style={{ position: 'absolute', bottom: '48px', color: 'rgba(245,239,230,0.35)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem' }}>
              Brewnara Coffee House
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
