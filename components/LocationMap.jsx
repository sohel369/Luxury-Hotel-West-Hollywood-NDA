'use client';

import { MapPin, Phone, Mail } from 'lucide-react';

export default function LocationMap() {
    return (
        <section className="bg-luxury-black text-white py-16 md:py-24 px-4 md:px-6">
            <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">

                {/* Text Content */}
                <div>
                    <span className="text-luxury-sand text-xs uppercase tracking-widest font-bold mb-4 block">The Neighborhood</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 md:mb-8">Heart of West Hollywood</h2>
                    <p className="text-luxury-warmGrey leading-relaxed mb-8">
                        Located on the iconic Sunset Boulevard, The Valorian places you steps away from the city's most exclusive boutiques, dining, and nightlife. Yet, once inside, the bustle fades into a serene sanctuary.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="text-luxury-sand mt-1" size={20} />
                            <div>
                                <h4 className="font-serif text-lg mb-1">Address</h4>
                                <p className="text-luxury-warmGrey text-sm">8490 Sunset Boulevard, West Hollywood, CA 90069</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Phone className="text-luxury-sand mt-1" size={20} />
                            <div>
                                <h4 className="font-serif text-lg mb-1">Phone</h4>
                                <p className="text-luxury-warmGrey text-sm">+1 (310) 555-0123</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Mail className="text-luxury-sand mt-1" size={20} />
                            <div>
                                <h4 className="font-serif text-lg mb-1">Email</h4>
                                <p className="text-luxury-warmGrey text-sm">concierge@thevalorian.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Embed */}
                <div className="h-[300px] md:h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.455790586938!2d-118.3780700235568!3d34.09345297314227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2beb7e340f1a3%3A0x92b952f19000e3a!2sSunset%20Blvd%2C%20West%20Hollywood%2C%20CA!5e0!3m2!1sen!2sus!4v1709600000000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

            </div>
        </section>
    );
}
