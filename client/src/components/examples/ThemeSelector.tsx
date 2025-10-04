import { useState } from 'react';
import ThemeSelector from '../ThemeSelector';

export default function ThemeSelectorExample() {
  const [theme, setTheme] = useState('tokyonight');
  
  return (
    <div className="p-6">
      <ThemeSelector selected={theme} onChange={setTheme} />
    </div>
  );
}
