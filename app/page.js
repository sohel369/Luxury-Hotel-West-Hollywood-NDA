'use client';

import Hero from '@/components/Hero';
import SectionTitle from '@/components/SectionTitle';
import RoomCard from '@/components/RoomCard';
import ExperienceCard from '@/components/ExperienceCard';
import AmenitiesGrid from '@/components/AmenitiesGrid';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import LocationMap from '@/components/LocationMap';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '@/lib/animations';

export default function Home() {
    return (
        <>
            <WhatsAppWidget />

            <Hero
                title="Quiet Luxury in West Hollywood"
                subtitle="The Valorian"
                image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
                ctaText="Reserve Your Sanctuary"
            />

            {/* About Section - Premium Redesign */}
            <section className="py-20 md:py-32 lg:py-40 px-4 md:px-6 bg-luxury-ivory relative overflow-hidden">
                {/* Decorative Background Element */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-luxury-champagne/20 -skew-x-12 translate-x-1/4 hidden lg:block" />

                <div className="container-luxury relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">

                        {/* Text Content */}
                        <motion.div
                            className="lg:col-span-5"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                        >
                            {/* Decorative Line */}
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-px bg-luxury-sand" />
                                <span className="text-xs uppercase tracking-[0.3em] text-luxury-warmGrey font-medium">The Story</span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-black mb-6 md:mb-8 leading-tight">
                                A Sanctuary <br />
                                <span className="italic text-luxury-warmGrey">of Style</span>
                            </h2>

                            <p className="text-luxury-charcoal text-lg leading-relaxed mb-6">
                                Nestled in the heart of West Hollywood, The Valorian is more than a hotel—it is a curated experience of quiet luxury.
                            </p>
                            <p className="text-luxury-charcoal/70 leading-relaxed mb-10">
                                Designed for the modern aesthete, our spaces blend cinematic elegance with the warmth of a private residence. Every detail has been considered, every moment crafted.
                            </p>

                            {/* Stats Row */}
                            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-10 md:mb-12 border-t border-b border-luxury-black/10 py-6 md:py-8">
                                <div className="text-center sm:text-left">
                                    <span className="block text-2xl md:text-3xl font-serif text-luxury-black">42</span>
                                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-luxury-warmGrey">Suites</span>
                                </div>
                                <div className="text-center sm:text-left">
                                    <span className="block text-2xl md:text-3xl font-serif text-luxury-black">5★</span>
                                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-luxury-warmGrey">Rating</span>
                                </div>
                                <div className="text-center sm:text-left">
                                    <span className="block text-2xl md:text-3xl font-serif text-luxury-black">24/7</span>
                                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-luxury-warmGrey">Concierge</span>
                                </div>
                            </div>

                            <Link href="/about" className="group inline-flex items-center gap-3 text-xs tracking-widest uppercase font-bold text-luxury-black hover:text-luxury-warmGrey transition-colors">
                                Discover The Story
                                <span className="w-8 h-px bg-luxury-black group-hover:w-12 transition-all duration-300" />
                            </Link>
                        </motion.div>

                        {/* Image Grid */}
                        <motion.div
                            className="lg:col-span-7 relative"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="grid grid-cols-12 gap-3 md:gap-4">
                                {/* Main Large Image */}
                                <div className="col-span-12 sm:col-span-8 h-[300px] sm:h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                                    <div
                                        className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                                        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop)' }}
                                    />
                                </div>

                                {/* Stacked Smaller Images */}
                                <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:flex sm:flex-col gap-3 md:gap-4">
                                    <div className="h-[150px] sm:h-[190px] md:h-[290px] rounded-2xl overflow-hidden shadow-xl">
                                        <div
                                            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                                            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop)' }}
                                        />
                                    </div>
                                    <div className="h-[150px] sm:h-[190px] md:h-[290px] rounded-2xl overflow-hidden shadow-xl">
                                        <div
                                            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                                            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop)' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 -left-6 bg-luxury-black text-white p-6 rounded-2xl shadow-2xl hidden md:block">
                                <p className="text-3xl font-serif mb-1 text-luxury-warmGrey">Since</p>
                                <p className="text-4xl font-serif italic text-luxury-champagne">1962</p>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Featured Rooms Section */}
            <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 bg-white">
                <div className="container-luxury">
                    <SectionTitle
                        title="Sanctuaries of Calm"
                        subtitle="Accommodations"
                        centered
                    />

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12"
                    >
                        <RoomCard
                            title="The Penthouse"
                            price="3,500"
                            description="The ultimate expression of luxury with a private cinema, gym, and butler service."
                            image="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop"
                            slug="penthouse"
                        />
                        <RoomCard
                            title="The Atelier Suite"
                            price="850"
                            description="A creative haven with floor-to-ceiling windows and bespoke mid-century furnishings."
                            image="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop"
                            slug="atelier-suite"
                        />
                        <RoomCard
                            title="Skyline Terrace"
                            price="1200"
                            description="Panoramic views of the Hollywood Hills from your private wrap-around terrace."
                            image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
                            slug="skyline-terrace"
                        />
                        <RoomCard
                            title="Garden Villa"
                            price="1500"
                            description="A secluded retreat surrounded by lush greenery and a private plunge pool."
                            image="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop"
                            slug="garden-villa"
                        />
                        <RoomCard
                            title="Executive Corner"
                            price="950"
                            description="Dual-aspect views and an expanded living area perfect for business or leisure."
                            image="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop"
                            slug="executive-corner"
                        />
                        <RoomCard
                            title="Ocean View Deluxe"
                            price="750"
                            description="Wake up to the distant shimmer of the Pacific from this high-floor sanctuary."
                            image="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
                            slug="ocean-view-deluxe"
                        />
                    </motion.div>

                    <div className="text-center mt-10 md:mt-16">
                        <Link href="/rooms" className="inline-block px-6 md:px-8 py-3 border border-luxury-black text-luxury-black hover:bg-luxury-black hover:text-white transition-all duration-500 text-xs tracking-widest uppercase">
                            View All Suites
                        </Link>
                    </div>
                </div>
            </section>

            {/* Amenities Grid */}
            <AmenitiesGrid />

            {/* Editorial Break - An Escape from the Ordinary */}
            <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
                {/* Parallax Background */}
                <div
                    className="absolute inset-0 bg-fixed bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop)' }}
                />
                <div className="absolute inset-0 bg-black/40" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-3 md:gap-6 mb-6 md:mb-8">
                            <div className="w-10 md:w-20 h-px bg-luxury-champagne" />
                            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] md:tracking-[0.4em] text-luxury-champagne">The Valorian Philosophy</span>
                            <div className="w-10 md:w-20 h-px bg-luxury-champagne" />
                        </div>

                        <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-serif text-white mb-6 md:mb-8 leading-tight">
                            <span className="italic">"An Escape</span><br />
                            from the Ordinary"
                        </h2>

                        <p className="text-luxury-champagne/80 max-w-xl mx-auto text-sm md:text-lg mb-8 md:mb-12 px-4">
                            Where every moment is designed to inspire. Where luxury meets authenticity.
                        </p>

                        <Link href="/about" className="inline-block px-8 md:px-10 py-3 md:py-4 border border-white text-white hover:bg-white hover:text-luxury-black transition-all duration-500 text-xs tracking-widest uppercase">
                            Our Story
                        </Link>
                    </motion.div>
                </div>

                {/* Decorative Corner Elements */}
                <div className="absolute top-4 left-4 md:top-8 md:left-8 w-12 h-12 md:w-20 md:h-20 border-l-2 border-t-2 border-luxury-champagne/30" />
                <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-12 h-12 md:w-20 md:h-20 border-r-2 border-b-2 border-luxury-champagne/30" />
            </section>

            {/* Curated Experiences Section - Premium Redesign */}
            <section className="py-20 md:py-32 lg:py-40 px-4 md:px-6 bg-luxury-ivory relative overflow-hidden">
                {/* Decorative Background */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-luxury-champagne/10 blur-3xl" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-luxury-sand/10 blur-3xl" />
                </div>

                <div className="container-luxury relative z-10">
                    {/* Section Header */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-px bg-luxury-sand" />
                                <span className="text-xs uppercase tracking-[0.3em] text-luxury-warmGrey font-medium">Lifestyle</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-black leading-tight">
                                Curated<br />
                                <span className="italic text-luxury-warmGrey">Experiences</span>
                            </h2>
                        </motion.div>

                        <motion.div
                            className="flex flex-col justify-end"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <p className="text-luxury-charcoal text-lg leading-relaxed mb-8 max-w-md">
                                Beyond accommodation, The Valorian offers a collection of carefully curated experiences designed to elevate every moment of your stay.
                            </p>
                            <Link href="/experiences" className="group inline-flex items-center gap-3 text-xs tracking-widest uppercase font-bold text-luxury-black hover:text-luxury-warmGrey transition-colors self-start">
                                View All Experiences
                                <span className="w-8 h-px bg-luxury-black group-hover:w-12 transition-all duration-300" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Experience Cards Grid */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
                    >
                        <div className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
                            <motion.div variants={fadeIn} className="group relative h-[350px] sm:h-[400px] lg:h-full lg:min-h-[500px] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop)' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
                                    <span className="text-luxury-sand text-xs uppercase tracking-widest mb-2 md:mb-3 block">Signature Dining</span>
                                    <h3 className="text-xl md:text-3xl font-serif text-white mb-2 md:mb-4">The Rooftop at Valorian</h3>
                                    <p className="text-white/70 mb-4 md:mb-6 text-sm md:text-base hidden sm:block">An elevated dining experience with panoramic city views and a menu crafted by Michelin-starred chefs.</p>
                                    <span className="inline-flex items-center gap-2 text-white text-xs tracking-widest uppercase group-hover:text-luxury-sand transition-colors">
                                        Explore <span className="text-lg">→</span>
                                    </span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Standard Cards */}
                        <motion.div variants={fadeIn} className="group relative h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop)' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                                <span className="text-luxury-sand text-xs uppercase tracking-widest mb-2 block">Relaxation</span>
                                <h3 className="text-xl font-serif text-white">Wellness & Spa</h3>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeIn} className="group relative h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop)' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                                <span className="text-luxury-sand text-xs uppercase tracking-widest mb-2 block">Fitness</span>
                                <h3 className="text-xl font-serif text-white">Private Gym</h3>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeIn} className="group relative h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop)' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                                <span className="text-luxury-sand text-xs uppercase tracking-widest mb-2 block">Adventure</span>
                                <h3 className="text-xl font-serif text-white">Infinity Pool</h3>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeIn} className="group relative h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop)' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                                <span className="text-luxury-sand text-xs uppercase tracking-widest mb-2 block">Culture</span>
                                <h3 className="text-xl font-serif text-white">Local Tours</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
                <div className="container-luxury">
                    <SectionTitle title="Visual Narrative" subtitle="Gallery" centered />
                    <Gallery />
                </div>
            </section>

            {/* Testimonials */}
            <Testimonials />

            {/* Location */}
            <LocationMap />
        </>
    );
}
