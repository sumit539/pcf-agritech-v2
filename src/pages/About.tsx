import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header Section */}
            <section className="relative py-24 bg-green-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/w3.jpg')" }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
                    >
                        About Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-green-50 max-w-2xl mx-auto font-light"
                    >
                        Pioneering the future of sustainable agriculture through technology and community.
                    </motion.p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img
                                src="/assets/images/person.jpg"
                                alt="PCF Team Member"
                                className="rounded-2xl shadow-2xl w-full object-cover h-[500px] hover:scale-[1.01] transition-transform duration-500"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                At PCF Agritech, we are committed to bridging the gap between hardworking farmers and health-conscious consumers. By eliminating middlemen and leveraging technology, we ensure fair prices for farmers and fresh, high-quality produce for your home.
                            </p>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Our journey began with a simple idea: to make farming sustainable and profitable again. Today, we are proud to support hundreds of farmers and serve thousands of happy families.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                    <h3 className="text-2xl font-bold text-primary mb-1">500+</h3>
                                    <p className="text-gray-600 text-sm">Partner Farmers</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                    <h3 className="text-2xl font-bold text-primary mb-1">10k+</h3>
                                    <p className="text-gray-600 text-sm">Happy Customers</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-green-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            The visionaries and experts driving the agricultural revolution.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Nitish Singh */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="h-80 overflow-hidden">
                                <img
                                    src="/assets/images/team/nitish.jpg"
                                    alt="Nitish Singh"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Nitish Singh</h3>
                                <p className="text-primary font-medium mb-3">Co-Founder, Director & CFO</p>
                            </div>
                        </motion.div>

                        {/* Shyamal Kr Ray */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="h-80 overflow-hidden">
                                <img
                                    src="/assets/images/team/shyamal.jpg"
                                    alt="Shyamal Kr Ray"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Shyamal Kr Ray</h3>
                                <p className="text-primary font-medium mb-3">Business Advisor</p>
                            </div>
                        </motion.div>

                        {/* Arpit Subham Srivastava */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="h-80 overflow-hidden">
                                <img
                                    src="/assets/images/team/arpit.jpg"
                                    alt="Arpit Subham Srivastava"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Arpit Subham Srivastava</h3>
                                <p className="text-primary font-medium mb-3">Business Advisor</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
