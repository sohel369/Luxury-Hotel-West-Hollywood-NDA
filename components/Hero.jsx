'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeIn, slowZoom } from '@/lib/animations';
import { Calendar, Users, Search, Star, Award } from 'lucide-react';

export default function Hero({ title, subtitle, image, ctaText = "Book Your Stay" }) {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);

    return (
        <section className="relative h-screen w-full overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
            </motion.div>

            {/* Floating Badges */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute top-32 left-6 md:left-12 z-20 hidden md:flex flex-col gap-4"
            >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3 text-white">
                    <div className="bg-luxury-sand p-2 rounded-full text-luxury-black">
                        <Star size={16} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest font-bold text-luxury-champagne">5-Star Luxury</p>
                        <p className="text-[10px] opacity-80 text-luxury-champagne">Certified Excellence</p>
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3 text-white">
                    <div className="bg-luxury-sand p-2 rounded-full text-luxury-black">
                        <Award size={16} />
                    </div>
                    <div>
                        <p className="text-xs uppercase text-luxury-champagne tracking-widest font-bold">Award Winning</p>
                        <p className="text-[10px] opacity-80 text-luxury-champagne">Best Design 2024</p>
                    </div>
                </div>
            </motion.div>

            {/* Content Overlay */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pb-20">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    className="max-w-5xl"
                >
                    <span className="block text-sm md:text-base tracking-[0.3em] uppercase text-luxury-champagne mb-8 font-medium">
                        {subtitle}
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white mb-12 leading-tight drop-shadow-lg">
                        {title}
                    </h1>
                </motion.div>
            </div>

            {/* Quick Booking Bar */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-0 left-0 right-0 z-30 bg-luxury-black/90 backdrop-blur-xl border-t border-white/10 py-6 px-6 md:px-12"
            >
                <div className="container-luxury mx-auto">
                    <form className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
                        <div className="flex items-center gap-4 w-full md:w-auto border-b md:border-b-0 border-white/20 pb-4 md:pb-0">
                            <Calendar className="text-luxury-sand" size={20} />
                            <div className="flex flex-col">
                                <label className="text-[10px] uppercase tracking-widest text-luxury-warmGrey">Check-In</label>
                                <input type="date" className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans" />
                            </div>
                        </div>

                        <div className="hidden md:block w-px h-10 bg-white/10" />

                        <div className="flex items-center gap-4 w-full md:w-auto border-b md:border-b-0 border-white/20 pb-4 md:pb-0">
                            <Calendar className="text-luxury-sand" size={20} />
                            <div className="flex flex-col">
                                <label className="text-[10px] uppercase tracking-widest text-luxury-warmGrey">Check-Out</label>
                                <input type="date" className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans" />
                            </div>
                        </div>

                        <div className="hidden md:block w-px h-10 bg-white/10" />

                        <div className="flex items-center gap-4 w-full md:w-auto border-b md:border-b-0 border-white/20 pb-4 md:pb-0">
                            <Users className="text-luxury-sand" size={20} />
                            <div className="flex flex-col">
                                <label className="text-[10px] uppercase tracking-widest text-luxury-warmGrey">Guests</label>
                                <select className="bg-transparent text-white text-sm focus:outline-none uppercase font-sans">
                                    <option className="text-black" value="1">1 Guest</option>
                                    <option className="text-black" value="2">2 Guests</option>
                                    <option className="text-black" value="3">3 Guests</option>
                                    <option className="text-black" value="4">4 Guests</option>
                                </select>
                            </div>
                        </div>

                        <button className="w-full md:w-auto bg-luxury-sand text-luxury-black px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white transition-colors flex items-center justify-center gap-2">
                            <Search size={16} />
                            Check Availability
                        </button>
                    </form>
                </div>
            </motion.div>
        </section>
    );
}
