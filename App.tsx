
import React, { useState } from 'react';
import { AppTab } from './types';
import Navbar from './components/Navbar';
import About from './components/About';
import EventsList from './components/EventsList';
import RegistrationForm from './components/RegistrationForm';
import FacultyRegistration from './components/FacultyRegistration';
import DatesSchedule from './components/DatesSchedule';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GeneralGuidelines from './components/GeneralGuidelines'

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.ABOUT);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.ABOUT:
        return <About onNavigate={setActiveTab} />;
      case AppTab.EVENTS:
        return <EventsList onNavigate={setActiveTab} />;
      case AppTab.GENERAL_GUIDELINES:
        return <GeneralGuidelines/>
      case AppTab.REGISTRATION:
        return <RegistrationForm />;
      case AppTab.FACULTY:
        return <FacultyRegistration />;
      case AppTab.DATES:
        return <DatesSchedule />;
      case AppTab.CONTACT:
        return <Contact />;
      default:
        return <About onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-grow pt-20 pb-12 px-4 max-w-7xl mx-auto w-full">
        <div className="animate-in fade-in duration-700">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
