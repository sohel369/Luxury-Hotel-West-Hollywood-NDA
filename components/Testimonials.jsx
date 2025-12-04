'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { staggerContainer, fadeIn } from '@/lib/animations';

const testimonials = [
    {
        name: "Eleanor C.",
        date: "October 2024",
        text: "An absolute masterpiece of design and service. The Valorian redefines what luxury means in West Hollywood. The rooftop pool is simply unmatched.",
        image: "https://img.freepik.com/premium-photo/young-woman-sitting-table-with-laptop-white-office-student-businesswoman_170362-4768.jpg"
    },
    {
        name: "James Sterling",
        date: "September 2024",
        text: "From the moment we arrived, we were treated like royalty. The concierge team made the impossible happen for our anniversary dinner.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMNk6LMZVd7UgLgqydmqLet_uMQrdwRLV5Cg&s"
    },
    {
        name: "Sophia L.",
        date: "November 2024",
        text: "Quiet, refined, and effortlessly chic. The perfect escape from the city noise while being right in the center of it all.",
        image: "https://img.freepik.com/premium-photo/professional-woman-working-from-office-sitting-desk-with-laptop-computer-cup-coffee-table-asian-business-female-happily-working-monthly-reports-from-work-place_482257-61825.jpg"
    }
];

export default function Testimonials() {
    return (
        <section className="py-20 md:py-32 px-4 md:px-6 bg-luxury-ivory relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-luxury-black/10 to-transparent" />

            <div className="container-luxury">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn}
                            className="bg-white p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-500 relative"
                        >
                            <Quote className="absolute top-8 right-8 text-luxury-champagne" size={40} />

                            <div className="flex items-center gap-4 mb-6">
                                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-full object-cover border-2 border-luxury-champagne" />
                                <div>
                                    <h4 className="font-serif text-lg text-luxury-black">{item.name}</h4>
                                    <p className="text-xs uppercase tracking-widest text-luxury-warmGrey">{item.date}</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-6 text-luxury-sand">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-luxury-charcoal leading-relaxed italic">
                                "{item.text}"
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
