import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { GuestSide, sideLabels } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Search, Trash2 } from 'lucide-react';

export const GuestList: React.FC = () => {
  const { guests, addGuest, deleteGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSide, setFilterSide] = useState<GuestSide | 'all'>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [side, setSide] = useState<GuestSide>('groom');
  const [invitedCount, setInvitedCount] = useState<number>(1);

  const filteredGuests = guests.filter(g => {
    const matchesSearch = (g.firstName + ' ' + g.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSide = filterSide === 'all' || g.side === filterSide;
    return matchesSearch && matchesSide;
  });

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || invitedCount < 1) return;

    addGuest({
      firstName,
      lastName,
      phone,
      side,
      invitedCount,
      rsvpStatus: 'pending',
      attendingCount: 0,
    });

    setFirstName('');
    setLastName('');
    setPhone('');
    setSide('groom');
    setInvitedCount(1);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">רשימת מוזמנים</h1>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-rose-600 hover:bg-rose-700 text-white gap-2">
              <Plus className="w-4 h-4" />
              הוסף מוזמן
            </Button>
          </DialogTrigger>
          <DialogContent dir="rtl">
            <DialogHeader>
              <DialogTitle>הוספת מוזמן חדש</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddGuest} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">שם פרטי</label>
                  <Input required value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">שם משפחה</label>
                  <Input required value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">טלפון</label>
                <Input type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">צד</label>
                  <Select value={side} onValueChange={(v) => setSide(v as GuestSide)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent dir="rtl">
                      {Object.entries(sideLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">כמות מוזמנים</label>
                  <Input type="number" min="1" required value={invitedCount} onChange={e => setInvitedCount(parseInt(e.target.value) || 1)} />
                </div>
              </div>
              <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700">שמור מוזמן</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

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
        <Select value={filterSide} onValueChange={(v) => setFilterSide(v as GuestSide | 'all')}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="סנן לפי צד" />
          </SelectTrigger>
          <SelectContent dir="rtl">
            <SelectItem value="all">הכל</SelectItem>
            {Object.entries(sideLabels).map(([key, label]) => (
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
              <TableHead className="text-right">טלפון</TableHead>
              <TableHead className="text-right">צד</TableHead>
              <TableHead className="text-right">כמות</TableHead>
              <TableHead className="text-right">פעולות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGuests.length > 0 ? (
              filteredGuests.map((guest) => (
                <TableRow key={guest.id}>
                  <TableCell className="font-medium">{guest.firstName} {guest.lastName}</TableCell>
                  <TableCell dir="ltr" className="text-right">{guest.phone || '-'}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                      {sideLabels[guest.side]}
                    </span>
                  </TableCell>
                  <TableCell>{guest.invitedCount}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500" onClick={() => deleteGuest(guest.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  לא נמצאו מוזמנים התואמים לחיפוש
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
