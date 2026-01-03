import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Sprout, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhatWeDo = () => {
    const services = [
        {
            title: "PCF Baazar",
            description: "A revolutionary marketplace where farmers can directly sell their produce to consumers. We eliminate the middlemen, ensuring that farmers get the best price for their hard work and consumers get fresh produce at fair rates.",
            icon: ShoppingBag,
            color: "text-green-600",
            bg: "bg-green-50",
            image: "/assets/images/w1.jpg"
        },
        {
            title: "Personalized Farm",
            description: "Ever wanted to grow your own food but lacked the space or time? With our Personalized Farm service, you can rent a plot of land, choose what to grow, and track its progress via our app. Our experts handle the farming, and you enjoy the harvest.",
            icon: Sprout,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            image: "/assets/images/w2.jpg"
        },
        {
            title: "PCF Mart",
            description: "Freshness delivered to your doorstep. PCF Mart is our logistics arm that ensures the produce harvested in the morning reaches your kitchen by evening. We maintain a robust supply chain to guarantee quality and timeliness.",
            icon: Truck,
            color: "text-orange-600",
            bg: "bg-orange-50",
            image: "/assets/images/w3.jpg"
        }
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-24 bg-emerald-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-25 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/w4.jpg')" }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
                    >
                        What We Do
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-emerald-100 max-w-2xl mx-auto font-light"
                    >
                        Connecting the dots between soil and soul through innovative solutions.
                    </motion.p>
                </div>
            </section>

            {/* Services List */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-32">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
                            >
                                <div className="flex-1">
                                    <div className={`inline-block p-4 rounded-2xl ${service.bg} mb-6 shadow-sm`}>
                                        <service.icon className={`h-8 w-8 ${service.color}`} />
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                        {service.description}
                                    </p>
                                    <Link to="/services">
                                        <button className={`text-lg font-semibold ${service.color} hover:underline`}>
                                            Learn more &rarr;
                                        </button>
                                    </Link>
                                </div>
                                <div className="flex-1 w-full">
                                    <div className="relative group">
                                        <div className={`absolute inset-0 bg-gradient-to-tr ${service.bg.replace('bg-', 'from-')} to-transparent opacity-50 rounded-2xl transform translate-x-4 translate-y-4 -z-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300`} />
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WhatWeDo;
