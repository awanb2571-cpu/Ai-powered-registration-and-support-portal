
import React, { useRef, useEffect } from 'react';
import { UserRegistration, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Download, RefreshCw } from 'lucide-react';

interface Props {
  user: UserRegistration;
  lang: Language;
  onDone: () => void;
}

const IDCard: React.FC<Props> = ({ user, lang, onDone }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Gradient
    const grad = ctx.createLinearGradient(0, 0, 400, 250);
    grad.addColorStop(0, '#006400');
    grad.addColorStop(1, '#003366');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 400, 250);

    // Header Stripe
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 400, 15);

    // Text Content
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('SAYLANI WELFARE', 20, 50);
    
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText('DIGITAL STUDENT IDENTITY', 20, 68);

    // Main Info
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Arial';
    ctx.fillText(user.fullName.toUpperCase(), 20, 110);
    
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText(`ID: ${user.id}`, 20, 130);
    ctx.fillText(`CNIC: ${user.cnic}`, 20, 145);
    ctx.fillText(`PROG: ${user.program}`, 20, 160);
    ctx.fillText(`ISSUED: ${user.issueDate}`, 20, 175);

    // Profile Placeholder
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(280, 50, 100, 120);
    ctx.strokeStyle = 'white';
    ctx.strokeRect(280, 50, 100, 120);
    ctx.fillStyle = 'white';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('PHOTO', 330, 115);

    // QR Code Placeholder
    ctx.textAlign = 'left';
    ctx.fillStyle = 'white';
    ctx.fillRect(320, 180, 50, 50);
    ctx.fillStyle = 'black';
    // Fake QR pattern
    for(let i=0; i<5; i++) {
        for(let j=0; j<5; j++) {
            if(Math.random() > 0.5) ctx.fillRect(320 + i*10, 180 + j*10, 10, 10);
        }
    }

    // Border
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.strokeRect(5, 5, 390, 240);
  }, [user]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `Saylani_ID_${user.id}.png`;
    link.href = url;
    link.click();
  };

  return (
    <div className="flex flex-col items-center bg-white p-8 rounded-3xl shadow-2xl border border-emerald-100 max-w-lg mx-auto animate-in zoom-in-95 duration-300">
      <div className="bg-emerald-100 p-3 rounded-full mb-4">
          <RefreshCw className="text-emerald-600 animate-spin-slow" size={32} />
      </div>
      <h2 className={`text-2xl font-bold text-emerald-900 mb-2 ${lang === Language.UR ? 'font-urdu' : ''}`}>
        {t.successMsg}
      </h2>
      <p className="text-slate-500 text-sm mb-6 text-center">Your digital identity has been generated and queued for WhatsApp/Email notification.</p>
      
      <div className="relative group">
        <canvas 
            ref={canvasRef} 
            width={400} 
            height={250} 
            className="rounded-xl shadow-2xl border-4 border-emerald-50 max-w-full h-auto"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
            <p className="text-white font-medium">Digital ID Preview</p>
        </div>
      </div>

      <div className="flex gap-4 mt-8 w-full">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95"
        >
          <Download size={20} />
          {t.downloadID}
        </button>
        <button
          onClick={onDone}
          className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all active:scale-95"
        >
          {t.back}
        </button>
      </div>
    </div>
  );
};

export default IDCard;
