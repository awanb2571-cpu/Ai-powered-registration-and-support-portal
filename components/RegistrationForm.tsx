
import React, { useState } from 'react';
import { UserRegistration, Language, ProgramType } from '../types';
import { TRANSLATIONS, PROGRAMS } from '../constants';
import { User, CreditCard, Mail, Phone, MapPin, BookOpen, CheckCircle2 } from 'lucide-react';

interface Props {
  lang: Language;
  onRegister: (data: UserRegistration) => void;
}

const RegistrationForm: React.FC<Props> = ({ lang, onRegister }) => {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState({
    fullName: '',
    cnic: '',
    email: '',
    phone: '',
    address: '',
    program: PROGRAMS[0]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName) newErrors.fullName = 'Required';
    if (!/^\d{5}-\d{7}-\d{1}$/.test(formData.cnic)) newErrors.cnic = 'Invalid CNIC (12345-1234567-1)';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!/^\d{11}$/.test(formData.phone)) newErrors.phone = 'Invalid phone (11 digits)';
    if (!formData.address) newErrors.address = 'Required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const newUser: UserRegistration = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        issueDate: new Date().toLocaleDateString()
      };
      onRegister(newUser);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-emerald-50">
      <h2 className={`text-2xl font-bold text-emerald-900 mb-6 flex items-center gap-2 ${lang === Language.UR ? 'flex-row-reverse font-urdu' : ''}`}>
        <CheckCircle2 className="text-emerald-600" />
        {t.title}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="relative">
          <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
            {t.fullName}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.fullName ? 'border-red-300' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
              placeholder="John Doe"
            />
          </div>
        </div>

        {/* CNIC */}
        <div className="relative">
          <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
            {t.cnic}
          </label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={formData.cnic}
              onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
              className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.cnic ? 'border-red-300' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
              placeholder="42101-1234567-1"
            />
          </div>
          {errors.cnic && <p className="text-[10px] text-red-500 mt-1">{errors.cnic}</p>}
        </div>

        {/* Email & Phone Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
              {t.email}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-300' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
                placeholder="email@example.com"
              />
            </div>
          </div>
          <div className="relative">
            <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
              {t.phone}
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.phone ? 'border-red-300' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
                placeholder="03001234567"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="relative">
          <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
            {t.address}
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
            <textarea
              rows={2}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${errors.address ? 'border-red-300' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
              placeholder="Your full address"
            />
          </div>
        </div>

        {/* Program */}
        <div className="relative">
          <label className={`block text-xs font-semibold text-slate-500 mb-1 ${lang === Language.UR ? 'text-right font-urdu' : ''}`}>
            {t.program}
          </label>
          <div className="relative">
            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select
              value={formData.program}
              onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              className={`w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none transition-all ${lang === Language.UR ? 'text-right' : ''}`}
            >
              {PROGRAMS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className={`w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-200 transition-all transform hover:-translate-y-1 active:scale-95 mt-4 ${lang === Language.UR ? 'font-urdu' : ''}`}
        >
          {t.submit}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
