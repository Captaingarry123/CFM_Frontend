import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Upload, FileText, User, Mail, Phone, MapPin, Calendar, Ship, FileCheck, ArrowLeft, Home, UserCheck } from 'lucide-react';
import { api } from '../utils/api';

const RANKS = [
  'Master / Captain', 'Chief Officer', '2nd Officer', '3rd Officer',
  'Chief Engineer', '2nd Engineer', 'ETO', 'AB (Able Seaman)',
  'OS (Ordinary Seaman)', 'Bosun', 'Motorman', 'Oiler',
  'Cook / Chief Cook', 'Messman', 'Deck Cadet', 'Engine Cadet',
  'Welder / Fitter', 'Rigger', 'Crane Operator', 'HLO / HDA',
  'Marine Electrician', 'Safety Officer', 'Yacht Skipper / Delivery Crew',
  'Project Engineer', 'Marine Surveyor', 'Others'
];

const VESSEL_TYPES = [
  'Tanker', 'AHTS', 'Yacht', 'Barge', 'Container', 'Bulk Carrier', 'Offshore', 'Other'
];

// Offshore & Support Vessels
const OFFSHORE_SUPPORT_VESSELS = ['AHT', 'AHTS', 'PSV', 'FSV', 'OSV', 'MSV', 'MPSV', 'CSV', 'DSV', 'ROVSV', 'ERRV', 'SOV', 'SPMV', 'IMR', 'CLV', 'CWV', 'CB', 'UV', 'TUG'];

// Tankers & Energy Transport Vessels
const TANKERS_ENERGY_VESSELS = ['VLCC', 'ULCC', 'Aframax', 'Suezmax', 'Panamax', 'LR1', 'LR2', 'MR', 'SR', 'LNGC', 'LPGC', 'FSO', 'FPSO', 'FLNG', 'FPU', 'FSRU', 'COT', 'CT', 'OBO'];

// Cargo, Container & Bulk Vessels
const CARGO_CONTAINER_BULK_VESSELS = ['BC', 'OBC', 'GBC', 'GCV', 'MPP', 'CON', 'RORO', 'ROPAX', 'LOLO', 'HC', 'HLCV', 'PC', 'LASH', 'FEEDER', 'PCC', 'PCTC', 'REEFER'];

// Special Purpose & Research Vessels
const SPECIAL_PURPOSE_RESEARCH_VESSELS = ['RV', 'SV', 'SSV', 'DSRV', 'ASV', 'USV', 'DPV', 'PLSV', 'SRV', 'HYV', 'POLV', 'T-ATF', 'T-ARS'];

// Passenger & Service Vessels
const PASSENGER_SERVICE_VESSELS = ['FERRY', 'CRS', 'HSC', 'CAT', 'YACHT', 'MEV'];

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia',
  'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
  'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
  'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad',
  'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic',
  'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea',
  'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
  'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland',
  'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan',
  'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya',
  'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta',
  'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia',
  'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
  'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau',
  'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
  'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
  'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone',
  'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan',
  'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania',
  'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
  'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu',
  'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];


const REQUIRED_DOCUMENTS = ['cv', 'passport', 'stcw', 'seamanBook', 'visa'];
const OPTIONAL_DOCUMENTS = ['photo', 'coc'];

