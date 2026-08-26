import { Moon, Sun } from 'lucide-react'

type NavbarProps = {
    theme: 'dark' | 'light'
    onToggleTheme: () => void
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
    return (
        <nav className="navbar">
            <a href="#hero" className="logo">
                JI
            </a>

            <ul>
                <li>
                    <a href="#about">About</a>
                </li>
                <li>
                    <a href="#skills">Skills</a>
                </li>
                <li>
                    <a href="#projects">Projects</a>
                </li>
                <li>
                    <a href="#resume">Resume</a>
                </li>
                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>

            <button
                type="button"
                className="theme-toggle"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
                {theme === 'dark'
                    ? <Sun aria-hidden="true" />
                    : <Moon aria-hidden="true" />}
            </button>
        </nav>
    )
}