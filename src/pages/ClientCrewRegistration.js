import React, { useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Users, FileText, ArrowRight, Award, Upload, User, FileCheck, Shirt, ArrowLeft, CheckCircle, Plus, Edit, Trash2, FileSpreadsheet, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { validateExcelFile, safeReadExcel, safeSheetToJson, safeWriteExcel } from '../utils/excelSecurity';
import { api, BACKEND_HOST_URL } from '../utils/api';
import ClientSidebar from '../components/ClientSidebar';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { Card } from '../components/common';
import Modal from '../components/common/Modal';
import '../components/PageLayout.css';

const RANKS = [
  'Master (Captain)',
  'Chief Engineer',
  'Chief Officer',
  'Second Engineer',
  'Second Officer',
  'Third Engineer',
  'Third Officer',
  'Bosun',
  'AB (Able Seaman)',
  'Oiler',
  'Fitter',
  'Welder',
  'Deck Cadet'
];

const VESSEL_TYPES = ['AHT', 'AHTS', 'PSV', 'FSV', 'OSV', 'MSV', 'MPSV', 'CSV', 'DSV', 'ROVSV', 'ERRV', 'SOV', 'SPMV', 'IMR', 'CLV', 'CWV', 'CB', 'UV', 'TUG']

const TANKERS_ENERGY_VESSELS = ['VLCC', 'ULCC', 'Aframax', 'Suezmax', 'Panamax', 'LR1', 'LR2', 'MR', 'SR', 'LNGC', 'LPGC', 'FSO', 'FPSO', 'FLNG', 'FPU', 'FSRU', 'COT', 'CT', 'OBO'];
const CARGO_CONTAINER_BULK_VESSELS = ['BC', 'OBC', 'GBC', 'GCV', 'MPP', 'CON', 'RORO', 'ROPAX', 'LOLO', 'HC', 'HLCV', 'PC', 'LASH', 'FEEDER', 'PCC', 'PCTC', 'REEFER'];
const SPECIAL_PURPOSE_RESEARCH_VESSELS = ['RV', 'SV', 'SSV', 'DSRV', 'ASV', 'USV', 'DPV', 'PLSV', 'SRV', 'HYV', 'POLV', 'T-ATF', 'T-ARS'];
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

const COVERALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

const SHOE_SIZES = [
  '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13',
  '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48'
];

const REQUIRED_DOCUMENTS = ['cv', 'passport'];

// Sea Service Record Form Component
const SeaServiceRecordForm = ({ record, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    imoNumber: record?.imoNumber || '',
    vesselName: record?.vesselName || '',
    rank: record?.rank || '',
    vesselType: record?.vesselType || '',
    flag: record?.flag || '',
    company: record?.company || '',
    fromDate: record?.fromDate || '',
    toDate: record?.toDate || '',
    totalDays: record?.totalDays || '',
    tradingArea: record?.tradingArea || '',
    reasonSignOff: record?.reasonSignOff || '',
    grt: record?.grt || '',
    dwt: record?.dwt || '',
    engineType: record?.engineType || '',
    enginePower: record?.enginePower || '',
    dpClass: record?.dpClass || '',
    status: record?.status || ''
  });

  // Track if totalDays was manually edited by user
  const [isTotalDaysManuallyEdited, setIsTotalDaysManuallyEdited] = useState(false);

  // Auto-calculate total days when fromDate or toDate changes
  useEffect(() => {
    // Reset manual edit flag when dates change (allows auto-calculation for new dates)
    if (formData.fromDate || formData.toDate) {
      setIsTotalDaysManuallyEdited(false);
    }

    // Auto-calculate if both dates are filled
    if (formData.fromDate && formData.toDate) {
      const fromDate = new Date(formData.fromDate);
      const toDate = new Date(formData.toDate);

      // Check if dates are valid
      if (!isNaN(fromDate.getTime()) && !isNaN(toDate.getTime())) {
        // Ensure toDate is after fromDate
        if (toDate >= fromDate) {
          // Calculate difference in milliseconds
          const diffTime = toDate - fromDate;
          // Convert to days (add 1 to include both start and end dates)
          // Example: Jan 1 to Jan 1 = 1 day, Jan 1 to Jan 2 = 2 days
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

          setFormData(prev => ({ ...prev, totalDays: String(diffDays) }));
        } else {
          // If toDate is before fromDate, clear totalDays
          setFormData(prev => ({ ...prev, totalDays: '' }));
        }
      }
    } else if (!formData.fromDate || !formData.toDate) {
      // Clear totalDays if either date is cleared
      setFormData(prev => ({ ...prev, totalDays: '' }));
    }
  }, [formData.fromDate, formData.toDate]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.vesselName && !formData.rank) {
      toast.error('Please provide at least Vessel Name or Rank');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">IMO Number</label>
          <input
            type="text"
            value={formData.imoNumber}
            onChange={(e) => handleChange('imoNumber', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter IMO number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Name</label>
          <input
            type="text"
            value={formData.vesselName}
            onChange={(e) => handleChange('vesselName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter vessel name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rank</label>
          <input
            type="text"
            value={formData.rank}
            onChange={(e) => handleChange('rank', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter rank"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Type</label>
          <input
            type="text"
            value={formData.vesselType}
            onChange={(e) => handleChange('vesselType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter vessel type"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Flag</label>
          <input
            type="text"
            value={formData.flag}
            onChange={(e) => handleChange('flag', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter flag state"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company / Operator</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter company name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Joined</label>
          <input
            type="date"
            value={formData.fromDate}
            onChange={(e) => handleChange('fromDate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Signed Off</label>
          <input
            type="date"
            value={formData.toDate}
            onChange={(e) => handleChange('toDate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Days (Auto)</label>
          <input
            type="text"
            value={formData.totalDays}
            onChange={(e) => {
              setIsTotalDaysManuallyEdited(true);
              handleChange('totalDays', e.target.value);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Auto calculated or enter manually"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Trading Area</label>
          <input
            type="text"
            value={formData.tradingArea}
            onChange={(e) => handleChange('tradingArea', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter trading area"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Sign-off</label>
          <input
            type="text"
            value={formData.reasonSignOff}
            onChange={(e) => handleChange('reasonSignOff', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter reason for sign-off"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GRT</label>
          <input
            type="text"
            value={formData.grt}
            onChange={(e) => handleChange('grt', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter GRT"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">DWT</label>
          <input
            type="text"
            value={formData.dwt}
            onChange={(e) => handleChange('dwt', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter DWT"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Engine Type</label>
          <input
            type="text"
            value={formData.engineType}
            onChange={(e) => handleChange('engineType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter engine type"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Engine Power</label>
          <input
            type="text"
            value={formData.enginePower}
            onChange={(e) => handleChange('enginePower', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter engine power (KW/HP)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">DP Class</label>
          <input
            type="text"
            value={formData.dpClass}
            onChange={(e) => handleChange('dpClass', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter DP class"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Status</option>
            <option value="SIGN ON">SIGN ON</option>
            <option value="SIGN OFF">SIGN OFF</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="IN ACTIVE">IN ACTIVE</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {record ? 'Update' : 'Save'} Record
        </button>
      </div>
    </form>
  );
};

const ClientCrewRegistration = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, loading: authLoading } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const vesselId = location.state?.vesselId;
  const { register, handleSubmit, formState: { errors }, watch, reset, trigger, setValue } = useForm({
    mode: 'onChange', // Validate on change for real-time validation
    reValidateMode: 'onChange' // Re-validate on change
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [isDocumentsOpen, setIsDocumentsOpen] = useState(true);
  const [isProfessionalInfoOpen, setIsProfessionalInfoOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const formContainerRef = React.useRef(null);

  // Sea Service Records State
  const [seaServiceRecords, setSeaServiceRecords] = useState([]);
  const [editingRecordIndex, setEditingRecordIndex] = useState(null);
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);

  // General Crew option state
  const [isGeneralCrew, setIsGeneralCrew] = useState(false);

  // Assign Vessel state
  const [clientVessels, setClientVessels] = useState([]);
  const [isAssignVessel, setIsAssignVessel] = useState(false);
  const [selectedAssignVessel, setSelectedAssignVessel] = useState('');

  // Watch form values to update submit button state
  const formValues = watch();

  // Open modal on component mount
  useEffect(() => {
    setIsModalOpen(true);
    fetchClientVessels();
  }, []);

  const fetchClientVessels = async () => {
    try {
      const response = await api.get('/client/my-fleet');
      setClientVessels(response.data?.vessels || []);
    } catch (error) {
      console.error('Error fetching vessels for assignment:', error);
    }
  };

  // Function to check if all required fields are filled
  const areAllRequiredFieldsFilled = () => {

    // Check Personal Information (Section 0)
    const personalFields = ['fullName', 'email', 'phone', 'phoneCountryCode', 'rank', 'nationality', 'dateOfBirth', 'bloodType', 'religion', 'availabilityDate'];
    const hasAllPersonal = personalFields.every(field => {
      const value = formValues[field];
      return value !== undefined && value !== null && value !== '';
    });

    // Check Next of Kin Details (Section 1)
    const nextOfKinFields = ['nextOfKinFullName', 'nextOfKinRelationship', 'nextOfKinPhone', 'nextOfKinPhoneCountryCode', 'nextOfKinBloodType', 'nextOfKinReligion', 'nextOfKinAddress', 'coverallSize', 'shoeSize'];
    const hasAllNextOfKin = nextOfKinFields.every(field => {
      const value = formValues[field];
      return value !== undefined && value !== null && value !== '';
    });

    // Check Bank Account Details (Section 2)
    const bankAccountFields = ['bankAccountHolderName', 'bankAccountNumber', 'bankName', 'bankAddress'];
    const hasAllBankAccount = bankAccountFields.every(field => {
      const value = formValues[field];
      return value !== undefined && value !== null && value !== '';
    });

    // Check Required Documents (Section 5)
    const requiredDocs = ['cv', 'passport'];
    const hasAllDocs = requiredDocs.every(doc => uploadedFiles[doc]);

    return hasAllPersonal && hasAllNextOfKin && hasAllBankAccount && hasAllDocs;
  };

  // Function to validate current section before moving to next
  const validateCurrentSection = async () => {
    const formValues = watch();

    switch (currentSection) {
      case 0: // Personal Information
        const personalFields = ['fullName', 'email', 'phone', 'phoneCountryCode', 'rank', 'nationality', 'dateOfBirth', 'bloodType', 'religion', 'availabilityDate'];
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
        const nextOfKinFields = ['nextOfKinFullName', 'nextOfKinRelationship', 'nextOfKinPhone', 'nextOfKinPhoneCountryCode', 'nextOfKinBloodType', 'nextOfKinReligion', 'nextOfKinAddress', 'coverallSize', 'shoeSize'];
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

      case 2: // Bank Account Details
        const bankAccountFields = ['bankAccountHolderName', 'bankAccountNumber', 'bankName', 'bankAddress'];
        // Check if all fields have values first
        const hasAllBankAccountValues = bankAccountFields.every(field => {
          const value = formValues[field];
          return value !== undefined && value !== null && value !== '';
        });

        if (!hasAllBankAccountValues) {
          await trigger(bankAccountFields);
          toast.error('Please fill all required fields in Bank Account Details');
          return false;
        }

        // Validate format if values exist
        const bankAccountValid = await trigger(bankAccountFields);
        if (!bankAccountValid) {
          toast.error('Please correct the errors in Bank Account Details');
          return false;
        }
        return true;

      case 3: // Professional Information - Part 2
        // Sea Time Summary is now optional, no validation needed
        return true;

      case 4: // Certification Details
        // All certification fields are now optional, no validation needed
        return true;

      case 5: // Documents - Part 1 (Required Documents)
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
    if (currentSection < 6) {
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

  const formatDateForInput = (date) => {
    return date.toISOString().split('T')[0];
  };

  const handleAutoFillDetails = () => {
    const now = new Date();
    const joinDate = new Date(now);
    joinDate.setDate(joinDate.getDate() + 7);
    const dob = new Date(now);
    dob.setFullYear(dob.getFullYear() - 30);

    const uniqueSeed = Date.now().toString().slice(-6);
    const autoData = {
      fullName: `Test Crew ${uniqueSeed}`,
      email: `test.crew.${uniqueSeed}@example.com`,
      phoneCountryCode: '+91',
      phone: `98${uniqueSeed}12`,
      rank: 'Chief Officer',
      nationality: 'India',
      vesselType: 'AHTS',
      dateOfBirth: formatDateForInput(dob),
      bloodType: 'O+',
      religion: 'Hindu',
      availabilityDate: formatDateForInput(joinDate),
      nextOfKinFullName: `NOK ${uniqueSeed}`,
      nextOfKinRelationship: 'Brother',
      nextOfKinPhoneCountryCode: '+91',
      nextOfKinPhone: `97${uniqueSeed}34`,
      nextOfKinEmail: `nok.${uniqueSeed}@example.com`,
      nextOfKinBloodType: 'B+',
      nextOfKinReligion: 'Hindu',
      nextOfKinAddress: 'Mumbai, Maharashtra, India',
      coverallSize: 'L',
      shoeSize: '42',
      bankAccountHolderName: `Test Crew ${uniqueSeed}`,
      bankAccountNumber: `100200${uniqueSeed}`,
      bankSwiftCode: 'HDFCINBB',
      bankName: 'HDFC Bank',
      bankAddress: 'Andheri East, Mumbai',
      crewType: 'reliever'
    };

    Object.entries(autoData).forEach(([field, value]) => {
      setValue(field, value, { shouldDirty: true, shouldTouch: true });
    });

    setIsGeneralCrew(false);
    setIsAssignVessel(false);
    setSelectedAssignVessel('');
    toast.success('Auto details filled. Upload required docs before submit.');
  };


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
        toast.error(`File is too large. Maximum size is 5MB.`);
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
    maxSize: 5 * 1024 * 1024,
    multiple: false
  });

  const passportDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'passport'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const stcwDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'stcw'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const cocDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'coc'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const seamanBookDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'seamanBook'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const visaDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'visa'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const photoDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'photo'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  // Additional optional documents dropzones - PDF only
  const aramcoApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'aramcoApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const lastAppraisalsDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'lastAppraisals'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const additionalVisasDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'additionalVisas'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const adnocApproveLetterDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'adnocApproveLetter'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const marlinsScoreCardDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'marlinsScoreCard'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  // Safety Officer additional documents dropzones - PDF only
  const neboshDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'nebosh'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  const poshSafetyDropzone = useDropzone({
    onDrop: (acceptedFiles, fileRejections) => onDrop(acceptedFiles, fileRejections, 'poshSafety'),
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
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

  // Excel parsing function - Flexible column detection
  const handleExcelUpload = (file) => {
    // Security: Validate file first
    const validation = validateExcelFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);

        // Security: Use safe read function
        const workbook = safeReadExcel(data.buffer);

        // Get first sheet
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Security: Use safe conversion function
        const jsonData = safeSheetToJson(worksheet, { header: 1, defval: '' });

        console.log('Excel data:', jsonData);

        if (jsonData.length < 1) {
          toast.error('Excel file is empty');
          return;
        }

        // Find the actual header row (skip title rows)
        // Look for a row that has multiple meaningful column headers
        let headerRowIndex = 0;
        let headers = [];

        for (let i = 0; i < Math.min(5, jsonData.length); i++) {
          const potentialHeaders = jsonData[i].map(h => String(h || '').trim());
          // Count how many non-empty headers we have
          const nonEmptyCount = potentialHeaders.filter(h => h.length > 0).length;

          // Check if this row looks like headers (has multiple meaningful words)
          const hasHeaderKeywords = potentialHeaders.some(h => {
            const lowerH = h.toLowerCase();
            return lowerH.includes('vessel') || lowerH.includes('rank') ||
              lowerH.includes('company') || lowerH.includes('date') ||
              lowerH.includes('from') || lowerH.includes('to') ||
              lowerH.includes('engine') || lowerH.includes('dwt') ||
              lowerH.includes('type') || lowerH.includes('power');
          });

          // If this row has multiple columns and looks like headers, use it
          if (nonEmptyCount >= 3 && hasHeaderKeywords) {
            headerRowIndex = i;
            headers = potentialHeaders;
            break;
          }
        }

        // If we didn't find a good header row, use the first row
        if (headers.length === 0 || headers.every(h => !h)) {
          headers = jsonData[0].map(h => String(h || '').trim());
        }

        console.log('Excel headers (row ' + (headerRowIndex + 1) + '):', headers);

        // More flexible column detection - check for partial matches
        // Prioritize exact matches, then partial matches
        const findColumnIndex = (patterns) => {
          // First try exact match (case-insensitive)
          for (const pattern of patterns) {
            const idx = headers.findIndex(h => {
              const lowerH = String(h).toLowerCase().trim();
              const lowerPattern = pattern.toLowerCase().trim();
              return lowerH === lowerPattern;
            });
            if (idx >= 0) {
              console.log(`Exact match found for "${pattern}" at index ${idx}`);
              return idx;
            }
          }

          // Then try partial match (contains) - but be more specific for date columns
          for (const pattern of patterns) {
            const idx = headers.findIndex(h => {
              const lowerH = String(h).toLowerCase().trim();
              const lowerPattern = pattern.toLowerCase().trim();

              // For date columns, require "date" keyword to avoid false matches
              if (pattern.includes('date') || pattern.includes('joined') || pattern.includes('signed')) {
                if (!lowerH.includes('date')) return false;
                // Must also contain joined/signed/from/to/start/end
                return lowerH.includes('joined') || lowerH.includes('signed') ||
                  lowerH.includes('from') || lowerH.includes('to') ||
                  lowerH.includes('start') || lowerH.includes('end');
              }

              return lowerH.includes(lowerPattern);
            });
            if (idx >= 0) {
              console.log(`Partial match found for "${pattern}" at index ${idx} (header: "${headers[idx]}")`);
              return idx;
            }
          }
          return -1;
        };

        // Find column indices with multiple pattern options - matching Excel format
        const imoNumberIdx = findColumnIndex(['imo number', 'imo', 'imo no']);
        const vesselNameIdx = findColumnIndex(['vessel name', 'vessel', 'ship name', 'ship', 'vesselname']);
        const rankIdx = findColumnIndex(['rank', 'position', 'designation', 'post', 'rank/position']);
        const vesselTypeIdx = findColumnIndex(['vessel type', 'type', 'vesseltype', 'vtype']);
        const flagIdx = findColumnIndex(['flag', 'flag state', 'country flag']);
        const companyIdx = findColumnIndex(['company', 'company / operator', 'employer', 'owner', 'operator', 'company name']);
        // More specific patterns for dates - check exact matches first
        const fromDateIdx = findColumnIndex(['date of joined', 'date joined', 'joined date', 'joining date', 'date from', 'from date', 'start date', 'date start']);
        const toDateIdx = findColumnIndex(['date of signed off', 'date signed off', 'signed off date', 'sign off date', 'date to', 'to date', 'end date', 'date end', 'signoff date']);
        const totalDaysIdx = findColumnIndex(['total days', 'total days (auto)', 'days', 'duration']);
        const tradingAreaIdx = findColumnIndex(['trading area', 'area', 'trading']);
        const reasonSignOffIdx = findColumnIndex(['reason for sign-off', 'reason for sign off', 'reason', 'sign off reason', 'sign-off reason']);
        const grtIdx = findColumnIndex(['grt', 'gross register tonnage', 'gross tonnage']);
        const dwtIdx = findColumnIndex(['dwt', 'deadweight tonnage', 'deadweight']);
        const engineTypeIdx = findColumnIndex(['engine type', 'engine', 'eng type', 'machinery type']);
        const enginePowerIdx = findColumnIndex(['engine power', 'power', 'kw', 'hp', 'kilowatt', 'horsepower', 'engine kw', 'engine hp']);
        const dpClassIdx = findColumnIndex(['dp class', 'dp', 'dynamic positioning']);
        const statusIdx = findColumnIndex(['status', 'state']);

        console.log('Column indices:', {
          imoNumberIdx, vesselNameIdx, rankIdx, vesselTypeIdx, flagIdx,
          companyIdx, fromDateIdx, toDateIdx, totalDaysIdx, tradingAreaIdx,
          reasonSignOffIdx, grtIdx, dwtIdx, engineTypeIdx, enginePowerIdx,
          dpClassIdx, statusIdx
        });

        const records = [];

        // Process data rows (skip header row and any title rows before it)
        const startRow = headerRowIndex + 1;

        console.log(`Processing rows from index ${startRow} to ${jsonData.length - 1}`);

        for (let i = startRow; i < jsonData.length; i++) {
          const row = jsonData[i];
          if (!row || row.length === 0) {
            console.log(`Row ${i}: Empty row, skipping`);
            continue;
          }

          // Skip if all cells are empty
          const hasData = row.some(cell => cell !== null && cell !== undefined && String(cell).trim() !== '');
          if (!hasData) {
            console.log(`Row ${i}: No data, skipping`);
            continue;
          }

          console.log(`Row ${i} data:`, row);

          // Helper function to get cell value
          const getCellValue = (idx) => {
            if (idx < 0 || idx >= row.length) return '';
            const value = row[idx];
            if (value === null || value === undefined) return '';
            return String(value).trim();
          };

          // Parse dates with better handling
          const parseDate = (idx) => {
            if (idx < 0 || idx >= row.length || !row[idx]) return '';

            const dateValue = row[idx];

            // If it's already a Date object
            if (dateValue instanceof Date) {
              return dateValue.toISOString().split('T')[0];
            }

            // If it's a number (Excel serial date)
            if (typeof dateValue === 'number') {
              try {
                // Excel epoch starts from 1900-01-01
                const excelEpoch = new Date(1899, 11, 30);
                const date = new Date(excelEpoch.getTime() + dateValue * 24 * 60 * 60 * 1000);
                if (!isNaN(date.getTime())) {
                  return date.toISOString().split('T')[0];
                }
              } catch (e) {
                console.warn('Date parsing error:', e);
              }
            }

            // Try to parse as string date
            const dateStr = String(dateValue).trim();
            if (dateStr) {
              // Try common date formats
              const dateFormats = [
                /^\d{4}-\d{2}-\d{2}$/, // YYYY-MM-DD
                /^\d{2}\/\d{2}\/\d{4}$/, // MM/DD/YYYY
                /^\d{2}-\d{2}-\d{4}$/, // MM-DD-YYYY
                /^\d{4}\/\d{2}\/\d{2}$/ // YYYY/MM/DD
              ];

              for (const format of dateFormats) {
                if (format.test(dateStr)) {
                  const parsed = new Date(dateStr);
                  if (!isNaN(parsed.getTime())) {
                    return parsed.toISOString().split('T')[0];
                  }
                }
              }

              // Return as-is if it looks like a date string
              return dateStr;
            }

            return '';
          };

          const record = {
            imoNumber: getCellValue(imoNumberIdx),
            vesselName: getCellValue(vesselNameIdx),
            rank: getCellValue(rankIdx),
            vesselType: getCellValue(vesselTypeIdx),
            flag: getCellValue(flagIdx),
            company: getCellValue(companyIdx),
            fromDate: parseDate(fromDateIdx),
            toDate: parseDate(toDateIdx),
            totalDays: getCellValue(totalDaysIdx),
            tradingArea: getCellValue(tradingAreaIdx),
            reasonSignOff: getCellValue(reasonSignOffIdx),
            grt: getCellValue(grtIdx),
            dwt: getCellValue(dwtIdx),
            engineType: getCellValue(engineTypeIdx),
            enginePower: getCellValue(enginePowerIdx),
            dpClass: getCellValue(dpClassIdx),
            status: getCellValue(statusIdx)
          };

          console.log(`Row ${i} parsed record:`, record);

          // Check if record has any meaningful data
          // Convert totalDays to string/number check
          const totalDaysValue = record.totalDays;
          const hasTotalDays = totalDaysValue && String(totalDaysValue).trim() !== '' && totalDaysValue !== '0' && totalDaysValue !== 0;

          const hasAnyData = (record.imoNumber && record.imoNumber.trim() !== '') ||
            (record.vesselName && record.vesselName.trim() !== '') ||
            (record.rank && record.rank.trim() !== '') ||
            (record.vesselType && record.vesselType.trim() !== '') ||
            (record.company && record.company.trim() !== '') ||
            (record.fromDate && record.fromDate.trim() !== '') ||
            (record.toDate && record.toDate.trim() !== '') ||
            hasTotalDays ||
            (record.flag && record.flag.trim() !== '') ||
            (record.tradingArea && record.tradingArea.trim() !== '') ||
            (record.grt && record.grt.trim() !== '') ||
            (record.dwt && record.dwt.trim() !== '') ||
            (record.engineType && record.engineType.trim() !== '') ||
            (record.enginePower && record.enginePower.trim() !== '') ||
            (record.status && record.status.trim() !== '');

          console.log(`Row ${i} validation check:`, {
            vesselName: record.vesselName,
            rank: record.rank,
            company: record.company,
            imoNumber: record.imoNumber,
            fromDate: record.fromDate,
            toDate: record.toDate,
            totalDays: record.totalDays,
            hasAnyData: hasAnyData,
            willAccept: hasAnyData
          });

          // Accept record if it has any meaningful data
          if (hasAnyData) {
            records.push(record);
            console.log(`Row ${i}: Record accepted`);
          } else {
            console.log(`Row ${i}: Record rejected - no meaningful data`);
          }
        }

        console.log('Parsed records:', records);

        if (records.length === 0) {
          toast.error('No valid sea service records found in Excel file. Please ensure your Excel has columns like: Vessel Name, Rank, Company, etc.');
          return;
        }

        // Add records to existing records
        setSeaServiceRecords(prev => [...prev, ...records]);
        toast.success(`Successfully imported ${records.length} sea service record(s) from Excel`);
      } catch (error) {
        console.error('Error parsing Excel:', error);
        toast.error(`Error parsing Excel file: ${error.message}. Please check the format.`);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Download Excel function
  const handleDownloadExcel = () => {
    if (seaServiceRecords.length === 0) {
      toast.error('No sea service records to download');
      return;
    }

    try {
      // Define headers
      const headers = [
        'IMO Number',
        'Vessel Name',
        'Rank',
        'Vessel Type',
        'Flag',
        'Company / Operator',
        'Date of Joined',
        'Date of Signed Off',
        'Total Days (Auto)',
        'Trading Area',
        'Reason for Sign-off',
        'GRT',
        'DWT',
        'Engine Type',
        'Engine Power',
        'DP Class',
        'Status'
      ];

      // Prepare data rows
      const dataRows = seaServiceRecords.map(record => [
        record.imoNumber || '',
        record.vesselName || '',
        record.rank || '',
        record.vesselType || '',
        record.flag || '',
        record.company || '',
        record.fromDate || '',
        record.toDate || '',
        record.totalDays || '',
        record.tradingArea || '',
        record.reasonSignOff || '',
        record.grt || '',
        record.dwt || '',
        record.engineType || '',
        record.enginePower || '',
        record.dpClass || '',
        record.status || ''
      ]);

      // Security: Validate data size before creating Excel
      if (dataRows.length > 100000) {
        toast.error('Too many rows to export. Maximum 100,000 rows allowed.');
        return;
      }

      // Create workbook
      const worksheet = XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sea Service Records');

      // Generate filename with current date
      const date = new Date().toISOString().split('T')[0];
      const filename = `Sea_Service_Records_${date}.xlsx`;

      // Security: Use safe write function
      safeWriteExcel(workbook, filename);
      toast.success('Excel file downloaded successfully');
    } catch (error) {
      console.error('Error downloading Excel:', error);
      toast.error('Error downloading Excel file');
    }
  };

  // Add new sea service record
  const handleAddSeaServiceRecord = () => {
    setEditingRecordIndex(null);
    setIsExcelModalOpen(true);
  };

  // Edit sea service record
  const handleEditSeaServiceRecord = (index) => {
    setEditingRecordIndex(index);
    setIsExcelModalOpen(true);
  };

  // Delete sea service record
  const handleDeleteSeaServiceRecord = (index) => {
    setSeaServiceRecords(prev => prev.filter((_, i) => i !== index));
    toast.success('Sea service record deleted');
  };

  // Save sea service record (from manual form)
  const handleSaveSeaServiceRecord = (recordData) => {
    if (editingRecordIndex !== null) {
      // Update existing record
      setSeaServiceRecords(prev => {
        const updated = [...prev];
        updated[editingRecordIndex] = recordData;
        return updated;
      });
      toast.success('Sea service record updated');
    } else {
      // Add new record
      setSeaServiceRecords(prev => [...prev, recordData]);
      toast.success('Sea service record added');
    }
    setEditingRecordIndex(null);
    setIsExcelModalOpen(false);
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      console.log('Form submission started');
      console.log('Form data:', data);
      console.log('Uploaded files:', Object.keys(uploadedFiles));
      console.log('Sea service records:', seaServiceRecords);

      // Check if auth is still loading
      if (authLoading) {
        console.log('[CREW REGISTRATION] Auth still loading, waiting...');
        toast.error('Please wait while we verify your session...');
        setIsSubmitting(false);
        return;
      }

      const missingDocs = REQUIRED_DOCUMENTS.filter(doc => !uploadedFiles[doc]);
      if (missingDocs.length > 0) {
        console.log('Missing required documents:', missingDocs);
        toast.error(`Please upload required documents`);
        setIsSubmitting(false);
        return;
      }

      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (data[key] !== undefined && data[key] !== '') {
          // Validate preferredVesselType - only send if it's a valid enum value
          if (key === 'preferredVesselType') {
            const validValues = ['Tanker', 'AHTS', 'Yacht', 'Barge', 'Container', 'Bulk Carrier', 'Offshore', 'Other'];
            if (validValues.includes(data[key])) {
              formData.append(key, data[key]);
            }
            // Handle 'assign_vessel' and 'general' mapping back to backend requirements
          } else if (key === 'crewType') {
            if (data[key] === 'assign_vessel' || data[key] === 'general') {
              formData.append('crewType', 'onboard');
            } else {
              formData.append('crewType', data[key]);
            }
          } else {
            formData.append(key, data[key]);
          }
        }
      });

      // Add sea service records as JSON
      if (seaServiceRecords.length > 0) {
        formData.append('seaServiceRecords', JSON.stringify(seaServiceRecords));
      }

      Object.keys(uploadedFiles).forEach(fieldName => {
        // Skip undefined or null field names
        if (fieldName && fieldName !== 'undefined' && uploadedFiles[fieldName]) {
          formData.append(fieldName, uploadedFiles[fieldName]);
        }
      });

      // Add vesselId and clientId if available (for client-created crew)
      // CRITICAL: Always send clientId when registering from /client/crew/register
      // This ensures crew is marked as clientCreated: true and excluded from "Available Crew" list
      const actualVesselId = isAssignVessel ? selectedAssignVessel : vesselId;
      if (actualVesselId) {
        formData.append('vesselId', actualVesselId);
      }

      // Always send clientId when registering from client portal (this route requires authentication)
      // This ensures crew is marked as clientCreated: true and only shows in vessel crew list
      // Check both _id and id (MongoDB sometimes returns id as virtual field)
      const clientId = user?._id || user?.id;

      if (!clientId) {
        console.error('[CREW REGISTRATION] User not found - cannot register crew without clientId');
        console.error('[CREW REGISTRATION] User object:', user);
        console.error('[CREW REGISTRATION] Auth loading:', authLoading);
        console.error('[CREW REGISTRATION] User type:', typeof user);

        // Check if user is actually null/undefined
        if (!user) {
          toast.error('User session expired. Please login again.');
        } else {
          toast.error('Unable to get user information. Please refresh the page and try again.');
        }
        setIsSubmitting(false);
        return;
      }

      formData.append('clientId', clientId);

      // Add isGeneralCrew flag if selected
      if (isGeneralCrew) {
        formData.append('isGeneralCrew', 'true');
        console.log('[CREW REGISTRATION] General Crew option selected - crew will only appear in Total Crew');
      }

      console.log('[CREW REGISTRATION] Sending clientId:', clientId, 'vesselId:', vesselId || 'none', 'isGeneralCrew:', isGeneralCrew);
      console.log('[CREW REGISTRATION] User object:', {
        id: clientId,
        _id: user._id,
        idField: user.id,
        email: user.email,
        name: user.name || user.fullName
      });

      console.log('Making API call to /crew/register');
      const formDataEntries = Array.from(formData.entries()).map(([key, value]) =>
        [key, value instanceof File ? `${value.name} (${value.size} bytes)` : value]
      );
      console.log('FormData entries:', formDataEntries);

      // Verify clientId is in FormData
      const hasClientId = formDataEntries.some(([key]) => key === 'clientId');
      if (!hasClientId) {
        console.error('[CREW REGISTRATION] ERROR: clientId not found in FormData!');
        toast.error('Failed to send client information. Please refresh and try again.');
        setIsSubmitting(false);
        return;
      }

      const response = await api.post('/crew/register', formData, {
        timeout: 180000
      });

      console.log('API call successful:', response.data);
      toast.success('Crew registration successful!');

      // Close modal and navigate back
      setIsModalOpen(false);
      // Navigate back to vessel crew list if vesselId exists, otherwise to my-fleet
      if (vesselId) {
        navigate(`/client/my-fleet/vessel/${vesselId}`);
      } else {
        navigate('/client/my-fleet');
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


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <ClientSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        logout={logout}
        notifications={[]}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'} overflow-x-hidden min-h-0`} style={{ minHeight: 'calc(100vh - 0px)' }}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate('/client/my-fleet')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
                <img
                  src="/Crewdex.png?v=1"
                  alt="Crewdex Logo"
                  className="h-8 w-8 sm:h-10 sm:w-10 bg-white"
                />
                <h1 className="text-xl font-bold text-gray-900">Add New Crew</h1>
              </div>
            </div>
          </div>
        </header>

        {/* AddModal with Form */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            // Navigate back to my-fleet or previous page
            if (vesselId) {
              navigate(`/client/my-fleet/vessel/${vesselId}`);
            } else {
              navigate('/client/my-fleet');
            }
          }}
          title={
            <div className="flex items-center space-x-2">
              <Plus className="h-5 w-5 text-green-600" />
              <span className="text-base font-medium text-gray-900">Add New Crew</span>
            </div>
          }
          size="xl"
          className="crew-registration-modal"
          footer={
            <div className="flex items-center justify-between w-full">
              <div>
                {currentSection > 0 && (
                  <button
                    type="button"
                    onClick={scrollToPreviousSection}
                    className="modal-button modal-button-cancel flex items-center"
                  >
                    <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                    Previous
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-3">
                {currentSection === 6 && (
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="checkbox"
                      id="generalCrew"
                      checked={isGeneralCrew}
                      onChange={(e) => setIsGeneralCrew(e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="generalCrew" className="text-sm font-medium text-gray-700 cursor-pointer">
                      General Crew (Only show in Total Crew)
                    </label>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      if (vesselId) {
                        navigate(`/client/my-fleet/vessel/${vesselId}`);
                      } else {
                        navigate('/client/my-fleet');
                      }
                    }}
                    className="modal-button modal-button-cancel"
                  >
                    Cancel
                  </button>
                  {currentSection < 6 ? (
                    <button
                      type="button"
                      onClick={scrollToNextSection}
                      className="modal-button modal-button-primary flex items-center"
                    >
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        handleSubmit(onSubmit)();
                      }}
                      disabled={isSubmitting || !areAllRequiredFieldsFilled()}
                      className={`modal-button modal-button-primary ${isSubmitting || !areAllRequiredFieldsFilled() ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Submitting...' : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Submit Registration
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          }
        >
          {/* Form Section */}
          <div className="form-section-container">
            <div className="form-card-container" style={{ width: '100%' }}>
              {/* Form Content - Horizontal Scrollable */}
              <div className="overflow-hidden relative bg-gradient-to-br from-gray-50 to-blue-50">
                <div
                  ref={formContainerRef}
                  className="relative overflow-hidden"
                >
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div
                      className="flex transition-transform duration-500 ease-in-out"
                      style={{ transform: `translateX(-${currentSection * 100}%)` }}
                    >
                      {/* Section 1: Personal Information */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
                        <div className="space-y-4">
                          <Card
                            title={
                              <div className="flex items-center justify-between w-full gap-3">
                                <div className="flex items-center">
                                  <User className="h-5 w-5 mr-2 text-blue-600" />
                                  <span>Personal Information</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={handleAutoFillDetails}
                                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors"
                                >
                                  Auto Details
                                </button>
                              </div>
                            }
                            className="mb-4"
                            padding={true}
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="md:col-span-2 flex items-start gap-4">
                                <div className="w-24 flex-shrink-0">
                                  <label className="block text-xs font-medium text-gray-700 mb-1">Upload Photo</label>
                                  {renderDropzone(photoDropzone, 'photo', false, true)}
                                </div>
                                <p className="text-xs text-gray-500 pt-5">Shows in View Crew. Optional.</p>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                <input
                                  type="text"
                                  {...register('fullName', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="Full name"
                                />
                                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                                <div className="flex gap-2">
                                  <select
                                    {...register('phoneCountryCode', { required: 'Country code is required' })}
                                    className="w-20 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                    defaultValue="+1"
                                  >
                                    <option value="+1">+1</option>
                                    <option value="+44">+44</option>
                                    <option value="+91">+91</option>
                                    <option value="+86">+86</option>
                                    <option value="+81">+81</option>
                                    <option value="+49">+49</option>
                                    <option value="+33">+33</option>
                                    <option value="+39">+39</option>
                                    <option value="+34">+34</option>
                                    <option value="+7">+7</option>
                                    <option value="+61">+61</option>
                                    <option value="+82">+82</option>
                                    <option value="+971">+971</option>
                                    <option value="+966">+966</option>
                                    <option value="+974">+974</option>
                                    <option value="+965">+965</option>
                                    <option value="+973">+973</option>
                                    <option value="+968">+968</option>
                                    <option value="+961">+961</option>
                                    <option value="+962">+962</option>
                                    <option value="+20">+20</option>
                                    <option value="+27">+27</option>
                                    <option value="+234">+234</option>
                                    <option value="+254">+254</option>
                                    <option value="+92">+92</option>
                                    <option value="+880">+880</option>
                                    <option value="+94">+94</option>
                                    <option value="+95">+95</option>
                                    <option value="+66">+66</option>
                                    <option value="+60">+60</option>
                                    <option value="+65">+65</option>
                                    <option value="+62">+62</option>
                                    <option value="+63">+63</option>
                                    <option value="+84">+84</option>
                                    <option value="+852">+852</option>
                                    <option value="+853">+853</option>
                                    <option value="+886">+886</option>
                                    <option value="+90">+90</option>
                                    <option value="+98">+98</option>
                                    <option value="+964">+964</option>
                                    <option value="+961">+961</option>
                                    <option value="+972">+972</option>
                                    <option value="+212">+212</option>
                                    <option value="+213">+213</option>
                                    <option value="+216">+216</option>
                                    <option value="+218">+218</option>
                                    <option value="+249">+249</option>
                                    <option value="+251">+251</option>
                                    <option value="+254">+254</option>
                                    <option value="+256">+256</option>
                                    <option value="+260">+260</option>
                                    <option value="+263">+263</option>
                                    <option value="+264">+264</option>
                                    <option value="+267">+267</option>
                                    <option value="+268">+268</option>
                                    <option value="+269">+269</option>
                                    <option value="+290">+290</option>
                                    <option value="+291">+291</option>
                                    <option value="+297">+297</option>
                                    <option value="+298">+298</option>
                                    <option value="+299">+299</option>
                                    <option value="+350">+350</option>
                                    <option value="+351">+351</option>
                                    <option value="+352">+352</option>
                                    <option value="+353">+353</option>
                                    <option value="+354">+354</option>
                                    <option value="+355">+355</option>
                                    <option value="+356">+356</option>
                                    <option value="+357">+357</option>
                                    <option value="+358">+358</option>
                                    <option value="+359">+359</option>
                                    <option value="+370">+370</option>
                                    <option value="+371">+371</option>
                                    <option value="+372">+372</option>
                                    <option value="+373">+373</option>
                                    <option value="+374">+374</option>
                                    <option value="+375">+375</option>
                                    <option value="+376">+376</option>
                                    <option value="+377">+377</option>
                                    <option value="+378">+378</option>
                                    <option value="+380">+380</option>
                                    <option value="+381">+381</option>
                                    <option value="+382">+382</option>
                                    <option value="+383">+383</option>
                                    <option value="+385">+385</option>
                                    <option value="+386">+386</option>
                                    <option value="+387">+387</option>
                                    <option value="+389">+389</option>
                                    <option value="+420">+420</option>
                                    <option value="+421">+421</option>
                                    <option value="+423">+423</option>
                                    <option value="+500">+500</option>
                                    <option value="+501">+501</option>
                                    <option value="+502">+502</option>
                                    <option value="+503">+503</option>
                                    <option value="+504">+504</option>
                                    <option value="+505">+505</option>
                                    <option value="+506">+506</option>
                                    <option value="+507">+507</option>
                                    <option value="+508">+508</option>
                                    <option value="+509">+509</option>
                                    <option value="+590">+590</option>
                                    <option value="+591">+591</option>
                                    <option value="+592">+592</option>
                                    <option value="+593">+593</option>
                                    <option value="+594">+594</option>
                                    <option value="+595">+595</option>
                                    <option value="+596">+596</option>
                                    <option value="+597">+597</option>
                                    <option value="+598">+598</option>
                                    <option value="+599">+599</option>
                                    <option value="+670">+670</option>
                                    <option value="+672">+672</option>
                                    <option value="+673">+673</option>
                                    <option value="+674">+674</option>
                                    <option value="+675">+675</option>
                                    <option value="+676">+676</option>
                                    <option value="+677">+677</option>
                                    <option value="+678">+678</option>
                                    <option value="+679">+679</option>
                                    <option value="+680">+680</option>
                                    <option value="+681">+681</option>
                                    <option value="+682">+682</option>
                                    <option value="+683">+683</option>
                                    <option value="+684">+684</option>
                                    <option value="+685">+685</option>
                                    <option value="+686">+686</option>
                                    <option value="+687">+687</option>
                                    <option value="+688">+688</option>
                                    <option value="+689">+689</option>
                                    <option value="+690">+690</option>
                                    <option value="+691">+691</option>
                                    <option value="+692">+692</option>
                                    <option value="+850">+850</option>
                                    <option value="+852">+852</option>
                                    <option value="+853">+853</option>
                                    <option value="+855">+855</option>
                                    <option value="+856">+856</option>
                                    <option value="+880">+880</option>
                                    <option value="+886">+886</option>
                                    <option value="+960">+960</option>
                                    <option value="+961">+961</option>
                                    <option value="+962">+962</option>
                                    <option value="+963">+963</option>
                                    <option value="+964">+964</option>
                                    <option value="+965">+965</option>
                                    <option value="+966">+966</option>
                                    <option value="+967">+967</option>
                                    <option value="+968">+968</option>
                                    <option value="+970">+970</option>
                                    <option value="+971">+971</option>
                                    <option value="+972">+972</option>
                                    <option value="+973">+973</option>
                                    <option value="+974">+974</option>
                                    <option value="+975">+975</option>
                                    <option value="+976">+976</option>
                                    <option value="+977">+977</option>
                                    <option value="+992">+992</option>
                                    <option value="+993">+993</option>
                                    <option value="+994">+994</option>
                                    <option value="+995">+995</option>
                                    <option value="+996">+996</option>
                                    <option value="+998">+998</option>
                                  </select>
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">Rank *</label>
                                <select
                                  {...register('rank', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  defaultValue=""
                                >
                                  <option value="" disabled className="text-gray-500">Select rank</option>
                                  {RANKS.map(rank => <option key={rank} value={rank}>{rank}</option>)}
                                </select>
                                {errors.rank && <p className="text-red-500 text-xs mt-1">{errors.rank.message}</p>}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nationality *</label>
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">Vessel Type</label>
                                <input
                                  type="text"
                                  {...register('vesselType')}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="Vessel Type (Optional)"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                                <input
                                  type="date"
                                  {...register('dateOfBirth', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                />
                                {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth.message}</p>}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type *</label>
                                <select
                                  {...register('bloodType', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  defaultValue=""
                                >
                                  <option value="" disabled>Select Blood Type</option>
                                  <option value="A+">A+</option>
                                  <option value="A-">A-</option>
                                  <option value="B+">B+</option>
                                  <option value="B-">B-</option>
                                  <option value="AB+">AB+</option>
                                  <option value="AB-">AB-</option>
                                  <option value="O+">O+</option>
                                  <option value="O-">O-</option>
                                </select>
                                {errors.bloodType && <p className="text-red-500 text-xs mt-1">{errors.bloodType.message}</p>}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Religion *</label>
                                <input
                                  type="text"
                                  {...register('religion', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  placeholder="Enter religion"
                                />
                                {errors.religion && <p className="text-red-500 text-xs mt-1">{errors.religion.message}</p>}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Joining Date *</label>
                                <input
                                  type="date"
                                  {...register('availabilityDate', { required: 'Required' })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                />
                                {errors.availabilityDate && <p className="text-red-500 text-xs mt-1">{errors.availabilityDate.message}</p>}
                              </div>
                            </div>
                          </Card>

                        </div>
                      </div>

                      {/* Section 2: Next of Kin Details */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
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
                                <select
                                  {...register('nextOfKinPhoneCountryCode', { required: 'Country code is required' })}
                                  className="w-14 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                  defaultValue="+1"
                                >
                                  <option value="+1">+1</option>
                                  <option value="+44">+44</option>
                                  <option value="+91">+91</option>
                                  <option value="+86">+86</option>
                                  <option value="+81">+81</option>
                                  <option value="+49">+49</option>
                                  <option value="+33">+33</option>
                                  <option value="+39">+39</option>
                                  <option value="+34">+34</option>
                                  <option value="+7">+7</option>
                                  <option value="+61">+61</option>
                                  <option value="+82">+82</option>
                                  <option value="+971">+971</option>
                                  <option value="+966">+966</option>
                                  <option value="+974">+974</option>
                                  <option value="+965">+965</option>
                                  <option value="+973">+973</option>
                                  <option value="+968">+968</option>
                                  <option value="+961">+961</option>
                                  <option value="+962">+962</option>
                                  <option value="+20">+20</option>
                                  <option value="+27">+27</option>
                                  <option value="+234">+234</option>
                                  <option value="+254">+254</option>
                                  <option value="+92">+92</option>
                                  <option value="+880">+880</option>
                                  <option value="+94">+94</option>
                                  <option value="+95">+95</option>
                                  <option value="+66">+66</option>
                                  <option value="+60">+60</option>
                                  <option value="+65">+65</option>
                                  <option value="+62">+62</option>
                                  <option value="+63">+63</option>
                                  <option value="+84">+84</option>
                                  <option value="+852">+852</option>
                                  <option value="+853">+853</option>
                                  <option value="+886">+886</option>
                                  <option value="+90">+90</option>
                                  <option value="+98">+98</option>
                                  <option value="+964">+964</option>
                                  <option value="+961">+961</option>
                                  <option value="+972">+972</option>
                                  <option value="+212">+212</option>
                                  <option value="+213">+213</option>
                                  <option value="+216">+216</option>
                                  <option value="+218">+218</option>
                                  <option value="+249">+249</option>
                                  <option value="+251">+251</option>
                                  <option value="+254">+254</option>
                                  <option value="+256">+256</option>
                                  <option value="+260">+260</option>
                                  <option value="+263">+263</option>
                                  <option value="+264">+264</option>
                                  <option value="+267">+267</option>
                                  <option value="+268">+268</option>
                                  <option value="+269">+269</option>
                                  <option value="+290">+290</option>
                                  <option value="+291">+291</option>
                                  <option value="+297">+297</option>
                                  <option value="+298">+298</option>
                                  <option value="+299">+299</option>
                                  <option value="+350">+350</option>
                                  <option value="+351">+351</option>
                                  <option value="+352">+352</option>
                                  <option value="+353">+353</option>
                                  <option value="+354">+354</option>
                                  <option value="+355">+355</option>
                                  <option value="+356">+356</option>
                                  <option value="+357">+357</option>
                                  <option value="+358">+358</option>
                                  <option value="+359">+359</option>
                                  <option value="+370">+370</option>
                                  <option value="+371">+371</option>
                                  <option value="+372">+372</option>
                                  <option value="+373">+373</option>
                                  <option value="+374">+374</option>
                                  <option value="+375">+375</option>
                                  <option value="+376">+376</option>
                                  <option value="+377">+377</option>
                                  <option value="+378">+378</option>
                                  <option value="+380">+380</option>
                                  <option value="+381">+381</option>
                                  <option value="+382">+382</option>
                                  <option value="+383">+383</option>
                                  <option value="+385">+385</option>
                                  <option value="+386">+386</option>
                                  <option value="+387">+387</option>
                                  <option value="+389">+389</option>
                                  <option value="+420">+420</option>
                                  <option value="+421">+421</option>
                                  <option value="+423">+423</option>
                                  <option value="+500">+500</option>
                                  <option value="+501">+501</option>
                                  <option value="+502">+502</option>
                                  <option value="+503">+503</option>
                                  <option value="+504">+504</option>
                                  <option value="+505">+505</option>
                                  <option value="+506">+506</option>
                                  <option value="+507">+507</option>
                                  <option value="+508">+508</option>
                                  <option value="+509">+509</option>
                                  <option value="+590">+590</option>
                                  <option value="+591">+591</option>
                                  <option value="+592">+592</option>
                                  <option value="+593">+593</option>
                                  <option value="+594">+594</option>
                                  <option value="+595">+595</option>
                                  <option value="+596">+596</option>
                                  <option value="+597">+597</option>
                                  <option value="+598">+598</option>
                                  <option value="+599">+599</option>
                                  <option value="+670">+670</option>
                                  <option value="+672">+672</option>
                                  <option value="+673">+673</option>
                                  <option value="+674">+674</option>
                                  <option value="+675">+675</option>
                                  <option value="+676">+676</option>
                                  <option value="+677">+677</option>
                                  <option value="+678">+678</option>
                                  <option value="+679">+679</option>
                                  <option value="+680">+680</option>
                                  <option value="+681">+681</option>
                                  <option value="+682">+682</option>
                                  <option value="+683">+683</option>
                                  <option value="+684">+684</option>
                                  <option value="+685">+685</option>
                                  <option value="+686">+686</option>
                                  <option value="+687">+687</option>
                                  <option value="+688">+688</option>
                                  <option value="+689">+689</option>
                                  <option value="+690">+690</option>
                                  <option value="+691">+691</option>
                                  <option value="+692">+692</option>
                                  <option value="+850">+850</option>
                                  <option value="+852">+852</option>
                                  <option value="+853">+853</option>
                                  <option value="+855">+855</option>
                                  <option value="+856">+856</option>
                                  <option value="+880">+880</option>
                                  <option value="+886">+886</option>
                                  <option value="+960">+960</option>
                                  <option value="+961">+961</option>
                                  <option value="+962">+962</option>
                                  <option value="+963">+963</option>
                                  <option value="+964">+964</option>
                                  <option value="+965">+965</option>
                                  <option value="+966">+966</option>
                                  <option value="+967">+967</option>
                                  <option value="+968">+968</option>
                                  <option value="+970">+970</option>
                                  <option value="+971">+971</option>
                                  <option value="+972">+972</option>
                                  <option value="+973">+973</option>
                                  <option value="+974">+974</option>
                                  <option value="+975">+975</option>
                                  <option value="+976">+976</option>
                                  <option value="+977">+977</option>
                                  <option value="+992">+992</option>
                                  <option value="+993">+993</option>
                                  <option value="+994">+994</option>
                                  <option value="+995">+995</option>
                                  <option value="+996">+996</option>
                                  <option value="+998">+998</option>
                                </select>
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

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Blood Type</label>
                              <select
                                {...register('nextOfKinBloodType')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                defaultValue=""
                              >
                                <option value="">Select Blood Type</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Religion</label>
                              <input
                                type="text"
                                {...register('nextOfKinReligion')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Enter religion"
                              />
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

                      </div>

                      {/* Section 2: Bank Account Details */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
                        <div className="space-y-3 flex-1">
                          <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                            <div className="flex items-center">
                              <img
                                src="/Crewdex.png?v=1"
                                alt="CFM Logo"
                                className="h-10"
                              />
                              Bank Account Details (For International/Local Crew)
                            </div>
                          </h2>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Bank Account Holder Name *</label>
                              <input
                                type="text"
                                {...register('bankAccountHolderName', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Account holder name"
                              />
                              {errors.bankAccountHolderName && <p className="text-red-500 text-xs mt-1">{errors.bankAccountHolderName.message}</p>}
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Account Number *</label>
                              <input
                                type="text"
                                {...register('bankAccountNumber', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Bank account number"
                              />
                              {errors.bankAccountNumber && <p className="text-red-500 text-xs mt-1">{errors.bankAccountNumber.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Swift Code (Optional)</label>
                              <input
                                type="text"
                                {...register('bankSwiftCode')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="SWIFT/BIC code"
                              />
                              {errors.bankSwiftCode && <p className="text-red-500 text-xs mt-1">{errors.bankSwiftCode.message}</p>}
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">Bank Name *</label>
                              <input
                                type="text"
                                {...register('bankName', { required: 'Required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Bank name"
                              />
                              {errors.bankName && <p className="text-red-500 text-xs mt-1">{errors.bankName.message}</p>}
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-xs font-medium text-gray-700 mb-1">Bank Address *</label>
                              <textarea
                                {...register('bankAddress', { required: 'Required' })}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                                placeholder="Bank address"
                              />
                              {errors.bankAddress && <p className="text-red-500 text-xs mt-1">{errors.bankAddress.message}</p>}
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Section 3: Professional Information - Part 2 (Additional Info) */}
                      <div className="min-w-full w-full flex-shrink-0 overflow-hidden p-6 flex flex-col">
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

                            {/* Sea Service Records Section */}
                            <div className="md:col-span-2">
                              <div className="flex items-center justify-between mb-2">
                                <label className="block text-xs font-medium text-gray-700">Sea Service Records</label>
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={handleAddSeaServiceRecord}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors"
                                  >
                                    <Plus className="h-3 w-3" />
                                    Add Record
                                  </button>
                                  <label className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-green-600 bg-green-50 border border-green-200 rounded-md hover:bg-green-100 transition-colors cursor-pointer">
                                    <FileSpreadsheet className="h-3 w-3" />
                                    Import Excel
                                    <input
                                      type="file"
                                      accept=".xlsx,.xls"
                                      className="hidden"
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                          handleExcelUpload(file);
                                        }
                                        e.target.value = ''; // Reset input
                                      }}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    onClick={handleDownloadExcel}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-purple-600 bg-purple-50 border border-purple-200 rounded-md hover:bg-purple-100 transition-colors"
                                  >
                                    <Download className="h-3 w-3" />
                                    Download Excel
                                  </button>
                                </div>
                              </div>

                              {/* Sea Service Records Table - Same as Excel format */}
                              {seaServiceRecords.length > 0 ? (
                                <div className="mt-2 border border-gray-200 rounded-lg overflow-hidden">
                                  <div className="overflow-x-auto max-h-96 overflow-y-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                      <thead className="bg-gray-50 sticky top-0">
                                        <tr>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">IMO Number</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Vessel Name</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Rank</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Vessel Type</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Flag</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Company / Operator</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Date of Joined</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Date of Signed Off</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Total Days (Auto)</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Trading Area</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Reason for Sign-off</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">GRT</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">DWT</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Engine Type</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Engine Power</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">DP Class</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Status</th>
                                          <th className="px-2 py-2 text-left text-xs font-medium text-gray-700 whitespace-nowrap">Actions</th>
                                        </tr>
                                      </thead>
                                      <tbody className="bg-white divide-y divide-gray-200">
                                        {seaServiceRecords.map((record, index) => (
                                          <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.imoNumber || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.vesselName || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.rank || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.vesselType || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.flag || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.company || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.fromDate || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.toDate || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.totalDays || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.tradingArea || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.reasonSignOff || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.grt || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.dwt || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.engineType || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.enginePower || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.dpClass || '-'}</td>
                                            <td className="px-2 py-2 text-xs text-gray-900 whitespace-nowrap">{record.status || '-'}</td>
                                            <td className="px-2 py-2 text-xs whitespace-nowrap">
                                              <div className="flex gap-1">
                                                <button
                                                  type="button"
                                                  onClick={() => handleEditSeaServiceRecord(index)}
                                                  className="text-blue-600 hover:text-blue-800"
                                                  title="Edit"
                                                >
                                                  <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => handleDeleteSeaServiceRecord(index)}
                                                  className="text-red-600 hover:text-red-800"
                                                  title="Delete"
                                                >
                                                  <Trash2 className="h-4 w-4" />
                                                </button>
                                              </div>
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              ) : (
                                <div className="mt-2 p-4 text-center text-sm text-gray-500 border border-gray-200 rounded-lg bg-gray-50">
                                  No sea service records added. Click "Add Record" or "Import Excel" to add records.
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section 4: Certification Details */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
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

                      </div>

                      {/* Section 5: Documents - Part 1 (Required Documents) */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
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

                      </div>

                      {/* Section 6: Documents - Part 2 (All Optional Documents - Compact) */}
                      <div className="min-w-full w-full flex-shrink-0 p-6">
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
                          </div>
                        </div>

                        {/* Crew Type Selection */}
                        <div className="min-w-full w-full flex-shrink-0 p-6">
                          <div className="space-y-3 flex-1">
                            <h2 className="text-lg font-semibold text-gray-800 flex items-center border-b-2 border-blue-200 pb-2 bg-white px-4 py-2 rounded-t-lg -mx-4">
                              <div className="flex items-center">
                                <Users className="h-5 w-5 mr-2 text-blue-600" />
                                Crew Type
                              </div>
                            </h2>

                            <div className="mt-4">
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Crew Type <span className="text-red-500">*</span>
                              </label>
                              <select
                                {...register('crewType', { required: 'Crew type is required' })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                defaultValue=""
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (value === 'general') {
                                    setIsGeneralCrew(true);
                                    setIsAssignVessel(false);
                                  } else if (value === 'assign_vessel') {
                                    setIsGeneralCrew(false);
                                    setIsAssignVessel(true);
                                  } else {
                                    setIsGeneralCrew(false);
                                    setIsAssignVessel(false);
                                  }
                                }}
                              >
                                <option value="" disabled>Select Crew Type</option>
                                <option value="reliever">Reliever Crew</option>
                                <option value="general">General Crew</option>
                                <option value="assign_vessel">Assign Vessel</option>
                              </select>
                              {errors.crewType && (
                                <p className="mt-1 text-xs text-red-600">{errors.crewType.message}</p>
                              )}

                              {isAssignVessel && (
                                <div className="mt-4">
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Select Vessel <span className="text-red-500">*</span>
                                  </label>
                                  <select
                                    value={selectedAssignVessel}
                                    onChange={(e) => setSelectedAssignVessel(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                    required={isAssignVessel}
                                  >
                                    <option value="" disabled>Select a Vessel</option>
                                    {clientVessels.map(v => (
                                      <option key={v._id} value={v._id}>{v.name}</option>
                                    ))}
                                  </select>
                                  {!selectedAssignVessel && (
                                    <p className="mt-1 text-xs text-red-600">Please select a vessel to assign this crew</p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Modal>

        {/* Sea Service Record Modal */}
        <Modal
          isOpen={isExcelModalOpen}
          onClose={() => {
            setIsExcelModalOpen(false);
            setEditingRecordIndex(null);
          }}
          title={editingRecordIndex !== null ? "Edit Sea Service Record" : "Add Sea Service Record"}
          size="lg"
        >
          <SeaServiceRecordForm
            record={editingRecordIndex !== null ? seaServiceRecords[editingRecordIndex] : null}
            onSave={handleSaveSeaServiceRecord}
            onCancel={() => {
              setIsExcelModalOpen(false);
              setEditingRecordIndex(null);
            }}
          />
        </Modal>
      </div>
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
        
        /* Modal and Form Styling */
        .crew-registration-modal .modal-container {
          max-width: 900px !important;
          width: 90% !important;
          margin: auto !important;
          height: 85vh !important;
          max-height: 85vh !important;
          display: flex !important;
          flex-direction: column !important;
        }
        
        /* Keep header and footer always visible */
        .crew-registration-modal .modal-header {
          flex-shrink: 0 !important;
          position: relative !important;
        }
        
        .crew-registration-modal .modal-footer {
          flex-shrink: 0 !important;
          position: relative !important;
        }
        
        /* Make only body/content area scrollable */
        .crew-registration-modal .modal-content-wrapper {
          flex: 1 !important;
          overflow-y: auto !important;
          overflow-x: hidden !important;
          min-height: 0 !important;
          padding: 1.5rem !important;
        }
        
        .crew-registration-modal .modal-body {
          overflow-y: visible !important;
          overflow-x: hidden !important;
        }
        
        /* Height Management for Form Sections */
        .form-section-container {
          width: 100%;
          overflow-y: visible;
          overflow-x: hidden;
        }
        
        .form-card-container {
          width: 100%;
        }
        
        /* Ensure form sections can expand to fit content */
        .form-card-container > div {
          min-height: auto;
        }
        
        /* Custom scrollbar for modal content */
        .crew-registration-modal .modal-content-wrapper::-webkit-scrollbar {
          width: 8px;
        }
        
        .crew-registration-modal .modal-content-wrapper::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        .crew-registration-modal .modal-content-wrapper::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        
        .crew-registration-modal .modal-content-wrapper::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        @media (max-width: 768px) {
          .crew-registration-modal .modal-container {
            max-width: 95% !important;
            width: 95% !important;
            height: 90vh !important;
            max-height: 90vh !important;
          }
        }
        
        @media (max-width: 640px) {
          .crew-registration-modal .modal-container {
            max-width: 98% !important;
            width: 98% !important;
            height: 95vh !important;
            max-height: 95vh !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientCrewRegistration;
