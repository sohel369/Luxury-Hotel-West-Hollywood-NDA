'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { fadeIn } from '@/lib/animations';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { href: '/rooms', label: 'Rooms' },
        { href: '/experiences', label: 'Experiences' },
        { href: '/about', label: 'About' },
    ];

    return (
        <>
            <motion.nav
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 flex justify-between items-center bg-black/10 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300"
            >
                {/* Logo - Left Side */}
                <Link href="/" className="text-xl md:text-2xl font-serif tracking-widest uppercase hover:opacity-80 transition-opacity">
                    The Valorian
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 lg:gap-12">
                    <div className="flex gap-6 lg:gap-8 text-sm tracking-wider uppercase">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="hover:text-luxury-sand transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <Link
                        href="/rooms"
                        className="px-6 lg:px-8 py-3 bg-white text-black hover:bg-luxury-sand hover:text-white transition-all duration-300 text-xs tracking-widest uppercase font-medium shadow-lg hover:shadow-xl"
                    >
                        Book Now
                    </Link>
                </div>

                {/* Mobile Menu Button - Right Side */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={toggleMenu}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                        />

                        {/* Mobile Menu Drawer */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-luxury-black z-50 md:hidden shadow-2xl"
                        >
                            <div className="flex flex-col h-full">
                                {/* Header */}
                                <div className="flex justify-between items-center p-6 border-b border-white/10">
                                    <span className="text-lg font-serif text-white tracking-widest uppercase">Menu</span>
                                    <button
                                        onClick={toggleMenu}
                                        className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                                        aria-label="Close menu"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>

                                {/* Navigation Links */}
                                <div className="flex-1 flex flex-col p-6 gap-2">
                                    {navLinks.map((link, index) => (
                                        <motion.div
                                            key={link.href}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={toggleMenu}
                                                className="block py-4 text-2xl font-serif text-white hover:text-luxury-sand transition-colors border-b border-white/5"
                                            >
                                                {link.label}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Book Now Button */}
                                <div className="p-6 border-t border-white/10">
                                    <Link
                                        href="/rooms"
                                        onClick={toggleMenu}
                                        className="block w-full py-4 bg-white text-black text-center text-sm tracking-widest uppercase font-medium hover:bg-luxury-sand hover:text-white transition-all"
                                    >
                                        Book Now
                                    </Link>

                                    {/* Contact Info */}
                                    <div className="mt-6 text-center">
                                        <p className="text-luxury-warmGrey text-xs uppercase tracking-wider mb-2">Contact</p>
                                        <p className="text-white text-sm">+1 (310) 555-0123</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

