import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import "/globals.css"
import { Menu } from 'lucide-react'
import { X } from 'lucide-react'

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center py-6 px-6 border-b border-[var(--border)]">
            <h1 className="text-xl tracking-widest font-medium">THE VALORIAN</h1>
            <a
                href="#"
                className="px-5 py-2 border p-4 border-black hover:bg-black hover:text-white transition-all"
            >
                Book Now
            </a>
        </nav>
    );
}
