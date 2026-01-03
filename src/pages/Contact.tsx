import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formState);
        alert('Thank you! We will get back to you soon.');
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <section className="bg-emerald-900 py-24 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/w1.jpg')" }} />
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold mb-6"
                    >
                        Contact Us
                    </motion.h1>
                    <p className="text-xl text-emerald-100 opacity-90 max-w-2xl mx-auto">
                        We'd love to hear from you. Get in touch with us for any queries or partnerships.
                    </p>
                </div>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h3>
                            <div className="space-y-8">
                                <div className="flex items-start group">
                                    <div className="p-4 bg-green-50 rounded-xl text-primary mr-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">Head Office</h4>
                                        <p className="text-gray-600">Maithon Dam, Dhanbad,<br />Jharkhand, 828207</p>
                                    </div>
                                </div>
                                <div className="flex items-start group">
                                    <div className="p-4 bg-green-50 rounded-xl text-primary mr-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">Branch Office</h4>
                                        <p className="text-gray-600">Guwahati, Assam 781006</p>
                                    </div>
                                </div>
                                <div className="flex items-start group">
                                    <div className="p-4 bg-green-50 rounded-xl text-primary mr-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">Phone</h4>
                                        <p className="text-gray-600">+91-9625327926</p>
                                    </div>
                                </div>
                                <div className="flex items-start group">
                                    <div className="p-4 bg-green-50 rounded-xl text-primary mr-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">Email</h4>
                                        <p className="text-gray-600">prabhasscountryfarm@gmail.com<br />info@pcfagritech.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100"
                    >
                        <h3 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formState.name}
                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="+91 1234567890"
                                    value={formState.phone}
                                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                                    pattern="[0-9]{10,12}"
                                    title="Please enter a valid phone number (10-12 digits)"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formState.email}
                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                <textarea
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all h-40 resize-none"
                                    placeholder="How can we help you?"
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center"
                            >
                                Send Message <Send className="ml-2 w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
export default Contact;
