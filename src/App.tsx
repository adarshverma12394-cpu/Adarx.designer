/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Instagram, 
  Mail, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Youtube, 
  Palette, 
  Layout, 
  Star,
  ArrowRight,
  Send
} from 'lucide-react';

// --- PORTFOLIO CONFIGURATION ---
// To add your own thumbnails:
// 1. Upload your image to the 'public' folder
// 2. Add a new item to the list below with the image name (e.g., img: "/my-thumbnail.jpg")
// 3. Or just paste a link from the internet (e.g., img: "https://example.com/image.jpg")

const LOGO_URL = "https://lh3.googleusercontent.com/d/1T1qnld4atnDM6WhWmhOlcZpR1Autnf5V";

const PORTFOLIO_ITEMS = [
  { id: 1, title: "Work 1", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1zuWLFFFxF-AEiI3ojVjHr8TVZ0RiDwh_" },
  { id: 2, title: "Work 2", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1VoZzkvMWqHBFD7USUIxC08BxXDfqxhSj" },
  { id: 3, title: "Work 3", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1i_lCp0XYcuqayKyxJ7vQSVmi7pJVVwIA" },
  { id: 4, title: "Work 4", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1pEe1P_5h5kM0xeHToN5ANa5pxrl0nFyB" },
  { id: 5, title: "Work 5", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1bOajzG865q3NDkrYacSEqj8taXfgB1mF" },
  { id: 6, title: "Work 6", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1RlI8O3F_iGXyomuuAFgWAOfe49QNw645" },
  { id: 7, title: "Work 7", category: "YouTube", img: "https://lh3.googleusercontent.com/d/13ElQRSGOJsTh3Ug7co0Ew640pmY_Umw5" },
  { id: 8, title: "Work 8", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1eta9i4Kh1RYoEh74DjZ69GVylwuobyzh" },
  { id: 9, title: "Work 9", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1Dt17JMZVMW1v45fC8coBkP2TuRufkOVr" },
  { id: 10, title: "Work 10", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1VR8POI9AaQRfZAXK--mB6CHhOFLhVFVg" },
  { id: 11, title: "Work 11", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1zZiJaLPvlxH6cW2q5MRtUWZOkSyem2VO" },
  { id: 12, title: "Work 12", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1akFQQ9sMIHhAfwiZHhaG3rnuT5CqR3y8" },
  { id: 13, title: "Work 13", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1BNncqigfb9T-yVHz4mblZPpSj9PfxdXe" },
  { id: 14, title: "Work 14", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1ctaAZo3oG65_kosK-_t1OQxB7lbTCAAO" },
  { id: 15, title: "Work 15", category: "YouTube", img: "https://lh3.googleusercontent.com/d/19tfznqAx2UsvZE1kscBg0KjGuIe3230b" },
  { id: 16, title: "Work 16", category: "YouTube", img: "https://lh3.googleusercontent.com/d/11uIPHADx_sfgKjBkGuIY2aVpTo3RpYF1" },
  { id: 17, title: "Work 17", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1DyTnAqQp68AmVHmoRjCqgvf849ALnngN" },
  { id: 18, title: "Work 18", category: "YouTube", img: "https://lh3.googleusercontent.com/d/103aHIl7h9zo5kXJNFEXF48IXKyv9Wo69" },
  { id: 19, title: "Work 19", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1SON8rVQ4lQp73yVrXp4ax_14Qq2JFlSp" },
  { id: 20, title: "Work 20", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1xsXD0EY25pefC5QVZ0JInDU_28Ub1bmV" },
  { id: 21, title: "Work 21", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1ZyapiBsF_e7vPZFh4RHHOG6QndWppTS2" },
  { id: 22, title: "Work 22", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1BWctJjh_dGCUtoXbrgjZNFm0KDGueeR3" },
  { id: 23, title: "Work 23", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1ZjNpFvYo7BlHrH3Y4nGZzRcz_w713uBL" },
  { id: 24, title: "Work 24", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1tmqGuexP-0bifjLg1uMIOWVyjP3-QbcM" },
  { id: 25, title: "Work 25", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1Pce3cgfyc5hmBcF6qKSKS4u3jV4ujX_6" },
  { id: 26, title: "Work 26", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1g6i9k6pRpLMGGNWryZ-WgkE5keh1S6Z2" },
  { id: 27, title: "Work 27", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1-egs9gyL5GdjOBwdtQ817U8t8zOsR8W2" },
  { id: 28, title: "Work 28", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1auNrVzYOAOPBc1XQmrDyWXY2mmcb8Oma" },
  { id: 29, title: "Work 29", category: "YouTube", img: "https://lh3.googleusercontent.com/d/109O22ApcWy_NSlwsGYEXGfFZRG0SjuiK" },
  { id: 30, title: "Work 30", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1fEF5YIb4oVjTkXyyR3aeqHa7EbSe_Fut" },
  { id: 31, title: "Work 31", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1KKb0sJX97sxDjSNLpoolq_gmRJUMHWNe" },
  { id: 32, title: "Work 32", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1chET3zlEaCvRue3OTw90HRZejt5UZwok" },
  { id: 33, title: "Work 33", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1tmTZ1CEXUQGyJNVuFNO50lw7wkDNPjT8" },
  { id: 34, title: "Work 34", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1d81BlH6cb38tZOH8NOtc_4qTaPkQApKq" },
  { id: 35, title: "Work 35", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1PUQIhMzLcIIxJ417HEKBnQEDjX7_DTft" },
  { id: 36, title: "Work 36", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1GoSjka9E6uZ5-6DeREMqtnv_vbS3jx0d" },
  { id: 37, title: "Work 37", category: "YouTube", img: "https://lh3.googleusercontent.com/d/1JC8MthCNZX1ZkLjPy8xp39YQDRRLAoEK" },
  { id: 38, title: "Work 38", category: "YouTube", img: "https://lh3.googleusercontent.com/d/16OLJ-dgA-6Fs2niGEox4slm23mTzoVZt" },
];

// --- Components ---

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-linear-to-r from-primary/5 to-secondary/5 blur-2xl transform-gpu"
          style={{
            width: 400 + i * 100,
            height: 400 + i * 100,
            left: `${10 + i * 30}%`,
            top: `${20 + i * 20}%`,
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15 + i * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const stats = [
    { label: "Years Experience", value: "4+", icon: <Star className="text-primary" size={24} /> },
    { label: "Happy Clients", value: "570+", icon: <Star className="text-primary" size={24} /> },
    { label: "Views Generated", value: "10M+", icon: <Star className="text-primary" size={24} /> },
    { label: "Thumbnails Made", value: "2000+", icon: <Star className="text-primary" size={24} /> },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <FloatingShapes />
      
      {/* Background Text: Adarsh Designer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="text-[20vw] font-display font-black whitespace-nowrap text-slate-900 select-none transform-gpu"
        >
          ADARSH DESIGNER
        </motion.h2>
      </div>

      {/* Background Sliding Portfolio Text */}
      <div className="absolute top-1/2 -translate-y-1/2 w-full pointer-events-none z-0 opacity-5">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap text-[15vh] font-display font-bold uppercase tracking-widest transform-gpu"
        >
          <span className="mx-8">PORTFOLIO • CREATIVE • DESIGN • IMPACT • VISUALS • </span>
          <span className="mx-8">PORTFOLIO • CREATIVE • DESIGN • IMPACT • VISUALS • </span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <img 
              src={LOGO_URL} 
              alt="Adrax Logo" 
              className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-2xl transform-gpu"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.h1 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="text-6xl md:text-9xl font-display font-extrabold tracking-tighter mb-6"
          >
            ADRAX.<span className="gradient-text">DESIGNER</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-3xl text-slate-600 font-medium mb-12 max-w-3xl mx-auto"
          >
            Crafting visuals that get <span className="font-bold text-slate-900 italic underline decoration-secondary">REAL ENGAGEMENT</span>
          </motion.p>
          
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.05 }}
                className="p-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center transform-gpu"
              >
                <div className="mb-3 p-3 bg-primary/10 rounded-2xl">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-display font-extrabold gradient-text">{stat.value}</h3>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 gradient-bg text-white font-bold text-lg rounded-full shadow-2xl shadow-primary/30 flex items-center gap-2 transform-gpu"
            >
              Get Started <ArrowRight size={22} />
            </motion.a>
            <motion.a 
              href="#portfolio"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-white text-slate-900 font-bold text-lg rounded-full border-2 border-slate-100 shadow-sm hover:border-primary transition-all transform-gpu"
            >
              View Portfolio
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 opacity-20 hidden lg:block">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="transform-gpu">
          <Palette size={120} className="text-primary" />
        </motion.div>
      </div>
      <div className="absolute bottom-1/4 right-10 opacity-20 hidden lg:block">
        <motion.div animate={{ y: [0, 40, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="transform-gpu">
          <Youtube size={120} className="text-secondary" />
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const MarqueeRow = ({ items, speed, direction = "left" }: { items: any[], speed: number, direction?: "left" | "right" }) => {
    const xValues = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];
    return (
      <div className="relative flex overflow-hidden py-3 group">
        <motion.div 
          className="flex gap-6 whitespace-nowrap transform-gpu will-change-transform"
          animate={{ x: xValues }}
          transition={{ 
            duration: speed, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {[...items, ...items].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="relative flex-none w-[250px] md:w-[350px] aspect-video overflow-hidden rounded-2xl shadow-lg bg-white group/item transform-gpu"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-primary font-bold text-xs mb-1">{item.category}</span>
                <h3 className="text-white font-bold text-sm">{item.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section id="portfolio" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-4xl font-display font-bold mb-4">My <span className="gradient-text">Portfolio</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto">A collection of my best work designed to capture attention and drive results.</p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow items={PORTFOLIO_ITEMS.slice(0, 13)} speed={60} direction="left" />
        <MarqueeRow items={PORTFOLIO_ITEMS.slice(13, 26)} speed={70} direction="right" />
        <MarqueeRow items={PORTFOLIO_ITEMS.slice(26)} speed={65} direction="left" />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="container mx-auto px-6 max-w-4xl"
      >
        <div className="flex flex-col items-center">
          {/* Cool Dynamic Element instead of Photo */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-16 relative w-full max-w-lg aspect-square flex items-center justify-center transform-gpu"
          >
            <div className="absolute inset-0 gradient-bg rounded-full blur-3xl opacity-10 animate-pulse"></div>
            
            {/* Floating Design Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-slate-200 rounded-full transform-gpu"
            />
            
            <div className="relative z-10 grid grid-cols-2 gap-4 p-8 bg-white/40 backdrop-blur-xl rounded-[3rem] border border-white/50 shadow-2xl transform-gpu">
              <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-3xl shadow-lg flex flex-col items-center gap-2">
                <Palette className="text-primary" size={32} />
                <span className="font-bold text-slate-900">Creative</span>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-3xl shadow-lg flex flex-col items-center gap-2">
                <Youtube className="text-secondary" size={32} />
                <span className="font-bold text-slate-900">Viral</span>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-3xl shadow-lg flex flex-col items-center gap-2">
                <Layout className="text-primary" size={32} />
                <span className="font-bold text-slate-900">Modern</span>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-3xl shadow-lg flex flex-col items-center gap-2">
                <Star className="text-secondary" size={32} />
                <span className="font-bold text-slate-900">Premium</span>
              </motion.div>
            </div>

            {/* Orbiting Icons */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary transform-gpu"
                animate={{
                  rotate: [0, 360],
                  x: [Math.cos(i * 90 * Math.PI / 180) * 180, Math.cos((i * 90 + 360) * Math.PI / 180) * 180],
                  y: [Math.sin(i * 90 * Math.PI / 180) * 180, Math.sin((i * 90 + 360) * Math.PI / 180) * 180],
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <Star size={20} />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Who is <span className="gradient-text">Adrax?</span></h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              I'm Adrax — a passionate <span className="font-bold text-slate-900">Thumbnail & Graphic Designer</span> dedicated to helping creators and brands stand out in the digital noise.
            </p>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
              With years of experience in visual storytelling, I design thumbnails, banners, and visual branding that don't just look good, but actually <span className="text-primary font-bold">convert viewers into fans.</span>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "YouTube Thumbnails",
      desc: "High-CTR designs that make people stop scrolling and click instantly.",
      icon: <Youtube className="text-primary" size={32} />,
    },
    {
      title: "Channel Banners",
      desc: "Professional branding for your channel that builds trust and authority.",
      icon: <Layout className="text-primary" size={32} />,
    },
    {
      title: "Logo Design",
      desc: "Unique, memorable logos that represent your brand identity perfectly.",
      icon: <Palette className="text-primary" size={32} />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-secondary to-transparent"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="container mx-auto px-6"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">My <span className="gradient-text">Services</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Specialized design solutions tailored for modern content creators.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 hover:border-primary/50 transition-all group transform-gpu"
            >
              <div className="mb-6 p-4 bg-slate-700/50 rounded-2xl w-fit group-hover:scale-110 transition-transform transform-gpu">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Shivansh B.",
      role: "35.7k+ Subscribers",
      text: "Adrax's thumbnails are on another level. The attention to detail and visual hierarchy is exactly what I needed for my growth.",
      avatar: "https://lh3.googleusercontent.com/d/1Ic4CQFRyxo0gbXSras9Lr77dVeeK1gUK"
    },
    {
      name: "Karolis",
      role: "36.3k+ Subscribers",
      text: "Fast, professional, and incredibly creative. My CTR has seen a significant boost since we started working together.",
      avatar: "https://lh3.googleusercontent.com/d/1_q5g3474Wd1p38s0rjOnaHV_mi-xtPXL"
    },
    {
      name: "Christian Peverelli",
      role: "WeAreNoCode • 306k+ Subscribers",
      text: "Top-tier design work. Adrax understands the psychology of a click better than most designers I've worked with.",
      avatar: "https://lh3.googleusercontent.com/d/1wN8dhwLr4y35smvFuHQBuGCdAKcUT6eK"
    },
    {
      name: "Zeeshan Shaikh",
      role: "429k+ Subscribers",
      text: "The quality is consistent and the designs are always fresh. A key part of my content strategy now.",
      avatar: "https://lh3.googleusercontent.com/d/1W-CE9PAss0TKCClwEkvz-RtiZaspEB0w"
    },
    {
      name: "Muscle Adventure",
      role: "102k Subscribers",
      text: "Incredible visuals that perfectly capture the energy of my channel. Adrax is a true professional.",
      avatar: "https://lh3.googleusercontent.com/d/1NaEEp8gjQePt2dUMutW3Eq6Y3S9tRHXo"
    },
    {
      name: "Books Article",
      role: "26k Subscribers",
      text: "Clean, elegant, and effective. Adrax knows how to make even educational content look exciting.",
      avatar: "https://lh3.googleusercontent.com/d/1NlOU7k0Ps6h5UnmFRVMuRJ4kXRnjIbQj"
    },
    {
      name: "Pravish Pandey",
      role: "65.9k+ Subscribers",
      text: "If you want thumbnails that actually convert, Adrax is your guy. The best in the business.",
      avatar: "https://lh3.googleusercontent.com/d/1e_3LYjitJ6Zi00oqp3VcPRcQK_2MxEYw"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 8000); // Slower transition (8 seconds)
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Trusted by <span className="gradient-text">Top Creators</span></h2>
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold border border-primary/20">
              <Star size={16} className="fill-primary" />
              TRUSTED DESIGNER BATCH
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto relative h-[400px] md:h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center text-center transform-gpu"
            >
              <div className="mb-6 relative">
                <img 
                  src={testimonials[current].avatar} 
                  alt={testimonials[current].name} 
                  loading="lazy"
                  className="w-24 h-24 rounded-full border-4 border-primary/20 p-1 object-cover bg-white transform-gpu"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-secondary text-white p-1.5 rounded-full shadow-lg">
                  <Star size={14} className="fill-white" />
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-secondary text-secondary" />)}
              </div>
              <p className="text-xl md:text-2xl text-slate-700 italic mb-6 max-w-2xl">"{testimonials[current].text}"</p>
              <div className="flex flex-col items-center">
                <h4 className="font-bold text-xl flex items-center gap-2">
                  {testimonials[current].name}
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-3 border-r-2 border-b-2 border-white rotate-45 -mt-0.5"></div>
                  </div>
                </h4>
                <p className="text-primary font-bold text-sm uppercase tracking-widest mt-1">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${current === i ? 'w-8 bg-primary' : 'bg-slate-200'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "What is your turnaround time?",
      a: "Usually, I deliver thumbnails within 24-48 hours. Larger branding projects may take 3-5 business days."
    },
    {
      q: "Do you offer revisions?",
      a: "Yes! I offer unlimited minor revisions until you are 100% satisfied with the final design."
    },
    {
      q: "What files will I receive?",
      a: "You'll receive high-quality PNG/JPG files optimized for web use. Source files (PSD) are available upon request for an additional fee."
    },
    {
      q: "How do I start a project?",
      a: "Simply fill out the contact form below or message me on Instagram/WhatsApp. I'll get back to you within a few hours!"
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 max-w-3xl"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Common <span className="gradient-text">Questions</span></h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-lg">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-slate-400" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const Contact = () => {
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="py-24 relative">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container mx-auto px-6"
      >
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl font-display font-bold mb-6">Let's <span className="gradient-text">Work Together</span></h2>
            <p className="text-lg text-slate-600 mb-10">Ready to take your visuals to the next level? Send me a message and let's discuss your project.</p>
            
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 transition-colors group">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-primary transition-colors">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Follow me on Instagram</p>
                  <p className="font-bold">@adrax.designer</p>
                </div>
              </a>
              <a href="https://wa.me/919974829473" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 transition-colors group">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-primary transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Message on WhatsApp</p>
                  <p className="font-bold">9974829473</p>
                </div>
              </a>
              <a href="mailto:adarxdesigner@gmail.com" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 transition-colors group">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-primary transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email me at</p>
                  <p className="font-bold">adarxdesigner@gmail.com</p>
                </div>
              </a>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <form className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 space-y-6">
              <div className="relative">
                <label className={`absolute left-4 transition-all pointer-events-none ${focused === 'name' ? '-top-3 text-xs bg-white px-2 text-primary font-bold' : 'top-4 text-slate-400'}`}>
                  Full Name
                </label>
                <input 
                  type="text" 
                  onFocus={() => setFocused('name')}
                  onBlur={(e) => !e.target.value && setFocused(null)}
                  className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-primary focus:bg-white outline-hidden transition-all"
                />
              </div>
              <div className="relative">
                <label className={`absolute left-4 transition-all pointer-events-none ${focused === 'email' ? '-top-3 text-xs bg-white px-2 text-primary font-bold' : 'top-4 text-slate-400'}`}>
                  Email Address
                </label>
                <input 
                  type="email" 
                  onFocus={() => setFocused('email')}
                  onBlur={(e) => !e.target.value && setFocused(null)}
                  className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-primary focus:bg-white outline-hidden transition-all"
                />
              </div>
              <div className="relative">
                <label className={`absolute left-4 transition-all pointer-events-none ${focused === 'message' ? '-top-3 text-xs bg-white px-2 text-primary font-bold' : 'top-4 text-slate-400'}`}>
                  Your Message
                </label>
                <textarea 
                  rows={4}
                  onFocus={() => setFocused('message')}
                  onBlur={(e) => !e.target.value && setFocused(null)}
                  className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-primary focus:bg-white outline-hidden transition-all resize-none"
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 gradient-bg text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </motion.button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-12 border-t border-slate-100"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Adrax Logo" className="h-8 w-auto" referrerPolicy="no-referrer" />
          <div className="text-xl font-display font-bold">
            ADRAX.<span className="gradient-text">DESIGNER</span>
          </div>
        </div>
        <div className="text-slate-500 text-sm">
          © 2026 ADRAX.DESIGNER. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-slate-400 hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </motion.footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919974829473"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle size={32} />
      <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Adrax Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
          <span className="text-2xl font-display font-extrabold tracking-tighter">
            ADRAX.<span className="gradient-text">DESIGNER</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Portfolio', 'About', 'Services'].map((item, i) => (
            <motion.a 
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2, ease: "easeOut" }}
              className="font-medium hover:text-primary transition-colors relative group transform-gpu"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
          <motion.a 
            href="#contact" 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 gradient-bg text-white font-bold rounded-full shadow-md shadow-primary/20 transition-all transform-gpu"
          >
            Hire Me
          </motion.a>
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white selection:bg-primary selection:text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img src={LOGO_URL} alt="Loading..." className="w-32 h-32 object-contain drop-shadow-2xl" referrerPolicy="no-referrer" />
              <motion.div 
                className="absolute -inset-4 border-2 border-primary/20 rounded-full"
                animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-display font-bold tracking-widest text-slate-400 text-xs uppercase"
            >
              Crafting Excellence...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Navbar />
            <main>
              <Hero />
              <Portfolio />
              <About />
              <Services />
              <Testimonials />
              <FAQ />
              <Contact />
            </main>
            <Footer />
            <WhatsAppButton />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
