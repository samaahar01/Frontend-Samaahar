import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  Send,
  Sparkles,
  Users,
  Calendar,
  ChevronRight,
} from "lucide-react";
import botImage from "../assets/bot.png";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const [chatInput, setChatInput] = useState("");
  const [activeSection, setActiveSection] = useState("privacy");

  const handleSendMessage = () => {
    window.location.href="https://wa.me/message/RK72RU3HXUPRF1"
    if (chatInput.trim()) {
      console.log("Message sent:", chatInput);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Hero Section */}
        <Navbar/>
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-20 right-10 w-64 h-64 bg-[#A1EAFB] rounded-full opacity-20 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-[#A1EAFB] rounded-full opacity-20 blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            {/* Left Side - Bot Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative pb-12">
                {/* Bot Image Container */}
                <div className="relative z-10">
                  <img
                    src={botImage}
                    alt="DON Bot"
                    className="w-full h-auto max-w-lg mx-auto lg:mx-0 "
                  />
                  {/* Strong Glow Effects Below Bot */}
                  <div className="absolute -bottom-[10%] left-[25%] -translate-x-1/2 w-[50%] h-16 bg-[#A1EAFB]  blur-xl rounded-full z-10" />
                  <div className="absolute -bottom-[10%] left-[25%] -translate-x-1/2 w-[50%] h-16 bg-[#A1EAFB]  blur-xl rounded-full z-10" />
                  {/* <div className="absolute bottom-6 left-[] -translate-x-1/2 w-[30%] h-20 bg-[#A1EAFB]  blur-xl rounded-full z-10" /> */}
                </div>

                {/* Animated Pulsing Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.4, 0.7, 0.4],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[75%] h-12 bg-gradient-to-r from-[#A1EAFB]/60 via-[#A1EAFB] to-[#A1EAFB]/60 blur-2xl rounded-full z-10"
                />

                {/* Subtle Reflection Effect */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-3 bg-[#A1EAFB]/30 blur-xl rounded-full z-10" />
              </div>
            </motion.div>

            {/* Right Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#09122C] mb-5 leading-tight">
                Diet Optimized
                <br />
                <span className="text-[#A1EAFB]">Nutrition (DON) Bot</span>
              </h1>
              <p className="text-base sm:text-lg text-[#09122C]/70 mb-8 leading-relaxed max-w-xl">
                Your AI-powered diet companion. Personalized meal plans,
                nutrition insights, and real-time chat/voice support
              </p>
              <div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#A1EAFB] text-[#09122C] px-8 py-3 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
                >
                  Get Started
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Combined Section: Dietitian Panel & Policy */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Dietitian Panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#09122C] mb-4">
                  Dietitian Panel
                </h2>
                <p className="text-lg text-[#09122C]/70 leading-relaxed">
                  Empowering professionals to manage clients, refine dietary
                  plans, and offer expert guidance.
                </p>
              </div>

              {/* Client Overview Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#F9F9F9] border-2 border-[#A1EAFB]/30 rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-[#A1EAFB]/20 p-3 rounded-xl">
                    <Users className="w-6 h-6 text-[#09122C]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#09122C] mb-2">
                      Client Overview
                    </h3>
                    <p className="text-[#09122C]/70">
                      Monitor client progress and dietary logs.
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#A1EAFB] text-[#09122C] px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Access Clients
                </motion.button>
              </motion.div>

              {/* Plan Customization Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#F9F9F9] border-2 border-[#A1EAFB]/30 rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-[#A1EAFB]/20 p-3 rounded-xl">
                    <Calendar className="w-6 h-6 text-[#09122C]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#09122C] mb-2">
                      Plan Customization
                    </h3>
                    <p className="text-[#09122C]/70">
                      Tailor meal plans to specific needs.
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#A1EAFB] text-[#09122C] px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Customize Plans
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Policy & Ethics */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8 lg:sticky lg:top-24"
            >
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#09122C] mb-4">
                  Policy & Ethics
                </h2>
                <p className="text-lg text-[#09122C]/70 leading-relaxed">
                  Our commitment is to responsible technology. We prioritize
                  your{" "}
                  <span className="font-semibold text-[#09122C]">
                    health data privacy
                  </span>{" "}
                  and deliver{" "}
                  <span className="font-semibold text-[#09122C]">
                    transparent, evidence-based nutrition guidance
                  </span>
                  .
                </p>
              </div>

              {/* Tab Buttons */}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setActiveSection("privacy")}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    activeSection === "privacy"
                      ? "bg-[#A1EAFB] text-[#09122C] shadow-md"
                      : "bg-[#F9F9F9] text-[#09122C]/60 hover:text-[#09122C]"
                  }`}
                >
                  Data Privacy
                </button>
                <button
                  onClick={() => setActiveSection("transparency")}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    activeSection === "transparency"
                      ? "bg-[#A1EAFB] text-[#09122C] shadow-md"
                      : "bg-[#F9F9F9] text-[#09122C]/60 hover:text-[#09122C]"
                  }`}
                >
                  Transparency
                </button>
              </div>

              {/* Content Cards */}
              <AnimatePresence mode="wait">
                {activeSection === "privacy" && (
                  <motion.div
                    key="privacy"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gradient-to-br from-[#A1EAFB]/10 to-[#A1EAFB]/5 border-2 border-[#A1EAFB]/30 rounded-2xl p-8"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-[#A1EAFB] p-3 rounded-xl">
                        <Shield className="w-6 h-6 text-[#09122C]" />
                      </div>
                      <h3 className="text-2xl font-semibold text-[#09122C]">
                        Data Privacy & Security
                      </h3>
                    </div>
                    <p className="text-lg text-[#09122C]/80 leading-relaxed">
                      Your information is{" "}
                      <span className="font-semibold">
                        encrypted, securely stored, and never shared with third
                        parties
                      </span>
                      .
                    </p>
                  </motion.div>
                )}

                {activeSection === "transparency" && (
                  <motion.div
                    key="transparency"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gradient-to-br from-[#A1EAFB]/10 to-[#A1EAFB]/5 border-2 border-[#A1EAFB]/30 rounded-2xl p-8"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-[#A1EAFB] p-3 rounded-xl">
                        <Eye className="w-6 h-6 text-[#09122C]" />
                      </div>
                      <h3 className="text-2xl font-semibold text-[#09122C]">
                        Transparency & Control
                      </h3>
                    </div>
                    <p className="text-lg text-[#09122C]/80 leading-relaxed">
                      You{" "}
                      <span className="font-semibold">control your data</span>.{" "}
                      <span className="font-semibold">
                        View, edit, or delete any information at any time
                      </span>
                      .
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diet Advice & Assistance - Full Width */}
      <section className="py-20 px-6 bg-[#09122C] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Diet Advice & Assistance
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Chat with Don for personalized diet advice, generate a diet plan,
              or analyze a meal from an image.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto"
          >
            {/* Chat Transcript */}
            <div className="space-y-4 mb-8">
              {/* Don's Response */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex justify-start"
              >
                <div className="bg-[#A1EAFB] text-[#09122C] rounded-2xl rounded-tl-sm px-6 py-4 max-w-md">
                  <p className="text-sm leading-relaxed">
                    Foods like oats, quinoa, chicken, and avocados provide
                    sustained energy release. Also, remember to stay hydrated!
                  </p>
                </div>
              </motion.div>

              {/* User's Query */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="flex justify-end"
              >
                <div className="bg-[#09122C] text-white rounded-2xl rounded-tr-sm px-6 py-4 max-w-md">
                  <p className="text-sm leading-relaxed">
                    I've been feeling a little sluggish lately. What kind of
                    foods should I focus on for more energy?
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Generate Diet Plan
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Analyze Meal
              </motion.button>
            </div>

            {/* Input Field */}
            <div className="relative">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask a question about your diet..."
                className="w-full bg-[#F9F9F9] border-2 border-[#A1EAFB]/30 rounded-full px-6 py-4 pr-14 text-[#09122C] placeholder:text-[#09122C]/50 focus:outline-none focus:border-[#A1EAFB] transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 cursor-pointer -translate-y-1/2 bg-[#A1EAFB] text-[#09122C] p-3 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer/>
    </div>
  );
}
