import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { data } from "../../countries.js";

export default function Body({ darkMode }) {
    const navigate = useNavigate();
    const [searchVal, setSearchVal] = useState("");
    const [regionVal, setRegionVal] = useState("");
    const [countries, setCountries] = useState([]);
    const curr = useRef(false);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (curr.current === true) {
            return;
        }
        curr.current = true;

        const fetchAllCountries = async () => {
            let all = [];
            let offset = 0;
            const limit = 100;

            try {
                while (true) {
                    const res = await fetch(
                        `/api/v5?response_fields=names.common,names.native,flag.url_svg,population,region,subregion,currencies,borders,languages,capitals&limit=${limit}&offset=${offset}`,
                        {
                            headers: {
                                'Authorization': 'Bearer rc_live_b1dc7a22a712463784f3d76ceaebb21c'
                            }
                        }
                    );
                    const json = await res.json();
                    const batch = json.data.objects;

                    all = [...all, ...batch];

                    if (batch.length < limit) break;
                    offset += limit;
                }

                setCountries(all);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAllCountries();
    }, []);

    const filteredCountries = countries.filter((country) => {
        const matchesSearch = country.names.common
            .toLowerCase()
            .includes(searchVal.toLowerCase());

        const matchesRegion = regionVal === "" || country.region === regionVal;

        return matchesSearch && matchesRegion;
    });

    return (
        <div className="px-6 py-8 md:px-16 md:py-10">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center mb-10">
                <div className={`flex items-center gap-4 px-6 py-4 rounded-lg shadow-md w-full md:w-96 ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}>
                    <FaSearch className={darkMode ? "text-gray-300" : "text-gray-400"} />
                    <input
                        type="text"
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                        placeholder="Search for a country..."
                        className={`bg-transparent outline-none w-full text-sm placeholder:text-gray-400 ${darkMode ? "text-white" : "text-[#111517]"}`}
                    />
                </div>

                <select
                    value={regionVal}
                    onChange={(e) => setRegionVal(e.target.value)}
                    className={`w-50 mt-5 px-6 py-4 rounded-lg shadow-md text-sm font-semibold outline-none cursor-pointer lg:mt-0 ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}
                >
                    <option value="">Filter by Region</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">America</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <p className={`text-lg font-semibold ${darkMode ? "text-white" : "text-[#111517]"}`}>
                        Loading countries...
                    </p>
                </div>
            ) : (<div className="grid grid-cols-1 pr-5 pl-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:pr-0 lg:pl-0 md:gap-16">
                {filteredCountries.map((country, i) => {
                    if (!country.flag.url_svg) return null;

                    return (
                        <div
                            key={i}
                            onClick={() => navigate("/country", { state: { country } })}
                            className={`rounded-lg overflow-hidden shadow-md transition-transform duration-200 ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}
                        >
                            <img
                                src={country.flag.url_svg}
                                alt={country.names.common}
                                className="w-full h-44 object-cover"
                            />
                            <div className="p-6 pb-10">
                                <h2 className="font-extrabold text-base mb-3">{country.names.common}</h2>
                                <p className="text-sm mb-1">
                                    <span className="font-semibold">Population: </span>
                                    {country.population?.toLocaleString()}
                                </p>
                                <p className="text-sm mb-1">
                                    <span className="font-semibold">Region: </span>
                                    {country.region}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold">Capital: </span>
                                    {country.capitals?.[0]?.name}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>)}
        </div>
    );
}