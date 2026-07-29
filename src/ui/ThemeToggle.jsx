import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '@/hooks';
import { Button } from './Button.jsx';

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  const label =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      title={label}
      aria-label={label}
    >
      {theme === 'dark' ? (
        <FiSun className="h-4 w-4" />
      ) : (
        <FiMoon className="h-4 w-4" />
      )}
    </Button>
  );
};
