'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Wifi, Coffee, Wind, Monitor, Film, Dumbbell, User, Star, Check } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { fadeIn, slowZoom } from '@/lib/animations';

const roomsData = {
    "penthouse": {
        title: "The Penthouse",
        subtitle: "The Ultimate Expression of Luxury",
        price: "3,500",
        description: "Experience the pinnacle of West Hollywood living in our signature Penthouse. Spanning 2,500 square feet, this sanctuary features a private cinema, a state-of-the-art personal gym, and dedicated 24-hour butler service to attend to your every need. The wrap-around terrace offers unobstructed views of the Los Angeles skyline, perfect for private entertaining or quiet reflection.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
        amenities: [
            { icon: Film, label: "Private Cinema" },
            { icon: Dumbbell, label: "Personal Gym" },
            { icon: User, label: "24/7 Butler Service" },
            { icon: Wifi, label: "High-Speed Wi-Fi" },
            { icon: Coffee, label: "Gourmet Kitchen" },
            { icon: Wind, label: "Climate Control" },
            { icon: Monitor, label: "Smart Home System" },
            { icon: Star, label: "VIP Access" }
        ]
    },
    "atelier-suite": {
        title: "The Atelier Suite",
        subtitle: "Creative Haven",
        price: "850",
        description: "A creative haven designed for the modern artist. Floor-to-ceiling windows flood the space with natural light, highlighting the bespoke mid-century furnishings and curated art collection.",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
        amenities: [
            { icon: Wifi, label: "High-Speed Wi-Fi" },
            { icon: Coffee, label: "Artisan Coffee Bar" },
            { icon: Wind, label: "Climate Control" },
            { icon: Monitor, label: "Smart TV" }
        ]
    },
    // Fallback for other rooms
    "default": {
        title: "Luxury Guest Room",
        subtitle: "Refined Comfort",
        price: "550",
        description: "Elegant and spacious, featuring a separate living area and marble bathroom. Designed to be your home away from home in the heart of the city.",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
        amenities: [
            { icon: Wifi, label: "High-Speed Wi-Fi" },
            { icon: Coffee, label: "Coffee Maker" },
            { icon: Wind, label: "AC" },
            { icon: Monitor, label: "TV" }
        ]
    }
};

export default function RoomDetailsPage() {
    const params = useParams();
    const slug = params?.slug;
    const room = roomsData[slug] || roomsData["default"];

    return (
        <div className="bg-luxury-ivory min-h-screen pb-24">
            {/* Hero Section */}
            <section className="relative h-[80vh] w-full overflow-hidden">
                <motion.div
                    className="absolute inset-0 z-0"
                    initial="rest"
                    animate="hover"
                    variants={slowZoom}
                >
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${room.image})` }}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                </motion.div>

                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                    >
                        <span className="block text-sm md:text-base tracking-widest-xl uppercase text-luxury-champagne mb-6">
                            {room.subtitle}
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8">
                            {room.title}
                        </h1>
                        <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full text-white text-sm tracking-widest uppercase">
                            From ${room.price} / Night
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <div className="container-luxury -mt-20 relative z-20">
                <div className="bg-white p-8 md:p-16 rounded-t-3xl shadow-xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

                        {/* Description */}
                        <div className="lg:col-span-2">
                            <SectionTitle title="Room Overview" subtitle="Details" />
                            <p className="text-luxury-charcoal text-lg leading-relaxed mb-12">
                                {room.description}
                            </p>

                            <h3 className="text-2xl font-serif text-luxury-black mb-8">Amenities</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {room.amenities.map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 text-luxury-charcoal">
                                        <div className="p-2 bg-luxury-ivory rounded-full text-luxury-black">
                                            <item.icon size={20} />
                                        </div>
                                        <span className="text-sm tracking-wide uppercase">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Booking Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-luxury-ivory p-8 rounded-2xl sticky top-32">
                                <h3 className="text-2xl font-serif text-luxury-black mb-2">Reserve Your Stay</h3>
                                <p className="text-luxury-warmGrey text-sm mb-8">Best rates guaranteed when booking direct.</p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-sm border-b border-luxury-black/10 pb-2">
                                        <span className="text-luxury-charcoal">Check-in</span>
                                        <span className="font-medium">Select Date</span>
                                    </div>
                                    <div className="flex justify-between text-sm border-b border-luxury-black/10 pb-2">
                                        <span className="text-luxury-charcoal">Check-out</span>
                                        <span className="font-medium">Select Date</span>
                                    </div>
                                    <div className="flex justify-between text-sm border-b border-luxury-black/10 pb-2">
                                        <span className="text-luxury-charcoal">Guests</span>
                                        <span className="font-medium">2 Adults</span>
                                    </div>
                                </div>

                                <button className="w-full bg-luxury-black text-white py-4 uppercase tracking-widest text-xs font-bold hover:bg-luxury-charcoal transition-colors mb-4">
                                    Check Availability
                                </button>

                                <div className="text-center">
                                    <p className="text-xs text-luxury-warmGrey flex items-center justify-center gap-2">
                                        <Check size={12} /> Free Cancellation
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
