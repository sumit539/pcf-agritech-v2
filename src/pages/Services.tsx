import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Services = () => {
    const serviceList = [
        { title: "Organic Farming Analysis", desc: "Scientific analysis of soil and conditions to ensure chemical-free precision farming techniques.", img: "/assets/images/organic-farming.png" },
        { title: "Supply Chain Logistics", desc: "Efficient, temperature-controlled logistics network ensuring zero-waste from farm to fork.", img: "/assets/images/supply-chain.png" },
        { title: "Soil Health Testing", desc: "Comprehensive lab testing services to monitor and improve the nutrient quality of your land.", img: "/assets/images/soil-health.png" },
        { title: "Crop Cycle Management", desc: "Expert guidance on crop rotation and seasonal planning for maximum yield and sustainability.", img: "/assets/images/crop-rotation.jpg" },
        { title: "Direct Market Access", desc: "Connecting farmers directly to retail chains and urban consumers, eliminating exploitation.", img: "/assets/images/direct-market.jpg" },
        { title: "Equipment & Infrastructure", desc: "Access to modern farming machinery and greenhouse infrastructure setup services.", img: "/assets/images/equipment.jpg" }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Header */}
            <section className="bg-green-900 py-24 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/w2.jpg')" }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-bold mb-6"
                    >
                        Our Services
                    </motion.h1>
                    <p className="text-xl text-green-100 opacity-90 max-w-2xl mx-auto">
                        Comprehensive, data-driven solutions for the modern agricultural ecosystem.
                    </p>
                </div>
            </section>

            {/* Grid */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceList.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                        >
                            <div className="h-56 overflow-hidden relative">
                                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-10" />
                                <img
                                    src={s.img}
                                    alt={s.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{s.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed h-24 overflow-hidden">{s.desc}</p>
                                <button className="text-primary font-bold flex items-center hover:text-green-700 transition-colors">
                                    Learn More <ArrowRight className="ml-2 w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Services;
