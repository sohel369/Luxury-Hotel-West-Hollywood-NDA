'use client';

import SectionTitle from '@/components/SectionTitle';
import ExperienceCard from '@/components/ExperienceCard';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/lib/animations';

const experiences = [
    {
        title: "The Rooftop at Valorian",
        category: "Dining",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Lobby Bar & Lounge",
        category: "Social",
        image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=1974&auto=format&fit=crop"
    },
    {
        title: "Wellness Sanctuary",
        category: "Spa & Health",
        image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "West Hollywood Culture",
        category: "Local Guide",
        image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2069&auto=format&fit=crop"
    }
];

export default function ExperiencesPage() {
    return (
        <div className="pt-32 pb-24 px-6 bg-luxury-champagne/20 min-h-screen">
            <div className="container-luxury">
                <div className="mb-24 max-w-3xl">
                    <SectionTitle
                        title="Curated Lifestyle"
                        subtitle="Experiences"
                    />
                    <p className="text-luxury-charcoal text-lg leading-relaxed max-w-xl">
                        From sunset cocktails on our panoramic rooftop to bespoke wellness treatments, The Valorian offers a curated selection of experiences designed to elevate your stay.
                    </p>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} {...exp} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
