import React from 'react';
import { ArrowRight, ShoppingBag, Truck, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100">
                <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/w1.jpg')" }} />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6"
                    >
                        Cultivating <span className="text-primary">Freshness</span>,<br />
                        Delivering <span className="text-secondary">Health</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10 leading-relaxed"
                    >
                        We bridge the gap between farmers and consumers. Experience the finest fresh produce from PCF Agri-Tech delivered to your doorstep.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row justify-center gap-4"
                    >
                        <Link to="/what-we-do" className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-full shadow-lg hover:bg-green-600 transform hover:-translate-y-1 transition-all flex items-center justify-center">
                            Explore Our Work <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <Link to="/contact" className="px-8 py-4 bg-white text-gray-800 text-lg font-bold rounded-full shadow-md hover:bg-gray-50 transform hover:-translate-y-1 transition-all">
                            Contact Us
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Core Features Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose PCF Agri-Tech?</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">We are redefining agriculture with technology and community focus.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="p-8 bg-green-50 rounded-2xl border border-green-100 hover:shadow-xl transition-shadow group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <ShoppingBag className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">PCF Baazar</h3>
                            <p className="text-gray-600 leading-relaxed">
                                A direct marketplace connecting farmers to consumers, ensuring fair prices and fresh products.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <Sprout className="h-8 w-8 text-blue-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Personalized Farm</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Subscription-based farming where you can grow your own vegetables with our expert help.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="p-8 bg-orange-50 rounded-2xl border border-orange-100 hover:shadow-xl transition-shadow group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                                <Truck className="h-8 w-8 text-orange-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">PCF Mart</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Daily door-to-door delivery service bringing fresh vegetables straight from the farm to you.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <img
                            src="/assets/images/w2.jpg"
                            alt="PCF Agritech Farm"
                            className="rounded-2xl shadow-2xl"
                        />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Rooted in Nature, Driven by Technology</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            PCF Agri-Tech is more than just a company; it's a movement. We are dedicated to uplifting the farming community while providing urban households with healthy, chemical-free produce.
                        </p>
                        <Link to="/about" className="text-primary font-bold text-lg hover:text-green-700 flex items-center">
                            Learn More About Us <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
