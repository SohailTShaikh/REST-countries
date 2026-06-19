import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import CountryDetail from './CountryDetail.jsx'
import Layout from './layouts/Layout.jsx'
import './index.css'
import AppRoutes from './routes/AppRoutes.jsx'

function Root() {
    const [darkMode, setDarkMode] = useState(false);
    return <AppRoutes darkMode={darkMode} setDarkMode={setDarkMode} />;
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Root />
    </StrictMode>
)