import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode }) {
    return (
        <nav className={`flex justify-between items-center px-6 py-6 md:px-16 shadow-md ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}>
            <h1 className="font-extrabold text-lg tracking-tight">Where in the world?</h1>
            <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2 font-semibold text-sm cursor-pointer bg-transparent border-none">
                {darkMode ? <FaSun size={14} /> : <FaMoon size={14} />}
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
        </nav>
    );
}