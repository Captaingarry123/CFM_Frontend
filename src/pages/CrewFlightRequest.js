import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { Plane, User, FileText, Calendar, MapPin, CheckCircle, ArrowLeft } from 'lucide-react';
import ClientSidebar from '../components/ClientSidebar';
import FixedSidebar from '../components/FixedSidebar';
import { usePortal } from '../contexts/PortalContext';
import '../components/PageLayout.css';
// Common Components
import { Loading, Card, Button, Input, Modal } from '../components/common';

const CrewFlightRequest = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    mode: 'onChange'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const isAdmin = user?.role === 'admin';
  const { basePath = '/client', Sidebar } = usePortal();
  const SidebarComponent = isAdmin ? FixedSidebar : Sidebar;

  // Auto-populate crew name from URL query params
  useEffect(() => {
    const crewName = searchParams.get('crewName');
    const crewId = searchParams.get('crewId');
    
    if (crewName) {
      // Decode the crew name from URL
      const decodedCrewName = decodeURIComponent(crewName);
      setValue('crewName', decodedCrewName);
    }
    
    // Store crewId in form data if needed
    if (crewId) {
      setValue('crewId', crewId);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      const response = await api.post('/flight-requests', data);
      
      toast.success('Flight request submitted successfully!');
      navigate(isAdmin ? '/admin/flight-requests' : `${basePath}/requests`);
    } catch (error) {
      console.error('Flight request error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit flight request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fareType = watch('fareType');

  return (
    <div className="min-h-screen bg-gray-50">
      <SidebarComponent 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        user={user} 
        logout={logout} 
      />
      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      } overflow-x-hidden`}>
        {/* Header */}
        <header className="bg-white shadow">
          <div className="px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="flex items-center py-3">
              <img 
                src="/logo_dex.png?v=2" 
                alt="DexCentral Logo" 
                className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-3"
              />
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate(isAdmin ? '/admin/flight-requests' : `${basePath}/requests`)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Go back"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Crew Flight Request Form
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                    Submit a flight request for crew members
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 py-4">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Form Card */}
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="space-y-4 sm:space-y-6">
                  {/* Hidden field for crewId */}
                  <input type="hidden" {...register('crewId')} />
                  
                  {/* Crew Name */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <User className="inline h-4 w-4 mr-1 text-blue-600" />
                        Crew Name *
                      </label>
                      <input
                        type="text"
                        {...register('crewName', { required: 'Crew name is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter crew member name"
                      />
                      {errors.crewName && (
                        <p className="text-red-500 text-xs mt-1">{errors.crewName.message}</p>
                      )}
                    </div>

                    {/* Passport Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FileText className="inline h-4 w-4 mr-1 text-blue-600" />
                        Passport Number *
                      </label>
                      <input
                        type="text"
                        {...register('passportNumber', { required: 'Passport number is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter passport number"
                      />
                      {errors.passportNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportNumber.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Passport Expiry Date & Departure Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Calendar className="inline h-4 w-4 mr-1 text-blue-600" />
                        Passport Expiry Date *
                      </label>
                      <input
                        type="date"
                        {...register('passportExpiryDate', { required: 'Passport expiry date is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      {errors.passportExpiryDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.passportExpiryDate.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Calendar className="inline h-4 w-4 mr-1 text-blue-600" />
                        Departure Date *
                      </label>
                      <input
                        type="date"
                        {...register('departureDate', { required: 'Departure date is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      {errors.departureDate && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureDate.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Departure From & Destination To */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MapPin className="inline h-4 w-4 mr-1 text-blue-600" />
                        Departure From *
                      </label>
                      <input
                        type="text"
                        {...register('departureFrom', { required: 'Departure location is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter departure city/airport"
                      />
                      {errors.departureFrom && (
                        <p className="text-red-500 text-xs mt-1">{errors.departureFrom.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MapPin className="inline h-4 w-4 mr-1 text-blue-600" />
                        Destination To *
                      </label>
                      <input
                        type="text"
                        {...register('destinationTo', { required: 'Destination is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter destination city/airport"
                      />
                      {errors.destinationTo && (
                        <p className="text-red-500 text-xs mt-1">{errors.destinationTo.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Type of Fare */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type of Fare *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex items-center space-x-3 p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all">
                        <input
                          type="radio"
                          {...register('fareType', { required: 'Please select fare type' })}
                          value="seafarer"
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <CheckCircle className={`h-5 w-5 flex-shrink-0 ${fareType === 'seafarer' ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className="text-sm text-gray-700 font-medium">Seafarer Fare</span>
                      </label>
                      
                      <label className="flex items-center space-x-3 p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all">
                        <input
                          type="radio"
                          {...register('fareType', { required: 'Please select fare type' })}
                          value="standard"
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <CheckCircle className={`h-5 w-5 flex-shrink-0 ${fareType === 'standard' ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className="text-sm text-gray-700 font-medium">Standard Fare</span>
                      </label>
                    </div>
                    {errors.fareType && (
                      <p className="text-red-500 text-xs mt-1">{errors.fareType.message}</p>
                    )}
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      {...register('additionalNotes')}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                      placeholder="Enter any additional notes or special requirements"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => navigate(isAdmin ? '/admin/flight-requests' : `${basePath}/requests`)}
                      className="w-full sm:w-auto px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 font-medium shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4" />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrewFlightRequest;

