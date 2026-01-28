"use client";

import React, { useState } from 'react';
import { Phone, MessageCircle, Clock, MapPin, Star, Check, Smile, Shield, Award, Users, Calendar, Mail } from 'lucide-react';

export default function DentalClinic() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // WhatsApp redirect with pre-filled message
    const message = `Hi! I'm ${formData.name}. ${formData.message}. Please call me at ${formData.phone}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  const services = [
    { icon: '🦷', title: 'Teeth Cleaning', desc: 'Professional deep cleaning & polishing' },
    { icon: '🔧', title: 'Root Canal', desc: 'Painless treatment with modern techniques' },
    { icon: '😁', title: 'Braces & Aligners', desc: 'Invisible & traditional orthodontics' },
    { icon: '💎', title: 'Dental Implants', desc: 'Permanent tooth replacement solutions' },
    { icon: '✨', title: 'Teeth Whitening', desc: 'Brighten your smile in one visit' },
    { icon: '👶', title: 'Kids Dentistry', desc: 'Gentle care for children of all ages' },
  ];

  const whyChooseUs = [
    { icon: Award, title: '10+ Years Experience', desc: 'Trusted by thousands of patients' },
    { icon: Shield, title: 'Pain-Free Treatment', desc: 'Modern anesthesia & gentle techniques' },
    { icon: Smile, title: 'Latest Equipment', desc: 'Digital X-rays & advanced technology' },
    { icon: Users, title: 'Affordable Pricing', desc: 'Quality care that fits your budget' },
    { icon: Check, title: 'Hygiene Standards', desc: 'Sterilized tools & clean environment' },
  ];

  const testimonials = [
    { name: 'Priya Sharma', rating: 5, text: 'Very friendly staff and painless treatment. Highly recommend!' },
    { name: 'Rajesh Kumar', rating: 5, text: 'Best dental clinic in the city. Doctor is very experienced and caring.' },
    { name: 'Anita Verma', rating: 5, text: 'Got my teeth cleaned here. The clinic is very clean and modern.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-teal-50 font-sans">
      {/* Sticky Contact Bar - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t-2 border-teal-100 shadow-2xl">
        <div className="grid grid-cols-2 gap-0">
          <a
            href="tel:+919876543210"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-4 font-semibold text-base active:scale-95 transition-transform"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://wa.me/919876543210"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 font-semibold text-base active:scale-95 transition-transform"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Header/Navigation */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">🦷</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>SmileCare Dental</h1>
              <p className="text-xs text-teal-600 font-medium">Since 2014</p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-2 bg-teal-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-teal-600 transition-all shadow-md hover:shadow-lg">
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a href="https://wa.me/919876543210" className="flex items-center gap-2 bg-green-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-green-600 transition-all shadow-md hover:shadow-lg">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 opacity-60"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-teal-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <div className="text-center lg:text-left space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="inline-block bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-md mb-4">
                  ⭐ Trusted by 5000+ Patients
                </span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Gentle & Affordable<br />
                <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Dental Care</span>
              </h2>
              
              <p className="text-xl text-gray-700 font-medium">in Jaipur, Rajasthan</p>
              
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-teal-100">
                  <Award className="w-4 h-4 text-teal-500" />
                  <span className="font-semibold">10+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-teal-100">
                  <Shield className="w-4 h-4 text-teal-500" />
                  <span className="font-semibold">Modern Equipment</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/919876543210"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Appointment
                </a>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative hidden lg:block">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
                  alt="Professional Dentist"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">Your smile is our priority</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full blur-2xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Our Services
            </h3>
            <p className="text-gray-600 text-lg">Comprehensive dental care for the whole family</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-100 hover:border-teal-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {service.title}
                </h4>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Why Choose Us
            </h3>
            <p className="text-gray-600 text-lg">Your trusted partner in dental health</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center shadow-md">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                  alt="Dr. Amit Sharma"
                  className="w-full h-[450px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full blur-2xl opacity-40"></div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Meet Your Dentist
                </h3>
                <p className="text-teal-600 text-xl font-semibold">Dr. Amit Sharma, BDS, MDS</p>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  Dr. Amit Sharma has over <span className="font-bold text-teal-600">12 years of experience</span> providing gentle and reliable dental care in Jaipur. He specializes in cosmetic dentistry, implants, and painless root canal treatments.
                </p>
                <p>
                  With advanced training from top dental institutes and a passion for patient care, Dr. Sharma has helped thousands of patients achieve healthy, beautiful smiles. His approach focuses on preventive care and patient education.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
                  <div className="text-3xl font-black text-teal-600 mb-1">12+</div>
                  <div className="text-sm text-gray-700 font-semibold">Years Experience</div>
                </div>
                <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
                  <div className="text-3xl font-black text-teal-600 mb-1">5000+</div>
                  <div className="text-sm text-gray-700 font-semibold">Happy Patients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              What Our Patients Say
            </h3>
            <div className="flex items-center justify-center gap-2 text-yellow-500 text-2xl mb-2">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>
            <p className="text-gray-600 text-lg">4.9/5 on Google Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex gap-1 mb-3 text-yellow-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">"{testimonial.text}"</p>
                <p className="text-gray-900 font-bold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-8 lg:p-12">
              <div className="text-center mb-8">
                <h3 className="text-3xl lg:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Book Your Appointment
                </h3>
                <p className="text-teal-50 text-lg">Quick and easy scheduling</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 backdrop-blur-sm text-lg"
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 backdrop-blur-sm text-lg"
                    required
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Brief message (optional)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="3"
                    className="w-full px-6 py-4 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 backdrop-blur-sm text-lg resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-teal-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Send via WhatsApp
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-white/20 text-center">
                <p className="text-white/80 mb-4">Or contact us directly</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="tel:+919876543210" className="flex items-center justify-center gap-2 text-white font-semibold text-lg hover:text-white/80 transition">
                    <Phone className="w-5 h-5" />
                    +91 98765 43210
                  </a>
                  <a href="mailto:contact@smilecare.com" className="flex items-center justify-center gap-2 text-white font-semibold text-lg hover:text-white/80 transition">
                    <Mail className="w-5 h-5" />
                    contact@smilecare.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Visit Our Clinic
            </h3>
            <p className="text-gray-600 text-lg">We're conveniently located in the heart of Jaipur</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.3825624477!2d75.65046970983634!3d26.88514184359411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1643894856789!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="w-full"
            ></iframe>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4">
              <MapPin className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                <p className="text-gray-600 text-sm">123 Medical Plaza, MI Road, Jaipur, Rajasthan 302001</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4">
              <Clock className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Timings</h4>
                <p className="text-gray-600 text-sm">Mon-Sat: 10:00 AM - 8:00 PM<br />Sunday: Closed</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4">
              <Phone className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Contact</h4>
                <p className="text-gray-600 text-sm">+91 98765 43210<br />contact@smilecare.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl">🦷</span>
                </div>
                <h4 className="text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>SmileCare Dental</h4>
              </div>
              <p className="text-gray-400 text-sm">Your trusted partner for comprehensive dental care in Jaipur.</p>
            </div>

            <div>
              <h5 className="font-bold mb-3">Quick Links</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#services" className="hover:text-teal-400 transition">Services</a></li>
                <li><a href="#about" className="hover:text-teal-400 transition">About Doctor</a></li>
                <li><a href="#testimonials" className="hover:text-teal-400 transition">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-teal-400 transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-3">Contact Info</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>123 Medical Plaza, MI Road</li>
                <li>Jaipur, Rajasthan 302001</li>
                <li>+91 98765 43210</li>
                <li>contact@smilecare.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 SmileCare Dental Clinic. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap');
        
        * {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', sans-serif;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}