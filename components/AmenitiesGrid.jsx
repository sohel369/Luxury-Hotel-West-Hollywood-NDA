'use client';

import { Wifi, Clock, Waves, Plane, Monitor, Coffee, Dumbbell, Sparkles, Car } from 'lucide-react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';

const amenities = [
    { icon: Wifi, label: "High-Speed Wi-Fi", description: "Complimentary ultra-fast connectivity" },
    { icon: Clock, label: "24/7 Concierge", description: "Personal service anytime" },
    { icon: Waves, label: "Infinity Pool", description: "Rooftop with skyline views" },
    { icon: Plane, label: "Airport Transfer", description: "Luxury sedan pickup" },
    { icon: Monitor, label: "Smart Room", description: "Voice-controlled amenities" },
    { icon: Coffee, label: "Breakfast Included", description: "Gourmet in-room dining" },
    { icon: Dumbbell, label: "Private Gym", description: "24-hour fitness center" },
    { icon: Sparkles, label: "Luxury Spa", description: "World-class treatments" },
    { icon: Car, label: "Valet Parking", description: "Complimentary service" },
];

export default function AmenitiesGrid() {
    return (
        <section className="py-32 bg-luxury-black relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-luxury-sand blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-luxury-champagne blur-3xl" />
            </div>

            <div className="container-luxury relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="w-16 h-px bg-luxury-sand" />
                        <span className="text-xs uppercase tracking-[0.3em] text-luxury-sand font-medium">World-Class</span>
                        <div className="w-16 h-px bg-luxury-sand" />
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">
                        Luxury <span className="italic text-luxury-champagne">Amenities</span>
                    </h2>
                    <p className="text-luxury-warmGrey max-w-xl mx-auto">
                        Every detail crafted for your comfort. Experience hospitality redefined.
                    </p>
                </motion.div>

                {/* Amenities Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {amenities.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn}
                            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-luxury-sand/30 transition-all duration-500 cursor-pointer overflow-hidden"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-luxury-sand/0 to-luxury-champagne/0 group-hover:from-luxury-sand/5 group-hover:to-luxury-champagne/10 transition-all duration-500" />

                            <div className="relative z-10 flex items-start gap-6">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-luxury-sand/10 border border-luxury-sand/20 flex items-center justify-center text-luxury-sand group-hover:bg-luxury-sand group-hover:text-luxury-black transition-all duration-500">
                                    <item.icon size={26} strokeWidth={1.5} />
                                </div>

                                {/* Content */}
                                <div>
                                    <h3 className="text-lg font-serif text-white mb-1 group-hover:text-luxury-champagne transition-colors">
                                        {item.label}
                                    </h3>
                                    <p className="text-sm text-luxury-warmGrey">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            {/* Corner Accent */}
                            <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                                <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-luxury-sand/0 border-l-[40px] border-l-transparent group-hover:border-t-luxury-sand/20 transition-all duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

