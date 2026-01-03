import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white mb-4">PCF <span className="text-primary">Agri-Tech</span></h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering farmers and connecting them directly to consumers.
                            Fresh produce, sustainable farming, and community growth.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            <a href="https://www.facebook.com/PCFAgritech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
                            <a href="https://twitter.com/PCFAgritech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="https://www.instagram.com/pcfagritech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
                            <a href="https://www.linkedin.com/company/67765221" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
                            <a href="https://www.youtube.com/channel/UCIYMBwcm2_MhqRCx62g8gcQ" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/what-we-do" className="hover:text-primary transition-colors">What We Do</Link></li>
                            <li><Link to="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-primary mt-1 shrink-0" />
                                <span>
                                    <strong>Head Office:</strong><br />
                                    Maithon Dam, Dhanbad,<br />Jharkhand, 828207
                                </span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-primary mt-1 shrink-0" />
                                <span>
                                    <strong>Branch Office:</strong><br />
                                    Guwahati, Assam, 781006
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-primary shrink-0" />
                                <span>+91-9625327926</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-primary shrink-0" />
                                <span>prabhasscountryfarm@gmail.com<br />info@pcfagritech.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Business Hours */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Opening Hours</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start space-x-3">
                                <Clock size={18} className="text-primary mt-1 shrink-0" />
                                <div>
                                    <p className="font-medium text-white">Mon - Sat:</p>
                                    <p>09:00 AM - 06:00 PM</p>
                                </div>
                            </li>
                            <li className="flex items-start space-x-3">
                                <Clock size={18} className="text-primary mt-1 shrink-0" />
                                <div>
                                    <p className="font-medium text-white">Sunday:</p>
                                    <p>Closed</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                    <p>all rights reserved © 2026 PCF PVT LTD</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
