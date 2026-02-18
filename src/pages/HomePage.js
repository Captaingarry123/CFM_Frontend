import React, { useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Ship, Users, Shield, FileText, ArrowRight, CheckCircle, Globe, Award, Rocket, TrendingUp, Bell, MapPin, Brain, CreditCard, UserCheck, Mail, Instagram, Upload, User, FileCheck, Plus, ChevronDown, ChevronUp, Menu, X, Shirt, Search, Clock, XCircle, AlertCircle, Calendar, Briefcase, Eye } from 'lucide-react';
import { api, BACKEND_HOST_URL } from '../utils/api';
import Modal from '../components/common/Modal';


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

const RANKS = [
  'Master',
  'Chief officer',
  'Chief engineer',
  'Second engineer',
  'Second officer',
  'Third engineer',
  'Third officer',
  'Welder',
  'Fitter',
  'Oiler',
  'Bosun',
  'Ab',
  'Deck cadet'
];

const COVERALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

const SHOE_SIZES = [
  '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13',
  '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48'
];

const REQUIRED_DOCUMENTS = ['cv', 'passport'];

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState: { errors }, watch, reset, trigger } = useForm({
    mode: 'onChange', // Validate on change for real-time validation
    reValidateMode: 'onChange', // Re-validate on change
    defaultValues: {
      phoneCountryCode: '+1',
      nextOfKinPhoneCountryCode: '+1'
    }
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [isDocumentsOpen, setIsDocumentsOpen] = useState(true);
  const [isProfessionalInfoOpen, setIsProfessionalInfoOpen] = useState(false);
  const [showSignUpDropdown, setShowSignUpDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [currentSection, setCurrentSection] = useState(0);
  const formContainerRef = React.useRef(null);

  // Track Application Modal State
  const [showTrackModal, setShowTrackModal] = useState(false);
  const [trackCrewId, setTrackCrewId] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackCrewData, setTrackCrewData] = useState(null);
  const [trackError, setTrackError] = useState(null);

  // Function to validate current section before moving to next
  const validateCurrentSection = async () => {
    const formValues = watch();

    switch (currentSection) {
      case 0: // Personal Information
        const personalFields = ['fullName', 'email', 'phone', 'phoneCountryCode', 'rank', 'nationality', 'dateOfBirth', 'availabilityDate'];
        // Check if all fields have values first
        const hasAllPersonalValues = personalFields.every(field => {
          const value = formValues[field];
          return value !== undefined && value !== null && value !== '';
        });

        if (!hasAllPersonalValues) {
          await trigger(personalFields);
          toast.error('Please fill all required fields in Personal Information');
          return false;
        }

        // Validate format if values exist
        const personalValid = await trigger(personalFields);
        if (!personalValid) {
          toast.error('Please correct the errors in Personal Information');
          return false;
        }
        return true;

      case 1: // Next of Kin Details
        const nextOfKinFields = ['nextOfKinFullName', 'nextOfKinRelationship', 'nextOfKinPhone', 'nextOfKinPhoneCountryCode', 'nextOfKinAddress', 'coverallSize', 'shoeSize'];
        // Check if all fields have values first
        const hasAllNextOfKinValues = nextOfKinFields.every(field => {
          const value = formValues[field];
          return value !== undefined && value !== null && value !== '';
        });

        if (!hasAllNextOfKinValues) {
          await trigger(nextOfKinFields);
          toast.error('Please fill all required fields in Next of Kin Details and Uniform Details');
          return false;
        }

        // Validate format if values exist
        const nextOfKinValid = await trigger(nextOfKinFields);
        if (!nextOfKinValid) {
          toast.error('Please correct the errors in Next of Kin Details and Uniform Details');
          return false;
        }
        return true;

      case 2: // Professional Information - Part 2
        // Sea Time Summary is now optional, no validation needed
        return true;

      case 3: // Certification Details
        // All certification fields are now optional, no validation needed
        return true;

      case 4: // Documents - Part 1 (Required Documents)
        const requiredDocs = ['cv', 'passport'];
        const missingDocs = requiredDocs.filter(doc => !uploadedFiles[doc]);
        if (missingDocs.length > 0) {
          const docNames = {
            cv: 'CV',
            passport: 'Passport'
          };
          toast.error(`Please upload required documents: ${missingDocs.map(doc => docNames[doc]).join(', ')}`);
          return false;
        }
        return true;

      case 6: // Documents - Part 2 (All optional, no validation needed)
        return true;

      default:
        return true;
    }
  };

  // Function to scroll to next section
  const scrollToNextSection = async () => {
    if (currentSection < 5) {
      const isValid = await validateCurrentSection();
      if (isValid) {
        setCurrentSection(currentSection + 1);
      }
    }
  };

  // Function to scroll to previous section
  const scrollToPreviousSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  // Scroll to form if coming from /register route
  useEffect(() => {
    if (location.state?.fromRegister || window.location.hash === '#register') {
      setTimeout(() => {
        const formSection = document.querySelector('[data-registration-form]');
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showSignUpDropdown && !event.target.closest('.signup-dropdown-container')) {
        setShowSignUpDropdown(false);
      }
      if (showMobileMenu && !event.target.closest('header')) {
        setShowMobileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSignUpDropdown, showMobileMenu]);

  // Check URL params for crewId and open tracking modal
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const crewIdParam = urlParams.get('crewId');
    if (crewIdParam) {
      setTrackCrewId(crewIdParam);
      setShowTrackModal(true);
      // Auto-track if crewId is in URL
      setTimeout(() => {
        handleTrackApplication();
      }, 100);
    }
  }, []);

  // Track Application Functions
  const handleTrackApplication = async () => {
    if (!trackCrewId.trim()) {
      toast.error('Please enter your Crew ID');
      return;
    }

    setTrackLoading(true);
    setTrackError(null);
    setTrackCrewData(null);

    try {
      const response = await api.get(`/crew/track/${trackCrewId.trim()}`);
      setTrackCrewData(response.data.crew);
      toast.success('Application found!');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Crew application not found. Please check your Crew ID.';
      setTrackError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setTrackLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-8 w-8 text-green-500" />;
      case 'pending':
        return <Clock className="h-8 w-8 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-8 w-8 text-red-500" />;
      case 'missing_docs':
        return <AlertCircle className="h-8 w-8 text-orange-500" />;
      default:
        return <Clock className="h-8 w-8 text-gray-500" />;
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get progress timeline based on status (similar to AdminRequests)
  const getTrackingTimeline = (statuses) => {
    if (!statuses || statuses.length === 0) {
      return null;
    }

    // Priority order: onboarded > hired > contract_uploaded > contract_requested > approved_to_view > interview_scheduled > hold > pending > rejected
    const statusPriority = {
      'onboarded': 7,
      'hired': 6,
      'contract_uploaded': 5,
      'contract_requested': 4,
      'approved_to_view': 3,
      'interview_scheduled': 2,
      'hold': 1,
      'pending': 0,
      'rejected': -1
    };

    // Get the highest priority status
    const primaryStatus = statuses.reduce((prev, curr) => {
      const prevPriority = statusPriority[prev] || -1;
      const currPriority = statusPriority[curr] || -1;
      return currPriority > prevPriority ? curr : prev;
    }, statuses[0]);

    // Define status flow with icons
    const statusFlow = [
      { status: 'pending', icon: Clock, color: 'yellow', label: 'Application Submitted' },
      { status: 'approved_to_view', icon: Eye, color: 'blue', label: 'Approved for Viewing' },
      { status: 'interview_scheduled', icon: Calendar, color: 'purple', label: 'Interview Scheduled' },
      { status: 'hired', icon: UserCheck, color: 'green', label: 'Hired' },
      { status: 'contract_requested', icon: FileText, color: 'yellow', label: 'Contract Requested' },
      { status: 'contract_uploaded', icon: Upload, color: 'blue', label: 'Contract Uploaded' },
      { status: 'onboarded', icon: CheckCircle, color: 'green', label: 'Onboarded' }
    ];

    // Find current status index
    const currentIndex = statusFlow.findIndex(s => s.status === primaryStatus);
    const activeIndex = currentIndex >= 0 ? currentIndex : 0;

    // Color mapping
    const colorMap = {
      yellow: { active: 'text-yellow-600 bg-yellow-50 border-yellow-500', inactive: 'text-gray-400 bg-gray-50 border-gray-300', line: 'bg-yellow-500' },
      blue: { active: 'text-blue-600 bg-blue-50 border-blue-500', inactive: 'text-gray-400 bg-gray-50 border-gray-300', line: 'bg-blue-500' },
      purple: { active: 'text-purple-600 bg-purple-50 border-purple-500', inactive: 'text-gray-400 bg-gray-50 border-gray-300', line: 'bg-purple-500' },
      green: { active: 'text-green-600 bg-green-50 border-green-500', inactive: 'text-gray-400 bg-gray-50 border-gray-300', line: 'bg-green-500' },
      red: { active: 'text-red-600 bg-red-50 border-red-500', inactive: 'text-gray-400 bg-gray-50 border-gray-300', line: 'bg-red-500' }
    };

    // Handle rejected status
    if (primaryStatus === 'rejected') {
      return (
        <div className="flex items-center justify-center py-4">
          <div className="flex items-center gap-2 text-red-600">
            <AlertCircle className="h-5 w-5" />
            <span className="font-medium">Application Rejected</span>
          </div>
        </div>
      );
    }

    // Render timeline with all steps
    return (
      <div className="py-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-4 text-center">Application Progress</h4>
        <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap max-w-full">
          {statusFlow.map((step, index) => {
            const isActive = index <= activeIndex;
            const colors = colorMap[step.color] || colorMap.yellow;
            const IconComponent = step.icon;
            const isLast = index === statusFlow.length - 1;

            return (
              <div key={step.status} className="flex items-center flex-shrink-0">
                {/* Step circle with icon */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center rounded-full border-2 transition-all ${isActive ? colors.active : colors.inactive
                      } ${isActive ? 'scale-100' : 'scale-90'}`}
                    style={{
                      width: '32px',
                      height: '32px'
                    }}
                    title={`${step.label}${isActive ? ' (Completed)' : ' (Pending)'}`}
                  >
                    <IconComponent className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isActive ? 'opacity-100' : 'opacity-40'}`} />
                  </div>
                  {/* Step label */}
                  <span className={`text-[10px] sm:text-xs mt-1.5 text-center max-w-[50px] sm:max-w-[60px] leading-tight ${isActive ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                    {step.label.split(' ')[0]}
                  </span>
                </div>
                {/* Connecting line */}
                {!isLast && (
                  <div
                    className={`h-0.5 sm:h-1 w-4 sm:w-6 transition-all ${index < activeIndex ? colors.line : 'bg-gray-300'
                      }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const handleCloseTrackModal = () => {
    setShowTrackModal(false);
    setTrackCrewId('');
    setTrackCrewData(null);
    setTrackError(null);
    // Remove crewId from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('crewId')) {
      urlParams.delete('crewId');
      const newUrl = window.location.pathname + (urlParams.toString() ? `?${urlParams.toString()}` : '');
      window.history.replaceState({}, '', newUrl);
    }
  };

  // Scroll animations with Intersection Observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleCards((prev) => new Set([...prev, entry.target.id]));
        }
      });
    }, observerOptions);

    // Wait for DOM to be ready
    const timeoutId = setTimeout(() => {
      const cards = document.querySelectorAll('.feature-card, .crew-card, .section-header');
      cards.forEach((card, index) => {
        if (!card.id) {
          card.id = `card-${index}-${Date.now()}`;
        }
        observer.observe(card);
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      const cards = document.querySelectorAll('.feature-card, .crew-card, .section-header');
      cards.forEach((card) => observer.unobserve(card));
    };
  }, []);

  const onDrop = useCallback((acceptedFiles, fileRejections, fieldName) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      // Validate file type for CV field - Word format only
      if (fieldName === 'cv') {
        const validExtensions = ['.doc', '.docx'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!validExtensions.includes(fileExtension)) {
          toast.error(`CV file must be Word format (DOC or DOCX) only.`);
          return;
        }
      }
      // Validate file type for PDF-only documents
      const pdfOnlyDocuments = ['passport', 'stcw', 'seamanBook', 'visa', 'photo', 'coc', 'aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
      if (pdfOnlyDocuments.includes(fieldName)) {
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (fileExtension !== '.pdf') {
          const docName = fieldName === 'passport' ? 'Passport' : fieldName === 'stcw' ? 'STCW' : fieldName === 'seamanBook' ? 'Seaman Book' : 'document';
          toast.error(`${docName} must be PDF format only.`);
          return;
        }
      }
      setUploadedFiles(prev => ({
        ...prev,
        [fieldName]: file
      }));
    }
    if (fileRejections && fileRejections.length > 0) {
      const rejection = fileRejections[0];
      if (rejection.errors.some(e => e.code === 'file-invalid-type')) {
        if (fieldName === 'cv') {
          toast.error(`CV file must be Word format (DOC or DOCX) only.`);
        } else {
          const pdfOnlyDocuments = ['passport', 'stcw', 'seamanBook', 'visa', 'photo', 'coc', 'aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
          if (pdfOnlyDocuments.includes(fieldName)) {
            const docName = fieldName === 'passport' ? 'Passport' : fieldName === 'stcw' ? 'STCW' : fieldName === 'seamanBook' ? 'Seaman Book' : 'document';
            toast.error(`${docName} must be PDF format only.`);
          } else {
            toast.error(`File type not supported. Please upload a valid file format.`);
          }
        }
      } else if (rejection.errors.some(e => e.code === 'file-too-large')) {
        toast.error(`File is too large. Maximum size is 2MB.`);
      } else {
        toast.error(`File rejected. Please check the file format and size.`);
      }
    }
  }, []);

  const cvDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'cv'),
    accept: {
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024,
    multiple: false
  });

  const passportDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'passport'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const stcwDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'stcw'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const cocDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'coc'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const seamanBookDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'seamanBook'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const visaDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'visa'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const photoDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'photo'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  // Additional optional documents dropzones - PDF only
  const aramcoApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'aramcoApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const lastAppraisalsDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'lastAppraisals'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const additionalVisasDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'additionalVisas'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const adnocApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'adnocApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const marlinsScoreCardDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'marlinsScoreCard'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  // Safety Officer additional documents dropzones - PDF only
  const neboshDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'nebosh'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const poshSafetyDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'poshSafety'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024
  });

  const renderDropzone = (dropzone, fieldName, required = false, compact = false) => {
    const { getRootProps, getInputProps, isDragActive } = dropzone;

    // Different accepted formats text
    const pdfOnlyFields = ['passport', 'stcw', 'seamanBook', 'visa', 'photo', 'coc', 'aramcoApproveLetter', 'lastAppraisals', 'additionalVisas', 'adnocApproveLetter', 'marlinsScoreCard', 'nebosh', 'poshSafety'];
    const acceptedFormats = fieldName === 'cv'
      ? 'DOC, DOCX'
      : pdfOnlyFields.includes(fieldName)
        ? 'PDF only'
        : 'PDF, JPG, PNG';

    if (compact) {
      return (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-2 text-center cursor-pointer transition-colors ${isDragActive
            ? 'border-blue-400 bg-blue-50'
            : uploadedFiles[fieldName]
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 hover:border-gray-400'
            }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-4 w-4 text-gray-400 mb-0.5" />
          {uploadedFiles[fieldName] ? (
            <div className="text-green-600">
              <FileCheck className="mx-auto h-3 w-3 mb-0.5" />
              <p className="text-[10px] font-medium truncate">{uploadedFiles[fieldName].name}</p>
            </div>
          ) : (
            <div>
              <p className="text-[10px] text-gray-600">
                {isDragActive ? 'Drop' : 'Upload'}
              </p>
            </div>
          )}
        </div>
      );
    }
    return (
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors ${isDragActive
          ? 'border-blue-400 bg-blue-50'
          : uploadedFiles[fieldName]
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 hover:border-gray-400'
          }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-6 w-6 text-gray-400 mb-1" />
        {uploadedFiles[fieldName] ? (
          <div className="text-green-600">
            <FileCheck className="mx-auto h-5 w-5 mb-1" />
            <p className="text-xs font-medium">{uploadedFiles[fieldName].name}</p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-gray-600">
              {isDragActive ? 'Drop file here' : 'Click or drag'}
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
      console.log('Form submission started');
      console.log('Form data:', data);
      console.log('Uploaded files:', Object.keys(uploadedFiles));

      const missingDocs = REQUIRED_DOCUMENTS.filter(doc => !uploadedFiles[doc]);
      if (missingDocs.length > 0) {
        console.log('Missing required documents:', missingDocs);
        toast.error(`Please upload required documents`);
        setIsSubmitting(false);
        return;
      }

      const formData = new FormData();
      Object.keys(data).forEach(key => {
        // Always include country codes even if they're default values
        if (key === 'phoneCountryCode' || key === 'nextOfKinPhoneCountryCode') {
          formData.append(key, data[key] || '+1');
        } else if (data[key] !== undefined && data[key] !== '') {
          // Validate preferredVesselType - only send if it's a valid enum value
          if (key === 'preferredVesselType') {
            const validValues = ['Tanker', 'AHTS', 'Yacht', 'Barge', 'Container', 'Bulk Carrier', 'Offshore', 'Other'];
            if (validValues.includes(data[key])) {
              formData.append(key, data[key]);
            }
            // Skip invalid values silently
          } else {
            formData.append(key, data[key]);
          }
        }
      });

      Object.keys(uploadedFiles).forEach(fieldName => {
        // Skip undefined or null field names
        if (fieldName && fieldName !== 'undefined' && uploadedFiles[fieldName]) {
          formData.append(fieldName, uploadedFiles[fieldName]);
        }
      });

      console.log('Making API call to /crew/register');
      console.log('FormData entries:', Array.from(formData.entries()).map(([key, value]) =>
        [key, value instanceof File ? `${value.name} (${value.size} bytes)` : value]
      ));

      const response = await api.post('/crew/register', formData, {
        timeout: 180000
      });

      console.log('API call successful:', response.data);
      toast.success('Registration successful! We will review your application soon.');

      // Reset form and go back to first section
      reset();
      setUploadedFiles({});
      setCurrentSection(0);

      // Scroll to top of form
      if (formContainerRef.current) {
        formContainerRef.current.scrollTop = 0;
      }
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);

      // Handle different types of errors
      let errorMessage = 'Registration failed. Please try again.';

      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        errorMessage = `Cannot connect to server. Please check if the backend server is reachable at ${BACKEND_HOST_URL}`;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const features = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Crew Network",
      description: "Access to a worldwide network of qualified maritime professionals"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Skill and Cert Matching",
      description: "Advanced algorithms to match crew skills with your specific requirements"
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Fast Development",
      description: "Rapid crew onboarding and continuous professional development"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Cost Optimization",
      description: "Minimize administrative costs and streamline crew management processes"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Compliance Focused",
      description: "Ensure all crew members meet regulatory requirements and industry standards"
    }
  ];

  const crewFeatures = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Digital Crew Passport",
      description: "Streamlined digital identity management for all crew members"
    },
    {
      icon: <Bell className="h-8 w-8" />,
      title: "Compliance Alerts",
      description: "Stay ahead with real-time notifications for regulatory compliance"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Verified Certificates",
      description: "Secure verification of all crew certifications and qualifications"
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: "Deferred Payment",
      description: "Flexible payment options to optimize your cash flow. Pay later after 200+ crew milestone or trusted status."
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Geo-Sorted Crew Pools",
      description: "Location-based crew selection for optimal deployment"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Smart Crew Development",
      description: "AI-driven career progression and skill enhancement"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-primary-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">hello@charterfleetmarine.com.au</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">Australia</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-white hover:text-primary-300 transition-colors">
                <span className="text-sm font-bold">in</span>
              </a>
              <a href="#" className="text-white hover:text-primary-300 transition-colors">
                <span className="text-sm font-bold">t</span>
              </a>
              <a href="#" className="text-white hover:text-primary-300 transition-colors">
                <span className="text-sm font-bold">f</span>
              </a>
              <a href="#" className="text-white hover:text-primary-300 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center">
              <div className="flex items-center">
                <img
                  src="/logo-main1.png"
                  alt="CFM Logo"
                  className="h-12 sm:h-16 w-auto"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setShowTrackModal(true)}
                className="bg-white text-primary-600 border-2 border-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-primary-50 transition-all duration-300 flex items-center shadow-md"
              >
                <Search className="h-4 w-4 mr-2" />
                Track Application
              </button>
              <div className="relative signup-dropdown-container">
                <button
                  onClick={() => setShowSignUpDropdown(!showSignUpDropdown)}
                  className="bg-gradient-to-r from-primary-400 to-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:from-primary-500 hover:to-primary-700 transition-all duration-300 flex items-center shadow-lg"
                >
                  Sign Up
                  <ChevronDown className={`ml-2 h-4 w-4 transition-transform duration-200 ${showSignUpDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showSignUpDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <Link
                      to="/admin/login"
                      onClick={() => setShowSignUpDropdown(false)}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <UserCheck className="h-4 w-4 mr-2" />
                        Admin Login
                      </div>
                    </Link>
                    <Link
                      to="/client/login"
                      onClick={() => setShowSignUpDropdown(false)}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Client Login
                      </div>
                    </Link>
                    <Link
                      to="/vessel/login"
                      onClick={() => setShowSignUpDropdown(false)}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <Ship className="h-4 w-4 mr-2" />
                        Vessel Login
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {showMobileMenu ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="md:hidden border-t border-gray-200 py-4 space-y-3">
              <button
                onClick={() => {
                  setShowTrackModal(true);
                  setShowMobileMenu(false);
                }}
                className="w-full bg-white text-primary-600 border-2 border-primary-600 px-4 py-2.5 rounded-lg font-medium hover:bg-primary-50 transition-all duration-300 flex items-center justify-center shadow-md"
              >
                <Search className="h-4 w-4 mr-2" />
                Track Application
              </button>
              <div className="relative signup-dropdown-container">
                <button
                  onClick={() => setShowSignUpDropdown(!showSignUpDropdown)}
                  className="w-full bg-gradient-to-r from-primary-400 to-primary-600 text-white px-4 py-2.5 rounded-lg font-medium hover:from-primary-500 hover:to-primary-700 transition-all duration-300 flex items-center justify-center shadow-lg"
                >
                  Sign Up
                  <ChevronDown className={`ml-2 h-4 w-4 transition-transform duration-200 ${showSignUpDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showSignUpDropdown && (
                  <div className="mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <Link
                      to="/admin/login"
                      onClick={() => {
                        setShowSignUpDropdown(false);
                        setShowMobileMenu(false);
                      }}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <UserCheck className="h-4 w-4 mr-2" />
                        Admin Login
                      </div>
                    </Link>
                    <Link
                      to="/client/login"
                      onClick={() => {
                        setShowSignUpDropdown(false);
                        setShowMobileMenu(false);
                      }}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Client Login
                      </div>
                    </Link>
                    <Link
                      to="/vessel/login"
                      onClick={() => {
                        setShowSignUpDropdown(false);
                        setShowMobileMenu(false);
                      }}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <div className="flex items-center">
                        <Ship className="h-4 w-4 mr-2" />
                        Vessel Login
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Navigation Tabs */}
      {/* <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            <Link
              to="/register"
              className="text-primary-600 font-medium hover:text-primary-700 transition-colors border-b-2 border-primary-600 pb-2"
            >
              Register as Crew
            </Link>
            <Link
              to="/admin/login"
              className="text-gray-700 font-medium hover:text-primary-600 transition-colors"
            >
              Admin Login
            </Link>
            <Link
              to="/client/login"
              className="text-gray-700 font-medium hover:text-primary-600 transition-colors"
            >
              Client Login
            </Link>
          </div>
        </div>
      </div> */}

      {/* Hero Section */}
      <section data-registration-form className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py- overflow-hidden" style={{
        backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><filter id="blur"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="1200" height="800" fill="%230f172a"/><rect x="0" y="0" width="1200" height="800" fill="url(%23gradient)" opacity="0.8"/><defs><linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%230f172a;stop-opacity:0.9"/><stop offset="100%" style="stop-color:%231e40af;stop-opacity:0.7"/></linearGradient></defs></svg>')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-[#e7eaee]"></div>
        <div className="relative px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
            {/* Left Side - Crew Registration Form */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-2xl overflow-hidden h-[85vh] flex flex-col">
              {/* Header Section */}
              <div className="bg-gradient-to-r from-blue-00 via-blue-00 to-indigo-00 text-white px-6 py-6 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white">
                      <img
                        src="/Crewdex.png?v=1"
                        alt="Crewdex Logo"
                        className="h-8 w-8 sm:h-10 sm:w-10 bg-white "
                      />
                    </div>
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold">Crew Registration</h1>
                      {/* <p className="text-blue-100 text-sm mt-1">Join our maritime crew database</p> */}
                    </div>
                  </div>
                  <div className="hidden md:flex items-center space-x-2 bg-white bg-opacity-20 rounded-full px-4 py-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Live</span>
                  </div>
                </div>
              </div>

              {/* Form Content - Horizontal Scrollable */}
              <div className="flex-1 overflow-hidden relative bg-gradient-to-br from-gray-50 to-blue-50">
                <div
                  ref={formContainerRef}
                  className="relative h-full overflow-hidden"
                >
                  <form onSubmit={handleSubmit(onSubmit)} className="h-full">
                    <div
                      className="flex h-full transition-transform duration-500 ease-in-out"
                      style={{ transform: `translateX(-${currentSection * 100}%)` }}
                    >
                      {/* Section 1: Personal Information */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-y-auto custom-scrollbar p-6 flex flex-col">
                        <div className="space-y-3">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4 -mt-4">
                            <User className="h-5 w-5 mr-2 text-blue-600" />
                            Personal Information
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                              <input
                                type="text"
                                {...register('fullName', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Full name"
                              />
                              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Email *</label>
                              <input
                                type="email"
                                {...register('email', {
                                  required: 'Required',
                                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
                                })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Email"
                              />
                              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Phone *</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  {...register('phoneCountryCode', { required: 'Country code is required' })}
                                  className="w-14 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="+1"
                                />
                                <input
                                  type="tel"
                                  {...register('phone', { required: 'Required' })}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="Phone number"
                                />
                              </div>
                              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                              {errors.phoneCountryCode && <p className="text-red-500 text-xs mt-1">{errors.phoneCountryCode.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Rank *</label>
                              <select
                                {...register('rank', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-gray-700"
                                defaultValue=""
                              >
                                <option value="" disabled className="text-gray-500">Select rank</option>
                                {RANKS.map(rank => <option key={rank} value={rank}>{rank}</option>)}
                              </select>
                              {errors.rank && <p className="text-red-500 text-xs mt-1">{errors.rank.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Nationality *</label>
                              <select
                                {...register('nationality', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-gray-700"
                                defaultValue=""
                              >
                                <option value="" disabled className="text-gray-500">Select nationality</option>
                                {COUNTRIES.map(country => <option key={country} value={country}>{country}</option>)}
                              </select>
                              {errors.nationality && <p className="text-red-500 text-xs mt-1">{errors.nationality.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Vessel Type</label>
                              <input
                                type="text"
                                {...register('vesselType')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Vessel Type (Optional)"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Date of Birth *</label>
                              <input
                                type="date"
                                {...register('dateOfBirth', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                              {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Availability Date *</label>
                              <input
                                type="date"
                                {...register('availabilityDate', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                              {errors.availabilityDate && <p className="text-red-500 text-xs mt-1">{errors.availabilityDate.message}</p>}
                            </div>
                          </div>

                          {/* Next Button for Personal Information */}
                          <div className="mt-6 flex justify-end flex-shrink-0">
                            <button
                              type="button"
                              onClick={scrollToNextSection}
                              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center"
                            >
                              Next
                              <ArrowRight className="ml-2 h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Next of Kin Details */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-y-auto custom-scrollbar p-6 flex flex-col">
                        <div className="space-y-3 flex-1">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <Users className="h-5 w-5 mr-2 text-blue-600" />
                              Next of Kin Details
                            </div>
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                              <input
                                type="text"
                                {...register('nextOfKinFullName', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Full name"
                              />
                              {errors.nextOfKinFullName && <p className="text-red-500 text-xs mt-1">{errors.nextOfKinFullName.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Relationship to Crew Member *</label>
                              <input
                                type="text"
                                {...register('nextOfKinRelationship', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="e.g., Spouse, Parent, Sibling"
                              />
                              {errors.nextOfKinRelationship && <p className="text-red-500 text-xs mt-1">{errors.nextOfKinRelationship.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  {...register('nextOfKinPhoneCountryCode', { required: 'Country code is required' })}
                                  className="w-14 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="+1"
                                />
                                <input
                                  type="tel"
                                  {...register('nextOfKinPhone', { required: 'Required' })}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="Phone number"
                                />
                              </div>
                              {errors.nextOfKinPhone && <p className="text-red-500 text-xs mt-1">{errors.nextOfKinPhone.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Email Address (Optional)</label>
                              <input
                                type="email"
                                {...register('nextOfKinEmail')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Email address"
                              />
                              {errors.nextOfKinEmail && <p className="text-red-500 text-xs mt-1">{errors.nextOfKinEmail.message}</p>}
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Address *</label>
                              <input
                                type="text"
                                {...register('nextOfKinAddress', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Street address"
                              />
                              {errors.nextOfKinAddress && <p className="text-red-500 text-xs mt-1">{errors.nextOfKinAddress.message}</p>}
                            </div>

                          </div>

                          {/* Uniform Details Section */}
                          <div className="mt-6 pt-6 border-t-2 border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4 mb-4">
                              <div className="flex items-center">
                                <Shirt className="h-5 w-5 mr-2 text-blue-600" />
                                Uniform Details
                              </div>
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Coverall/Boiler suit - size *</label>
                                <select
                                  {...register('coverallSize', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-gray-700"
                                  defaultValue=""
                                >
                                  <option value="" disabled className="text-gray-500">Select size</option>
                                  {COVERALL_SIZES.map(size => <option key={size} value={size}>{size}</option>)}
                                </select>
                                {errors.coverallSize && <p className="text-red-500 text-xs mt-1">{errors.coverallSize.message}</p>}
                              </div>

                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Shoe size *</label>
                                <select
                                  {...register('shoeSize', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-gray-700"
                                  defaultValue=""
                                >
                                  <option value="" disabled className="text-gray-500">Select size</option>
                                  {SHOE_SIZES.map(size => <option key={size} value={size}>{size}</option>)}
                                </select>
                                {errors.shoeSize && <p className="text-red-500 text-xs mt-1">{errors.shoeSize.message}</p>}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Navigation Buttons for Next of Kin */}
                        <div className="mt-6 flex justify-between pb-4 flex-shrink-0">
                          <button
                            type="button"
                            onClick={scrollToPreviousSection}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                            Previous
                          </button>
                          <button
                            type="button"
                            onClick={scrollToNextSection}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            Next
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Section 2: Professional Information - Part 2 (Additional Info) */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-hidden p-6 flex flex-col">
                        <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar min-h-0">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <img
                                src="/Crewdex.png?v=1"
                                alt="CFM Logo"
                                className="h-10"
                              />
                              Professional Information - Part 2
                            </div>
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Sea Time Summary / Work Experience</label>
                              <textarea
                                {...register('seaTimeSummary')}
                                rows={5}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Describe your sea time experience and work experience"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Additional Notes</label>
                              <textarea
                                {...register('additionalNotes')}
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Passport details and additional information"
                              />
                            </div>
                          </div>
                        </div>
                        {/* Navigation Buttons for Professional Information Part 2 */}
                        <div className="mt-6 flex justify-between pb-4 flex-shrink-0">
                          <button
                            type="button"
                            onClick={scrollToPreviousSection}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                            Previous
                          </button>
                          <button
                            type="button"
                            onClick={scrollToNextSection}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            Next
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Section 3: Certification Details */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-y-auto custom-scrollbar p-6 flex flex-col">
                        <div className="space-y-3 flex-1">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <Award className="h-5 w-5 mr-2 text-blue-600" />
                              Certification Details
                            </div>
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {/* Passport - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Passport Issue Date</label>
                              <input
                                type="date"
                                {...register('passportIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Passport Expiry Date</label>
                              <input
                                type="date"
                                {...register('passportExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            {/* CDC - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">CDC Issue Date</label>
                              <input
                                type="date"
                                {...register('cdcIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">CDC Expiry Date</label>
                              <input
                                type="date"
                                {...register('cdcExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* COC - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">COC Issue Date</label>
                              <input
                                type="date"
                                {...register('cocIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">COC Expiry Date</label>
                              <input
                                type="date"
                                {...register('cocExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* HUET - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">HUET Issue Date</label>
                              <input
                                type="date"
                                {...register('huetIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">HUET Expiry Date</label>
                              <input
                                type="date"
                                {...register('huetExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* H2S - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">H2S Issue Date</label>
                              <input
                                type="date"
                                {...register('h2sIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">H2S Expiry Date</label>
                              <input
                                type="date"
                                {...register('h2sExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* STCW - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">STCW Issue Date</label>
                              <input
                                type="date"
                                {...register('stcwIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">STCW Expiry Date</label>
                              <input
                                type="date"
                                {...register('stcwExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* Medical Certificate - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Medical Certificate Issue Date</label>
                              <input
                                type="date"
                                {...register('medicalCertificateIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Medical Certificate Expiry Date</label>
                              <input
                                type="date"
                                {...register('medicalCertificateExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>

                            {/* GMDSS - Optional */}
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">GMDSS Issue Date</label>
                              <input
                                type="date"
                                {...register('gmdssIssueDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">GMDSS Expiry Date</label>
                              <input
                                type="date"
                                {...register('gmdssExpiryDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                              />
                            </div>


                          </div>
                        </div>

                        {/* Navigation Buttons for Certification Details */}
                        <div className="mt-6 flex justify-between pb-4 flex-shrink-0">
                          <button
                            type="button"
                            onClick={scrollToPreviousSection}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                            Previous
                          </button>
                          <button
                            type="button"
                            onClick={scrollToNextSection}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            Next
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Section 4: Documents - Part 1 (Required Documents) */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-y-auto custom-scrollbar p-6 flex flex-col">
                        <div className="space-y-3 flex-1">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <FileText className="h-5 w-5 mr-2 text-blue-600" />
                              Documents - Part 1 (Required)
                            </div>
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">CV *</label>
                              {renderDropzone(cvDropzone, 'cv', true)}
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Passport *</label>
                              {renderDropzone(passportDropzone, 'passport', true)}
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">STCW</label>
                              {renderDropzone(stcwDropzone, 'stcw', false)}
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Seaman Book</label>
                              {renderDropzone(seamanBookDropzone, 'seamanBook', false)}
                            </div>
                          </div>
                        </div>

                        {/* Navigation Buttons for Documents Part 1 */}
                        <div className="mt-6 flex justify-between pb-4 flex-shrink-0">
                          <button
                            type="button"
                            onClick={scrollToPreviousSection}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                            Previous
                          </button>
                          <button
                            type="button"
                            onClick={scrollToNextSection}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            Next
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </button>
                        </div>
                      </div>

                      {/* Section 5: Documents - Part 2 (All Optional Documents - Compact) */}
                      <div className="min-w-full w-full flex-shrink-0 h-full overflow-y-auto custom-scrollbar p-6 flex flex-col">
                        <div className="space-y-3 flex-1">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <FileText className="h-5 w-5 mr-2 text-blue-600" />
                              Additional Documents (Optional)
                            </div>
                          </h2>

                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                            <div>
                              {renderDropzone(visaDropzone, 'visa', false, true)}
                            </div>
                            <div>
                              {renderDropzone(aramcoApproveLetterDropzone, 'aramcoApproveLetter', false, true)}
                            </div>
                            <div>
                              {renderDropzone(lastAppraisalsDropzone, 'lastAppraisals', false, true)}
                            </div>
                            <div>
                              {renderDropzone(additionalVisasDropzone, 'additionalVisas', false, true)}
                            </div>
                            <div>
                              {renderDropzone(adnocApproveLetterDropzone, 'adnocApproveLetter', false, true)}
                            </div>
                            <div>
                              {renderDropzone(marlinsScoreCardDropzone, 'marlinsScoreCard', false, true)}
                            </div>
                            <div>
                              {renderDropzone(neboshDropzone, 'nebosh', false, true)}
                            </div>
                            <div>
                              {renderDropzone(poshSafetyDropzone, 'poshSafety', false, true)}
                            </div>
                            <div>
                              {renderDropzone(cocDropzone, 'coc', false, true)}
                            </div>
                            <div>
                              {renderDropzone(photoDropzone, 'photo', false, true)}
                            </div>
                          </div>
                        </div>

                        {/* Navigation Buttons for Documents Part 2 */}
                        <div className="mt-6 flex justify-between pb-4 flex-shrink-0">
                          <button
                            type="button"
                            onClick={scrollToPreviousSection}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                          >
                            <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                            Previous
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                          >
                            {isSubmitting ? 'Submitting...' : 'Submit Registration'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Right Side - Logo Badge - Full Height */}
            <div className="lg:col-span-1 flex items-end justify-center lg:justify-end h-[85vh]">
              <div className="relative w-full lg:w-auto h-full">
                <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-10 lg:p-12 rounded-2xl border-2 border-blue-300 shadow-2xl h-full flex flex-col items-center justify-center backdrop-blur-sm" style={{
                  background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #4f46e5 100%)',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 0 100px rgba(59, 130, 246, 0.1)'
                }}>
                  <div className="mb-8">
                    <img
                      src="/logo.png"
                      alt="CFM Logo"
                      className="h-60 w-auto mx-auto drop-shadow-2xl"
                    />
                  </div>
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold text-white mb-2">CaaS</h3>
                    <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider">CERTIFIED CREW PARTNER</p>
                    <div className="h-px w-32 bg-blue-300 mx-auto my-4"></div>
                    <p className="text-white text-base font-medium max-w-xs leading-relaxed">
                      Trusted by maritime industry leaders worldwide
                    </p>
                    <div className="flex items-center justify-center space-x-2 mt-6">
                      <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
                      <span className="text-blue-100 text-xs">24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Powerful Features */}
      {false && (
        <section className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
          {/* Animated Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-indigo-50/20 animate-gradient-shift"></div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float-orb-1"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-float-orb-2"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-400/15 rounded-full blur-3xl animate-float-orb-3"></div>

          {/* Animated Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-primary-400/30 rounded-full animate-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 5}s`
                }}
              ></div>
            ))}
          </div>

          {/* Wave Effect */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-50/40 to-transparent">
            <svg className="absolute bottom-0 w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z" fill="url(#wave-gradient-1)" className="animate-wave"></path>
              <defs>
                <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                  <stop offset="50%" stopColor="rgba(99, 102, 241, 0.15)" />
                  <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:50px_50px] animate-grid-move"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <div
              className="section-header text-center mb-12 md:mb-16 lg:mb-20 pt-8 md:pt-12"
              style={{
                opacity: visibleCards.has('header-1') ? 1 : 0,
                transform: visibleCards.has('header-1') ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              id="header-1"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-5 leading-tight bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent animate-text-shimmer">
                Powerful Features
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                Everything you need to manage your maritime crew efficiently
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {features.map((feature, index) => {
                const cardId = `feature-card-${index}`;
                const isVisible = visibleCards.has(cardId);
                return (
                  <div
                    key={index}
                    className={`feature-card group bg-white p-6 md:p-8 lg:p-10 mb-4 md:mb-6 rounded-xl shadow-lg border-2 border-gray-200 hover:border-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 relative overflow-hidden ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'
                      }`}
                    id={cardId}
                    style={{
                      transitionDelay: `${index * 0.1}s`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {/* Glow Effect on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400/0 via-primary-300/0 to-primary-500/0 group-hover:from-primary-400/10 group-hover:via-primary-300/5 group-hover:to-primary-500/10 transition-all duration-500 rounded-xl"></div>

                    {/* Number and Icon Container */}
                    <div className="flex items-center mb-6 md:mb-8 relative z-10">
                      <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 min-w-[3rem] min-h-[3rem] rounded-full flex items-center justify-center text-base md:text-lg lg:text-xl font-bold mr-4 md:mr-5 shadow-xl flex-shrink-0 ring-2 ring-primary-200 group-hover:ring-4 group-hover:ring-primary-300 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 animate-pulse-slow">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <div className="text-primary-600 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:text-primary-700">
                        {feature.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 md:mb-5 leading-tight relative z-10 group-hover:text-primary-700 transition-colors duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base lg:text-lg text-gray-600 leading-relaxed relative z-10 group-hover:text-gray-700 transition-colors duration-300">
                      {feature.description}
                    </p>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Crew Management Features Section */}
      {false && (
        <section className="py-16 md:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] animate-pattern-move"></div>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-10 right-20 w-80 h-80 bg-gray-400/15 rounded-full blur-3xl animate-float-orb-4"></div>
          <div className="absolute bottom-10 left-20 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl animate-float-orb-5"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-indigo-300/12 rounded-full blur-3xl animate-float-orb-6"></div>

          {/* Animated Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 bg-gray-500/20 rounded-full animate-particle-2"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 6}s`,
                  animationDuration: `${6 + Math.random() * 4}s`
                }}
              ></div>
            ))}
          </div>

          {/* Wave Effect Top */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-100/30 to-transparent">
            <svg className="absolute top-0 w-full h-20 rotate-180" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z" fill="url(#wave-gradient-2)" className="animate-wave-2"></path>
              <defs>
                <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(107, 114, 128, 0.08)" />
                  <stop offset="50%" stopColor="rgba(59, 130, 246, 0.1)" />
                  <stop offset="100%" stopColor="rgba(107, 114, 128, 0.08)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Wave Effect Bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-100/30 to-transparent">
            <svg className="absolute bottom-0 w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,60 Q300,100 600,60 T1200,60 L1200,120 L0,120 Z" fill="url(#wave-gradient-3)" className="animate-wave-3"></path>
              <defs>
                <linearGradient id="wave-gradient-3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(107, 114, 128, 0.08)" />
                  <stop offset="50%" stopColor="rgba(99, 102, 241, 0.1)" />
                  <stop offset="100%" stopColor="rgba(107, 114, 128, 0.08)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Radial Gradient Overlay */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)'
          }}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              className="section-header text-center mb-12 md:mb-16 lg:mb-20 pt-8 md:pt-12"
              style={{
                opacity: visibleCards.has('header-2') ? 1 : 0,
                transform: visibleCards.has('header-2') ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              id="header-2"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 md:mb-5 leading-tight bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent animate-text-shimmer">
                Crew Management
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                Our innovative solutions transform how you manage your maritime crew
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {crewFeatures.map((feature, index) => {
                const cardId = `crew-card-${index}`;
                const isVisible = visibleCards.has(cardId);
                return (
                  <div
                    key={index}
                    className={`crew-card group bg-white p-6 md:p-8 lg:p-10 mb-4 md:mb-6 rounded-xl shadow-lg border-2 border-gray-200 hover:border-primary-400 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 relative overflow-hidden ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'
                      }`}
                    id={cardId}
                    style={{
                      transitionDelay: `${index * 0.1}s`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {/* Glow Effect on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400/0 via-primary-300/0 to-primary-500/0 group-hover:from-primary-400/10 group-hover:via-primary-300/5 group-hover:to-primary-500/10 transition-all duration-500 rounded-xl"></div>

                    {/* Icon with Animation */}
                    <div className="text-primary-600 mb-6 md:mb-8 flex justify-end relative z-10 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:text-primary-700">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary-200 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                        {feature.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 md:mb-5 leading-tight relative z-10 group-hover:text-primary-700 transition-colors duration-300">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-4 md:mb-5 leading-relaxed relative z-10 group-hover:text-gray-700 transition-colors duration-300">
                      {feature.description}
                    </p>

                    {/* Learn More Link with Animation */}
                    <Link
                      to="/"
                      className="text-primary-600 font-semibold hover:text-primary-700 transition-all duration-300 inline-flex items-center group/link relative z-10"
                    >
                      <span className="relative">
                        Learn More
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover/link:w-full transition-all duration-300"></span>
                      </span>
                      <ArrowRight className="inline h-4 w-4 ml-1 group-hover/link:translate-x-2 transition-transform duration-300" />
                    </Link>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                    {/* Floating Particles Effect */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-primary-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-float transition-opacity duration-500"></div>
                    <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-primary-300 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-float-delayed transition-opacity duration-500"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white py-20 md:py-28 overflow-hidden">
        {/* Base Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700"></div>

        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-indigo-900/50 to-purple-900/50 animate-gradient-shift-cta"></div>

        {/* Floating Glowing Orbs - More Visible */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/40 rounded-full blur-3xl animate-float-orb-cta-1"></div>
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-400/40 rounded-full blur-3xl animate-float-orb-cta-2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-400/30 rounded-full blur-3xl animate-float-orb-cta-3"></div>
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-cyan-400/35 rounded-full blur-3xl animate-float-orb-cta-4"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl animate-float-orb-cta-5"></div>

        {/* Animated Particles - More Visible */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2.5 h-2.5 bg-white/40 rounded-full animate-particle-cta shadow-lg shadow-white/50"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${8 + Math.random() * 6}s`
              }}
            ></div>
          ))}
        </div>

        {/* Wave Effects - More Visible */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-white/10 to-transparent">
          <svg className="absolute top-0 w-full h-32 rotate-180" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z" fill="url(#wave-gradient-cta-1)" className="animate-wave-cta-1"></path>
            <defs>
              <linearGradient id="wave-gradient-cta-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.2)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.3)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.2)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white/10 to-transparent">
          <svg className="absolute bottom-0 w-full h-32" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 Q300,100 600,60 T1200,60 L1200,120 L0,120 Z" fill="url(#wave-gradient-cta-2)" className="animate-wave-cta-2"></path>
            <defs>
              <linearGradient id="wave-gradient-cta-2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.2)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.3)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.2)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Grid Pattern Overlay - More Visible */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px] animate-grid-move-cta"></div>
        </div>

        {/* Radial Light Beams - More Visible */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.12) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 60%)'
        }}></div>

        {/* Subtle Dark Overlay - Reduced */}
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            {/* Animated Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse-icon"></div>
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 text-white w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-2xl relative z-10 animate-bounce-slow group/icon hover:scale-110 transition-transform duration-300">
                  <UserCheck className="h-10 w-10 md:h-12 md:w-12 group-hover/icon:rotate-12 transition-transform duration-300" />
                </div>
                {/* Rotating Ring */}
                <div className="absolute inset-0 border-4 border-white/20 rounded-full animate-spin-slow"></div>
              </div>
            </div>

            {/* Animated Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent bg-[length:200%_auto] animate-text-shimmer-cta">
              Ready to Transform Your Crew Management?
            </h2>

            {/* Animated Description */}
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto animate-fade-in-up-delayed leading-relaxed">
              Join the maritime industry leaders who trust Charter Fleet Marine for their crew management needs
            </p>

            {/* Animated Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in-up-delayed-2">
              <Link
                to="/register"
                className="group/btn bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
                <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </Link>
              <Link
                to="/client/login"
                className="group/btn2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 inline-flex items-center justify-center text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 relative overflow-hidden backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center">
                  Schedule Demo
                  <span className="ml-2">🗓️</span>
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn2:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 -translate-x-full group-hover/btn2:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </Link>
            </div>

            {/* Animated Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center text-primary-100 animate-fade-in-up-delayed-3">
              <div className="flex items-center justify-center group/info hover:text-white transition-colors duration-300">
                <FileText className="h-5 w-5 mr-2 group-hover/info:scale-110 transition-transform duration-300" />
                <span>hello@charterfleetmarine.com.au</span>
              </div>
              <div className="flex items-center justify-center group/info2 hover:text-white transition-colors duration-300">
                <UserCheck className="h-5 w-5 mr-2 group-hover/info2:scale-110 transition-transform duration-300" />
                <span>24/7 Support Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>

              <div className="inline-block bg-white p-2 rounded-lg">
                <img
                  src="/logo-main1.png"
                  alt="CFM Logo"
                  className="h-16 w-auto"
                />
              </div>
              <p className="text-primary-200 mb-6">
                Global Crew. Trusted Systems. Flexible Terms.
              </p>
              <div className="flex space-x-4">
                <div className="bg-white bg-opacity-20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">in</span>
                </div>
                <div className="bg-white bg-opacity-20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">t</span>
                </div>
                <div className="bg-white bg-opacity-20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="bg-white bg-opacity-20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">ig</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 border-b-2 border-primary-600 pb-2 inline-block">Contact Us</h3>
              <ul className="space-y-4 text-primary-200">
                <li className="flex items-center">
                  <FileText className="h-5 w-5 mr-3" />
                  <span>hello@charterfleetmarine.com.au</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>12 Maranoa St, Paramatta Park, Cairns, Australia, 4870.</span>
                </li>
                <li className="flex items-center">
                  <UserCheck className="h-5 w-5 mr-3" />
                  <span>24/7 Support Available</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 border-b-2 border-primary-600 pb-2 inline-block">Quick Links</h3>
              <div className="grid grid-cols-2 gap-2 text-primary-200">
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Home
                </Link>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Features
                </Link>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  CaaS
                </Link>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Contact
                </Link>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Privacy Policy
                </Link>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-800 mt-12 pt-8 text-center text-primary-300">
            <p>&copy; 2025 Charter Fleet Marine. All Rights Reserved. Design and Developed with ♥ by Charter Fleet Marine.!</p>
          </div>
        </div>
      </footer>

      {/* Custom Scrollbar Styles & VFX Animations */}
      <style>{`
        .custom-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        select {
          background-color: white !important;
        }
        select option {
          background-color: white !important;
          color: #1f2937 !important;
        }
        select option:hover {
          background-color: #3b82f6 !important;
          color: white !important;
        }
        select option:disabled {
          color: #6b7280 !important;
          background-color: white !important;
        }
        select:invalid {
          color: #6b7280 !important;
        }
        select:valid {
          color: #1f2937 !important;
        }
        input[type="date"] {
          background-color: white !important;
          color: #1f2937 !important;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
          opacity: 1;
        }
        input[type="date"]:invalid::-webkit-datetime-edit {
          color: #6b7280;
        }
        input[type="date"]:valid::-webkit-datetime-edit {
          color: #1f2937;
        }

        /* VFX Animations */
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes text-shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(37, 99, 235, 0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-10px) translateX(5px);
            opacity: 1;
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-8px) translateX(-5px);
            opacity: 1;
          }
        }

        @keyframes pattern-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(24px, 24px);
          }
        }

        @keyframes float-orb-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
            opacity: 0.4;
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
            opacity: 0.35;
          }
        }

        @keyframes float-orb-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.25;
          }
          50% {
            transform: translate(-40px, 40px) scale(1.15);
            opacity: 0.35;
          }
        }

        @keyframes float-orb-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(50px, -50px) scale(1.2);
            opacity: 0.3;
          }
        }

        @keyframes float-orb-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(-30px, 30px) scale(1.1);
            opacity: 0.3;
          }
        }

        @keyframes float-orb-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(40px, -40px) scale(1.15);
            opacity: 0.3;
          }
        }

        @keyframes float-orb-6 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.15;
          }
          50% {
            transform: translate(25px, 25px) scale(1.05);
            opacity: 0.25;
          }
        }

        @keyframes particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
          }
        }

        @keyframes particle-2 {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(100vh) translateX(-15px);
            opacity: 0;
          }
        }

        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50px);
          }
        }

        @keyframes wave-2 {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(30px);
          }
        }

        @keyframes wave-3 {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-40px);
          }
        }

        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        .animate-text-shimmer {
          background-size: 200% auto;
          animation: text-shimmer 3s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite 0.5s;
        }

        .animate-pattern-move {
          animation: pattern-move 20s linear infinite;
        }

        .animate-float-orb-1 {
          animation: float-orb-1 15s ease-in-out infinite;
        }

        .animate-float-orb-2 {
          animation: float-orb-2 18s ease-in-out infinite;
        }

        .animate-float-orb-3 {
          animation: float-orb-3 20s ease-in-out infinite;
        }

        .animate-float-orb-4 {
          animation: float-orb-4 16s ease-in-out infinite;
        }

        .animate-float-orb-5 {
          animation: float-orb-5 19s ease-in-out infinite;
        }

        .animate-float-orb-6 {
          animation: float-orb-6 17s ease-in-out infinite;
        }

        .animate-particle {
          animation: particle linear infinite;
        }

        .animate-particle-2 {
          animation: particle-2 linear infinite;
        }

        .animate-wave {
          animation: wave 10s linear infinite;
        }

        .animate-wave-2 {
          animation: wave-2 12s linear infinite;
        }

        .animate-wave-3 {
          animation: wave-3 14s linear infinite;
        }

        .animate-grid-move {
          animation: grid-move 30s linear infinite;
        }

        /* CTA Section Animations */
        @keyframes gradient-shift-cta {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float-orb-cta-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translate(50px, -50px) scale(1.2);
            opacity: 0.5;
          }
        }

        @keyframes float-orb-cta-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translate(-60px, 60px) scale(1.25);
            opacity: 0.5;
          }
        }

        @keyframes float-orb-cta-3 {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(-45%, -55%) scale(1.3);
            opacity: 0.4;
          }
        }

        @keyframes float-orb-cta-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.35;
          }
          50% {
            transform: translate(40px, -40px) scale(1.15);
            opacity: 0.45;
          }
        }

        @keyframes float-orb-cta-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(-35px, 35px) scale(1.2);
            opacity: 0.4;
          }
        }

        @keyframes particle-cta {
          0% {
            transform: translateY(0) translateX(0) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
            transform: scale(1);
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-100vh) translateX(30px) scale(0);
            opacity: 0;
          }
        }

        @keyframes wave-cta-1 {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-60px);
          }
        }

        @keyframes wave-cta-2 {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(50px);
          }
        }

        @keyframes grid-move-cta {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }

        @keyframes pulse-icon {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.1);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes text-shimmer-cta {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        .animate-gradient-shift-cta {
          background-size: 200% 200%;
          animation: gradient-shift-cta 10s ease infinite;
        }

        .animate-float-orb-cta-1 {
          animation: float-orb-cta-1 20s ease-in-out infinite;
        }

        .animate-float-orb-cta-2 {
          animation: float-orb-cta-2 25s ease-in-out infinite;
        }

        .animate-float-orb-cta-3 {
          animation: float-orb-cta-3 22s ease-in-out infinite;
        }

        .animate-float-orb-cta-4 {
          animation: float-orb-cta-4 18s ease-in-out infinite;
        }

        .animate-float-orb-cta-5 {
          animation: float-orb-cta-5 16s ease-in-out infinite;
        }

        .animate-particle-cta {
          animation: particle-cta linear infinite;
        }

        .animate-wave-cta-1 {
          animation: wave-cta-1 15s linear infinite;
        }

        .animate-wave-cta-2 {
          animation: wave-cta-2 18s linear infinite;
        }

        .animate-grid-move-cta {
          animation: grid-move-cta 40s linear infinite;
        }

        .animate-pulse-icon {
          animation: pulse-icon 3s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }

        .animate-fade-in-up-delayed {
          animation: fade-in-up 1s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-fade-in-up-delayed-2 {
          animation: fade-in-up 1s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-fade-in-up-delayed-3 {
          animation: fade-in-up 1s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-text-shimmer-cta {
          animation: text-shimmer-cta 4s linear infinite;
        }

        /* Advanced Hover Effects */
        .feature-card:hover,
        .crew-card:hover {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 
                      0 0 30px rgba(37, 99, 235, 0.3);
        }

        /* Smooth Transitions */
        .feature-card,
        .crew-card {
          will-change: transform, opacity;
          backface-visibility: hidden;
          perspective: 1000px;
        }

        /* Glow Effect */
        .feature-card::before,
        .crew-card::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6, #3b82f6);
          border-radius: inherit;
          opacity: 0;
          z-index: -1;
          filter: blur(10px);
          transition: opacity 0.5s;
        }

        .feature-card:hover::before,
        .crew-card:hover::before {
          opacity: 0.5;
        }
      `}</style>

      {/* Track Application Modal */}
      <Modal
        isOpen={showTrackModal}
        onClose={handleCloseTrackModal}
        title="Track Application Status"
        size="lg"
      >
        <div className="space-y-6">
          {/* Search Form */}
          <div>
            <label htmlFor="trackCrewId" className="block text-sm font-medium text-gray-700 mb-2">
              Crew ID
            </label>
            <div className="flex gap-2">
              <input
                id="trackCrewId"
                type="text"
                value={trackCrewId}
                onChange={(e) => setTrackCrewId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTrackApplication()}
                placeholder="Enter your Crew ID"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <button
                onClick={handleTrackApplication}
                disabled={trackLoading}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {trackLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    <span>Track</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {trackError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-500" />
                <p className="text-red-700">{trackError}</p>
              </div>
            </div>
          )}

          {/* Application Details */}
          {trackCrewData && (
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              {/* Status Header */}
              <div
                className="px-6 py-6 text-center"
                style={{ backgroundColor: `${trackCrewData.statusColor}15` }}
              >
                <div className="flex justify-center mb-4">
                  {getStatusIcon(trackCrewData.status)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {trackCrewData.statusLabel}
                </h3>
                <p className="text-gray-600 text-sm">{trackCrewData.statusDescription}</p>
              </div>

              {/* Application Information */}
              {/* Progress Timeline */}
              {trackCrewData.requestStatuses && trackCrewData.requestStatuses.length > 0 && (
                <div className="px-6 py-4 border-t border-gray-200 bg-white">
                  {getTrackingTimeline(trackCrewData.requestStatuses)}
                </div>
              )}

              {/* Interview & Booking Status */}
              {/* {(trackCrewData.hasInterview || trackCrewData.hasBooking) && (
                <div className="px-6 py-4 border-t border-gray-200 bg-white">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Current Status</h4>
                  
                  {trackCrewData.hasInterview && (
                    <div className="mb-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-purple-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-purple-900 mb-1">Interview Scheduled</p>
                          {trackCrewData.interviewDate && (
                            <p className="text-sm text-purple-700 mb-2">
                              Date: {formatDate(trackCrewData.interviewDate)}
                            </p>
                          )}
                          {trackCrewData.meetingLink && (
                            <div className="mt-2">
                              <p className="text-sm text-purple-700 mb-1">
                                Platform: {trackCrewData.meetingPlatform || 'Online Meeting'}
                              </p>
                              <a 
                                href={trackCrewData.meetingLink} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm text-purple-600 hover:text-purple-800 underline"
                              >
                                Join Meeting Link →
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {trackCrewData.hasBooking && (
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start gap-3">
                        <UserCheck className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-green-900 mb-1">Booking Status</p>
                          {trackCrewData.hiredAt && (
                            <p className="text-sm text-green-700 mb-1">
                              Hired on: {formatDate(trackCrewData.hiredAt)}
                            </p>
                          )}
                          {trackCrewData.contractUploaded && (
                            <p className="text-sm text-green-700 mb-1">
                              ✓ Contract has been uploaded
                            </p>
                          )}
                          {trackCrewData.onboardedAt && (
                            <p className="text-sm text-green-700 font-medium">
                              ✓ Onboarded on: {formatDate(trackCrewData.onboardedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )} */}

              <div className="px-6 py-4 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="text-base font-medium text-gray-900">{trackCrewData.fullName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Briefcase className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Rank</p>
                      <p className="text-base font-medium text-gray-900">{trackCrewData.rank}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <MapPin className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Nationality</p>
                      <p className="text-base font-medium text-gray-900">{trackCrewData.nationality}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Calendar className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Availability Date</p>
                      <p className="text-base font-medium text-gray-900">
                        {formatDate(trackCrewData.availabilityDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Calendar className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Application Submitted</p>
                      <p className="text-base font-medium text-gray-900">
                        {formatDate(trackCrewData.submittedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Search className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Crew ID</p>
                      <p className="text-base font-medium text-gray-900 font-mono">{trackCrewData.crewId}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Note */}
              <div className="px-6 py-4 bg-white border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  If you have any questions about your application, please contact us at{' '}
                  <a href="mailto:hello@charterfleetmarine.com.au" className="text-primary-600 hover:underline">
                    crewing@charterfleetmarine.com.au
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default HomePage;
