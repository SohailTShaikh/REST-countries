
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from '../App.jsx'
import CountryDetail from '../CountryDetail.jsx'
import Layout from '../layouts/Layout.jsx'

function AppRoutes({ darkMode, setDarkMode }) {
    return (
        <BrowserRouter>
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
                <Routes>
                    <Route path="/" element={<App darkMode={darkMode} />} />
                    <Route path="/country" element={<CountryDetail darkMode={darkMode} />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default AppRoutes;