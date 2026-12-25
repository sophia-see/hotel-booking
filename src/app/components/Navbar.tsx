"use client";

import BedIcon from "./icons/BedIcon";
import BreakfastIcon from "./icons/BreakfastIcon";
import HouseIcon from "./icons/HouseIcon";
import MailIcon from "./icons/MailIcon";
import PinIcon from "./icons/PinIcon";

import { useState } from "react";

interface NavItemProps {
    name: string;
    icon: any;
    id: string;
}

const Navbar = () => {
    const navItems: NavItemProps[] = [
        { name: "Your stay", icon: BedIcon, id: "#your-stay" },
        { name: "The house", icon: HouseIcon, id: "#the-house" },
        { name: "Around town", icon: PinIcon, id: "#around-town" },
        { name: "Breakfast", icon: BreakfastIcon, id: "#breakfast" },
        { name: "Messages", icon: MailIcon, id: "#messages" },
    ];

    const [activeTab, setActiveTab] = useState<string>(navItems[0].id);

    return (
        <nav className="">
            {/* should only show for laptop view */}
            <div className="hidden lg:flex flex-col justify-between navbar border-r border-neutral-400 h-screen max-w-65 p-5">
                <div className="flex flex-col gap-4">
                    <img
                        src="/assets/images/logo.svg"
                        alt="logo"
                        className="max-w-[106.92px]"
                    />

                    <div className="bg-neutral-400 h-px w-full"></div>

                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <a
                                key={item.name}
                                href={item.id}
                                className={`flex items-center gap-2 text-neutral-700 py-[10px] px-3 transition-colors duration-300 hover:bg-neutral-0 hover:rounded-lg ${activeTab == item.id ? "text-neutral-900 bg-neutral-0 rounded-lg" : ""}`}
                                onClick={() => {
                                    setActiveTab(item.id);
                                }}
                            >
                                <Icon className="w-6 h-6" />
                                <span className="text-5-medium">
                                    {item.name}
                                </span>
                            </a>
                        );
                    })}
                </div>

                <div className="flex flex-col gap-5">
                    <div className="w-full h-25.5 weather-card flex relative overflow-hidden">
                        <div className="flex flex-col py-3 px-4 gap-1.5">
                            <div className="text-10 text-neutral-700">
                                TODAY IN CASSIS
                            </div>
                            <div className="text-2 text-neutral-900">27°</div>
                            <div className="text-7 text-neutral-700">
                                Sunny · light breeze
                            </div>
                        </div>

                        <div className="absolute -right-3.5 top-[-20%]">
                            <img
                                src="/assets/images/icon-weather.svg"
                                alt="weather"
                            />
                        </div>
                    </div>
                    <div className="border-t-1 border-neutral-400 border-dashed pt-4 uppercase flex flex-col gap-[10px] text-neutral-600 text-10">
                        <div>Est. 1987</div>
                        <div>Maison Soleil · 12 Rue des Oliviers · Cassis</div>
                        <div>© 2026 Maison Soleil</div>
                    </div>
                </div>
            </div>

            {/* should show for tablets and mobiles */}
            <div>

            </div>
        </nav>
    );
};

export default Navbar;
