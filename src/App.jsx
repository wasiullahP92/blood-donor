import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { CustomCursor, Preloader } from './components/animations';
import { AppProvider } from './context/AppContext';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Preloader />
        <CustomCursor />
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
