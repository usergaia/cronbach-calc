import { FaGithub } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';
import { AlphaMark, ThemeToggle } from '@/ui';

export const NavBar = () => (
  <header className="border-line bg-raised/85 fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
      <div className="flex items-center gap-2.5">
        <AlphaMark className="h-8 w-8 text-lg" />
        <span className="text-ink text-lg font-semibold tracking-tight">
          CronCalc
        </span>
      </div>

      <div className="flex items-center gap-1">
        <a
          href="https://github.com/usergaia/cronbach-calc"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted hover:bg-sunken hover:text-ink inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors"
        >
          <FaGithub className="h-4 w-4" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <a
          href="https://tally.so/r/m6BXP5"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted hover:bg-sunken hover:text-ink inline-flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors"
        >
          <FiSend className="h-4 w-4" />
          <span className="hidden sm:inline">Feedback</span>
        </a>
        <div className="bg-line mx-1 h-5 w-px" />
        <ThemeToggle />
      </div>
    </nav>
  </header>
);
