'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Wifi, Coffee, Wind, Monitor } from 'lucide-react';

export default function RoomCard({ title, description, image, price, slug }) {
    return (
        <motion.div
            className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            whileHover={{ y: -10 }}
        >
            <div className="relative h-[400px] w-full overflow-hidden">
                <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-xs font-bold tracking-widest uppercase text-luxury-black">${price} / Night</span>
                </div>
            </div>

            <div className="p-8">
                <h3 className="text-2xl font-serif text-luxury-black mb-2 group-hover:text-luxury-warmGrey transition-colors">{title}</h3>

                <div className="flex gap-4 mb-6 text-luxury-warmGrey/60">
                    <Wifi size={16} />
                    <Wind size={16} />
                    <Coffee size={16} />
                    <Monitor size={16} />
                </div>

                <p className="text-luxury-charcoal text-sm leading-relaxed mb-8 line-clamp-2">
                    {description}
                </p>

                <Link href={`/rooms/${slug}`} className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-bold text-luxury-black hover:text-luxury-warmGrey transition-colors">
                    View Details <span className="text-lg">→</span>
                </Link>
            </div>
        </motion.div>
    );
}
