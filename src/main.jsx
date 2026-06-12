import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import CountryDetail from './CountryDetail.jsx'
import Layout from './layouts/Layout.jsx'
import './index.css'

function Root() {
    const [darkMode, setDarkMode] = useState(false);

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

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Root />
    </StrictMode>
)