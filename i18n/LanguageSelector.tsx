import React from 'react';
import { useLanguage } from './LanguageContext';
import { Language } from './translations';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
    const { language, setLanguage, t } = useLanguage();

    const languages: { code: Language; name: string }[] = [
        { code: 'en', name: t.english },
        { code: 'ta', name: t.tamil },
        { code: 'hi', name: t.hindi },
        { code: 'te', name: t.telugu },
        { code: 'ml', name: t.malayalam },
    ];

    return (
        <div className="flex items-center gap-2">
            <Globe size={18} className="text-gray-600" />
            <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary transition-colors cursor-pointer"
            >
                {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                        {lang.name}
                    </option>
                ))}
            </select>
        </div>
    );
};
