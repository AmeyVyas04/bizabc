// app/about/page.js (or components/AboutUs.js)
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FaHandshake,
  FaShieldAlt,
  FaStar,
  FaUsers,
  FaStore,
  FaCheckCircle,
  FaQuoteRight,
  FaArrowRight,
  FaRegSmile,
  FaTrophy,
  FaMedal,
  FaBullseye,
  FaEye,
  FaChartLine,
  FaFlagCheckered,
  FaMapMarkedAlt,
  FaMicrochip,
  FaAward,
  FaPlayCircle
} from 'react-icons/fa';
import {
  MdVerified,
  MdSecurity,
  MdOutlineSupportAgent,
  MdLocationCity
} from 'react-icons/md';
import {
  RiCustomerService2Line,
  RiShieldCheckLine,
  RiHeartLine,
  RiGovernmentLine
} from 'react-icons/ri';
import {
  BsGraphUpArrow,
  BsBuilding,
  BsBriefcase,
  BsGeoAlt,
  BsPencilSquare,
  BsSliders
} from 'react-icons/bs';
import {
  IoShieldCheckmarkOutline,
  IoPeopleOutline,
  IoBusinessOutline
} from 'react-icons/io5';
import Image from 'next/image';
import BizzABCNavbar from '@/navfooter/navbar';
import BizzABCFooter from '@/navfooter/footer';