const CrewRegistration = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm();
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Note: CDC document has been removed from required documents

  const onDrop = useCallback((acceptedFiles, fieldName) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      // OPTIMIZED: Direct state update without unnecessary processing
      setUploadedFiles(prev => {
        // Only update if file actually changed (optimization)
        if (prev[fieldName] === file) {
          return prev;
        }
        return {
          ...prev,
          [fieldName]: file
        };
      });
    }
  }, []);

  // Create individual dropzones for each field
  const cvDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'cv'),
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024 // 10MB
  });

  const passportDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'passport'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const stcwDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'stcw'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const cocDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'coc'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const seamanBookDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'seamanBook'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const visaDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'visa'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const photoDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'photo'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  // Additional optional documents dropzones
  const aramcoApproveLetterDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'aramcoApproveLetter'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const lastAppraisalsDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'lastAppraisals'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const additionalVisasDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'additionalVisas'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const adnocApproveLetterDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'adnocApproveLetter'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const marlinsScoreCardDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'marlinsScoreCard'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  // Safety Officer additional documents dropzones
  const neboshDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'nebosh'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const poshSafetyDropzone = useDropzone({
    onDrop: (files) => onDrop(files, 'poshSafety'),
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024
  });

  const renderDropzone = (dropzone, fieldName, required = false) => {
    const { getRootProps, getInputProps, isDragActive } = dropzone;
    
    // Different accepted formats text for CV field
    const acceptedFormats = fieldName === 'cv' 
      ? 'PDF, DOC, DOCX, JPG, PNG up to 10MB'
      : 'PDF, JPG, PNG up to 10MB';
    
    return (
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : uploadedFiles[fieldName]
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
        {uploadedFiles[fieldName] ? (
          <div className="text-green-600">
            <FileCheck className="mx-auto h-6 w-6 mb-1" />
            <p className="text-sm font-medium">{uploadedFiles[fieldName].name}</p>
          </div>
        ) : (
          <div>
            <p className="text-sm text-gray-600">
              {isDragActive ? 'Drop file here' : 'Click or drag file here'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {acceptedFormats} {required && '*'}
            </p>
          </div>
        )}
      </div>
    );
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      // Check required documents first (fast validation)
      const missingDocs = REQUIRED_DOCUMENTS.filter(doc => !uploadedFiles[doc]);
      if (missingDocs.length > 0) {
        setIsSubmitting(false);
        const docNames = missingDocs.map(doc => {
          switch(doc) {
            case 'cv': return 'CV';
            case 'passport': return 'Passport';
            case 'stcw': return 'STCW Certificates';
            case 'coc': return 'COC';
            case 'seamanBook': return 'Seaman Book';
            case 'visa': return 'Visa';
            default: return doc;
          }
        });
        toast.error(`Please upload required documents: ${docNames.join(', ')}`);
        return;
      }

      // OPTIMIZED: Create FormData efficiently
      const formData = new FormData();
      
      // Add form fields (only non-empty values)
      for (const key in data) {
        const value = data[key];
        if (value !== undefined && value !== null && value !== '') {
          formData.append(key, value);
        }
      }

      // OPTIMIZED: Add files efficiently (only existing files)
      // Process required documents first, then optional documents
      const allDocumentFields = [
        ...REQUIRED_DOCUMENTS,
        ...OPTIONAL_DOCUMENTS,
        'aramcoApproveLetter',
        'lastAppraisals',
        'additionalVisas',
        'adnocApproveLetter',
        'marlinsScoreCard',
        'nebosh',
        'poshSafety'
      ];

      for (const fieldName of allDocumentFields) {
        const file = uploadedFiles[fieldName];
        if (file && file instanceof File) {
          formData.append(fieldName, file);
        }
      }

      // Make API call with optimized timeout
      // Backend responds quickly (<1s) as documents are saved asynchronously
      const response = await api.post('/crew/register', formData, {
        timeout: 60000 // 1 minute timeout (backend responds in <1s, documents saved async)
      });

      toast.success('Registration successful! We will review your application soon.');
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
      
      // Show detailed error message
      if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => `${err.path}: ${err.msg}`).join(', ');
        toast.error(`Validation failed: ${errorMessages}`);
      } else {
        toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Beautiful Header - Fixed at top */}
      <header className="bg-white shadow-lg border-b-2 border-primary-200 z-10 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-primary-600 hover:text-primary-700 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                <span className="font-medium">Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center">
                <img 
                  src="/logo-main1.png" 
                  alt="CFM Logo" 
                  className="h-12 w-auto"
                />
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/" className="flex items-center text-gray-600 hover:text-primary-600 transition-colors">
                <Home className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link to="/client/login" className="flex items-center text-gray-600 hover:text-primary-600 transition-colors">
                <UserCheck className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Client Login</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Scrollbar - Scrollable area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-primary-100 overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-3">Crew Registration</h1>
                <p className="text-primary-100 text-lg">Join our maritime crew database and start your journey</p>
                <div className="mt-4 flex justify-center">
                  {/* <div className="bg-white bg-opacity-20 rounded-full px-4 py-2">
                    <span className="text-sm font-medium">Step 1 of 1 - Complete Registration</span>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-8">

          <form id="crew-registration-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Personal Information */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('fullName', { required: 'Full name is required' })}
                    className="input-field"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="input-field"
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className="input-field"
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rank / Position *
                  </label>
                  <select
                    {...register('rank', { required: 'Rank is required' })}
                    className="input-field"
                  >
                    <option value="">Select your rank</option>
                    {RANKS.map(rank => (
                      <option key={rank} value={rank}>{rank}</option>
                    ))}
                  </select>
                  {errors.rank && (
                    <p className="text-red-500 text-sm mt-1">{errors.rank.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nationality *
                  </label>
                  <select
                    {...register('nationality', { required: 'Nationality is required' })}
                    className="input-field"
                  >
                    <option value="">Select your nationality</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  {errors.nationality && (
                    <p className="text-red-500 text-sm mt-1">{errors.nationality.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Location *
                  </label>
                  <input
                    type="text"
                    {...register('currentLocation', { required: 'Current location is required' })}
                    className="input-field"
                    placeholder="Enter your current location"
                  />
                  {errors.currentLocation && (
                    <p className="text-red-500 text-sm mt-1">{errors.currentLocation.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    {...register('dateOfBirth', { required: 'Date of birth is required' })}
                    className="input-field"
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Availability Date *
                  </label>
                  <input
                    type="date"
                    {...register('availabilityDate', { required: 'Availability date is required' })}
                    className="input-field"
                  />
                  {errors.availabilityDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.availabilityDate.message}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Professional Information */}
            <section>
              {/* <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Ship className="h-5 w-5 mr-2" />
                Professional Information
              </h2> */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sea Time Summary / Joining Availability
                  </label>
                  <textarea
                    {...register('seaTimeSummary')}
                    rows={4}
                    className="input-field"
                    placeholder="Describe your sea time experience and total years of experience"
                  />
                </div> */}

                {/* Preferred Vessel Type - Hidden as per requirement */}
                {/* <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Vessel Type
                  </label>
                  <select
                    {...register('preferredVesselType')}
                    className="input-field"
                  >
                    <option value="">Select vessel type</option>
                    {VESSEL_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div> */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Offshore & Support Vessels
                  </label>
                  <select
                    {...register('offshoreSupportVessels')}
                    className="input-field"
                  >
                    <option value="">Select Offshore & Support type</option>
                    {OFFSHORE_SUPPORT_VESSELS.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tankers & Energy Transport Vessels
                  </label>
                  <select
                    {...register('tankersEnergyVessels')}
                    className="input-field"
                  >
                    <option value="">Select  Tankers & Energy Transport type</option>
                    {TANKERS_ENERGY_VESSELS.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cargo, Container & Bulk Vessels
                  </label>
                  <select
                    {...register('cargoContainerBulkVessels')}
                    className="input-field"
                  >
                    <option value="">Select Cargo,Container & Bulk Vessels type</option>
                    {CARGO_CONTAINER_BULK_VESSELS.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

            
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Purpose & Research Vessels
                  </label>
                  <select
                    {...register('specialPurposeResearchVessels')}
                    className="input-field"
                  >
                    <option value="">Select Research Vessels</option>
                    {SPECIAL_PURPOSE_RESEARCH_VESSELS.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Passenger & Service Vessels
                  </label>
                  <select
                    {...register('passengerServiceVessels')}
                    className="input-field"
                  >
                    <option value="">Select  Passenger & Service</option>
                    {PASSENGER_SERVICE_VESSELS.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Ship className="h-5 w-5 mr-2" />
                Professional Information
              </h2>
              <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sea Time Summary / Joining Availability
                  </label>
                  <textarea
                    {...register('seaTimeSummary')}
                    rows={4}
                    className="input-field"
                    placeholder="Describe your sea time experience and total years of experience"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    {...register('additionalNotes')}
                    rows={3}
                    className="input-field"
                    placeholder="Any additional information you'd like to share"
                  />
                </div>
              </div>
            </section>

            {/* Document Upload */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Document Upload
              </h2>
              
              <div className="space-y-6">
                {/* Required Documents */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Required Documents *</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CV *
                      </label>
                      {renderDropzone(cvDropzone, 'cv', true)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Passport *
                      </label>
                      {renderDropzone(passportDropzone, 'passport', true)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        STCW Certificates *
                      </label>
                      {renderDropzone(stcwDropzone, 'stcw', true)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Seaman Book / Discharge Book *
                      </label>
                      {renderDropzone(seamanBookDropzone, 'seamanBook', true)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Visa *
                      </label>
                      {renderDropzone(visaDropzone, 'visa', true)}
                    </div>
                  </div>
                </div>

                {/* Additional Optional Documents (for all ranks) */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Additional Optional Documents
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ARAMCO Approve Letter (Optional)
                      </label>
                      {renderDropzone(aramcoApproveLetterDropzone, 'aramcoApproveLetter', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Appraisals (Optional)
                      </label>
                      {renderDropzone(lastAppraisalsDropzone, 'lastAppraisals', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Additional Visas (Optional)
                      </label>
                      {renderDropzone(additionalVisasDropzone, 'additionalVisas', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ADNOC Approve Letter (Optional)
                      </label>
                      {renderDropzone(adnocApproveLetterDropzone, 'adnocApproveLetter', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marlins Latest Score Card (Optional)
                      </label>
                      {renderDropzone(marlinsScoreCardDropzone, 'marlinsScoreCard', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        NEBOSH (Optional)
                      </label>
                      {renderDropzone(neboshDropzone, 'nebosh', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        POSH Safety (Optional)
                      </label>
                      {renderDropzone(poshSafetyDropzone, 'poshSafety', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        COC (Optional)
                      </label>
                      {renderDropzone(cocDropzone, 'coc', false)}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Photo (Optional)
                      </label>
                      {renderDropzone(photoDropzone, 'photo', false)}
                    </div>
                  </div>
                </div>
                
              </div>
            </section>

            </form>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer with Submit Button */}
      <footer className="bg-white border-t-2 border-primary-200 shadow-lg z-10 flex-shrink-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-center">
            <button
              type="submit"
              form="crew-registration-form"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-12 py-4 rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Submitting...
                </div>
              ) : (
                'Submit Registration'
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #1d4ed8);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #1e40af);
        }
      `}</style>
    </div>
  );
};

export default CrewRegistration;
