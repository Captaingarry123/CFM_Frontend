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
    allowances: (() => {
      const profileAllowances = profile?.allowances || [];
      console.log('[FORM INIT] Profile allowances:', profileAllowances);
      const mapped = profileAllowances.map(a => {
        // Handle both populated and non-populated allowance objects
        const allowanceId = a.allowance?._id || a.allowance || '';
        return {
          allowance: allowanceId,
          name: a.name || a.allowance?.name || '',
          code: a.code || a.allowance?.code || '',
          amount: a.amount || 0,
          effectiveFrom: a.effectiveFrom ? new Date(a.effectiveFrom).toISOString().split('T')[0] : '',
          effectiveTo: a.effectiveTo ? new Date(a.effectiveTo).toISOString().split('T')[0] : ''
        };
      });
      console.log('[FORM INIT] Mapped allowances:', mapped);
      return mapped;
    })(),
    deductions: (() => {
      const profileDeductions = profile?.deductions || [];
      console.log('[FORM INIT] Profile deductions:', profileDeductions);
      // Initialize with standard deductions if profile doesn't have them
      const standardDeductions = [
        { name: 'ALLOTMENT', amount: 0 },
        { name: 'SALARY ADVANCE', amount: 0 },
        { name: 'REISSUANCE TICKET', amount: 0 },
        { name: 'OTHER DEDUCTIONS', amount: 0 }
      ];
      
      if (profileDeductions.length === 0) {
        return standardDeductions;
      }
      
      // Map existing deductions, fill in missing standard ones
      const deductionMap = {};
      profileDeductions.forEach(d => {
        const name = (d.name || '').toUpperCase().trim();
        deductionMap[name] = d.amount || 0;
      });
      
      return standardDeductions.map(std => ({
        name: std.name,
        amount: deductionMap[std.name] || std.amount
      }));
    })()
  });
  const [allowances, setAllowances] = useState([]);
  const [payrollCountries, setPayrollCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPayrollCountries();
  }, []);

  useEffect(() => {
    if (formData.payrollCountry) {
      console.log('[USE EFFECT] Fetching allowances for payrollCountry:', formData.payrollCountry);
      fetchAllowances();
    } else {
      console.log('[USE EFFECT] No payrollCountry set, skipping allowance fetch');
    }
  }, [formData.payrollCountry]);

  // Also fetch allowances if profile already has payrollCountry
  useEffect(() => {
    if (profile?.payrollCountry && !formData.payrollCountry) {
      const countryId = profile.payrollCountry._id || profile.payrollCountry;
      console.log('[USE EFFECT] Profile has payrollCountry, fetching allowances:', countryId);
      fetchAllowancesForCountry(countryId);
    }
  }, [profile]);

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
    if (!formData.payrollCountry) {
      console.warn('[FETCH ALLOWANCES] No payrollCountry set');
      return;
    }
    try {
      console.log('[FETCH ALLOWANCES] Fetching allowances for payrollCountry:', formData.payrollCountry);
      const response = await getAllowances({
        payrollCountry: formData.payrollCountry,
        status: 'active'
      });
      // Backend returns array directly, not wrapped in data property
      const fetchedAllowances = Array.isArray(response.data) ? response.data : (Array.isArray(response) ? response : []);
      console.log('[FETCH ALLOWANCES] Full response:', response);
      console.log('[FETCH ALLOWANCES] Received allowances:', fetchedAllowances);
      setAllowances(fetchedAllowances);
      if (fetchedAllowances.length === 0) {
        console.warn('[FETCH ALLOWANCES] No allowances found for payroll country:', formData.payrollCountry);
        toast.error('No allowances configured for this payroll country. Please contact administrator to add DP, HARDSHIP, FOOD, ACTING, and HSC allowances.');
      }
    } catch (error) {
      console.error('[FETCH ALLOWANCES] Error fetching allowances:', error);
      console.error('[FETCH ALLOWANCES] Error details:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to load allowances');
    }
  };

  const fetchAllowancesForCountry = async (countryId) => {
    if (!countryId) {
      console.warn('[FETCH ALLOWANCES] No countryId provided');
      return;
    }
    try {
      console.log('[FETCH ALLOWANCES] Fetching allowances for countryId:', countryId);
      const response = await getAllowances({
        payrollCountry: countryId,
        status: 'active'
      });
      // Backend returns array directly, not wrapped in data property
      const fetchedAllowances = Array.isArray(response.data) ? response.data : (Array.isArray(response) ? response : []);
      console.log('[FETCH ALLOWANCES] Full response:', response);
      console.log('[FETCH ALLOWANCES] Received allowances:', fetchedAllowances);
      setAllowances(fetchedAllowances);
      if (fetchedAllowances.length === 0) {
        console.warn('[FETCH ALLOWANCES] No allowances found for payroll country:', countryId);
      }
    } catch (error) {
      console.error('[FETCH ALLOWANCES] Error fetching allowances:', error);
      console.error('[FETCH ALLOWANCES] Error details:', error.response?.data || error.message);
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

    // Filter out empty allowances (amount = 0) and ensure name/code are set for payslip
    // Allow allowances with code even if ID is missing (backend will find/create by code)
    console.log('[FORM SUBMIT] FormData allowances before filter:', formData.allowances);
    const filteredAllowances = formData.allowances
      .filter(allowance => {
        // Must have code (for backend to find/create allowance)
        const hasCode = allowance.code && allowance.code.toString().trim() !== '';
        // Must have amount > 0
        const hasValidAmount = allowance.amount && Number(allowance.amount) > 0;
        // Allow if has code and amount, even if allowance ID is missing (backend will handle it)
        const isValid = hasCode && hasValidAmount;
        console.log(`[FORM SUBMIT] Allowance ${allowance.name || allowance.code || 'unknown'}: hasCode=${hasCode}, hasValidAmount=${hasValidAmount}, amount=${allowance.amount}, isValid=${isValid}`);
        return isValid;
      })
      .map(allowance => {
        // Ensure name is set for payslip display
        if (!allowance.name && allowance.code) {
          allowance.name = allowance.code + ' ALLOWANCE';
        }
        return allowance;
      });
    console.log('[FORM SUBMIT] Filtered allowances:', filteredAllowances);

    // Filter out deductions with amount = 0
    const filteredDeductions = (formData.deductions || [])
      .filter(deduction => {
        const amount = Number(deduction.amount || 0);
        return amount > 0 && deduction.name && deduction.name.trim() !== '';
      })
      .map(deduction => ({
        name: (deduction.name || '').toUpperCase().trim(),
        amount: Number(deduction.amount || 0)
      }));
    console.log('[FORM SUBMIT] Filtered deductions:', filteredDeductions);

    onSubmit({
      ...formData,
      allowances: filteredAllowances,
      deductions: filteredDeductions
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

      {/* Allowances - All 5 allowances shown as checkboxes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Allowances (Optional)
        </label>
        <div className="space-y-3">
          {[
            { code: 'DP', name: 'DP ALLOWANCE' },
            { code: 'HARDSHIP', name: 'HARDSHIP ALLOWANCE' },
            { code: 'FOOD', name: 'FOOD ALLOWANCE' },
            { code: 'ACTING', name: 'ACTING ALLOWANCE' },
            { code: 'HSC', name: 'HSC ALLOWANCE' }
          ].map((allowanceType, index) => {
            // Find existing allowance for this type
            const existingAllowanceIndex = formData.allowances.findIndex(
              a => {
                const allowanceName = (a.name || '').toUpperCase();
                const allowanceCode = (a.code || '').toUpperCase();
                return allowanceName.includes(allowanceType.code) || 
                       allowanceCode === allowanceType.code ||
                       allowanceName === allowanceType.name;
              }
            );
            const existingAllowance = existingAllowanceIndex >= 0 ? formData.allowances[existingAllowanceIndex] : null;
            const isSelected = existingAllowanceIndex >= 0; // Checkbox checked if allowance exists in array

            return (
              <div key={index} className="border p-3 rounded-lg space-y-2">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => {
                      if (e.target.checked) {
                        // Find allowance from fetched allowances
                        const fetchedAllowance = allowances.find(a => {
                          const aName = (a.name || '').toUpperCase();
                          const aCode = (a.code || '').toUpperCase();
                          const typeCode = allowanceType.code.toUpperCase();
                          const typeName = allowanceType.name.toUpperCase();
                          return aName.includes(typeCode) || 
                                 aCode === typeCode ||
                                 aName === typeName ||
                                 aCode.includes(typeCode);
                        });
                        
                        console.log(`[CHECKBOX] Checked ${allowanceType.name}, fetchedAllowance:`, fetchedAllowance);
                        console.log(`[CHECKBOX] Available allowances:`, allowances);
                        
                        if (existingAllowanceIndex >= 0) {
                          // Update existing - ensure allowance ID is set if missing
                          const newAllowances = [...formData.allowances];
                          const existing = newAllowances[existingAllowanceIndex];
                          if (!existing.allowance && fetchedAllowance?._id) {
                            existing.allowance = fetchedAllowance._id;
                          }
                          newAllowances[existingAllowanceIndex] = {
                            ...existing,
                            amount: existing.amount || 0
                          };
                          console.log(`[CHECKBOX] Updated existing allowance:`, newAllowances[existingAllowanceIndex]);
                          setFormData({ ...formData, allowances: newAllowances });
                        } else {
                          // Add new - try to find allowance ID, but allow without it if not found
                          // Backend will try to find/create it by code when saving
                          let allowanceId = '';
                          if (fetchedAllowance?._id) {
                            allowanceId = fetchedAllowance._id;
                            console.log(`[CHECKBOX] Found allowance ID: ${allowanceId} for ${allowanceType.name}`);
                          } else {
                            console.warn(`[CHECKBOX] Allowance ${allowanceType.name} not found in fetched allowances. Will try to find by code when saving.`);
                            // Don't show error - allow user to proceed, backend will handle it
                            // toast.warning(`Allowance ${allowanceType.name} will be created automatically when you save.`);
                          }
                          const newAllowance = {
                            allowance: allowanceId, // Can be empty - backend will find/create by code
                            name: allowanceType.name,
                            code: allowanceType.code,
                            amount: 0, // Start with 0, user enters amount
                            effectiveFrom: '',
                            effectiveTo: ''
                          };
                          console.log(`[CHECKBOX] Adding new allowance:`, newAllowance);
                          setFormData({
                            ...formData,
                            allowances: [
                              ...formData.allowances,
                              newAllowance
                            ]
                          });
                        }
                      } else {
                        // Remove allowance
                        if (existingAllowanceIndex >= 0) {
                          const newAllowances = formData.allowances.filter((_, i) => i !== existingAllowanceIndex);
                          setFormData({ ...formData, allowances: newAllowances });
                        }
                      }
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="flex-1 text-sm font-medium text-gray-700 cursor-pointer">
                    {allowanceType.name}
                  </label>
                </div>
                {isSelected && (
                  <>
                    <div className="flex gap-2 items-center">
                      <label className="text-xs font-medium text-gray-600 w-24">Amount:</label>
                      <Input
                        type="number"
                        value={existingAllowance?.amount || 0}
                        onChange={(e) => {
                          const newAllowances = [...formData.allowances];
                          if (existingAllowanceIndex >= 0) {
                            const existing = newAllowances[existingAllowanceIndex];
                            // Ensure allowance ID is preserved when updating amount
                            // If ID is missing, try to find it, but don't block user from entering amount
                            if (!existing.allowance || existing.allowance === '') {
                              const fetchedAllowance = allowances.find(a => {
                                const aName = (a.name || '').toUpperCase();
                                const aCode = (a.code || '').toUpperCase();
                                const typeCode = allowanceType.code.toUpperCase();
                                return aName.includes(typeCode) || aCode === typeCode;
                              });
                              if (fetchedAllowance?._id) {
                                existing.allowance = fetchedAllowance._id;
                                console.log(`[AMOUNT CHANGE] Set allowance ID: ${fetchedAllowance._id} for ${allowanceType.name}`);
                              } else {
                                // Don't show error - backend will find/create by code
                                console.warn(`[AMOUNT CHANGE] Allowance ${allowanceType.name} not found in fetched list. Backend will find/create by code.`);
                                // Ensure code is set so backend can find/create it
                                if (!existing.code) {
                                  existing.code = allowanceType.code;
                                }
                                if (!existing.name) {
                                  existing.name = allowanceType.name;
                                }
                              }
                            }
                            newAllowances[existingAllowanceIndex] = {
                              ...existing,
                              amount: parseFloat(e.target.value) || 0
                            };
                            console.log(`[AMOUNT CHANGE] Updated allowance:`, newAllowances[existingAllowanceIndex]);
                          }
                          setFormData({ ...formData, allowances: newAllowances });
                        }}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        className="flex-1"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Effective From (Optional)
                        </label>
                        <Input
                          type="date"
                          value={existingAllowance?.effectiveFrom || ''}
                          onChange={(e) => {
                            const newAllowances = [...formData.allowances];
                            if (existingAllowanceIndex >= 0) {
                              newAllowances[existingAllowanceIndex] = {
                                ...newAllowances[existingAllowanceIndex],
                                effectiveFrom: e.target.value
                              };
                            }
                            setFormData({ ...formData, allowances: newAllowances });
                          }}
                          className="text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Effective To (Optional)
                        </label>
                        <Input
                          type="date"
                          value={existingAllowance?.effectiveTo || ''}
                          onChange={(e) => {
                            const newAllowances = [...formData.allowances];
                            if (existingAllowanceIndex >= 0) {
                              newAllowances[existingAllowanceIndex] = {
                                ...newAllowances[existingAllowanceIndex],
                                effectiveTo: e.target.value
                              };
                            }
                            setFormData({ ...formData, allowances: newAllowances });
                          }}
                          className="text-sm"
                        />
                      </div>
                    </div>
                    {(existingAllowance?.effectiveFrom || existingAllowance?.effectiveTo) && (
                      <p className="text-xs text-gray-500">
                        Allowance will be prorated based on effective dates
                      </p>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Deductions Section */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Deductions (Optional)
        </label>
        <div className="space-y-3">
          {[
            { name: 'ALLOTMENT' },
            { name: 'SALARY ADVANCE' },
            { name: 'REISSUANCE TICKET' },
            { name: 'OTHER DEDUCTIONS' }
          ].map((deductionType, index) => {
            const existingDeduction = formData.deductions.find(
              d => (d.name || '').toUpperCase().trim() === deductionType.name.toUpperCase()
            );
            const deductionAmount = existingDeduction?.amount || 0;

            return (
              <div key={index} className="border p-3 rounded-lg">
                <div className="flex gap-2 items-center">
                  <label className="text-sm font-medium text-gray-700 w-40">
                    {deductionType.name}:
                  </label>
                  <Input
                    type="number"
                    value={deductionAmount}
                    onChange={(e) => {
                      const newDeductions = [...formData.deductions];
                      const existingIndex = newDeductions.findIndex(
                        d => (d.name || '').toUpperCase().trim() === deductionType.name.toUpperCase()
                      );
                      
                      if (existingIndex >= 0) {
                        newDeductions[existingIndex] = {
                          ...newDeductions[existingIndex],
                          amount: parseFloat(e.target.value) || 0
                        };
                      } else {
                        newDeductions.push({
                          name: deductionType.name,
                          amount: parseFloat(e.target.value) || 0
                        });
                      }
                      
                      setFormData({ ...formData, deductions: newDeductions });
                    }}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="flex-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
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

