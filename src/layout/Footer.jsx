import { FaGithub } from 'react-icons/fa';

export const Footer = () => (
  <footer className="border-line mt-16 border-t py-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 text-center md:px-6">
      <a
        href="https://github.com/usergaia"
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-sm transition-colors"
      >
        <span>@usergaia</span>
        <FaGithub className="h-4 w-4" />
      </a>
      <p className="text-subtle text-xs">
        © {new Date().getFullYear()} CronCalc. Validated against published
        reference calculators.
      </p>
    </div>
  </footer>
);
