
import React from 'react';
import { FAQ, ProgramType } from './types';

export const COLORS = {
  primary: '#006400', // Deep Green (Saylani Theme)
  secondary: '#003366', // Deep Blue
  accent: '#facc15' // Yellow
};

export const PROGRAMS = Object.values(ProgramType);

export const DEFAULT_FAQS: FAQ[] = [
  {
    id: '1',
    question: { en: 'What is Saylani Welfare?', ur: 'سیلانی ویلفیئر کیا ہے؟' },
    answer: { en: 'Saylani Welfare Trust is a non-profit organization providing various social services.', ur: 'سیلانی ویلفیئر ٹرسٹ ایک فلاحی ادارہ ہے جو مختلف سماجی خدمات فراہم کرتا ہے۔' }
  },
  {
    id: '2',
    question: { en: 'How to register for courses?', ur: 'کورسز کے لیے رجسٹریشن کیسے کریں؟' },
    answer: { en: 'You can register through our online portal by filling out the form.', ur: 'آپ فارم پُر کر کے ہمارے آن لائن پورٹل کے ذریعے رجسٹریشن کر سکتے ہیں۔' }
  },
  {
    id: '3',
    question: { en: 'Are courses free?', ur: 'کیا کورسز مفت ہیں؟' },
    answer: { en: 'Most of our technical courses are provided free of cost to eligible candidates.', ur: 'ہمارے زیادہ تر تکنیکی کورسز اہل امیدواروں کو مفت فراہم کیے جاتے ہیں۔' }
  }
];

export const TRANSLATIONS = {
  en: {
    title: 'Registration & Support System',
    subTitle: 'AI-Powered Portal',
    fullName: 'Full Name',
    cnic: 'CNIC (e.g. 12345-1234567-1)',
    email: 'Email Address',
    phone: 'Phone Number',
    address: 'Home Address',
    program: 'Select Program',
    submit: 'Register Now',
    chatPlaceholder: 'Ask anything...',
    faqs: 'Frequently Asked Questions',
    idCard: 'Digital ID Card',
    successMsg: 'Registration Successful!',
    downloadID: 'Download ID Card',
    language: 'Urdu',
    admin: 'Admin Portal',
    back: 'Back to Home'
  },
  ur: {
    title: 'رجسٹریشن اور سپورٹ سسٹم',
    subTitle: 'مصنوعی ذہانت سے لیس پورٹل',
    fullName: 'پورا نام',
    cnic: 'شناختی کارڈ نمبر',
    email: 'ای میل ایڈریس',
    phone: 'فون نمبر',
    address: 'گھر کا پتہ',
    program: 'پروگرام منتخب کریں',
    submit: 'ابھی رجسٹر کریں',
    chatPlaceholder: 'کچھ بھی پوچھیں...',
    faqs: 'اکثر پوچھے گئے سوالات',
    idCard: 'ڈیجیٹل شناختی کارڈ',
    successMsg: 'رجسٹریشن کامیاب رہی!',
    downloadID: 'شناختی کارڈ ڈاؤن لوڈ کریں',
    language: 'English',
    admin: 'ایڈمن پورٹل',
    back: 'واپس جائیں'
  }
};
