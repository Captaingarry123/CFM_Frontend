import { useState } from 'react';

const featuresPayload = [
    {
        icon: 'storefront',
        title: 'Procurement Marketplace',
        description: 'Access a global network of verified maritime suppliers in one unified interface.',
        modalContent: {
            headline: 'Procurement Marketplace',
            subheadline: '24/7 Access to Global Suppliers',
            body: 'Browse thousands of maritime products across all categories. Compare prices, read reviews, and find exactly what you need—anytime, anywhere.',
            listTitle: 'What You Get:',
            listItems: [
                'Comprehensive product catalog (50,000+ items)',
                'Advanced search and filtering',
                'Real-time pricing and availability',
                'Verified supplier ratings',
                'Technical specifications',
                'Bulk ordering options',
                'Instant RFQ generation'
            ],
            extraInfo: 'Categories Available: Navigation Equipment • Safety Gear • Engine Spares • Deck Equipment • Electrical Components • Galley Supplies • PPE & Uniforms • Provisions • Services',
            image: '/images/procurement.png'
        }
    },
    {
        icon: 'video_call',
        title: 'Live Digital Meetings',
        description: 'Real-time collaboration with vendors for technical specs and seamless procurement.',
        modalContent: {
            headline: 'Live Digital Meetings',
            subheadline: 'Face-to-Face Negotiations Without the Flight Tickets',
            body: 'Schedule video meetings with suppliers worldwide. Discuss requirements, negotiate terms, review samples, and close deals—all from your office.',
            listTitle: 'Meeting Features:',
            listItems: [
                'HD video conferencing',
                'Screen sharing for technical specs',
                'Digital whiteboard collaboration',
                'Real-time document sharing',
                'E-signature for instant contracts',
                'Meeting recordings',
                'Multi-party negotiations',
                'Translator integration'
            ],
            image: '/images/digital_meetings.jpg'
        }
    },
    {
        icon: 'inventory_2',
        title: 'Inventory Management',
        description: "Real-time oversight of your fleet's essential supplies and predictive restock alerts.",
        modalContent: {
            headline: 'Complete Inventory Management',
            subheadline: 'Never Run Out, Never Overstock',
            body: 'Integrated inventory system tracks everything from purchase to consumption. Manage stock across your entire fleet in real-time.',
            listTitle: 'Inventory Features:',
            listItems: [
                'Real-time stock monitoring',
                'Automated reorder alerts',
                'ROB (Remaining on Board) tracking',
                'Expiry date management',
                'Multi-vessel visibility',
                'Barcode/QR scanning',
                'Location-based inventory',
                'Stock valuation'
            ],
            image: '/images/inventory_management.jpg'
        }
    },
    {
        icon: 'build',
        title: 'Equipment Records',
        description: 'Maintain comprehensive records for all vessel equipment and machinery.',
        modalContent: {
            headline: 'Equipment Records',
            subheadline: 'Complete Asset Documentation',
            body: 'Maintain comprehensive records for all vessel equipment and machinery. Track maintenance, warranties, and performance.',
            listTitle: 'Record Keeping:',
            listItems: [
                'Equipment database by vessel',
                'Manufacturer specs & manuals',
                'Maintenance history',
                'Spare parts consumption',
                'Warranty management',
                'Service provider tracking',
                'Running hours logging',
                'Condition-based alerts'
            ],
            image: '/images/equipment_records.jpg'
        }
    },
    {
        icon: 'login',
        title: 'Sign On / Off Records',
        description: 'Automated embarkation and disembarkation workflows for seamless transitions at any port globally.',
        modalContent: {
            headline: 'Sign On/Off Records - Automated Crew Movement Tracking',
            subheadline: 'Effortless crew embarkation and disembarkation management',
            body: "Track every crew member's vessel movement with precision. Our Sign On/Off Records system maintains complete audit trails of all crew transfers, ensuring compliance with maritime regulations and simplifying payroll calculations.",
            listTitle: 'Key Benefits:',
            listItems: [
                'Real-time tracking of crew sign-on and sign-off dates',
                'Automated contract period calculations',
                'Seamless integration with payroll systems',
                'Historical movement records for compliance audits',
                'Port-wise crew change documentation',
                'Digital signatures and timestamp verification',
                'Multi-vessel crew tracking capabilities'
            ],
            image: '/images/signoff.png'
        }
    },
    {
        icon: 'calendar_month',
        title: 'Crew Visual Planner',
        description: 'Intuitive drag-and-drop scheduling for vessel personnel and fleet optimization.',
        modalContent: {
            headline: 'Crew Visual Planner - Interactive Scheduling Dashboard',
            subheadline: "See your entire crew deployment at a glance",
            body: "Our intuitive Crew Visual Planner provides a bird's-eye view of your entire workforce across all vessels. Drag-and-drop functionality makes crew scheduling faster and error-free.",
            listTitle: 'Key Benefits:',
            listItems: [
                'Color-coded calendar view of crew assignments',
                'Drag-and-drop crew scheduling interface',
                'Visual identification of scheduling conflicts',
                'Certificate expiry warnings and alerts',
                'Leave and rotation planning visualization',
                'Capacity planning across multiple vessels',
                'Export schedules to PDF and Excel formats',
                'Mobile-responsive design for on-the-go planning'
            ],
            extraInfo: 'Perfect for: Crew coordinators, fleet managers, and HR teams managing complex rotation schedules.',
            image: '/images/crew_visual_planner.jpg'
        }
    },
    {
        icon: 'description',
        title: 'Documents Storage & Controlling',
        description: 'Secure, centralized repository for certifications, IDs, and maritime compliance.',
        modalContent: {
            headline: 'Documents Storage and Controlling',
            subheadline: 'Secure, compliant document management for your entire crew',
            body: 'Eliminate paper chaos and ensure regulatory compliance with our comprehensive Documents Storage and Controlling system. Store, organize, and track all crew certificates, licenses, and personal documents in one secure location.',
            listTitle: 'Key Benefits:',
            listItems: [
                'Centralized storage for all crew documents',
                'Automated expiry notifications and alerts',
                'Document version control and audit trails',
                'Quick search and retrieval functionality',
                'Role-based access control for security',
                'Compliance tracking for ISM/ISPS requirements',
                'Bulk document upload capabilities',
                'Integration with third-party verification systems',
                'Digital document scanning and archiving',
                'Automatic reminders for renewals'
            ],
            image: '/images/Documents_storage.jpg'
        }
    },
    {
        icon: 'history_edu',
        title: 'Record on Rehire / Returnees',
        description: 'Smart talent pool management to identify and onboard proven seafarers.',
        modalContent: {
            headline: 'Record on Rehire/Returnees - Smart Talent Pool Management',
            subheadline: 'Never lose track of experienced seafarers',
            body: 'Maintain a comprehensive database of returning crew members and streamline rehiring processes. Our Rehire/Returnees system helps you quickly identify and onboard proven talent.',
            listTitle: 'Key Benefits:',
            listItems: [
                'Complete employment history tracking',
                'Performance ratings and evaluation records',
                'Previous vessel assignment history',
                'Skill matrix and certification tracking',
                'Quick rehire processing workflows',
                'Blacklist and watchlist management',
                'Preference tracking (vessel type, routes, rank)',
                'Automated availability status updates',
                'Seamless integration with recruitment workflows'
            ],
            image: '/images/record.jpg'
        }
    },
    {
        icon: 'cached',
        title: 'Crew Swap Management',
        description: 'Streamlined process for crew changes including travel, visa, and handover logistics.',
        modalContent: {
            headline: 'Crew Swap Management - Optimize Crew Rotations',
            subheadline: 'Coordinate complex crew changes with confidence',
            body: 'Simplify the logistics of crew rotations with our Crew Swap Management system. Plan, track, and execute crew changes efficiently while minimizing vessel downtime and travel costs.',
            listTitle: 'Key Benefits:',
            listItems: [
                'End-to-end crew change planning workflows',
                'Travel and logistics coordination',
                'Cost optimization for crew transfers',
                'Port agent coordination interface',
                'Visa and immigration tracking',
                'Flight and accommodation booking integration',
                'Relief crew availability matching',
                'Buffer time and overlap management',
                'Emergency crew replacement workflows',
                'Real-time status updates and notifications'
            ],
            image: '/images/Crew_Swap_management.jpg'
        }
    },
    {
        icon: 'payments',
        title: 'Payroll & Allotments',
        description: 'Comprehensive payroll processing with multi-currency support and automated payslip generation.',
        modalContent: {
            headline: 'Payroll & Allotments - Global Maritime Compensation',
            subheadline: 'Accurate and timely compensation for your global workforce',
            body: 'Manage complex maritime payrolls with ease. Our system handles multi-currency calculations, home allotments, and international tax compliance, ensuring your crew gets paid on time, every time.',
            listTitle: 'Key Benefits:',
            listItems: [
                'Multi-currency payroll processing & exchange rate locking',
                'Automated allotment splitting and transfers',
                'Integration with Master Cash Accounts (CTM)',
                'Tax deduction logic for various flag states',
                'Overtime and bonus calculation engines',
                'Digital payslip generation and email distribution',
                'Variance reports and audit trails',
                'Integration with major accounting software'
            ],
            image: '/images/Payroll.jpg'
        }
    }
];