const AboutUs = () => {
  // Counter animation for stats
  const [counters, setCounters] = useState({
    sellers: 0,
    buyers: 0,
    satisfaction: 0,
    deals: 0
  });
  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Core values data
  const coreValues = [
    {
      icon: <FaHandshake className="text-2xl" />,
      title: "Trust & Transparency",
      desc: "Every relationship built on honesty and verified business credentials.",
      color: "blue"
    },
    {
      icon: <BsGraphUpArrow className="text-2xl" />,
      title: "Growth First",
      desc: "Empowering SMEs and enterprises to scale together with smart tools.",
      color: "purple"
    },
    {
      icon: <FaShieldAlt className="text-2xl" />,
      title: "Security",
      desc: "End-to-end encrypted transactions & comprehensive data privacy.",
      color: "emerald"
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "Collaboration",
      desc: "Connecting communities across India's diverse business ecosystem.",
      color: "amber"
    }
  ];

  // Milestones data
  const milestones = [
    {
      year: "2021",
      title: "Foundation",
      desc: "BizABC launched with 500+ sellers in Maharashtra.",
      icon: <FaFlagCheckered className="text-3xl" />,
      color: "blue"
    },
    {
      year: "2022",
      title: "Pan-India Expansion",
      desc: "Reached 15 states, 10K+ verified sellers.",
      icon: <FaMapMarkedAlt className="text-3xl" />,
      color: "purple"
    },
    {
      year: "2023",
      title: "Trusted Platform",
      desc: "2M+ active buyers & 98% satisfaction rate.",
      icon: <FaTrophy className="text-3xl" />,
      color: "amber"
    },
    {
      year: "2024",
      title: "Innovation Hub",
      desc: "AI-powered sourcing & smart B2B connect.",
      icon: <FaMicrochip className="text-3xl" />,
      color: "indigo"
    }
  ];

  // Leadership team data
  const leadership = [
    {
      name: "Anjali Mehta",
      role: "Co-Founder & CEO",
      quote: "Democratizing B2B trade in India with technology & trust.",
      image: "/team/anjali-mehta.jpg",
      color: "blue"
    },
    {
      name: "Rahul Kapoor",
      role: "Co-Founder & CTO",
      quote: "Building robust digital highways for businesses across India.",
      image: "/team/rahul-kapoor.jpg",
      color: "purple"
    },
    {
      name: "Priya Iyer",
      role: "Head of Operations",
      quote: "Seamless experiences from search to delivery, every single time.",
      image: "/team/priya-iyer.jpg",
      color: "emerald"
    }
  ];

  // Features data
  const features = [
    "100% verified sellers with GST & business proof",
    "Secure payment gateway & buyer protection",
    "Pan-India logistics & supply chain support",
    "Dedicated account managers for growing businesses",
    "AI-powered matching for smarter sourcing"
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  // Counter animation logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const targetStats = {
            sellers: 52480,
            buyers: 2150000,
            satisfaction: 98,
            deals: 145000
          };
          const duration = 2000;
          const stepTime = 20;
          const steps = duration / stepTime;
          let step = 0;

          const incrementSellers = targetStats.sellers / steps;
          const incrementBuyers = targetStats.buyers / steps;
          const incrementSatisfaction = targetStats.satisfaction / steps;
          const incrementDeals = targetStats.deals / steps;

          const interval = setInterval(() => {
            step++;
            if (step >= steps) {
              setCounters({
                sellers: targetStats.sellers,
                buyers: targetStats.buyers,
                satisfaction: targetStats.satisfaction,
                deals: targetStats.deals
              });
              clearInterval(interval);
            } else {
              setCounters(prev => ({
                sellers: Math.floor(incrementSellers * step),
                buyers: Math.floor(incrementBuyers * step),
                satisfaction: Math.min(98, Math.floor(incrementSatisfaction * step)),
                deals: Math.floor(incrementDeals * step)
              }));
            }
          }, stepTime);

          return () => clearInterval(interval);
        }
      },
      { threshold: 0.3, triggerOnce: true }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
   <>
   <BizzABCNavbar/>
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '-5s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInLeft}
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-1.5 mb-6 border border-blue-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                <span className="text-sm font-medium text-blue-700">Trusted since 2021</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
                More than a{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  B2B marketplace
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mt-6 leading-relaxed max-w-xl">
                We're on a mission to empower Indian businesses with seamless digital commerce, trust, and unmatched growth opportunities.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg">
                  <span>Join BizABC</span>
                  <FaArrowRight className="text-sm" />
                </button>
                <button className="inline-flex items-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl transition-all shadow-sm">
                  <FaPlayCircle className="text-blue-500" />
                  <span>Watch story</span>
                </button>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-md lg:max-w-lg">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-3xl blur-2xl opacity-20" />
                <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-white/60">
                  <Image
                    src="/banner1.png"
                    alt="BizABC team collaboration"
                    width={600}
                    height={500}
                    className="object-cover w-full h-auto"
                    priority
                  />
                </div>
                <div className="absolute -bottom-5 -left-5 bg-white p-3 rounded-2xl shadow-lg flex items-center gap-3 backdrop-blur-sm">
                  <FaCheckCircle className="text-green-500 text-xl" />
                  <span className="text-sm font-semibold">50,000+ Verified sellers</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-sm border border-blue-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
                <FaBullseye className="text-blue-700 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To revolutionize B2B commerce in India by building a transparent, technology-driven ecosystem
                where every business — from local manufacturers to national enterprises — finds growth, trust, and efficiency.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-sm border border-purple-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-5">
                <FaEye className="text-purple-700 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                Be India's most trusted B2B super-app, enabling 10 million+ businesses to seamlessly discover,
                connect, and transact with zero friction and absolute confidence.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section with Counters */}
      <section ref={statsRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wide uppercase">BizABC in numbers</span>
            <h2 className="text-3xl text-black md:text-4xl font-bold mt-2">Powering India's B2B revolution</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { label: "Verified Sellers", value: counters.sellers.toLocaleString(), suffix: "+", icon: <FaStore className="text-xl" />, color: "blue" },
              { label: "Active Buyers", value: counters.buyers.toLocaleString(), suffix: "+", icon: <FaUsers className="text-xl" />, color: "purple" },
              { label: "Satisfaction Rate", value: counters.satisfaction, suffix: "%", icon: <FaRegSmile className="text-xl" />, color: "amber" },
              { label: "Monthly Deals", value: counters.deals.toLocaleString(), suffix: "+", icon: <FaHandshake className="text-xl" />, color: "emerald" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md text-center border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center mx-auto mb-4`}>
                  <div className={`text-${stat.color}-600`}>{stat.icon}</div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}{stat.suffix}</h3>
                <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl text-black md:text-4xl font-bold">What Drives Us</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Our core values shape every connection and transaction on BizABC.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="group text-black p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-${value.color}-50 flex items-center justify-center mb-4 group-hover:bg-${value.color}-100 transition-colors`}>
                  <div className={`text-${value.color}-600`}>{value.icon}</div>
                </div>
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-3x text-black md:text-4xl font-bold">Our Journey</h2>
            <p className="text-gray-500 mt-2">Milestones that define our growth story</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md text-center border border-gray-100 relative hover:shadow-xl transition-all"
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {idx + 1}
                </div>
                <div className={`text-${milestone.color}-600 mt-3 flex justify-center`}>
                  {milestone.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mt-3">{milestone.year}</h3>
                <p className="font-semibold text-gray-800 mt-1">{milestone.title}</p>
                <p className="text-gray-500 text-sm mt-2">{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">People behind the vision</span>
            <h2 className="text-3xl md:text-4xl text-black font-bold mt-2">Meet our leadership</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              >
                <div className="h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                    <div className={`text-6xl font-bold text-${leader.color}-400 opacity-30`}>
                      {leader.name.charAt(0)}
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold text-gray-800">{leader.name}</h4>
                  <p className={`text-${leader.color}-600 text-sm font-medium mb-2`}>{leader.role}</p>
                  <p className="text-gray-500 text-sm italic">"{leader.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why BizABC Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              className="order-2 lg:order-1"
            >
              <span className="text-blue-600 font-semibold uppercase text-sm tracking-wider">Why BizABC</span>
              <h2 className="text-3xl text-black sm:text-4xl font-bold mt-2 mb-6">
                Designed to empower <br />
                Indian enterprises
              </h2>
              <div className="space-y-4">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 text-lg mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-base">{feature}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                  <FaShieldAlt className="text-blue-500" />
                  <span className="text-sm font-medium">ISO 27001 Certified</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                  <FaAward className="text-amber-500" />
                  <span className="text-sm font-medium">Best B2B Platform 2023</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                  <MdVerified className="text-green-500" />
                  <span className="text-sm font-medium">Trusted by 50K+ Sellers</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-2xl blur-2xl opacity-30" />
                <div className="relative rounded-2xl shadow-2xl overflow-hidden">
                  <Image
                    src="/banner1.png"
                    alt="BizABC trust and growth"
                    width={500}
                    height={400}
                    className="object-cover w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <FaHandshake className="text-5xl text-blue-300 mb-6 inline-block" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Become part of India's B2B success story
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses already growing with BizABC.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-blue-900 hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl transition-all shadow-lg inline-flex items-center gap-2">
                <span>Start selling</span>
                <FaArrowRight />
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold px-8 py-3 rounded-xl transition-all inline-flex items-center gap-2">
                <span>Find suppliers</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        .animate-float {
          animation: float 8s infinite alternate ease-in-out;
        }
        .bg-grid-pattern {
          background-image: radial-gradient(circle at 1px 1px, rgba(59,130,246,0.05) 1px, transparent 1px);
          background-size: 32px 32px;
        }
      `}</style>
    </div>
    <BizzABCFooter/>
    </>
  );
};

export default AboutUs;