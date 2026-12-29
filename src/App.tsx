import React from 'react';
import { AcademyProvider } from './hooks/useProgress';
import { AppRouter } from './routes/AppRouter';

export function App() {
  return (
    <AcademyProvider>
      <AppRouter />
    </AcademyProvider>
  );
}

export default App;
