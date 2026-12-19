
import { useState } from "react";
import {
    LayoutDashboard,
    Users,
    Package,
    ShoppingCart,
    ChartNoAxesCombined,
    Settings,
    HelpCircle,
    LogOut,
    PanelLeft,
    ShieldCheck
} from "lucide-react";

const Sidebar = () => {

    const [activeItem, setActiveItem] = useState("Dashboard");

    const menuItems = [
        { title: "Dashboard", icon: LayoutDashboard, color: "text-violet-500", bg: "bg-violet-500/10" },
        { title: "Users", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
        { title: "Products", icon: Package, color: "text-orange-500", bg: "bg-orange-500/10" },
        { title: "Orders", icon: ShoppingCart, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { title: "Analytics", icon: ChartNoAxesCombined, color: "text-pink-500", bg: "bg-pink-500/10" }
    ];

    const handleMenuClick = (item) => {
        setActiveItem(item);
    };

    return (
        <aside className="flex flex-col w-64 min-h-screen bg-base-100 border-r border-base-300 p-5 shadow-sm">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-12 px-2">

                <div className="bg-gradient-to-br from-violet-600 to-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-violet-500/30">
                    <ShieldCheck size={25} />
                </div>

                <div>
                    <h2 className="text-xl font-extrabold tracking-tight">
                        Admin<span className="text-violet-600">Panel</span>
                    </h2>

                    <p className="text-xs text-base-content/50 font-medium">
                        Management System
                    </p>
                </div>

            </div>

            {/* Navigation */}
            <div className="flex-1">

                <p className="text-xs font-bold uppercase tracking-widest text-base-content/40 mb-5 px-3">
                    Main Menu
                </p>

                <ul className="space-y-2">

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <li key={item.title}>

                                <button
                                    onClick={() => handleMenuClick(item.title)}
                                    className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300
                                    ${activeItem === item.title
                                            ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                                            : "text-base-content/60 hover:bg-base-200 hover:text-base-content"
                                        }`}
                                >

                                    <div className={`p-1.5 rounded-lg ${activeItem === item.title
                                        ? "bg-white/20"
                                        : item.bg
                                        }`}>
                                        <Icon
                                            size={19}
                                            className={activeItem === item.title ? "text-white" : item.color}
                                        />
                                    </div>

                                    <span>{item.title}</span>

                                    {activeItem === item.title && (
                                        <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></span>
                                    )}

                                </button>

                            </li>
                        );
                    })}

                </ul>

                {/* Preferences */}
                <p className="text-xs font-bold uppercase tracking-widest text-base-content/40 mt-10 mb-5 px-3">
                    Preferences
                </p>

                <ul className="space-y-2">

                    <li>
                        <button
                            onClick={() => handleMenuClick("Settings")}
                            className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300
                            ${activeItem === "Settings"
                                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                                    : "text-base-content/60 hover:bg-base-200 hover:text-base-content"
                                }`}
                        >
                            <div className={`p-1.5 rounded-lg ${activeItem === "Settings" ? "bg-white/20" : "bg-slate-500/10"}`}>
                                <Settings size={19} className={activeItem === "Settings" ? "text-white" : "text-slate-500"} />
                            </div>
                            Settings
                        </button>
                    </li>

                    <li>
                        <button
                            onClick={() => handleMenuClick("Help Center")}
                            className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300
                            ${activeItem === "Help Center"
                                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                                    : "text-base-content/60 hover:bg-base-200 hover:text-base-content"
                                }`}
                        >
                            <div className={`p-1.5 rounded-lg ${activeItem === "Help Center" ? "bg-white/20" : "bg-cyan-500/10"}`}>
                                <HelpCircle size={19} className={activeItem === "Help Center" ? "text-white" : "text-cyan-500"} />
                            </div>
                            Help Center
                        </button>
                    </li>

                </ul>

            </div>

            {/* User Profile */}
            <div className="border-t border-base-300 pt-5 mt-8">

                <div className="flex items-center gap-3 mb-5 px-2">

                    <div className="bg-gradient-to-br from-pink-500 to-violet-600 text-white w-11 h-11 rounded-full flex items-center justify-center font-bold shadow-md shadow-violet-500/20">
                        AD
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold truncate">
                            Admin User
                        </h3>

                        <p className="text-xs text-base-content/50 truncate">
                            admin@example.com
                        </p>
                    </div>

                    <PanelLeft size={19} className="text-base-content/40" />

                </div>

                <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-500/10 transition-all duration-300">

                    <LogOut size={19} />
                    Logout

                </button>

            </div>

        </aside>
    );
};

export default Sidebar;
