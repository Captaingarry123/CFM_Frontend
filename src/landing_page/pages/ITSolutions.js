import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ITSolutions.css';

const ITSolutionsPage = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    const projects = [
        { name: "Crewdex", category: "Fintech", tag: "Infrastructure", desc: "Advanced enterprise resource planning and financial management systems for global scale.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" },
        { name: "Skynav", category: "Aviation", tag: "Flight Booking", desc: "A premium flight booking platform providing a seamless travel experience with real-time availability and smart navigation.", image: "/images/skynav.jpg" },
        { name: "Charterfleet Marine", category: "Maritime", tag: "Logistics", desc: "Real-time vessel tracking and automated fleet management for global shipping operations.", image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=2070&auto=format&fit=crop" },
        { name: "SmartManufacture IoT", category: "Manufacturing", tag: "Industry 4.0", desc: "AI-driven IoT solutions for smart factories, optimizing throughput and predictive maintenance.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" },
        { name: "AzureStay Luxury", category: "Hospitality", tag: "Hotel Tech", desc: "Next-gen guest management and automated concierge systems for luxury properties.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" },
        { name: "HealthSync Pro", category: "Healthcare", tag: "MedTech", desc: "Secure, real-time patient data synchronization across global healthcare networks.", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" },
        { name: "EduScale LMS", category: "Education", tag: "EdTech", desc: "Highly scalable learning management system with AI-driven personalized curriculum.", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2074&auto=format&fit=crop" }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % projects.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const techStack = [
        { name: 'React', icon: 'https://cdn.worldvectorlogo.com/logos/react-2.svg' },
        { name: 'Next.js', icon: 'https://cdn.worldvectorlogo.com/logos/next-js.svg' },
        { name: 'Node.js', icon: 'https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg' },
        { name: 'TypeScript', icon: 'https://cdn.worldvectorlogo.com/logos/typescript.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg' },
        { name: 'Python', icon: 'https://cdn.worldvectorlogo.com/logos/python-5.svg' },
        { name: 'Go', icon: 'https://cdn.worldvectorlogo.com/logos/go-6.svg' },
        { name: 'PostgreSQL', icon: 'https://cdn.worldvectorlogo.com/logos/postgresql.svg' },
        { name: 'MongoDB', icon: 'https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg' },
        { name: 'Redis', icon: 'https://cdn.worldvectorlogo.com/logos/redis.svg' },
        { name: 'Vue.js', icon: 'https://cdn.worldvectorlogo.com/logos/vue-9.svg' },
        { name: 'Angular', icon: 'https://cdn.worldvectorlogo.com/logos/angular-icon-1.svg' },
        { name: 'NestJS', icon: 'https://cdn.worldvectorlogo.com/logos/nestjs.svg' },
        { name: 'Firebase', icon: 'https://cdn.worldvectorlogo.com/logos/firebase-1.svg' }
    ];

    return (
        <main className="bg-white dark:bg-[#111921] text-[#1e293b] dark:text-slate-200 font-display antialiased selection:bg-primary/20 selection:text-primary">
            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center pt-10 overflow-hidden">
                <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gray-100 dark:bg-gray-800 rounded-full blur-3xl -z-10 -translate-x-1/3"></div>
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center w-full">
                    <div className="space-y-8 z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            Next Gen Operations
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight dark:text-white">
                            Architecting <br />
                            <span className="text-gradient">Digital Excellence</span>
                        </h1>
                        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
                            We dismantle legacy inefficiencies and reconstruct your operational core with high-performance cloud infrastructure, AI integration, and bespoke software.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="#work" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all bg-primary rounded-lg hover:bg-primary/90 hover:shadow-lg hover:-translate-y-1">
                                Explore Our Work
                            </a>
                            <a href="#capabilities" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#1e293b] transition-all bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-white">
                                View Capabilities
                            </a>
                        </div>
                    </div>
                    <div className="relative h-[600px] w-full flex items-center justify-center lg:justify-end">
                        <div className="relative w-full h-full flex items-center justify-center animate-float">
                            <img src="/images/itsalustion.png" alt="IT Solutions" className="max-w-full max-h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="absolute top-1/2 right-10 lg:right-0 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] -translate-y-1/2 translate-x-1/4 animate-float-reverse">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">speed</span>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Efficiency Gain</p>
                                    <p className="text-lg font-bold text-[#1e293b] dark:text-white">+340%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Capabilities */}
            <section className="py-10 bg-white dark:bg-[#111921] relative" id="capabilities">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl font-bold mb-4 dark:text-white">Core Capabilities</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-lg">Comprehensive technological pillars designed to support enterprise scale and agility.</p>
                        </div>
                        <Link to="#" className="hidden md:flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
                            All Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { color: 'blue', icon: 'cloud_queue', title: 'Cloud Infrastructure', desc: 'Scalable, resilient architecture built on AWS and Azure backbones for maximum uptime.' },
                            { color: 'red', icon: 'security', title: 'Cyber Security', desc: 'Zero-trust frameworks and proactive threat hunting to safeguard critical assets.' },
                            { color: 'purple', icon: 'psychology', title: 'AI Integration', desc: 'Leveraging LLMs and predictive analytics to automate complex decision making.' },
                            { color: 'green', icon: 'code', title: 'Custom Software', desc: 'Bespoke applications engineered for speed, maintainability, and user delight.' },
                        ].map((card) => (
                            <div key={card.title} className="group p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1">
                                <div className={`w-14 h-14 rounded-xl bg-${card.color}-50 dark:bg-${card.color}-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <span className={`material-symbols-outlined text-${card.color}-500 text-3xl`}>{card.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3 dark:text-white">{card.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Operational Optimization */}
            <section className="py-12 bg-[#f6f7f8] dark:bg-gray-900" id="optimization">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-primary font-semibold tracking-wider text-sm uppercase">Diagnostics</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 dark:text-white">Is your current tech stack holding you back?</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-lg">Identify the friction points that are bleeding resources and slowing down innovation.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            { icon: 'speed', iconColor: 'text-orange-500', title: 'Velocity Bottlenecks', desc: 'Slow deployment cycles and heavy infrastructure prevent you from shipping features as fast as the market demands.', items: ['CI/CD Pipeline delays', 'Server response lag'] },
                            { icon: 'sentiment_dissatisfied', iconColor: 'text-pink-500', title: 'UX Friction', desc: 'Convoluted interfaces and poor accessibility are driving your users to competitors with simpler solutions.', items: ['High churn rates', 'Low engagement metrics'] },
                            { icon: 'data_object', iconColor: 'text-gray-500', title: 'Legacy Debt', desc: 'Brittle codebases and outdated frameworks make every small update a risky and expensive operation.', items: ['Security vulnerabilities', 'High maintenance costs'] },
                        ].map((item) => (
                            <div key={item.title} className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 hover:border-primary transition-colors duration-300">
                                <div className="absolute -left-[25px] top-0 w-12 h-12 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-sm">
                                    <span className={`material-symbols-outlined ${item.iconColor}`}>{item.icon}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-3 mt-2 dark:text-white">{item.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 mb-4">{item.desc}</p>
                                <ul className="space-y-2 text-sm text-[#1e293b] dark:text-slate-300">
                                    {item.items.map((li) => (
                                        <li key={li} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span>{li}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest Work Carousel */}
            <section className="py-10 bg-white dark:bg-[#111921]" id="work">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-primary font-semibold tracking-wider text-sm uppercase">Selected Projects</span>
                            <h2 className="text-4xl font-bold dark:text-white mt-2">Latest Work</h2>
                        </div>
                        <div className="flex gap-2">
                            {projects.map((_, i) => (
                                <button key={i} onClick={() => setActiveSlide(i)} className={`w-3 h-3 rounded-full transition-all ${activeSlide === i ? 'bg-primary w-8' : 'bg-gray-200 dark:bg-gray-700'}`} />
                            ))}
                        </div>
                    </div>
                    <div className="relative overflow-hidden min-h-[500px]">
                        <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
                            {projects.map((project, i) => (
                                <div key={i} className="w-full flex-shrink-0 grid md:grid-cols-2 gap-12 items-center px-4">
                                    <div className="order-2 md:order-1 space-y-6">
                                        <div className="flex items-center gap-3">
                                            <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full uppercase tracking-wide">{project.category}</span>
                                            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wide">{project.tag}</span>
                                        </div>
                                        <h3 className="text-4xl font-bold dark:text-white">{project.name}</h3>
                                        <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed">{project.desc}</p>
                                        <Link to="#" className="inline-flex items-center gap-2 text-primary font-bold text-lg group">
                                            Case Study Details
                                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_forward</span>
                                        </Link>
                                    </div>
                                    <div className="order-1 md:order-2">
                                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
                                            <img alt={project.name} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" src={project.image} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <span className="bg-white text-primary px-6 py-3 rounded-full font-bold shadow-xl">View Project</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Arsenal Showcase */}
            <section className="bg-white dark:bg-[#111921] text-[#0A1F44] dark:text-slate-200">
                <section className="relative pt-12 pb-8 overflow-hidden" id="arsenal-hero">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <span className="inline-block py-1 px-4 mb-4 text-xs font-semibold tracking-widest text-[#0A1F44] dark:text-primary uppercase border border-[#0A1F44]/20 dark:border-primary/20 rounded-full bg-[#0A1F44]/5 dark:bg-primary/5">The Arsenal</span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#0A1F44] dark:text-white">Our Arsenal</h1>
                        <h2 className="text-xl md:text-2xl font-light text-[#0A1F44]/70 dark:text-slate-400 mb-8">The Stack of the Future, Today.</h2>
                        <p className="max-w-2xl mx-auto text-lg text-[#0A1F44]/60 dark:text-slate-500 leading-relaxed">
                            We don&apos;t just use tools; we master them. Our selection ensures longevity, security, and extreme performance for your enterprise.
                        </p>
                    </div>
                </section>

                <section className="py-10" id="feature-highlights">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { icon: 'bolt', title: 'Edge-First Runtime Environment', desc: 'Global scalability with near-zero latency delivery for mission-critical applications.' },
                            { icon: 'security', title: 'Enterprise-Grade Security Protocols', desc: 'End-to-end encryption and compliance standards baked into the core of every deployment.' },
                        ].map((card) => (
                            <div key={card.title} className="premium-card p-8 rounded-2xl border border-[#0A1F44]/5 dark:border-white/5 bg-white dark:bg-gray-800/50 flex items-start gap-6">
                                <div className="flex-shrink-0 w-14 h-14 bg-[#0A1F44] dark:bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-[#0A1F44]/20">
                                    <span className="material-symbols-outlined">{card.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 dark:text-white">{card.title}</h3>
                                    <p className="text-[#0A1F44]/60 dark:text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    </div>
                </section>

                <section className="py-10 bg-slate-50/50 dark:bg-slate-900/20 overflow-hidden" id="tech-stack">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h3 className="text-2xl font-bold mb-2 dark:text-white">Our Technology Stack</h3>
                            <div className="h-1 w-20 bg-[#0A1F44] dark:bg-primary mx-auto rounded-full"></div>
                        </div>
                        <div className="relative group">
                            <div className="flex gap-8 md:gap-12 animate-scroll-tech hover:pause-scroll">
                                {[...techStack, ...techStack].map((tech, i) => (
                                    <div key={i} className="flex-shrink-0 flex flex-col items-center">
                                        <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-4 shadow-sm hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700">
                                            <img src={tech.icon} alt={tech.name} className="w-12 h-12 transition-all duration-300" />
                                        </div>
                                        <span className="font-semibold text-sm tracking-wide uppercase opacity-70 group-hover:opacity-100 transition-opacity dark:text-slate-300">{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-10 bg-white dark:bg-[#111921]" id="why-choose-us">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="text-[#0A1F44]/60 dark:text-slate-400 font-semibold tracking-widest text-xs uppercase">Why Choose Us</span>
                            <h2 className="text-4xl font-bold mt-2 text-[#0A1F44] dark:text-white">Engineered for Excellence</h2>
                            <div className="h-1 w-20 bg-[#0A1F44] dark:bg-primary mx-auto rounded-full mt-4"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { title: 'Scalability & Future-Proofing', desc: 'Architecting systems designed to evolve seamlessly with your business growth and technological shifts.', icon: 'trending_up' },
                                { title: 'Security-First Architecture', desc: 'Deploying enterprise-grade protocols and rigorous data protection measures at every layer of your stack.', icon: 'shield' },
                                { title: 'Expert Development Team', desc: 'Leveraging over 10 years of collective experience building high-performance, mission-critical solutions.', icon: 'groups' },
                                { title: '24/7 Monitoring & Support', desc: 'Ensuring extreme uptime and performance through proactive surveillance and round-the-clock technical support.', icon: 'support_agent' }
                            ].map((benefit, i) => (
                                <div key={i} className="premium-card p-8 rounded-2xl border border-[#0A1F44]/10 dark:border-white/10 bg-white dark:bg-gray-800/50 hover:border-[#0A1F44]/20 transition-all duration-300">
                                    <div className="w-12 h-12 mb-6 text-[#0A1F44] dark:text-primary">
                                        <span className="material-symbols-outlined text-4xl">{benefit.icon}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-[#0A1F44] dark:text-white">{benefit.title}</h3>
                                    <p className="text-[#0A1F44]/60 dark:text-slate-400 text-sm leading-relaxed">{benefit.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-8 text-center" id="arsenal-cta">
                    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto border-t border-[#0A1F44]/10 dark:border-white/10 pt-16">
                        <h3 className="text-3xl font-bold mb-6 dark:text-white">Ready to upgrade your infrastructure?</h3>
                        <Link to="/contact" className="inline-block bg-[#0A1F44] dark:bg-primary text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-[#142E5A] dark:hover:bg-primary/90 transition-all shadow-xl shadow-[#0A1F44]/20 hover:-translate-y-1">
                            Consult Our Architects
                        </Link>
                    </div>
                    </div>
                </section>
            </section>

            {/* How We Work */}
            <section className="py-10 bg-[#f6f7f8] dark:bg-gray-900 overflow-hidden" id="process">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24">
                    <div>
                        <h2 className="text-4xl font-bold mb-12 dark:text-white">How We Work</h2>
                        <div className="relative pl-6 border-l border-gray-200 dark:border-gray-800 space-y-12">
                            {[
                                { num: '01', title: 'Deep Discovery', desc: 'We begin by auditing your current architecture and interviewing key stakeholders to understand true business needs.', active: true },
                                { num: '02', title: 'Strategic Roadmap', desc: 'Our architects design a comprehensive blueprint, selecting the right stack for scalability and security.', active: false },
                                { num: '03', title: 'Agile Build', desc: 'We execute in 2-week sprints, delivering testable, functional increments of your solution.', active: false },
                                { num: '04', title: 'Scale & Optimize', desc: 'Post-launch, we monitor performance metrics and iterate to ensure the system evolves with your growth.', active: false },
                            ].map((step) => (
                                <div key={step.num} className="relative pl-8">
                                    <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-white border-4 ${step.active ? 'border-primary' : 'border-gray-300 dark:border-gray-600'} shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(17,25,33,1)]`}></div>
                                    <span className="text-6xl font-bold text-gray-100 dark:text-gray-800 absolute -top-4 -left-4 -z-10 select-none">{step.num}</span>
                                    <h3 className="text-xl font-bold mb-2 dark:text-white">{step.title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] h-fit" id="contact">
                        <h3 className="text-2xl font-bold mb-6 dark:text-white">Let&apos;s build something great.</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">First Name</label>
                                    <input className="w-full bg-transparent border-0 border-b border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder-gray-300 dark:text-white" placeholder="Jane" type="text" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Last Name</label>
                                    <input className="w-full bg-transparent border-0 border-b border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder-gray-300 dark:text-white" placeholder="Doe" type="text" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Work Email</label>
                                <input className="w-full bg-transparent border-0 border-b border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder-gray-300 dark:text-white" placeholder="jane@company.com" type="email" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Challenge</label>
                                <textarea className="w-full bg-transparent border-0 border-b border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-0 px-0 py-2 transition-colors placeholder-gray-300 dark:text-white resize-none" placeholder="Describe your current infrastructure challenge..." rows={3}></textarea>
                            </div>
                            <button className="w-full py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 hover:shadow-lg transition-all mt-4" type="button">
                                Request Consultation
                            </button>
                            <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-4">By submitting, you agree to our privacy policy. No spam.</p>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ITSolutionsPage;
