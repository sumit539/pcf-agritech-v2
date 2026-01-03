import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
    // Images extracted from the original site
    const images = [
        "/assets/images/instagram-img-01.jpg",
        "/assets/images/instagram-img-02.jpg",
        "/assets/images/instagram-img-03.jpg",
        "/assets/images/instagram-img-04.jpg",
        "/assets/images/instagram-img-05.jpg",
        "/assets/images/instagram-img-06.jpg",
        "/assets/images/instagram-img-07.jpg",
        "/assets/images/instagram-img-08.jpg",
        "/assets/images/instagram-img-09.jpg"
    ];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Header */}
            <section className="bg-emerald-900 py-24 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/ins-bg.jpg')" }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold mb-6"
                    >
                        Our Gallery
                    </motion.h1>
                    <p className="text-xl text-emerald-100 opacity-90 max-w-2xl mx-auto">
                        A visual journey through our farms, produce, and the community we serve.
                    </p>
                </div>
            </section>

            {/* Masonry Grid */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="break-inside-avoid rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group bg-gray-200"
                        >
                            <img
                                src={src}
                                alt={`Gallery Item ${i + 1}`}
                                loading="lazy"
                                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Gallery;
