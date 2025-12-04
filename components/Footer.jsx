'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-luxury-black text-luxury-sand pt-16 md:pt-24 pb-8 md:pb-12 px-4 md:px-6 border-t border-white/10">
            <div className="container-luxury">

                {/* Newsletter Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 pb-10 md:pb-16 border-b border-white/10">
                    <div className="max-w-xl mb-8 lg:mb-0">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 md:mb-6 italic">
                            Join the Inner Circle
                        </h3>
                        <p className="text-luxury-warmGrey text-sm tracking-wide leading-relaxed">
                            Subscribe to receive exclusive offers, invitations to private events, and editorial stories from West Hollywood.
                        </p>
                    </div>
                    <div className="w-full md:w-auto flex flex-col md:flex-row gap-4">
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="bg-transparent border-b border-luxury-warmGrey/50 py-3 px-2 w-full md:w-80 text-white placeholder-luxury-warmGrey/50 focus:outline-none focus:border-white transition-colors font-sans text-sm"
                        />
                        <button className="text-xs tracking-widest uppercase text-white border border-white/30 px-8 py-3 hover:bg-white hover:text-black transition-all duration-500">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24">

                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-4">
                        <Link href="/" className="text-2xl md:text-3xl font-serif text-white tracking-widest uppercase block mb-6 md:mb-8">
                            The Valorian
                        </Link>
                        <p className="text-luxury-warmGrey text-sm leading-relaxed max-w-xs mb-8">
                            A sanctuary of quiet luxury in the heart of West Hollywood, where cinematic style meets bespoke service.
                        </p>
                        <div className="flex gap-4 md:gap-6 text-xs tracking-widest uppercase text-white">
                            <a href="#" className="hover:text-luxury-sand transition-colors">Instagram</a>
                            <a href="#" className="hover:text-luxury-sand transition-colors">Facebook</a>
                            <a href="#" className="hover:text-luxury-sand transition-colors">LinkedIn</a>
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div className="col-span-1 md:col-span-2 md:col-start-6">
                        <h4 className="text-white text-xs tracking-widest uppercase mb-8 opacity-60">Explore</h4>
                        <ul className="space-y-4 text-sm text-luxury-warmGrey">
                            <li><Link href="/rooms" className="hover:text-white transition-colors">Accommodations</Link></li>
                            <li><Link href="/experiences" className="hover:text-white transition-colors">Dining & Bar</Link></li>
                            <li><Link href="/experiences" className="hover:text-white transition-colors">Wellness</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-white text-xs tracking-widest uppercase mb-8 opacity-60">Services</h4>
                        <ul className="space-y-4 text-sm text-luxury-warmGrey">
                            <li><a href="#" className="hover:text-white transition-colors">Concierge</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Private Events</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press Room</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="col-span-2 md:col-span-3">
                        <h4 className="text-white text-xs tracking-widest uppercase mb-8 opacity-60">Contact</h4>
                        <address className="not-italic text-sm text-luxury-warmGrey space-y-4">
                            <p>8490 Sunset Boulevard<br />West Hollywood, CA 90069</p>
                            <p><a href="tel:+13105550123" className="hover:text-white transition-colors">+1 (310) 555-0123</a></p>
                            <p><a href="mailto:concierge@thevalorian.com" className="hover:text-white transition-colors">concierge@thevalorian.com</a></p>
                        </address>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-6 md:pt-8 border-t border-white/5 text-[10px] md:text-xs text-luxury-warmGrey/40 tracking-wider md:tracking-widest uppercase text-center md:text-left">
                    <p>&copy; {new Date().getFullYear()} The Valorian Hotel. All Rights Reserved.</p>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-luxury-warmGrey transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-luxury-warmGrey transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-luxury-warmGrey transition-colors">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
