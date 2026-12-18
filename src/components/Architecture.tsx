"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Database, MapPin, Gauge, Layers } from "lucide-react";

const architectures = [
    {
        title: "Microservices & API Gateway",
        description: "Engineered distributed Node.js/Express TypeScript services (Auth, User, Project, Billing, Report) orchestrated behind Kong API Gateway and Docker.",
        icon: <Layers className="w-8 h-8 text-cyan-400" />,
        tags: ["Kong Gateway", "Awilix DI", "Docker"],
    },
    {
        title: "Authentication & SSO",
        description: "Implemented Azure AD / MSAL SSO, JWT authentication, and multi-role OTP verification with admin approval workflows.",
        icon: <ShieldCheck className="w-8 h-8 text-primary" />,
        tags: ["MSAL SSO", "JWT", "Firebase Auth"],
    },
    {
        title: "Financial & Billing Pipelines",
        description: "Built enterprise timesheet, pre-invoicing, supplier rate card, and P&L / cross-margin reporting workflows with Excel/CSV export.",
        icon: <Database className="w-8 h-8 text-blue-500" />,
        tags: ["MongoDB", "Zoho APIs", "Reporting"],
    },
    {
        title: "Dynamic API Modules",
        description: "Built TanStack React Query data layers and REST API–driven modules with intelligent state reset handling and optimized caching.",
        icon: <Zap className="w-8 h-8 text-amber-500" />,
        tags: ["RESTful", "React Query", "State Management"],
    },
    {
        title: "Location & Cloud Storage",
        description: "Integrated Google Maps SDK for geolocation tracking alongside Azure Blob Storage and Firebase Storage for secure file workflows.",
        icon: <MapPin className="w-8 h-8 text-rose-500" />,
        tags: ["Google Maps", "Azure Blob", "Firestore"],
    },
    {
        title: "Clean Architecture & 60fps",
        description: "Applied Clean Architecture, Repository Pattern, and optimized state management across React and Flutter applications.",
        icon: <Gauge className="w-8 h-8 text-emerald-500" />,
        tags: ["Clean Arch.", "Provider", "Performance"],
    },
];

export default function Architecture() {
    return (
        <section id="architecture" className="section-padding bg-slate-950/20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container-wide relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Architecture <span className="text-gradient">Highlights</span></h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A showcase of technical problem-solving and architectural decisions made across complex production systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {architectures.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card p-10 rounded-[2.5rem] border border-white/5 hover:border-primary/20 transition-all duration-500 group relative overflow-hidden"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-8 group-hover:bg-primary/5 transition-colors duration-500">
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                {item.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {item.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