export default function FeaturesSection({ excludeFeatures = [], includeFeatures }) {
    const [selectedFeature, setSelectedFeature] = useState(null);

    let filteredFeatures = featuresPayload;

    if (includeFeatures && includeFeatures.length > 0) {
        filteredFeatures = featuresPayload.filter(
            feature => includeFeatures.includes(feature.title)
        );
    } else {
        filteredFeatures = featuresPayload.filter(
            feature => !excludeFeatures.includes(feature.title)
        );
    }

    const openModal = (feature) => {
        setSelectedFeature(feature);
    };

    const closeModal = () => {
        setSelectedFeature(null);
    };

    return (
        <section className="py-16 bg-white dark:bg-background-dark">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <h2 className="text-4xl font-black text-primary dark:text-white mb-6 font-display">
                        Built for the Rigors of the Sea
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Everything you need to manage thousands of crew members across a global fleet, all in one centralized dashboard.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredFeatures.map((feature, index) => (
                        <div key={index} className="group p-8 rounded-2xl border border-primary/5 bg-background-light dark:bg-slate-800/50 dark:border-white/5 hover:bg-white hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full">
                            <div className="size-14 bg-primary text-white rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                            </div>
                            <h4 className="text-xl font-bold text-primary dark:text-white mb-4">{feature.title}</h4>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                                {feature.description}
                            </p>
                            <button
                                onClick={() => openModal(feature)}
                                className="text-primary dark:text-white font-bold inline-flex items-center gap-2 hover:gap-3 transition-all self-start cursor-pointer"
                            >
                                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {selectedFeature && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={closeModal}>
                    <div
                        className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="p-8 border-b border-gray-100 dark:border-white/10 flex justify-between items-start bg-slate-50/50 dark:bg-white/5">
                            <div className="flex items-center gap-6">
                                <div className="size-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                                    <span className="material-symbols-outlined text-4xl">{selectedFeature.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-2 font-display">{selectedFeature.title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">Detailed Module Information</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={closeModal}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-white"
                                >
                                    <span className="material-symbols-outlined text-2xl">close</span>
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 overflow-y-auto flex-1 bg-white dark:bg-slate-900">
                            <div className="max-w-4xl">
                                <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                                    <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-sm mb-6">
                                        <img
                                            src={selectedFeature.modalContent.image}
                                            alt={selectedFeature.modalContent.headline}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                        <h4 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-2">
                                            {selectedFeature.modalContent.headline}
                                        </h4>
                                        <p className="text-blue-700 dark:text-blue-300 font-semibold mb-4 text-lg">
                                            {selectedFeature.modalContent.subheadline}
                                        </p>
                                        <p className="text-blue-800 dark:text-blue-200 leading-relaxed whitespace-pre-line">
                                            {selectedFeature.modalContent.body}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">star</span> {selectedFeature.modalContent.listTitle}
                                        </h4>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            {selectedFeature.modalContent.listItems.map((item, i) => (
                                                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 dark:border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-colors group/item">
                                                    <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                                                        <span className="material-symbols-outlined text-lg">check</span>
                                                    </div>
                                                    <span className="text-slate-600 dark:text-slate-300 font-medium pt-1">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {selectedFeature.modalContent.extraInfo && (
                                        <div className="mt-6 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
                                            <p className="text-slate-600 dark:text-slate-400 font-medium">
                                                {selectedFeature.modalContent.extraInfo}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-100 dark:border-white/10 bg-slate-50 dark:bg-slate-900/50 flex justify-end gap-3 text-sm text-slate-500">
                            <span>Need help? Check our documentation or contact support.</span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
