
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Globe } from 'lucide-react';

interface Props {
  lang: Language;
  setLang: (lang: Language) => void;
}

const LanguageToggle: React.FC<Props> = ({ lang, setLang }) => {
  return (
    <button
      onClick={() => setLang(lang === Language.EN ? Language.UR : Language.EN)}
      className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm hover:shadow-md transition-all text-sm font-medium text-slate-700"
    >
      <Globe size={16} className="text-emerald-600" />
      <span className={lang === Language.UR ? 'font-urdu' : ''}>
        {TRANSLATIONS[lang].language}
      </span>
    </button>
  );
};

export default LanguageToggle;
