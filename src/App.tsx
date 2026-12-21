import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import FloatingNav from './components/marco/FloatingNav';
import AboutBento from './components/marco/AboutBento';
import WorkBento from './components/marco/WorkBento';
import LabBento from './components/marco/LabBento';
import ContactBento from './components/marco/ContactBento';
import VisitCounter from './components/VisitCounter';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, [pathname]);
    return null;
}

function Shell() {
    return (
        <div className="relative flex min-h-screen flex-col items-center bg-white text-black font-sans antialiased">
            <VisitCounter />
            <FloatingNav />
            <main className="w-full">
                <Routes>
                    <Route path="/" element={<AboutBento />} />
                    <Route path="/about" element={<AboutBento />} />
                    <Route path="/work" element={<WorkBento />} />
                    <Route path="/lab" element={<LabBento />} />
                    <Route path="/contact" element={<ContactBento />} />
                    <Route path="/portfolio" element={<Navigate to="/work" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Shell />
        </BrowserRouter>
    );
}

export default App;
