import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { RsvpStatus, rsvpLabels, sideLabels, GuestSide } from '../types';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Users } from 'lucide-react';

export const RsvpTracking: React.FC = () => {
  const { guests, updateGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<RsvpStatus | 'all'>('all');

  const filteredGuests = guests.filter(g => {
    const matchesSearch = (g.firstName + ' ' + g.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || g.rsvpStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalAttending = guests.reduce((sum, g) => sum + g.attendingCount, 0);
  const totalGroom = guests.filter(g => g.side === 'groom').reduce((sum, g) => sum + g.attendingCount, 0);
  const totalBride = guests.filter(g => g.side === 'brideDad' || g.side === 'brideMom').reduce((sum, g) => sum + g.attendingCount, 0);
  const totalWorkLeumi = guests.filter(g => g.side === 'workLeumi').reduce((sum, g) => sum + g.attendingCount, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">אישורי הגעה</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-primary/10 rounded-xl text-primary">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">סה"כ מגיעים</p>
            <p className="text-3xl font-bold">{totalAttending}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-blue-500/10 rounded-xl text-blue-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">צד חתן מגיעים</p>
            <p className="text-3xl font-bold">{totalGroom}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-pink-500/10 rounded-xl text-pink-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">צד כלה (אב ואם) מגיעים</p>
            <p className="text-3xl font-bold">{totalBride}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-sky-500/10 rounded-xl text-sky-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">עבודה (לאומי) מגיעים</p>
            <p className="text-3xl font-bold">{totalWorkLeumi}</p>
          </div>
        </div>
      </div>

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

      {filteredGuests.length === 0 ? (
        <div className="bg-card rounded-2xl shadow-sm border border-border p-12 text-center text-muted-foreground text-lg">
          לא נמצאו מוזמנים
        </div>
      ) : (
        <div className="space-y-8">
          {(Object.entries(sideLabels) as [GuestSide, string][]).map(([sideKey, sideLabel]) => {
            const sideGuests = filteredGuests.filter(g => g.side === sideKey);
            if (sideGuests.length === 0) return null;

            return (
              <div key={sideKey} className="space-y-4">
                <h2 className="text-2xl font-bold px-2">{sideLabel} <span className="text-muted-foreground text-lg font-normal">({sideGuests.reduce((sum, g) => sum + g.attendingCount, 0)} מגיעים בפועל מתוך {sideGuests.reduce((sum, g) => sum + g.invitedCount, 0)} מוזמנים)</span></h2>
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
                      {sideGuests.map((guest) => (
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
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
