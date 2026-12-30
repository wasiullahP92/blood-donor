import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { CustomCursor, Preloader } from './components/animations';
import { AppProvider } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppProvider>
          <Preloader />
          <CustomCursor />
          <AppRoutes />
        </AppProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
