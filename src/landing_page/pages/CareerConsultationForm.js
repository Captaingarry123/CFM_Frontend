import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";

// ---------- Validation helpers ----------
const DATE_REGEX = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
const DATE_REGEX_HYPHEN = /^(\d{1,2})-(\d{1,2})-(\d{4})$/;
function isValidDateDDMMYYYY(value) {
    if (!value || typeof value !== "string") return false;
    const m = value.trim().match(DATE_REGEX);
    if (!m) return false;
    const [, d, mo, y] = m.map(Number);
    if (mo < 1 || mo > 12) return false;
    const date = new Date(y, mo - 1, d);
    return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
}
function isValidDateDDMMYYYYHyphen(value) {
    if (!value || typeof value !== "string") return false;
    const m = value.trim().match(DATE_REGEX_HYPHEN);
    if (!m) return false;
    const [, d, mo, y] = m.map(Number);
    if (mo < 1 || mo > 12) return false;
    const date = new Date(y, mo - 1, d);
    return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
}
function formatDateInput(value) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}
/** Custom Expiry Date: format as dd-mm-yyyy while typing */
function formatDateInputHyphen(value) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4, 8)}`;
}

const NAME_REGEX = /^[a-zA-Z\s\-'.]*$/; // letters, space, hyphen, apostrophe, dot
function onlyNameChars(value) {
    return value.replace(/[^a-zA-Z\s\-'.]/g, "");
}

function onlyNumbers(value) {
    return value.replace(/\D/g, "");
}

function onlyNumbersAndPlus(value) {
    return value.replace(/[^\d+\s]/g, "");
}

const initialCareerForm = {
    firstName: "",
    lastName: "",
    nationality: "",
    currentRank: "",
    mobileNumber: "",
    emailAddress: "",
    targetRankCareerPath: "",
    singleMostImportantGoal: "",
    currentSector: "",
    targetSector: "",
    vesselTypeTargeting: "",
    transitionSectors: "",
    reasonForTransition: "",
    certificates: Array(13).fill(null).map(() => ({ name: "", issueDate: "", expiryDate: "" })),
    seaServiceRecords: Array(5).fill(null).map(() => ({ vesselName: "", vesselType: "", flagState: "", rankOnboard: "", signOn: "", signOff: "" })),
};

export default function CareerConsultationForm() {
    const [submitted, setSubmitted] = useState(false);
    const [careerForm, setCareerForm] = useState(initialCareerForm);
    const [errors, setErrors] = useState({});

    const handleCareerFormChange = (e) => {
        const { name, value } = e.target;
        let next = value;
        if (["firstName", "lastName", "nationality"].includes(name)) next = onlyNameChars(value);
        if (name === "mobileNumber") next = onlyNumbersAndPlus(value);
        setCareerForm((prev) => ({ ...prev, [name]: next }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
    };

    const handleCertificateChange = (index, field, value) => {
        let next = value;
        if (field === "issueDate") next = formatDateInput(value);
        if (field === "expiryDate") next = value; // allow alphabets and numbers, no formatting
        setCareerForm((prev) => ({
            ...prev,
            certificates: prev.certificates.map((c, i) => i === index ? { ...c, [field]: next } : c),
        }));
        const key = `cert.${index}.${field}`;
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const handleSeaServiceChange = (index, field, value) => {
        let next = value;
        if (field === "signOn" || field === "signOff") next = formatDateInput(value);
        setCareerForm((prev) => ({
            ...prev,
            seaServiceRecords: prev.seaServiceRecords.map((r, i) => i === index ? { ...r, [field]: next } : r),
        }));
        const key = `sea.${index}.${field}`;
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
    };

    const runValidation = () => {
        const err = {};
        if (!careerForm.firstName.trim()) err.firstName = "First name is required.";
        else if (!NAME_REGEX.test(careerForm.firstName)) err.firstName = "Only letters, spaces, hyphen and apostrophe allowed.";
        if (!careerForm.lastName.trim()) err.lastName = "Last name is required.";
        else if (!NAME_REGEX.test(careerForm.lastName)) err.lastName = "Only letters, spaces, hyphen and apostrophe allowed.";
        if (!careerForm.nationality.trim()) err.nationality = "Nationality is required.";
        else if (!NAME_REGEX.test(careerForm.nationality)) err.nationality = "Only letters, spaces, hyphen and apostrophe allowed.";
        if (!careerForm.mobileNumber.trim()) err.mobileNumber = "Mobile number is required.";
        else if (!/^[\d+\s]+$/.test(careerForm.mobileNumber)) err.mobileNumber = "Only numbers, plus and spaces allowed.";
        if (!careerForm.emailAddress.trim()) err.emailAddress = "Email is required.";

        careerForm.certificates.forEach((cert, i) => {
            if (cert.issueDate && !isValidDateDDMMYYYY(cert.issueDate)) err[`cert.${i}.issueDate`] = "Enter valid date (DD/MM/YYYY).";
            // expiryDate: alphabets and numbers allowed, no format validation
        });
        careerForm.seaServiceRecords.forEach((record, i) => {
            if (record.signOn && !isValidDateDDMMYYYY(record.signOn)) err[`sea.${i}.signOn`] = "Enter valid date (DD/MM/YYYY).";
            if (record.signOff && !isValidDateDDMMYYYY(record.signOff)) err[`sea.${i}.signOff`] = "Enter valid date (DD/MM/YYYY).";
        });

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const handleCareerFormSubmit = async (e) => {
        e.preventDefault();
        if (!runValidation()) return;

        try {
            const consultationId = sessionStorage.getItem("latestConsultationId");
            if (consultationId) {
                await api.patch(`/consultations/${consultationId}/career-details`, {
                    careerDetails: careerForm
                });
            }
            setSubmitted(true);
        } catch (error) {
            console.error("Error submitting career form:", error);
            alert("Failed to save form. Please try again.");
        }
    };

    const sectionHeadingClass = "text-base font-bold text-[#2C3E50] mb-1 pb-2 border-b-2 border-[#187BCD]";
    const sectionDescClass = "text-sm text-[#4a5568] mb-4";
    const labelClass = "text-sm font-normal text-[#2C3E50]";
    const inputClass = "w-full px-4 py-3 rounded-md border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] focus:border-[#187BCD] transition-colors";

    return (
        <main className="font-display bg-slate-100 text-[#2C3E50] antialiased min-h-screen">
            <section className="pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-8 lg:pb-20 bg-slate-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        to="/schedule-consultation"
                        className="inline-flex items-center gap-2 text-[#6b7280] hover:text-[#187BCD] font-medium text-sm mb-4 lg:mb-6 transition-colors"
                        aria-label="Back to schedule"
                    >
                        <span className="material-symbols-outlined text-xl">arrow_back</span>
                        Back to Schedule Consultation
                    </Link>

                    {submitted ? (
                        <div className="bg-white p-8 rounded-lg border border-[#e5e7eb] shadow-sm text-center py-12">
                            <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                            <h3 className="text-xl font-bold text-[#2C3E50] mb-2">Form Submitted</h3>
                            <p className="text-[#6b7280] mb-6">Thank you. We&apos;ll use your details to prepare your consultation session.</p>
                            <Link to="/contact" className="text-[#187BCD] font-semibold hover:underline">Back to Contact</Link>
                        </div>
                    ) : (
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 md:p-8 lg:p-10">
                            {/* Fixed invoice sent — show when user just paid (consultationId from sessionStorage) */}
                            {typeof window !== 'undefined' && sessionStorage.getItem('latestConsultationInvoiceId') && (
                                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex flex-wrap items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-600 text-2xl">receipt_long</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-emerald-900">Invoice sent to your email</p>
                                        <p className="text-xs text-emerald-800 mt-0.5">
                                            Invoice No: <span className="font-mono font-semibold">{sessionStorage.getItem('latestConsultationInvoiceId')}</span>
                                            {' · '}Amount: <span className="font-semibold">$159.00 USD</span>. Check your inbox (and spam) for the Crewdex invoice.
                                        </p>
                                    </div>
                                    <Link to={`/track-consultation?cid=${encodeURIComponent(sessionStorage.getItem('latestConsultationInvoiceId') || '')}`} className="text-xs font-medium text-[#187BCD] hover:underline whitespace-nowrap">Track consultation →</Link>
                                </div>
                            )}
                            <div className="mb-8 shrink-0 text-center">
                                <h1 className="text-2xl sm:text-3xl font-black text-[#1e293b] uppercase tracking-tight">CREWDEX</h1>
                                <h2 className="text-xl sm:text-2xl font-bold text-[#187BCD] mt-1 mb-2">Career Consultation Form</h2>
                                <p className="text-sm text-slate-500">Please complete all sections before your scheduled session.</p>
                                {/* Consultation banner — static info (dark left, blue right) */}
                                <div className="flex flex-wrap justify-center mt-6 rounded overflow-hidden border border-slate-200 shadow-sm max-w-xl mx-auto">
                                    <div className="flex-1 min-w-[160px] px-5 py-3.5 bg-[#1e293b] text-white font-semibold text-sm text-center">
                                        1 Hr 30 Min Consultation
                                    </div>
                                    <div className="flex-1 min-w-[160px] px-5 py-3.5 bg-[#187BCD] text-white font-semibold text-sm text-center">
                                        BONUS: 30-Min Follow-Up — On Us
                                    </div>
                                </div>
                            </div>
                            <form onSubmit={handleCareerFormSubmit} className="space-y-8">

                                {/* SECTION 1 — PERSONAL INFORMATION */}
                                <div className="bg-white p-6 rounded-lg border border-[#e5e7eb]">
                                    <h2 className={sectionHeadingClass}>SECTION 1 — PERSONAL INFORMATION</h2>
                                    <p className={sectionDescClass}>Your basic details for our records</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>First Name <span className="text-red-500">*</span></label>
                                            <input name="firstName" value={careerForm.firstName} onChange={handleCareerFormChange} placeholder="e.g. John" className={`${inputClass} ${errors.firstName ? "border-red-500 focus:ring-red-500" : ""}`} type="text" required />
                                            {errors.firstName && <p className="text-xs text-red-600">{errors.firstName}</p>}
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Last Name <span className="text-red-500">*</span></label>
                                            <input name="lastName" value={careerForm.lastName} onChange={handleCareerFormChange} placeholder="e.g. Santos" className={`${inputClass} ${errors.lastName ? "border-red-500 focus:ring-red-500" : ""}`} type="text" required />
                                            {errors.lastName && <p className="text-xs text-red-600">{errors.lastName}</p>}
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Nationality <span className="text-red-500">*</span></label>
                                            <input name="nationality" value={careerForm.nationality} onChange={handleCareerFormChange} placeholder="e.g. Filipino" className={`${inputClass} ${errors.nationality ? "border-red-500 focus:ring-red-500" : ""}`} type="text" required />
                                            {errors.nationality && <p className="text-xs text-red-600">{errors.nationality}</p>}
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Current Rank <span className="text-red-500">*</span></label>
                                            <input name="currentRank" value={careerForm.currentRank} onChange={handleCareerFormChange} placeholder="e.g. 2nd Officer" className={inputClass} type="text" required />
                                        </div>
                                        <div className="space-y-1.5 sm:col-span-2">
                                            <label className={labelClass}>Mobile Number <span className="text-red-500">*</span></label>
                                            <input name="mobileNumber" value={careerForm.mobileNumber} onChange={handleCareerFormChange} placeholder="e.g. +63 912 345 6789" className={`${inputClass} ${errors.mobileNumber ? "border-red-500 focus:ring-red-500" : ""}`} type="tel" required />
                                            {errors.mobileNumber && <p className="text-xs text-red-600">{errors.mobileNumber}</p>}
                                        </div>
                                        <div className="space-y-1.5 sm:col-span-2">
                                            <label className={labelClass}>Email Address <span className="text-red-500">*</span></label>
                                            <input name="emailAddress" value={careerForm.emailAddress} onChange={handleCareerFormChange} placeholder="e.g. john@email.com" className={`${inputClass} ${errors.emailAddress ? "border-red-500 focus:ring-red-500" : ""}`} type="email" required />
                                            {errors.emailAddress && <p className="text-xs text-red-600">{errors.emailAddress}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* SECTION 2 — CAREER GOALS */}
                                <div className="bg-white p-6 rounded-lg border border-[#e5e7eb]">
                                    <h2 className={sectionHeadingClass}>SECTION 2 — CAREER GOALS</h2>
                                    <p className={sectionDescClass}>Help us understand where you want to go</p>
                                    <div className="space-y-1.5">
                                        <label className={labelClass}>Target Rank / Career Path <span className="text-red-500">*</span></label>
                                        <textarea name="targetRankCareerPath" value={careerForm.targetRankCareerPath} onChange={handleCareerFormChange} placeholder="e.g. I want to progress from 2nd Officer to Chief Officer within 2 years..." rows={4} className={`${inputClass} resize-none`} required />
                                    </div>
                                </div>

                                {/* SECTION 3 — Single Most Important Goal + SECTOR & TRANSITION */}
                                <div className="bg-white p-6 rounded-lg border border-[#e5e7eb]">
                                    <div className="space-y-1.5 mb-6">
                                        <label className={labelClass}>Single Most Important Goal for This Consultation <span className="text-red-500">*</span></label>
                                        <textarea name="singleMostImportantGoal" value={careerForm.singleMostImportantGoal} onChange={handleCareerFormChange} placeholder="e.g. I want a clear action plan on exactly which certificates I need and in what order..." rows={3} className={`${inputClass} resize-none`} required />
                                    </div>
                                    <h2 className={sectionHeadingClass}>SECTION 3 — SECTOR & TRANSITION</h2>
                                    <p className={sectionDescClass}>Tell us about your current sector and any transition plans</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Current Sector <span className="text-red-500">*</span></label>
                                            <input name="currentSector" value={careerForm.currentSector} onChange={handleCareerFormChange} placeholder="e.g. Merchant Navy — Bulk Carrier" className={inputClass} type="text" required />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Are You Looking to Transition Sectors?</label>
                                            <div className="flex gap-4 pt-2">
                                                <label className="flex items-center gap-2 cursor-pointer text-[#2C3E50]">
                                                    <input type="radio" name="transitionSectors" value="yes" checked={careerForm.transitionSectors === "yes"} onChange={handleCareerFormChange} className="text-[#187BCD] accent-[#187BCD]" />
                                                    <span className="text-sm">Yes</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer text-[#2C3E50]">
                                                    <input type="radio" name="transitionSectors" value="no" checked={careerForm.transitionSectors === "no"} onChange={handleCareerFormChange} className="text-[#187BCD] accent-[#187BCD]" />
                                                    <span className="text-sm">No</span>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Target Sector (if transitioning)</label>
                                            <input name="targetSector" value={careerForm.targetSector} onChange={handleCareerFormChange} placeholder="e.g. Offshore — Oil & Gas" className={inputClass} type="text" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className={labelClass}>Reason for Transition</label>
                                            <input name="reasonForTransition" value={careerForm.reasonForTransition} onChange={handleCareerFormChange} placeholder="e.g. Better salary / Career growth" className={inputClass} type="text" />
                                        </div>
                                        <div className="space-y-1.5 md:col-span-2">
                                            <label className={labelClass}>Specific Vessel Type You Are Targeting</label>
                                            <input name="vesselTypeTargeting" value={careerForm.vesselTypeTargeting} onChange={handleCareerFormChange} placeholder="e.g. VLCC Tanker, FPSO, Anchor Handling Vessel, Mega Yacht over 50m..." className={inputClass} type="text" />
                                        </div>
                                    </div>
                                </div>

                                {/* SECTION 4 — CERTIFICATION DETAILS */}
                                <div className="bg-white p-6 rounded-lg border border-[#e5e7eb] overflow-x-auto">
                                    <h2 className={sectionHeadingClass}>SECTION 4 — CERTIFICATION DETAILS</h2>
                                    <p className={sectionDescClass}>List all current certificates including STCW, flag state endorsements, and technical certificates</p>
                                    <table className="w-full border-collapse text-sm border border-[#e5e7eb]">
                                        <thead>
                                            <tr className="bg-[#2C4662]">
                                                <th className="text-left py-3 px-3 font-bold text-white border-r border-white/30 w-12">#</th>
                                                <th className="text-left py-3 px-3 font-bold text-white border-r border-white/30">Certificate Name</th>
                                                <th className="text-left py-3 px-3 font-bold text-white border-r border-white/30 whitespace-nowrap">Issue Date</th>
                                                <th className="text-left py-3 px-3 font-bold text-white whitespace-nowrap">Expiry Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {careerForm.certificates.map((cert, i) => (
                                                <tr key={i} className={`border-b border-[#e5e7eb] ${i % 2 === 0 ? "bg-[#e0f2fe]" : "bg-white"}`}>
                                                    <td className="py-2 px-3 text-[#666666] font-medium border-r border-[#e5e7eb] align-top">{String(i + 1).padStart(2, "0")}</td>
                                                    <td className="py-1 px-3 border-r border-[#e5e7eb]">
                                                        <input value={cert.name} onChange={(e) => handleCertificateChange(i, "name", e.target.value)} placeholder="Certificate name" className="w-full min-w-[12rem] px-3 py-2 rounded border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] text-sm" type="text" />
                                                    </td>
                                                    <td className="py-1 px-3 border-r border-[#e5e7eb]">
                                                        <div>
                                                            <input value={cert.issueDate} onChange={(e) => handleCertificateChange(i, "issueDate", e.target.value)} placeholder="DD/MM/YYYY" className={`w-full min-w-[7rem] px-3 py-2 rounded border bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 text-sm ${errors[`cert.${i}.issueDate`] ? "border-red-500 focus:ring-red-500" : "border-[#d1d5db] focus:ring-[#187BCD]"}`} type="text" maxLength={10} />
                                                            {errors[`cert.${i}.issueDate`] && <p className="text-xs text-red-600 mt-0.5">{errors[`cert.${i}.issueDate`]}</p>}
                                                        </div>
                                                    </td>
                                                    <td className="py-1 px-3">
                                                        <div>
                                                            <input value={cert.expiryDate} onChange={(e) => handleCertificateChange(i, "expiryDate", e.target.value)} placeholder="dd-mm-yyyy" className={`w-full min-w-[7rem] px-3 py-2 rounded border bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 text-sm ${errors[`cert.${i}.expiryDate`] ? "border-red-500 focus:ring-red-500" : "border-[#d1d5db] focus:ring-[#187BCD]"}`} type="text" />
                                                            {errors[`cert.${i}.expiryDate`] && <p className="text-xs text-red-600 mt-0.5">{errors[`cert.${i}.expiryDate`]}</p>}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* SECTION 5 — LAST 5 SEA SERVICE RECORDS */}
                                <div className="bg-white p-6 rounded-lg border border-[#e5e7eb] overflow-x-auto">
                                    <h2 className={sectionHeadingClass}>SECTION 5 — LAST 5 SEA SERVICE RECORDS</h2>
                                    <p className={sectionDescClass}>List your most recent vessels first</p>
                                    <table className="w-full border-collapse text-sm border border-[#e5e7eb]">
                                        <thead>
                                            <tr className="bg-[#1f476c]">
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 w-10">#</th>
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 min-w-[8rem]">Vessel Name</th>
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 min-w-[6rem]">Vessel Type</th>
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 min-w-[5rem]">Flag State</th>
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 min-w-[6rem] leading-tight">
                                                    <span className="block">Rank</span>
                                                    <span className="block">Onboard</span>
                                                </th>
                                                <th className="text-left py-3 px-2 font-bold text-white border-r border-white/30 whitespace-nowrap">Sign On</th>
                                                <th className="text-left py-3 px-2 font-bold text-white whitespace-nowrap">Sign Off</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {careerForm.seaServiceRecords.map((record, i) => (
                                                <tr key={i} className="bg-white border-b border-[#e5e7eb]">
                                                    <td className="py-2 px-2 text-[#666666] font-medium border-r border-[#e5e7eb] align-top">{String(i + 1).padStart(2, "0")}</td>
                                                    <td className="py-1 px-2 border-r border-[#e5e7eb]">
                                                        <input value={record.vesselName} onChange={(e) => handleSeaServiceChange(i, "vesselName", e.target.value)} placeholder="Vessel name" className="w-full px-3 py-2 rounded border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] text-sm" type="text" />
                                                    </td>
                                                    <td className="py-1 px-2 border-r border-[#e5e7eb]">
                                                        <input value={record.vesselType} onChange={(e) => handleSeaServiceChange(i, "vesselType", e.target.value)} placeholder="Type" className="w-full px-3 py-2 rounded border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] text-sm" type="text" />
                                                    </td>
                                                    <td className="py-1 px-2 border-r border-[#e5e7eb]">
                                                        <input value={record.flagState} onChange={(e) => handleSeaServiceChange(i, "flagState", e.target.value)} placeholder="Flag" className="w-full px-3 py-2 rounded border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] text-sm" type="text" />
                                                    </td>
                                                    <td className="py-1 px-2 border-r border-[#e5e7eb]">
                                                        <input value={record.rankOnboard} onChange={(e) => handleSeaServiceChange(i, "rankOnboard", e.target.value)} placeholder="Rank" className="w-full px-3 py-2 rounded border border-[#d1d5db] bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#187BCD] text-sm" type="text" />
                                                    </td>
                                                    <td className="py-1 px-2 border-r border-[#e5e7eb]">
                                                        <div>
                                                            <input value={record.signOn} onChange={(e) => handleSeaServiceChange(i, "signOn", e.target.value)} placeholder="DD/MM/YYYY" className={`w-full min-w-[6rem] px-3 py-2 rounded border bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 text-sm ${errors[`sea.${i}.signOn`] ? "border-red-500 focus:ring-red-500" : "border-[#d1d5db] focus:ring-[#187BCD]"}`} type="text" maxLength={10} />
                                                            {errors[`sea.${i}.signOn`] && <p className="text-xs text-red-600 mt-0.5">{errors[`sea.${i}.signOn`]}</p>}
                                                        </div>
                                                    </td>
                                                    <td className="py-1 px-2">
                                                        <div>
                                                            <input value={record.signOff} onChange={(e) => handleSeaServiceChange(i, "signOff", e.target.value)} placeholder="DD/MM/YYYY" className={`w-full min-w-[6rem] px-3 py-2 rounded border bg-white text-[#2C3E50] placeholder:text-[#9ca3af] focus:ring-2 text-sm ${errors[`sea.${i}.signOff`] ? "border-red-500 focus:ring-red-500" : "border-[#d1d5db] focus:ring-[#187BCD]"}`} type="text" maxLength={10} />
                                                            {errors[`sea.${i}.signOff`] && <p className="text-xs text-red-600 mt-0.5">{errors[`sea.${i}.signOff`]}</p>}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <p className="text-xs text-slate-500 mt-4">Your information is kept strictly confidential and used only to prepare your consultation session.</p>
                                    <p className="text-xs text-[#187BCD] mt-1">Crewdex provides career advisory services and does not guarantee employment outcomes. | <a href="https://www.crewdex.com.au" target="_blank" rel="noopener noreferrer" className="hover:underline">www.crewdex.com.au</a></p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                    <button type="submit" className="w-full sm:flex-1 py-4 bg-[#187BCD] text-white font-bold rounded-md hover:bg-[#1565a8] transition-all shadow-sm">
                                        Submit Consultation Form
                                    </button>
                                    <Link to="/contact" className="text-[#6b7280] hover:text-[#187BCD] text-sm font-medium text-center sm:py-4">Contact Us</Link>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
