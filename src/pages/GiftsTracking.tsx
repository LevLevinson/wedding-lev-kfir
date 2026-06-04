import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const GiftsTracking: React.FC = () => {
  const { guests, updateGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');

  // Maybe filter to show those who have RSVP'd or gave a gift, but better to just show all and filter by search.
  // Or sort by attending first, then others.
  const filteredGuests = guests
    .filter(g => (g.firstName + ' ' + g.lastName).toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      // Sort by gift amount (descending), then by attending status
      if ((b.giftAmount || 0) !== (a.giftAmount || 0)) {
        return (b.giftAmount || 0) - (a.giftAmount || 0);
      }
      if (a.rsvpStatus === 'attending' && b.rsvpStatus !== 'attending') return -1;
      if (a.rsvpStatus !== 'attending' && b.rsvpStatus === 'attending') return 1;
      return 0;
    });

  const totalGifts = guests.reduce((sum, g) => sum + (g.giftAmount || 0), 0);
  const totalGiftGivers = guests.filter(g => (g.giftAmount || 0) > 0).length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">מעקב מתנות</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-rose-50 border-rose-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-rose-800">סה"כ סכום שהתקבל</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-600">₪{totalGifts.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-rose-50 border-rose-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-rose-800">כמות מעניקי מתנות</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-600">{totalGiftGivers}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="חיפוש מוזמן..." 
            className="pr-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">שם המוזמן</TableHead>
              <TableHead className="text-right">סטטוס</TableHead>
              <TableHead className="text-right w-40">סכום / שווי (₪)</TableHead>
              <TableHead className="text-right">תיאור / הערות (אופציונלי)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGuests.length > 0 ? (
              filteredGuests.map((guest) => (
                <TableRow key={guest.id} className={(guest.giftAmount || 0) > 0 ? "bg-rose-50/30" : ""}>
                  <TableCell className="font-medium">
                    {guest.firstName} {guest.lastName}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-slate-500">
                      {guest.rsvpStatus === 'attending' ? 'הגיע/ה' : guest.rsvpStatus === 'not_attending' ? 'לא הגיע/ה' : 'טרם ידוע'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Input 
                      type="number" 
                      min="0"
                      placeholder="0"
                      value={guest.giftAmount || ''} 
                      onChange={(e) => updateGuest(guest.id, { giftAmount: parseInt(e.target.value) || 0 })}
                    />
                  </TableCell>
                  <TableCell>
                    <Input 
                      placeholder="מתנה פיזית, צ'ק, העברה..." 
                      value={guest.giftDescription || ''}
                      onChange={(e) => updateGuest(guest.id, { giftDescription: e.target.value })}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                  לא נמצאו מוזמנים
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
