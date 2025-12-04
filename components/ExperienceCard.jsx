'use client';

import { motion } from 'framer-motion';

export default function ExperienceCard({ title, category, image }) {
    return (
        <motion.div
            className="relative h-[600px] w-full overflow-hidden group cursor-pointer"
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.5 }}
        >
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />

            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <span className="block text-xs tracking-widest uppercase text-luxury-sand mb-3">
                    {category}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-white italic">
                    {title}
                </h3>
            </div>
        </motion.div>
    );
}
