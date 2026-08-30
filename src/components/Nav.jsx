import { Link } from "react-router-dom"
import { RxDividerVertical, RxHamburgerMenu, RxCross1 } from "react-icons/rx"; 
import { useState, useEffect } from "react";

export default function Nav() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false); 

    const toggleMobileMenu = () => {
        if (isMobileMenuOpen) {
            setIsMobileMenuVisible(false);
            setTimeout(() => setIsMobileMenuOpen(false), 300); 
        } else {
            setIsMobileMenuOpen(true);
            setTimeout(() => setIsMobileMenuVisible(true), 10); 
        }
    };

    const handleMobileLinkClick = () => {
        setIsMobileMenuVisible(false);
        setTimeout(() => setIsMobileMenuOpen(false), 300);
    };

    useEffect(() => {
        if (isMobileMenuOpen) { 
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMobileMenuOpen]);

    return(
        <div className="px-10 py-4 w-full flex items-center justify-between relative">
            <div className="flex items-center gap-2">
                <button className="bg-amber-600 rounded-full p-4"></button>
                <Link 
                    to="/" 
                    className="text-xl font-bold hover:text-amber-700 transform hover:scale-105 transition-all duration-200 ease-in-out"
                >
                    David Odoemenam
                </Link>
                <p className="text-[14px] text-gray-400">Web Developer</p>
            </div>    
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
                 <Link 
                    to="/resume" 
                    className="text-sm hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1"
                >
                    Resume
                </Link>
                <p className="text-2xl"><RxDividerVertical/></p>
                 <Link 
                    to="/project" 
                    className="text-sm hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1"
                >
                    Projects
                </Link>
                <p className="text-2xl"><RxDividerVertical/></p>
                 <Link 
                    to="/certificates" 
                    className="text-sm hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1"
                >
                    Certifications
                </Link>
                <p className="text-2xl"><RxDividerVertical/></p>
                <Link 
                    to="/contact" 
                    className="text-sm hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1"
                >
                    Contact
                </Link>
            </nav>

            {/* Hamburger Icon for Mobile */}
            <div className="md:hidden">
                <button 
                    onClick={toggleMobileMenu} 
                    className="text-2xl p-2 focus:outline-none text-slate-700" 
                    aria-label="Open menu"
                >
                    <RxHamburgerMenu />
                </button>
            </div>

            {/* Mobile Navigation Menu - Full Screen Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className={`
                        fixed inset-0 bg-white md:hidden flex flex-col items-center justify-center z-50
                        transition-all duration-300 ease-in-out
                         ${isMobileMenuVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'} 
                    `} 
                >
                    <button
                        onClick={toggleMobileMenu}
                         className={`
                            absolute top-4 right-10 text-3xl p-2 text-slate-700 hover:text-amber-700 focus:outline-none
                            transform hover:scale-110 transition-all duration-200 ease-in-out
                            ${isMobileMenuVisible ? 'opacity-100 delay-200' : 'opacity-0'}
                        `}
                        aria-label="Close menu"
                    >
                        <RxCross1 />
                    </button>
                    <nav className="flex flex-col items-center gap-8">
                        <Link to="/resume" className="text-xl hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1" onClick={handleMobileLinkClick}>Resume</Link>
                        <Link to="/project" className="text-xl hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1" onClick={handleMobileLinkClick}>Projects</Link>
                        <Link to="/contact" className="text-xl hover:text-amber-900 transform hover:scale-105 hover:-translate-y-px transition-all duration-200 ease-in-out px-2 py-1" onClick={handleMobileLinkClick}>Contact</Link>
                    </nav>
                </div>
            )}
        </div>
    )
}