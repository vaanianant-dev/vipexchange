import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { AppProvider } from './context/AppContext';
import DemoModals from './components/DemoModals';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-[#f3f4f6] flex flex-col font-sans">
        <Header toggleSidebar={toggleSidebar} />
        <div className="flex flex-1 overflow-hidden w-full max-w-[1920px] mx-auto bg-white/50 relative">
          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            ></div>
          )}
          
          {/* Sidebar Container */}
          <div className={`
            fixed lg:static inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            w-[280px] lg:w-auto h-full lg:h-auto overflow-y-auto lg:overflow-visible bg-[#d9d9d9]
          `}>
            <Sidebar />
          </div>
          
          <div className="flex-1 overflow-y-auto w-full flex flex-col relative z-0">
            <MainContent />
            <Footer />
          </div>
        </div>
        <FloatingWhatsApp />
        <DemoModals />
      </div>
    </AppProvider>
  );
}
