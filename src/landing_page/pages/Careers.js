import { useState } from 'react';

const jobCategories = [
    {
        name: "Deck Department",
        icon: "directions_boat",
        description: "Marine crew jobs for people who work on ships and vessels at sea, focusing on navigation and deck operations.",
        roles: [
            { title: "Captain / Master", type: "Full-time", location: "At Sea", experience: "10+ Years", responsibilities: ["Overall command of the vessel", "Safe navigation and operation", "Crew management and leadership", "Compliance with international maritime laws", "Port operations and reporting"], skills: ["Master Mariner Certificate", "Leadership", "GMDSS", "ARPA/RADAR", "Vessel Operations"], salary: "Top of Market" },
            { title: "Chief Officer", type: "Full-time", location: "At Sea", experience: "7–10 Years", responsibilities: ["Cargo planning and operations", "Vessel stability management", "Safety officer duties", "Deck crew supervision", "Watch-standing"], skills: ["Chief Mate License", "Cargo Handling", "Medical Care", "Ship Stability"], salary: "Competitive" },
            { title: "Able Seaman (AB)", type: "Full-time", location: "At Sea", experience: "2+ Years", responsibilities: ["Helmsman duties", "Deck maintenance and cleaning", "Mooring operations", "Cargo handling support", "Watch-keeping assistance"], skills: ["AB Certificate", "Steering", "Basic Safety Training", "Deck Skills"], salary: "Industry Standard" },
        ]
    },
    {
        name: "Engine Department",
        icon: "engineering",
        description: "Technical and machinery roles responsible for the maintenance and operation of the ship's engine room and mechanical systems.",
        roles: [
            { title: "Chief Engineer", type: "Full-time", location: "At Sea", experience: "10+ Years", responsibilities: ["Technical management of the engine room", "Fuel and lubricants management", "Equipment maintenance planning", "Budgeting and parts ordering", "Staff supervision"], skills: ["Class 1 Engineer License", "Mechanical Engineering", "Leadership", "Diagnosis"], salary: "Top of Market" },
            { title: "Second Engineer", type: "Full-time", location: "At Sea", experience: "7–10 Years", responsibilities: ["Main engine maintenance", "Day-to-day engine room operations", "Safety drills and training", "Spare parts inventory", "Junior staff mentoring"], skills: ["Class 2 Engineer License", "Machinery Maintenance", "Project Management"], salary: "Competitive" },
        ]
    },
    {
        name: "Catering Department",
        icon: "restaurant",
        description: "Food and service roles dedicated to provide high-quality catering and housekeeping services for the crew.",
        roles: [
            { title: "Chief Cook", type: "Full-time", location: "At Sea", experience: "5+ Years", responsibilities: ["Meal planning and preparation", "Galley hygiene and safety", "Provisioning and store management", "Budget control", "Kitchen staff management"], skills: ["Culinary Degree", "Food Safety (HACCP)", "Nutrition", "Inventory Control"], salary: "Competitive" },
            { title: "Steward", type: "Full-time", location: "At Sea", experience: "1+ Years", responsibilities: ["Housekeeping of crew quarters", "Officer mess room service", "Laundry services", "Galley cleaning support", "Provision handling"], skills: ["Hospitality", "Service Orientation", "Basic Safety Training"], salary: "Industry Standard" },
        ]
    },
    {
        name: "Software Development",
        icon: "code",
        roles: [
            { title: "Frontend Developer", type: "Full-time", location: "Hybrid (Mumbai/Bangalore)", experience: "2–4 Years", responsibilities: ["Developing user-facing features using React.js and Next.js", "Building reusable components and front-end libraries for future use", "Translating designs and wireframes into high-quality code", "Optimizing components for maximum performance across a vast array of web-capable devices and browsers", "Collaborating with back-end developers and web designers to improve usability"], skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "REST APIs"], salary: "Competitive / Based on experience" },
            { title: "Backend Developer", type: "Full-time", location: "Onsite (Pune)", experience: "3–5 Years", responsibilities: ["Design and implementation of low-latency, high-availability, and performant applications", "Integration of user-facing elements developed by front-end developers with server-side logic", "Implementation of security and data protection", "Integration of data storage solutions (PostgreSQL, Redis, MongoDB)", "Creating database schemas that represent and support business processes"], skills: ["Node.js", "Python", "Go", "PostgreSQL", "Redis", "Microservices", "Docker"], salary: "Competitive" },
            { title: "Full Stack Developer", type: "Full-time", location: "Remote", experience: "4+ Years", responsibilities: ["Lead the development of end-to-end features using MERN or similar stack", "Maintain and improve existing software applications", "Design client-side and server-side architecture", "Develop and manage well-functioning databases and applications", "Write effective APIs and test software to ensure responsiveness and efficiency"], skills: ["React", "Node.js", "Express", "MongoDB", "AWS", "Git", "CI/CD"], salary: "Based on experience" },
        ]
    },
    {
        name: "Cloud & DevOps",
        icon: "cloud",
        roles: [
            { title: "DevOps Engineer", type: "Full-time", location: "Remote", experience: "3–6 Years", responsibilities: ["Managing CI/CD pipelines and automation scripts", "Maintaining and scaling cloud infrastructure", "Implementing monitoring and logging solutions", "Collaborating with development teams to ensure smooth deployments", "Ensuring system security and compliance"], skills: ["Docker", "Kubernetes", "Terraform", "Jenkins", "AWS/Azure/GCP", "Linux Shell Scripting"], salary: "Highly Competitive" },
        ]
    },
    {
        name: "AI & Data",
        icon: "smart_toy",
        roles: [
            { title: "AI Engineer", type: "Full-time", location: "Remote", experience: "3–7 Years", responsibilities: ["Developing and deploying AI models to production", "Researching and implementing state-of-the-art algorithms", "Collaborating with product teams to integrate AI features", "Optimizing AI model performance and scalability", "Conducting data analysis and visualization to drive AI initiatives"], skills: ["Python", "PyTorch", "TensorFlow", "NLP", "Computer Vision", "Deep Learning"], salary: "Top of Market" },
            { title: "Data Scientist", type: "Full-time", location: "Remote", experience: "3+ Years", responsibilities: ["Extracting insights from complex datasets to drive business decisions", "Developing predictive models and statistical analyses", "Communicating findings to stakeholders through clear visualizations", "Collaborating with engineering teams to implement data-driven features", "Continuous learning and exploration of new data science techniques"], skills: ["Python/R", "SQL", "Statistics", "Data Visualization", "Storytelling with Data"], salary: "Attractive" },
        ]
    },
];

const CareersPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("Deck Department");
    const [selectedJob, setSelectedJob] = useState(null);

    const activeCategory = jobCategories.find(c => c.name === selectedCategory);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-background-dark text-primary dark:text-white font-public-sans relative md:overflow-hidden">
            {/* Background Blobs - Hidden on mobile to avoid clipping/shadow issues */}
            <div className="hidden md:block absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] animate-float"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <main className="w-full py-8 md:py-12 relative z-10">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 md:mb-16 flex flex-col items-center">
                        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/5 text-primary/70 dark:text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                            Careers at Crewdex
                        </div>
                        <h1 className="text-3xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 dark:from-white dark:to-blue-400 font-eb-garamond tracking-tight">
                            Join Our Mission
                        </h1>
                        <p className="text-sm md:text-xl text-primary/70 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed px-4">
                            We are looking for exceptional talent to help us build the future of project management and enterprise solutions.
                            Explore our open roles and find your next challenge.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4 space-y-4">
                            <h2 className="text-2xl font-bold mb-6 font-eb-garamond">Explore Departments</h2>
                            <div className="flex flex-col gap-2">
                                {jobCategories.map((cat) => (
                                    <button
                                        key={cat.name}
                                        onClick={() => { setSelectedCategory(cat.name); setSelectedJob(null); }}
                                        className={`flex items-center gap-3 px-6 py-4 rounded-2xl text-left transition-all duration-300 ${selectedCategory === cat.name
                                            ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-105'
                                            : 'bg-white dark:bg-slate-800/50 hover:bg-primary/5 dark:hover:bg-white/5'
                                            }`}
                                    >
                                        <span className="material-symbols-outlined">{cat.icon}</span>
                                        <span className="font-semibold">{cat.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-8">
                            {selectedJob ? (
                                <div className="bg-white dark:bg-slate-800/50 rounded-3xl p-6 md:p-10 shadow-2xl">
                                    <button onClick={() => setSelectedJob(null)} className="flex items-center gap-2 text-primary/60 dark:text-slate-400 hover:text-primary dark:hover:text-white mb-6 transition-colors group">
                                        <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
                                        Back to {selectedCategory}
                                    </button>
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-primary/10 dark:border-white/10">
                                        <div>
                                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-eb-garamond tracking-tight">{selectedJob.title}</h2>
                                            <div className="flex flex-wrap gap-3">
                                                <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200 rounded-full text-xs font-bold uppercase tracking-wider">{selectedJob.type}</span>
                                                <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-200 rounded-full text-xs font-bold uppercase tracking-wider">{selectedJob.location}</span>
                                                <span className="px-3 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-200 rounded-full text-xs font-bold uppercase tracking-wider">{selectedJob.experience}</span>
                                            </div>
                                        </div>
                                        <button className="bg-primary text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 text-md">Apply Now</button>
                                    </div>
                                    <div className="space-y-10">
                                        <section>
                                            <h3 className="text-xl font-bold mb-5 flex items-center gap-3 font-eb-garamond">
                                                <span className="w-7 h-7 rounded-lg bg-primary/10 dark:bg-white/10 flex items-center justify-center text-primary dark:text-white text-sm">5</span>
                                                Key Responsibilities
                                            </h3>
                                            <ul className="space-y-3">
                                                {selectedJob.responsibilities.map((resp, i) => (
                                                    <li key={i} className="flex gap-4 text-primary/80 dark:text-slate-300 leading-relaxed italic text-sm">
                                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                                                        {resp}
                                                    </li>
                                                ))}
                                            </ul>
                                        </section>
                                        <section>
                                            <h3 className="text-xl font-bold mb-5 flex items-center gap-3 font-eb-garamond">
                                                <span className="w-7 h-7 rounded-lg bg-primary/10 dark:bg-white/10 flex items-center justify-center text-primary dark:text-white text-sm">6</span>
                                                Required Skills
                                            </h3>
                                            <div className="flex flex-wrap gap-2 text-primary/80 dark:text-slate-300">
                                                {selectedJob.skills.map((skill, i) => (
                                                    <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-xl text-sm font-medium">{skill}</span>
                                                ))}
                                            </div>
                                        </section>
                                        {selectedJob.salary && (
                                            <section className="p-6 bg-slate-50 dark:bg-white/5 rounded-3xl">
                                                <h3 className="text-lg font-bold mb-2 flex items-center gap-3">
                                                    <span className="material-symbols-outlined text-green-500 text-xl">payments</span>
                                                    Salary Range
                                                </h3>
                                                <p className="text-primary/70 dark:text-slate-300 font-semibold text-md">{selectedJob.salary}</p>
                                            </section>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <h2 className="text-3xl font-bold mb-2 font-eb-garamond">{selectedCategory} roles</h2>
                                    {activeCategory?.description && (
                                        <p className="text-primary/70 dark:text-slate-400 mb-8 italic">{activeCategory.description}</p>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {activeCategory?.roles.map((job) => (
                                            <div
                                                key={job.title}
                                                onClick={() => setSelectedJob(job)}
                                                className="group bg-white dark:bg-slate-800/50 p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative overflow-hidden"
                                            >
                                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="material-symbols-outlined text-primary dark:text-white">arrow_forward</span>
                                                </div>
                                                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors font-eb-garamond uppercase tracking-tight">{job.title}</h3>
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-white/10 rounded-full text-primary/60 dark:text-slate-400 uppercase tracking-widest">{job.type}</span>
                                                    <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-white/10 rounded-full text-primary/60 dark:text-slate-400 uppercase tracking-widest">{job.location}</span>
                                                </div>
                                                <p className="text-primary/60 dark:text-slate-400 text-sm line-clamp-2 italic mb-6 leading-relaxed">
                                                    Seeking a passionate {job.title} with {job.experience} of experience to join our growing team.
                                                </p>
                                                <div className="flex items-center gap-2 text-primary dark:text-white font-bold text-sm uppercase tracking-widest mt-auto">
                                                    View Details
                                                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CareersPage;
