import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes.jsx'

export function Root() {
    const [darkMode, setDarkMode] = useState(false);
    return <AppRoutes darkMode={darkMode} setDarkMode={setDarkMode} />;
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Root />
    </StrictMode>
)