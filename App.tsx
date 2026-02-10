
import React, { useState, useEffect } from 'react';
import { Language, UserRegistration, FAQ } from './types';
import { TRANSLATIONS, DEFAULT_FAQS } from './constants';
import RegistrationForm from './components/RegistrationForm';
import IDCard from './components/IDCard';
import LanguageToggle from './components/LanguageToggle';
import { ShieldCheck, Users, HelpCircle, LayoutDashboard, Search } from 'lucide-react';

// Declaration for Dialogflow custom element using module augmentation to extend React's JSX.
// This prevents shadowing the entire JSX.IntrinsicElements namespace and fixes "Property does not exist" errors for standard HTML tags.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'df-messenger': any;
    }
  }
}

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  const [registeredUser, setRegisteredUser] = useState<UserRegistration | null>(null);
  const [view, setView] = useState<'home' | 'admin'>('home');
  const [allUsers, setAllUsers] = useState<UserRegistration[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>(DEFAULT_FAQS);
  const [searchTerm, setSearchTerm] = useState('');

  // Load from local storage on mount (simulating database retrieval)
  useEffect(() => {
    const saved = localStorage.getItem('saylani_users');
    if (saved) setAllUsers(JSON.parse(saved));
  }, []);

  const handleRegister = (user: UserRegistration) => {
    const updated = [...allUsers, user];
    setAllUsers(updated);
    localStorage.setItem('saylani_users', JSON.stringify(updated));
    setRegisteredUser(user);
    // Simulate API notification to social services
    console.log(`Sending ID ${user.id} to ${user.phone} via WhatsApp...`);
  };

  const filteredFaqs = faqs.filter(f => 
    f.question.en.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.question.ur.includes(searchTerm)
  );

  return (
    <div className={`min-h-screen pb-24 ${lang === Language.UR ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <ShieldCheck size={32} />
            </div>
            <div>
              <h1 className={`text-xl font-black text-emerald-900 leading-tight ${lang === Language.UR ? 'font-urdu' : ''}`}>
                {TRANSLATIONS[lang].title}
              </h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                Saylani Welfare Trust
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
                onClick={() => setView(view === 'home' ? 'admin' : 'home')}
                className="hidden sm:flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
                {view === 'home' ? <LayoutDashboard size={18}/> : <Users size={18}/>}
                <span>{view === 'home' ? TRANSLATIONS[lang].admin : 'Home'}</span>
            </button>
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {view === 'home' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Content: Form or Generated ID Card */}
            <div className="lg:col-span-7">
              {registeredUser ? (
                <IDCard 
                    user={registeredUser} 
                    lang={lang} 
                    onDone={() => setRegisteredUser(null)} 
                />
              ) : (
                <RegistrationForm lang={lang} onRegister={handleRegister} />
              )}
            </div>

            {/* Right Content: Stats & FAQ */}
            <div className="lg:col-span-5 space-y-8">
              {/* Quick Stats Card */}
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-6 rounded-2xl text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                    <h3 className={`text-lg font-bold ${lang === Language.UR ? 'font-urdu' : ''}`}>Impact Overview</h3>
                    <Users className="opacity-40" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-3xl font-black">2.5M+</p>
                        <p className="text-[10px] opacity-70 uppercase">Daily Meals</p>
                    </div>
                    <div>
                        <p className="text-3xl font-black">500k+</p>
                        <p className="text-[10px] opacity-70 uppercase">Certifications</p>
                    </div>
                </div>
              </div>

              {/* FAQ Section with Search */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-6">
                    <h3 className={`text-lg font-bold text-slate-800 flex items-center gap-2 ${lang === Language.UR ? 'font-urdu' : ''}`}>
                        <HelpCircle className="text-emerald-600" size={20} />
                        {TRANSLATIONS[lang].faqs}
                    </h3>
                </div>

                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="Search questions..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>

                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {filteredFaqs.map(faq => (
                    <details key={faq.id} className="group bg-slate-50 rounded-xl border border-slate-100 open:bg-white open:ring-1 open:ring-emerald-500 transition-all">
                      <summary className={`p-4 cursor-pointer font-semibold text-sm text-slate-700 list-none flex justify-between items-center ${lang === Language.UR ? 'font-urdu text-right' : ''}`}>
                        {faq.question[lang]}
                        <span className="text-emerald-500 group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <div className={`px-4 pb-4 text-sm text-slate-500 leading-relaxed ${lang === Language.UR ? 'font-urdu text-right' : ''}`}>
                        {faq.answer[lang]}
                      </div>
                    </details>
                  ))}
                  {filteredFaqs.length === 0 && (
                      <p className="text-center text-slate-400 text-sm py-4">No matching questions found.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Admin View for managing registrations */
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800">Admin Management Panel</h2>
              <button onClick={() => setView('home')} className="px-4 py-2 text-emerald-600 font-bold border border-emerald-600 rounded-lg hover:bg-emerald-50">
                Back to Portal
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-sm">
                    <th className="py-4 font-semibold">Reg ID</th>
                    <th className="py-4 font-semibold">Full Name</th>
                    <th className="py-4 font-semibold">Program</th>
                    <th className="py-4 font-semibold">Phone</th>
                    <th className="py-4 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {allUsers.length > 0 ? allUsers.map(u => (
                    <tr key={u.id} className="text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                      <td className="py-4 font-mono font-bold text-emerald-600">{u.id}</td>
                      <td className="py-4">{u.fullName}</td>
                      <td className="py-4">
                        <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md text-[10px] font-bold uppercase">
                          {u.program}
                        </span>
                      </td>
                      <td className="py-4">{u.phone}</td>
                      <td className="py-4">{u.issueDate}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-400">No registrations found yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Dialogflow Messenger Integration using the custom element defined in augmentation */}
      <df-messenger
        intent="WELCOME"
        chat-title="Saylani-Chatbot"
        agent-id="2a3c0518-9c49-4793-81ee-96a217afbc19"
        language-code="en"
      ></df-messenger>

      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-400 text-sm">© 2026 Saylani Welfare Trust. Powered by AI Studio.</p>
            <div className="flex justify-center gap-6 mt-4">
                <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-xs font-medium">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-xs font-medium">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-xs font-medium">WhatsApp Support</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
