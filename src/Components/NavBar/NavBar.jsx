
import { useState } from "react";
import {
    Search,
    Bell,
    Sun,
    Moon,
    ChevronDown
} from "lucide-react";

const Navbar = () => {

    const [darkMode, setDarkMode] = useState(false);

    const handleTheme = () => {
        setDarkMode(!darkMode);
        document.documentElement.setAttribute(
            "data-theme",
            darkMode ? "light" : "dark"
        );
    };

    return (
        <nav className="flex items-center justify-between bg-base-100 px-8 py-5 border-b border-base-300">

            {/* Left Side */}
            <div>
                <h1 className="text-2xl font-bold text-base-content">
                    Dashboard
                </h1>

                <p className="text-sm text-base-content/50 mt-1">
                    Welcome back, Admin! 👋
                </p>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-5">

                {/* Search Bar */}
                <div className="hidden md:flex items-center gap-2 bg-base-200 px-4 py-2.5 rounded-xl border border-base-300 focus-within:border-violet-500 transition-all">
                    <Search size={19} className="text-base-content/40" />

                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent outline-none text-sm w-48"
                    />
                </div>

                {/* Theme Toggle */}
                <button
                    onClick={handleTheme}
                    className="p-3 rounded-xl bg-violet-500/10 text-violet-600 hover:bg-violet-500/20 transition-all"
                >
                    {darkMode ? <Sun size={20}></Sun> : <Moon size={20}></Moon>}
                </button>

                {/* Notification */}
                <button className="relative p-3 rounded-xl bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 transition-all">

                    <Bell size={20} />

                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-base-100"></span>

                </button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-base-300 cursor-pointer">

                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                        AD
                    </div>

                    <div className="hidden sm:block">
                        <h3 className="text-sm font-bold text-base-content">
                            Admin User
                        </h3>

                        <p className="text-xs text-base-content/50">
                            Administrator
                        </p>
                    </div>

                    <ChevronDown size={17} className="text-base-content/50 hidden sm:block" />

                </div>

            </div>

        </nav>
    );
};

export default Navbar;
