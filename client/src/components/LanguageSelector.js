import React from 'react';

const languages = [
  { code: 'english', name: 'English' },
  { code: 'tamil', name: 'தமிழ்' },
  { code: 'telugu', name: 'తెలుగు' },
  { code: 'hindi', name: 'हिन्दी' },
  { code: 'kannada', name: 'ಕನ್ನಡ' },
  { code: 'malayalam', name: 'മലയാളം' },
  { code: 'bengali', name: 'বাংলা' },
  { code: 'marathi', name: 'मराठी' }
];

function LanguageSelector({ language, onLanguageChange }) {
  return (
    <div className="language-selector">
      <select 
        value={language} 
        onChange={(e) => onLanguageChange(e.target.value)}
        aria-label="Select language"
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageSelector;
