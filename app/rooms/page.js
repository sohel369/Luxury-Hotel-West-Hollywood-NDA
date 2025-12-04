'use client';

import SectionTitle from '@/components/SectionTitle';
import RoomCard from '@/components/RoomCard';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/lib/animations';

const rooms = [
    {
        title: "The Atelier Suite",
        price: "850",
        description: "A creative haven with floor-to-ceiling windows and bespoke mid-century furnishings.",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
        slug: "atelier-suite"
    },
    {
        title: "Skyline Terrace",
        price: "1200",
        description: "Panoramic views of the Hollywood Hills from your private wrap-around terrace.",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
        slug: "skyline-terrace"
    },
    {
        title: "Garden Villa",
        price: "1500",
        description: "A secluded retreat surrounded by lush greenery and a private plunge pool.",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
        slug: "garden-villa"
    },
    {
        title: "The Penthouse",
        price: "3500",
        description: "The ultimate expression of luxury with a private cinema, gym, and butler service.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
        slug: "penthouse"
    },
    {
        title: "Junior Suite",
        price: "650",
        description: "Elegant and spacious, featuring a separate living area and marble bathroom.",
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop",
        slug: "junior-suite"
    },
    {
        title: "Deluxe King",
        price: "550",
        description: "A refined sanctuary with custom linens and curated local artwork.",
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop",
        slug: "deluxe-king"
    }
];

export default function RoomsPage() {
    return (
        <div className="pt-32 pb-24 px-6 bg-luxury-ivory min-h-screen">
            <div className="container-luxury">
                <div className="mb-24 text-center max-w-2xl mx-auto">
                    <SectionTitle
                        title="Accommodations"
                        subtitle="Your Private Sanctuary"
                        centered
                    />
                    <p className="text-luxury-charcoal text-lg leading-relaxed">
                        Each of our 94 rooms and suites is a masterclass in quiet luxury, designed to feel more like a private residence than a hotel room.
                    </p>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
                >
                    {rooms.map((room) => (
                        <RoomCard key={room.slug} {...room} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
