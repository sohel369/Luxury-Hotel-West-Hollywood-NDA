'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeIn, slowZoom } from '@/lib/animations';
import { Calendar, Users, Search, Star, Award, ChevronDown } from 'lucide-react';

export default function Hero({ title, subtitle, image, ctaText = "Book Your Stay" }) {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);

    return (
        <section className="relative min-h-screen w-full overflow-hidden">
            {/* Background Image with Parallax & Slow Zoom */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y }}
            >
                <motion.div
                    variants={slowZoom}
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
            </motion.div>

            {/* Floating Badges - Hidden on Mobile */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute top-24 md:top-32 left-4 md:left-12 z-20 hidden lg:flex flex-col gap-3"
            >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 md:p-4 rounded-xl md:rounded-2xl flex items-center gap-3 text-white">
                    <div className="bg-luxury-sand p-2 rounded-full text-luxury-black">
                        <Star size={14} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-luxury-champagne">5-Star Luxury</p>
                        <p className="text-[9px] md:text-[10px] opacity-80 text-luxury-champagne">Certified Excellence</p>
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 md:p-4 rounded-xl md:rounded-2xl flex items-center gap-3 text-white">
                    <div className="bg-luxury-sand p-2 rounded-full text-luxury-black">
                        <Award size={14} />
                    </div>
                    <div>
                        <p className="text-[10px] md:text-xs uppercase text-luxury-champagne tracking-widest font-bold">Award Winning</p>
                        <p className="text-[9px] md:text-[10px] opacity-80 text-luxury-champagne">Best Design 2024</p>
                    </div>
                </div>
            </motion.div>

            {/* Content Overlay */}
            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20 pb-48 md:pb-32">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    className="max-w-5xl"
                >
                    <span className="block text-[10px] sm:text-xs md:text-sm lg:text-base tracking-[0.2em] sm:tracking-[0.3em] uppercase text-luxury-champagne mb-4 sm:mb-6 md:mb-8 font-medium">
                        {subtitle}
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white mb-6 sm:mb-8 md:mb-12 leading-tight drop-shadow-lg px-2">
                        {title}
                    </h1>

                    {/* Mobile CTA Button */}
                    <div className="md:hidden">
                        <a
                            href="#booking"
                            className="inline-flex items-center gap-2 bg-luxury-sand text-luxury-black px-6 py-3 uppercase tracking-widest text-xs font-bold hover:bg-white transition-colors"
                        >
                            {ctaText}
                        </a>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-40 md:bottom-36 left-1/2 -translate-x-1/2 text-white/60 hidden sm:block"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <ChevronDown size={24} />
                    </motion.div>
                </motion.div>
            </div>

            {/* Quick Booking Bar */}
            <motion.div
                id="booking"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-0 left-0 right-0 z-30 bg-luxury-black/95 backdrop-blur-xl border-t border-white/10"
            >
                <div className="container-luxury mx-auto px-4 sm:px-6 py-4 md:py-6">
                    {/* Desktop Booking Form */}
                    <form className="hidden md:flex items-center justify-between gap-4 lg:gap-8">
                        <div className="flex items-center gap-3 flex-1">
                            <Calendar className="text-luxury-sand flex-shrink-0" size={18} />
                            <div className="flex flex-col">
                                <label className="text-[9px] lg:text-[10px] uppercase tracking-widest text-luxury-warmGrey">Check-In</label>
                                <input type="date" className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans w-full" />
                            </div>
                        </div>

                        <div className="w-px h-10 bg-white/10" />

                        <div className="flex items-center gap-3 flex-1">
                            <Calendar className="text-luxury-sand flex-shrink-0" size={18} />
                            <div className="flex flex-col">
                                <label className="text-[9px] lg:text-[10px] uppercase tracking-widest text-luxury-warmGrey">Check-Out</label>
                                <input type="date" className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans w-full" />
                            </div>
                        </div>

                        <div className="w-px h-10 bg-white/10" />

                        <div className="flex items-center gap-3 flex-1">
                            <Users className="text-luxury-sand flex-shrink-0" size={18} />
                            <div className="flex flex-col">
                                <label className="text-[9px] lg:text-[10px] uppercase tracking-widest text-luxury-warmGrey">Guests</label>
                                <select className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans">
                                    <option className="text-black" value="1">1 Guest</option>
                                    <option className="text-black" value="2">2 Guests</option>
                                    <option className="text-black" value="3">3 Guests</option>
                                    <option className="text-black" value="4">4 Guests</option>
                                </select>
                            </div>
                        </div>

                        <button className="bg-luxury-sand text-luxury-black px-6 lg:px-10 py-4 uppercase tracking-widest text-[10px] lg:text-xs font-bold hover:bg-white transition-colors flex items-center gap-2 flex-shrink-0">
                            <Search size={14} />
                            <span className="hidden lg:inline">Check Availability</span>
                            <span className="lg:hidden">Search</span>
                        </button>
                    </form>

                    {/* Mobile Booking Form - Simplified */}
                    <div className="md:hidden">
                        <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                                <label className="text-[9px] uppercase tracking-widest text-luxury-warmGrey block mb-1">Check-In</label>
                                <input type="date" className="bg-transparent text-white text-xs focus:outline-none w-full" />
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                                <label className="text-[9px] uppercase tracking-widest text-luxury-warmGrey block mb-1">Check-Out</label>
                                <input type="date" className="bg-transparent text-white text-xs focus:outline-none w-full" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                                <label className="text-[9px] uppercase tracking-widest text-luxury-warmGrey block mb-1">Guests</label>
                                <select className="bg-transparent text-white text-xs focus:outline-none w-full">
                                    <option className="text-black" value="1">1 Guest</option>
                                    <option className="text-black" value="2">2 Guests</option>
                                    <option className="text-black" value="3">3 Guests</option>
                                    <option className="text-black" value="4">4 Guests</option>
                                </select>
                            </div>
                            <button className="bg-luxury-sand text-luxury-black uppercase tracking-widest text-xs font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 rounded-lg">
                                <Search size={14} />
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

