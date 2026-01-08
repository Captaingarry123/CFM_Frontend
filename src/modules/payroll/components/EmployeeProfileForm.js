import React, { useState, useEffect } from 'react';
import { Input, Dropdown, Button } from '../../../components/common';
import { getAllowances, getPayrollCountries } from '../services/payrollApi';
import toast from 'react-hot-toast';

const EmployeeProfileForm = ({ profile, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    crew: profile?.crew?._id || profile?.crew || '',
    payrollCountry: profile?.payrollCountry?._id || profile?.payrollCountry || '',
    nationality: profile?.nationality || 'Saudi',
    iqamaNumber: profile?.iqamaNumber || '',
    passportNumber: profile?.passportNumber || '',
    iban: profile?.iban || '',
    basicSalary: profile?.basicSalary || '',
    joinDate: profile?.joinDate ? new Date(profile.joinDate).toISOString().split('T')[0] : '',
    terminationDate: profile?.terminationDate ? new Date(profile.terminationDate).toISOString().split('T')[0] : '',
    eosEligible: profile?.eosEligible !== undefined ? profile.eosEligible : true,
    allowances: profile?.allowances?.map(a => ({
      ...a,
      effectiveFrom: a.effectiveFrom ? new Date(a.effectiveFrom).toISOString().split('T')[0] : '',
      effectiveTo: a.effectiveTo ? new Date(a.effectiveTo).toISOString().split('T')[0] : ''
    })) || []
  });
  const [allowances, setAllowances] = useState([]);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPayrollCountries();
  }, []);

  useEffect(() => {
    if (formData.payrollCountry) {
      fetchAllowances();
    }
  }, [formData.payrollCountry]);

  const fetchPayrollCountries = async () => {
    try {
      setLoading(true);
      const response = await getPayrollCountries();
      console.log('Payroll countries response:', response);
      // Backend returns array directly, not wrapped in data property
      const countries = Array.isArray(response.data) ? response.data : (Array.isArray(response) ? response : []);
      console.log('Payroll countries parsed:', countries);
      setPayrollCountries(countries);
      if (countries.length === 0) {
        console.warn('No payroll countries found in response');
        toast.error('No payroll countries found. Please contact administrator.');
      }
    } catch (error) {
      console.error('Error fetching payroll countries:', error);
      console.error('Error details:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to load payroll countries');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllowances = async () => {
    try {
      const response = await getAllowances({
        payrollCountry: formData.payrollCountry,
        status: 'active'
      });
      setAllowances(response.data || []);
    } catch (error) {
      console.error('Error fetching allowances:', error);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleCountryChange = (value) => {
    // Parse value if it contains nationality (format: countryId_nationality)
    if (value && value.includes('_')) {
      const [countryId, nationality] = value.split('_');
      setFormData({ 
        ...formData, 
        payrollCountry: countryId,
        nationality: nationality 
      });
    } else {
      handleChange('payrollCountry', value);
    }
  };

  const handleAllowanceChange = (index, field, value) => {
    const newAllowances = [...formData.allowances];
    newAllowances[index] = { ...newAllowances[index], [field]: value };
    setFormData({ ...formData, allowances: newAllowances });
  };

  const addAllowance = () => {
    setFormData({
      ...formData,
      allowances: [...formData.allowances, { allowance: '', amount: 0, effectiveFrom: '', effectiveTo: '' }]
    });
  };

  const removeAllowance = (index) => {
    const newAllowances = formData.allowances.filter((_, i) => i !== index);
    setFormData({ ...formData, allowances: newAllowances });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.crew) {
      toast.error('Please select a crew member');
      return;
    }
    if (!formData.payrollCountry) {
      toast.error('Please select a payroll country');
      return;
    }
    if (formData.nationality === 'Saudi' && !formData.iqamaNumber) {
      toast.error('Iqama number is required for Saudi employees');
      return;
    }
    if (formData.nationality === 'Saudi' && formData.iqamaNumber && formData.iqamaNumber.length !== 10) {
      toast.error('Iqama number must be exactly 10 digits');
      return;
    }
    if (formData.nationality === 'Expat' && !formData.passportNumber) {
      toast.error('Passport number is required for Expat employees');
      return;
    }
    if (!formData.iban) {
      toast.error('IBAN is required');
      return;
    }
    if (!formData.basicSalary || formData.basicSalary <= 0) {
      toast.error('Basic salary must be greater than 0');
      return;
    }
    if (!formData.joinDate) {
      toast.error('Join date is required');
      return;
    }

    // Filter out empty allowances before submitting
    const filteredAllowances = formData.allowances.filter(
      allowance => allowance.allowance && allowance.allowance.trim() !== ''
    );

    onSubmit({
      ...formData,
      allowances: filteredAllowances
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Crew Member *
          </label>
          <Input
            type="text"
            value={formData.crew}
            onChange={(e) => handleChange('crew', e.target.value)}
            placeholder="Crew ID"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payroll Country *
          </label>
          {loading ? (
            <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm">
              Loading countries...
            </div>
          ) : (
            <Dropdown
              value={formData.payrollCountry ? `${formData.payrollCountry}_${formData.nationality || 'Saudi'}` : ''}
              onChange={(value) => {
                // Parse value if it contains nationality (format: countryId_nationality)
                if (value && value.includes('_')) {
                  const [countryId, nationality] = value.split('_');
                  setFormData({ 
                    ...formData, 
                    payrollCountry: countryId,
                    nationality: nationality 
                  });
                } else {
                  handleChange('payrollCountry', value);
                }
              }}
              options={[
                { label: 'Select Payroll Country & Nationality', value: '' },
                ...(payrollCountries.length > 0 
                  ? payrollCountries.flatMap(country => {
                      // For Saudi Arabia, show both Saudi and Expat options
                      if (country.code === 'SA') {
                        return [
                          {
                            label: `${country.name} (${country.code}) - Saudi`,
                            value: `${country._id || country.id}_Saudi`
                          },
                          {
                            label: `${country.name} (${country.code}) - Expat`,
                            value: `${country._id || country.id}_Expat`
                          }
                        ];
                      } else {
                        // For other countries, show default option with Expat
                        return [{
                          label: `${country.name} (${country.code}) - Expat`,
                          value: `${country._id || country.id}_Expat`
                        }];
                      }
                    })
                  : [{ label: 'No countries available', value: '', disabled: true }]
                )
              ]}
              required
            />
          )}
          {payrollCountries.length === 0 && !loading && (
            <p className="text-xs text-red-500 mt-1">No payroll countries found. Please contact administrator.</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationality *
          </label>
          <Dropdown
            value={formData.nationality}
            onChange={(value) => handleChange('nationality', value)}
            options={[
              { label: 'Saudi', value: 'Saudi' },
              { label: 'Expat', value: 'Expat' }
            ]}
            required
          />
        </div>

        {formData.nationality === 'Saudi' ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Iqama Number *
            </label>
            <Input
              type="text"
              value={formData.iqamaNumber}
              onChange={(e) => handleChange('iqamaNumber', e.target.value)}
              placeholder="10 digits"
              maxLength={10}
              required
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Passport Number *
            </label>
            <Input
              type="text"
              value={formData.passportNumber}
              onChange={(e) => handleChange('passportNumber', e.target.value)}
              placeholder="Passport number"
              required
            />
          </div>
        )}

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
               IBAN *
             </label>
             <Input
               type="text"
               value={formData.iban}
               onChange={(e) => {
                 let value = e.target.value.toUpperCase().replace(/\s/g, '');
                 // Auto-add SA prefix if user starts typing numbers
                 if (value && !value.startsWith('SA') && /^\d/.test(value)) {
                   value = 'SA' + value;
                 }
                 // Limit to 24 characters (SA + 22 digits)
                 if (value.length > 24) {
                   value = value.substring(0, 24);
                 }
                 // Only allow SA followed by digits
                 if (value && !/^SA\d*$/.test(value)) {
                   return; // Don't update if invalid format
                 }
                 handleChange('iban', value);
               }}
               placeholder="SA1700123456789012345678"
               maxLength={24}
               required
             />
             <p className="text-xs text-gray-500 mt-1">
               Format: SA followed by 22 digits (e.g., SA1700123456789012345678)
             </p>
           </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Basic Salary *
          </label>
          <Input
            type="number"
            value={formData.basicSalary}
            onChange={(e) => handleChange('basicSalary', parseFloat(e.target.value))}
            placeholder="0.00"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Join Date *
          </label>
          <Input
            type="date"
            value={formData.joinDate}
            onChange={(e) => handleChange('joinDate', e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Termination Date (Optional)
          </label>
          <Input
            type="date"
            value={formData.terminationDate}
            onChange={(e) => {
              handleChange('terminationDate', e.target.value);
              // Auto-update status if termination date is set
              if (e.target.value) {
                const termDate = new Date(e.target.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                termDate.setHours(0, 0, 0, 0);
                if (termDate <= today) {
                  toast.info('Employee status will be set to terminated');
                }
              }
            }}
          />
          <p className="text-xs text-gray-500 mt-1">
            Set termination date if employee has left. Status will automatically update.
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.eosEligible}
              onChange={(e) => handleChange('eosEligible', e.target.checked)}
            />
            <span className="text-sm font-medium text-gray-700">EOS Eligible</span>
          </label>
        </div>
      </div>

      {/* Allowances */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Allowances
          </label>
          <Button type="button" variant="ghost" size="sm" onClick={addAllowance}>
            Add Allowance
          </Button>
        </div>
        {formData.allowances.map((allowance, index) => (
          <div key={index} className="border p-3 rounded-lg mb-3 space-y-2">
            <div className="flex gap-2">
              <Dropdown
                value={allowance.allowance}
                onChange={(value) => handleAllowanceChange(index, 'allowance', value)}
                options={[
                  { label: 'Select Allowance', value: '' },
                  ...allowances.map(a => ({
                    label: `${a.name} (${a.code})`,
                    value: a._id
                  }))
                ]}
                className="flex-1"
              />
              <Input
                type="number"
                value={allowance.amount}
                onChange={(e) => handleAllowanceChange(index, 'amount', parseFloat(e.target.value))}
                placeholder="Amount"
                min="0"
                step="0.01"
                className="w-32"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeAllowance(index)}
              >
                Remove
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Effective From (Optional)
                </label>
                <Input
                  type="date"
                  value={allowance.effectiveFrom || ''}
                  onChange={(e) => handleAllowanceChange(index, 'effectiveFrom', e.target.value)}
                  className="text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Effective To (Optional)
                </label>
                <Input
                  type="date"
                  value={allowance.effectiveTo || ''}
                  onChange={(e) => handleAllowanceChange(index, 'effectiveTo', e.target.value)}
                  className="text-sm"
                />
              </div>
            </div>
            {(allowance.effectiveFrom || allowance.effectiveTo) && (
              <p className="text-xs text-gray-500">
                Allowance will be prorated based on effective dates
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? 'Saving...' : profile?._id ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
};

export default EmployeeProfileForm;

