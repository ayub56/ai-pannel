
import React, { useState } from 'react';
import { PROGRAMS } from '../constants';
import FaqSection from './FaqSection';
import type { UserData } from '../types';

interface RegistrationFormProps {
  onSuccess: (data: UserData) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<UserData>({
    fullName: '',
    cnic: '',
    email: '',
    phone: '',
    address: '',
    program: PROGRAMS[0],
  });

  const [errors, setErrors] = useState<Partial<Record<keyof UserData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof UserData, string>> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!/^\d{5}-\d{7}-\d$/.test(formData.cnic)) newErrors.cnic = 'CNIC must be in XXXXX-XXXXXXX-X format.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address.';
    if (!/^\d{11}$/.test(formData.phone)) newErrors.phone = 'Phone number must be 11 digits.';
    if (!formData.address.trim()) newErrors.address = 'Address is required.';
    if (!formData.program) newErrors.program = 'Please select a program.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof UserData]) {
        validate();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Mock API call to backend
      console.log('Submitting data to MongoDB via Node.js backend:', formData);
      setTimeout(() => {
        setIsSubmitting(false);
        onSuccess(formData);
      }, 1500); // Simulate network delay
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Student Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary" />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>
            <div>
                <label htmlFor="cnic" className="block text-sm font-medium text-gray-700">CNIC (e.g., 42101-1234567-1)</label>
                <input type="text" id="cnic" name="cnic" value={formData.cnic} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary" placeholder="XXXXX-XXXXXXX-X" />
                {errors.cnic && <p className="text-red-500 text-xs mt-1">{errors.cnic}</p>}
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
             <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number (e.g., 03001234567)</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary" placeholder="03XXXXXXXXX" />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
        </div>
        <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Full Address</label>
            <textarea id="address" name="address" rows={3} value={formData.address} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary"></textarea>
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>
        <div>
            <label htmlFor="program" className="block text-sm font-medium text-gray-700">Select Program</label>
            <select id="program" name="program" value={formData.program} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary">
                {PROGRAMS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.program && <p className="text-red-500 text-xs mt-1">{errors.program}</p>}
        </div>
        
        <button type="submit" disabled={isSubmitting} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400">
            {isSubmitting ? 'Submitting...' : 'Register & Generate ID'}
        </button>
      </form>
      <div className="mt-12">
        <FaqSection />
      </div>
    </div>
  );
};

export default RegistrationForm;
