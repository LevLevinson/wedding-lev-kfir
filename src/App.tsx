import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { GuestList } from './pages/GuestList';
import { RsvpTracking } from './pages/RsvpTracking';
import { GiftsTracking } from './pages/GiftsTracking';

function App() {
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
