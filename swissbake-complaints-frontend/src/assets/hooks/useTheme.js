import { useState, useEffect, useCallback } from 'react';

function useTheme() {
  // State to store the current theme
  const [theme, setTheme] = useState(() => {
    // Initial theme is determined from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  // Function to toggle the theme and update state + localStorage
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);

    document.documentElement.setAttribute("data-theme", newTheme);
//    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    localStorage.setItem('theme', newTheme);
      window.location.reload();
    
  }, [theme]);

  // Apply the theme when the component mounts or when the theme changes
  useEffect(() => {
    // document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return { theme, toggleTheme };
}

export default useTheme;
