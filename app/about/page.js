'use client';

import SectionTitle from '@/components/SectionTitle';
import { motion } from 'framer-motion';
import { fadeIn, slowZoom } from '@/lib/animations';

export default function AboutPage() {
    return (
        <div className="bg-luxury-ivory min-h-screen">
            {/* Hero Image */}
            <div className="h-[60vh] w-full overflow-hidden relative">
                <motion.div
                    initial="rest"
                    animate="hover" // Auto zoom effect
                    variants={slowZoom}
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop)' }}
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-5xl md:text-7xl font-serif text-white">Our Story</h1>
                </div>
            </div>

            <div className="container-luxury py-24 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        variants={fadeIn}
                    >
                        <SectionTitle title="A Modern Classic" subtitle="The Vision" />
                        <p className="text-luxury-charcoal text-lg leading-relaxed mb-6">
                            The Valorian was born from a desire to create a sanctuary in the heart of West Hollywood—a place where the frenetic energy of the city gives way to a sense of calm and refined elegance.
                        </p>
                        <p className="text-luxury-charcoal text-lg leading-relaxed">
                            Designed by world-renowned architects, the building itself is a testament to modern luxury, featuring clean lines, natural materials, and an abundance of light. Every detail, from the hand-selected marble in the lobby to the bespoke furniture in the guest rooms, has been thoughtfully curated to create an atmosphere of understated sophistication.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        variants={fadeIn}
                        className="h-[600px] w-full bg-cover bg-center"
                        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop)' }}
                    />
                </div>

                <div className="text-center max-w-4xl mx-auto">
                    <h3 className="text-3xl md:text-4xl font-serif text-luxury-black mb-8 italic">
                        "Luxury is not about abundance, but about the absence of vulgarity."
                    </h3>
                    <div className="w-24 h-px bg-luxury-black/20 mx-auto" />
                </div>
            </div>
        </div>
    );
}
