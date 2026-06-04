import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { GuestList } from './pages/GuestList';
import { RsvpTracking } from './pages/RsvpTracking';
import { GiftsTracking } from './pages/GiftsTracking';
import { useGuestStore } from './store/useGuestStore';

function App() {
  const fetchGuests = useGuestStore(state => state.fetchGuests);
  const hasLoaded = useGuestStore(state => state.hasLoaded);
  
  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);

  if (!hasLoaded) {
    return (
      <div dir="rtl" className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
        <div className="bg-card border border-border rounded-3xl shadow-lg px-8 py-7 flex flex-col items-center gap-4 text-center">
          <div className="rounded-2xl bg-primary/10 p-4 text-primary">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <div>
            <p className="text-lg font-bold">טוען את נתוני המוזמנים...</p>
            <p className="text-sm text-muted-foreground mt-1">הנתונים נשמרים ונטענים מחדש מהמערכת</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="guests" element={<GuestList />} />
          <Route path="rsvp" element={<RsvpTracking />} />
          <Route path="gifts" element={<GiftsTracking />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;