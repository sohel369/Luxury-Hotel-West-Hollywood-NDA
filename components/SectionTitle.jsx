'use client';

import { motion } from 'framer-motion';
import { staggerUp } from '@/lib/animations';

export default function SectionTitle({ title, subtitle, centered = false }) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerUp}
            className={`mb-16 ${centered ? 'text-center' : ''}`}
        >
            {subtitle && (
                <span className="block text-xs font-sans tracking-widest uppercase text-luxury-warmGrey mb-4">
                    {subtitle}
                </span>
            )}
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-black font-light leading-tight">
                {title}
            </h2>
        </motion.div>
    );
}
