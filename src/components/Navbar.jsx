import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import logo1 from "../assets/logo1.png";

// --- Theme Constants ---
const PRIMARY_COLOR_CLASS = "bg-[#1999d5]";
const PRIMARY_TEXT_CLASS = "text-[#1999d5]"; // Defined
const PRIMARY_HOVER_CLASS = "hover:bg-[#1580b0]";
const RING_COLOR_CLASS = "focus:ring-2 focus:ring-[#1999d5]/50";

// --- Placeholder Texts for Typing Animation ---
const PLACEHOLDER_PHRASES = [
    "Influencer Name",
    "Content Niche (e.g., Fitness)",
    "Service (e.g., Sponsored Post)",
];

// --- Search Bar with Typing Animation and Functionality ---
const AnimatedSearchBar = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [wordIndex, setWordIndex] = useState(0);

    // --- Typing Animation Effect ---
    useEffect(() => {
        // Animation speeds and pause duration
        const TYPING_SPEED = 100;
        const DELETING_SPEED = 50;
        const PAUSE_DURATION = 1500;

        const currentWord = PLACEHOLDER_PHRASES[wordIndex % PLACEHOLDER_PHRASES.length];
        let timer;

        if (!isDeleting) {
            // Typing logic
            if (displayedPlaceholder.length < currentWord.length) {
                timer = setTimeout(() => {
                    setDisplayedPlaceholder(currentWord.substring(0, displayedPlaceholder.length + 1));
                }, TYPING_SPEED);
            } else {
                // Pause before deleting
                timer = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
            }
        } else {
            // Deleting logic
            if (displayedPlaceholder.length > 0) {
                timer = setTimeout(() => {
                    setDisplayedPlaceholder(currentWord.substring(0, displayedPlaceholder.length - 1));
                }, DELETING_SPEED);
            } else {
                // Finished deleting, move to next word
                setIsDeleting(false);
                setWordIndex((prevIndex) => (prevIndex + 1) % PLACEHOLDER_PHRASES.length);
            }
        }

        return () => clearTimeout(timer);
    }, [displayedPlaceholder, isDeleting, wordIndex]);

    // --- Handle Search Submit (FIXED: Uses state instead of query string) ---
    const handleSearch = (e) => {
        e.preventDefault();
        const query = searchTerm.trim();
        if (query) {
            // Navigate to the search page, passing the query via state
            navigate('/search', { state: { searchQuery: query } });
            setSearchTerm("");
        }
    };

    return (
        <form onSubmit={handleSearch} className="relative flex items-center w-full mx-auto transition-all duration-300">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search for ${displayedPlaceholder}...`}
                // Use default left padding (pl-4) and increase right padding (pr-12) for the button
                className={`w-full py-2 pl-4 pr-12 text-sm border border-gray-300 rounded-full bg-gray-50 
                    focus:outline-none focus:border-[#1999d5] ${RING_COLOR_CLASS} 
                    transition-shadow duration-300 placeholder-gray-500`}
            />

            {/* Submit Button (Styled as a large search icon) */}
            <button
                type="submit"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#1999d5] p-2 rounded-full text-white hover:bg-[#1580b0] transition-colors shadow-md"
                aria-label="Search"
            >
                <img src={assets.search_icon} alt="Search" className="w-4 h-4" />
            </button>
        </form>
    );
};

// --- Navbar Component ---
const Navbar = () => {
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const [token, setToken] = useState(true);

    return (
        <div className="md:mx-4 lg:mx-10">
            <div className="flex items-center justify-between text-base py-4 mb-1 border-b border-b-gray-200">
                {/* Logo */}
                <img
                    onClick={() => navigate("/")}
                    className="w-40 h-14 object-cover object-center cursor-pointer"
                    src={logo1}
                    alt="Connecto Logo"
                />

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center gap-6 font-medium text-gray-700">
                    <NavLink to="/" className={({ isActive }) => (isActive ? PRIMARY_TEXT_CLASS : "hover:text-gray-900 transition-colors")}>
                        <li>HOME</li>
                    </NavLink>
                    <NavLink to="/influencers" className={({ isActive }) => (isActive ? PRIMARY_TEXT_CLASS : "hover:text-gray-900 transition-colors")}>
                        <li>ALL INFLUENCERS</li>
                    </NavLink>
                    <NavLink to="/about" className={({ isActive }) => (isActive ? PRIMARY_TEXT_CLASS : "hover:text-gray-900 transition-colors")}>
                        <li>ABOUT</li>
                    </NavLink>
                    <NavLink to="/contact" className={({ isActive }) => (isActive ? PRIMARY_TEXT_CLASS : "hover:text-gray-900 transition-colors")}>
                        <li>CONTACT</li>
                    </NavLink>
                </ul>

                {/* Search Bar (Desktop only) */}
                <div className="hidden lg:block flex-1 max-w-md px-10">
                    <AnimatedSearchBar />
                </div>

                {/* Profile / Login Section */}
                <div className="flex items-center gap-4">
                    {token ? (
                        <div className="flex items-center gap-2 cursor-pointer group relative">
                            <img className="w-9 h-9 rounded-full object-cover shadow-sm" src={assets.profile_pic} alt="profile" />
                            <img className="w-2.5" src={assets.dropdown_icon} alt="dropdown" />

                            {/* Dropdown */}
                            <div className="absolute top-full right-0 mt-3 text-sm font-medium text-gray-700 z-20 hidden group-hover:block transition-all duration-300">
                                <div className="min-w-48 bg-white rounded-lg shadow-xl border border-gray-100 flex flex-col gap-2 p-3">
                                    <p onClick={() => navigate("MyProfile")} className="py-2 px-3 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                                        My Profile
                                    </p>
                                    <p onClick={() => navigate("MyConsultation")} className="py-2 px-3 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                                        My Consultation
                                    </p>
                                    <hr className="border-gray-200 my-1" />
                                    <p onClick={() => setToken(false)} className="py-2 px-3 text-red-500 hover:bg-red-50 rounded cursor-pointer transition-colors">
                                        Log out
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={() => navigate("/login")}
                            className={`hidden md:block ${PRIMARY_COLOR_CLASS} text-white px-6 py-2 rounded-full font-semibold transition-colors ${PRIMARY_HOVER_CLASS}`}
                        >
                            Create Account
                        </button>
                    )}

                    {/* Mobile Search Icon */}
                    <img
                        onClick={() => navigate("/search")}
                        className="w-5 lg:hidden cursor-pointer"
                        src={assets.search_icon}
                        alt="Search"
                    />

                    {/* Mobile Menu Icon */}
                    <img
                        onClick={() => setShowMenu(true)}
                        className="w-6 md:hidden cursor-pointer"
                        src={assets.menu_icon}
                        alt="menu icon"
                    />
                </div>

                {/* Mobile Menu */}
                <div
                    className={`${
                        showMenu ? "fixed w-full h-screen" : "w-0 h-0"
                    } md:hidden fixed right-0 top-0 z-50 overflow-hidden bg-white transition-all duration-500`}
                >
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between px-5 py-6 border-b border-b-gray-200">
                            <img
                                className="w-36 h-12 object-cover cursor-pointer"
                                src={logo1}
                                alt="Connecto Logo"
                                onClick={() => {
                                    navigate("/");
                                    setShowMenu(false);
                                }}
                            />
                            <img
                                className="w-7 cursor-pointer"
                                onClick={() => setShowMenu(false)}
                                src={assets.cross_icon}
                                alt="close icon"
                            />
                        </div>

                        <ul className="flex flex-col items-center gap-1 mt-5 px-5 text-lg font-medium text-gray-700 flex-1">
                            <NavLink onClick={() => setShowMenu(false)} to="/" className="w-full text-center">
                                <p className="px-4 py-3 hover:bg-gray-50 rounded">Home</p>
                            </NavLink>
                            <NavLink onClick={() => setShowMenu(false)} to="/influencers" className="w-full text-center">
                                <p className="px-4 py-3 hover:bg-gray-50 rounded">All Influencers</p>
                            </NavLink>
                            <NavLink onClick={() => setShowMenu(false)} to="/about" className="w-full text-center">
                                <p className="px-4 py-3 hover:bg-gray-50 rounded">About</p>
                            </NavLink>
                            <NavLink onClick={() => setShowMenu(false)} to="/contact" className="w-full text-center">
                                <p className="px-4 py-3 hover:bg-gray-50 rounded">Contact</p>
                            </NavLink>
                            <hr className="w-1/2 my-4 border-gray-100" />
                            {!token && (
                                <button
                                    onClick={() => {
                                        setShowMenu(false);
                                        navigate("/login");
                                    }}
                                    className={`${PRIMARY_COLOR_CLASS} text-white px-6 py-2 rounded-full font-semibold ${PRIMARY_HOVER_CLASS} mt-2 w-2/3`}
                                >
                                    Create Account
                                </button>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;