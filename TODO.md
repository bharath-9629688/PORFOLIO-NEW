# TODO: Add Dark Mode and Light Mode to Portfolio

## Steps to Complete

1. **Update Tailwind Config**: Add light mode color palette to `tailwind.config.js` for proper light theme support.

2. **Modify Portfolio.jsx**:
   - Add theme state management (useState for 'dark' or 'light').
   - Add useEffect to load theme from localStorage and apply to document.body class.
   - Add toggleTheme function to switch themes and save to localStorage.
   - Add theme toggle button to the navbar (both desktop and mobile).
   - Update all Tailwind classes to be conditional based on theme (e.g., bg-black for dark, bg-white for light).

3. **Update App.css**:
   - Add light mode styles for body background, text colors, etc.
   - Ensure reveal animations and other custom styles work in both themes.

4. **Test the Implementation**:
   - Run the app and verify toggle works.
   - Check persistence on reload.
   - Ensure all sections look good in light mode.

5. **Final Cleanup**:
   - Remove any unused styles or classes.
   - Ensure responsive design works in both themes.
