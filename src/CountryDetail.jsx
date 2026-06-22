import { useLocation, useNavigate } from "react-router-dom";

export default function CountryDetail({ darkMode }) {
    const { state } = useLocation();
    const navigate = useNavigate();
    const country = state?.country;

    if (!country) return <p className="p-10">No country data found.</p>;

    let nativeName = "N/A";

    if (country.names && country.names.native) {
        nativeName = Object.values(country.names.native)
            .map((n) => n.common)
            .join(", ");
    }

    const languages = country.languages?.map(lang => lang.name).join(", ") || "N/A";

    const currencies = country.currencies?.map(curr => curr.name).join(", ") || "N/A";

    const tlds = country.tlds?.join(", ") || "N/A";

    const capitals = country.capitals?.map(cap => cap.name).join(", ") || "N/A";

    return (
        <div className="px-6 py-8 md:px-16 md:py-10">
            <button
                onClick={() => navigate(-1)}
                className={`flex items-center gap-2 px-8 py-2 shadow-md rounded-md text-sm font-semibold mb-16 ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}
            >
                ← Back
            </button>

            <div className="flex flex-col md:flex-row gap-24 items-center">
                <img
                    src={country.flag.url_svg}
                    alt={country.names.common}
                    className="w-full md:w-125 h-56 md:h-72 object-cover shadow-md"
                />

                <div className="flex-1">
                    <h1 className="text-3xl font-extrabold mb-8">{country.names.common}</h1>

                    <div className="flex flex-col gap-8 md:flex-row md:gap-16 flex-wrap mb-10">
                        <div className="flex flex-col gap-2 text-sm">
                            <p><span className="font-semibold">Native Name: </span>{nativeName}</p>
                            <p><span className="font-semibold">Population: </span>{country.population?.toLocaleString()}</p>
                            <p><span className="font-semibold">Region: </span>{country.region}</p>
                            <p><span className="font-semibold">Sub Region: </span>{country.subregion || "N/A"}</p>
                            <p><span className="font-semibold">Capital: </span>{capitals}</p>
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                            <p><span className="font-semibold">Top Level Domain: </span>{tlds}</p>
                            <p><span className="font-semibold">Currencies: </span>{currencies}</p>
                            <p><span className="font-semibold">Languages: </span>{languages}</p>
                        </div>
                    </div>

                    {country.borders?.length > 0 && (
                        <div className="flex items-center gap-3 flex-wrap text-sm">
                            <span className="font-semibold">Border Countries:</span>
                            {country.borders.map((border, i) => (
                                <span
                                    key={i}
                                    className={`px-5 py-1 shadow-md rounded-sm text-xs ${darkMode ? "bg-[#2b3945] text-white" : "bg-white text-[#111517]"}`}
                                >
                                    {border}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}