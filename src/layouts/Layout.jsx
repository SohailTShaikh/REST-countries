import Navbar from "../components/Navbar";

export default function Layout({ darkMode, setDarkMode, children }) {
    return (
        <div className={`min-h-screen ${darkMode ? "bg-[#202c37] text-white" : "bg-[#fafafa] text-[#111517]"}`}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            {children}
        </div>
    );
}