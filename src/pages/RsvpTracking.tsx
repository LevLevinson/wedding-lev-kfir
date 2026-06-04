import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { RsvpStatus, rsvpLabels } from '../types';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search } from 'lucide-react';

export const RsvpTracking: React.FC = () => {
  const { guests, updateGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<RsvpStatus | 'all'>('all');

  const filteredGuests = guests.filter(g => {
    const matchesSearch = (g.firstName + ' ' + g.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || g.rsvpStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">אישורי הגעה</h1>

      <div className="flex flex-col sm:flex-row gap-4 bg-card p-4 rounded-2xl shadow-sm border border-border">
        <div className="relative flex-1">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="חיפוש לפי שם..." 
            className="pr-12 h-12 rounded-xl text-md bg-secondary/50 border-transparent focus:border-primary transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as RsvpStatus | 'all')}>
          <SelectTrigger className="w-full sm:w-56 h-12 rounded-xl text-md bg-secondary/50 border-transparent">
            <SelectValue placeholder="סנן לפי סטטוס" />
          </SelectTrigger>
          <SelectContent dir="rtl" className="rounded-xl">
            <SelectItem value="all">הכל</SelectItem>
            {Object.entries(rsvpLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-right font-semibold py-4">שם</TableHead>
              <TableHead className="text-right font-semibold w-40">סטטוס הגעה</TableHead>
              <TableHead className="text-right font-semibold w-32">מגיעים בפועל</TableHead>
              <TableHead className="text-right font-semibold">הגבלות תזונתיות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGuests.length > 0 ? (
              filteredGuests.map((guest) => (
                <TableRow key={guest.id} className="transition-colors hover:bg-muted/50 group">
                  <TableCell className="font-semibold py-4 text-md">
                    {guest.firstName} {guest.lastName}
                    <div className="text-xs text-muted-foreground mt-1 font-normal">הוזמנו: {guest.invitedCount}</div>
                  </TableCell>
                  <TableCell>
                    <Select 
                      value={guest.rsvpStatus} 
                      onValueChange={(v) => {
                        const status = v as RsvpStatus;
                        // auto-fill attendingCount if attending
                        let count = guest.attendingCount;
                        if (status === 'attending' && count === 0) count = guest.invitedCount;
                        if (status === 'not_attending') count = 0;
                        updateGuest(guest.id, { rsvpStatus: status, attendingCount: count });
                      }}
                    >
                      <SelectTrigger className={`h-10 rounded-xl border-transparent ${
                        guest.rsvpStatus === 'attending' ? 'bg-emerald-50 text-emerald-700 font-medium' :
                        guest.rsvpStatus === 'not_attending' ? 'bg-rose-50 text-rose-700 font-medium' :
                        guest.rsvpStatus === 'maybe' ? 'bg-amber-50 text-amber-700 font-medium' :
                        'bg-secondary/50'
                      }`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent dir="rtl" className="rounded-xl">
                        {Object.entries(rsvpLabels).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input 
                      type="number" 
                      min="0"
                      disabled={guest.rsvpStatus !== 'attending'}
                      value={guest.attendingCount} 
                      onChange={(e) => updateGuest(guest.id, { attendingCount: parseInt(e.target.value) || 0 })}
                      className="w-full rounded-xl h-10 border-transparent bg-secondary/50 focus:border-primary transition-colors text-center font-medium disabled:opacity-50"
                    />
                  </TableCell>
                  <TableCell>
                    <Input 
                      placeholder="טבעוני, ללא גלוטן..." 
                      value={guest.dietaryRestrictions || ''}
                      onChange={(e) => updateGuest(guest.id, { dietaryRestrictions: e.target.value })}
                      className="w-full rounded-xl h-10 border-transparent bg-secondary/50 focus:border-primary transition-colors"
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
