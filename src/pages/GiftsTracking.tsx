import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const GiftsTracking: React.FC = () => {
  const { guests, updateGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');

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
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">מעקב מתנות</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <Card className="rounded-2xl border-none shadow-sm bg-primary/10 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-primary">סה"כ סכום שהתקבל</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-bold text-primary">₪{totalGifts.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-none shadow-sm bg-primary/5 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-primary">כמות מעניקי מתנות</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl md:text-4xl font-bold text-primary">{totalGiftGivers}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4 items-center bg-card p-4 rounded-2xl shadow-sm border border-border">
        <div className="relative flex-1">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="חיפוש מוזמן..." 
            className="pr-12 h-12 rounded-xl text-md bg-secondary/50 border-transparent focus:border-primary transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-right font-semibold py-4">שם המוזמן</TableHead>
              <TableHead className="text-right font-semibold">סטטוס</TableHead>
              <TableHead className="text-right font-semibold w-40">סכום (₪)</TableHead>
              <TableHead className="text-right font-semibold">תיאור / הערות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGuests.length > 0 ? (
              filteredGuests.map((guest) => (
                <TableRow key={guest.id} className={`transition-colors group ${
                  (guest.giftAmount || 0) > 0 ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-muted/50"
                }`}>
                  <TableCell className="font-semibold py-4 text-md">
                    {guest.firstName} {guest.lastName}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      guest.rsvpStatus === 'attending' ? 'bg-emerald-100 text-emerald-800' : 
                      guest.rsvpStatus === 'not_attending' ? 'bg-rose-100 text-rose-800' : 
                      'bg-slate-100 text-slate-800'
                    }`}>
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
                      className="w-full rounded-xl h-10 border-transparent bg-secondary/80 focus:border-primary transition-colors font-medium text-center"
                    />
                  </TableCell>
                  <TableCell>
                    <Input 
                      placeholder="מתנה פיזית, צ'ק, העברה..." 
                      value={guest.giftDescription || ''}
                      onChange={(e) => updateGuest(guest.id, { giftDescription: e.target.value })}
                      className="w-full rounded-xl h-10 border-transparent bg-secondary/80 focus:border-primary transition-colors"
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-12 text-muted-foreground text-lg">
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
