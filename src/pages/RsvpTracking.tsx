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
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">אישורי הגעה (RSVP)</h1>

      <div className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="חיפוש לפי שם..." 
            className="pr-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as RsvpStatus | 'all')}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="סנן לפי סטטוס" />
          </SelectTrigger>
          <SelectContent dir="rtl">
            <SelectItem value="all">הכל</SelectItem>
            {Object.entries(rsvpLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">שם</TableHead>
              <TableHead className="text-right w-40">סטטוס הגעה</TableHead>
              <TableHead className="text-right w-32">מגיעים בפועל</TableHead>
              <TableHead className="text-right">הגבלות תזונתיות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGuests.length > 0 ? (
              filteredGuests.map((guest) => (
                <TableRow key={guest.id}>
                  <TableCell className="font-medium">
                    {guest.firstName} {guest.lastName}
                    <div className="text-xs text-slate-500">הוזמנו: {guest.invitedCount}</div>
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
                      <SelectTrigger className={`
                        ${guest.rsvpStatus === 'attending' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : ''}
                        ${guest.rsvpStatus === 'not_attending' ? 'border-rose-200 bg-rose-50 text-rose-700' : ''}
                        ${guest.rsvpStatus === 'maybe' ? 'border-amber-200 bg-amber-50 text-amber-700' : ''}
                      `}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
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
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <Input 
                      placeholder="טבעוני, ללא גלוטן..." 
                      value={guest.dietaryRestrictions || ''}
                      onChange={(e) => updateGuest(guest.id, { dietaryRestrictions: e.target.value })}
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
