import React, { useState } from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { GuestSide, sideLabels } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Search, Trash2, Users, Edit2 } from 'lucide-react';

export const GuestList: React.FC = () => {
  const { guests, addGuest, updateGuest, deleteGuest } = useGuestStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSide, setFilterSide] = useState<GuestSide | 'all'>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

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

  const openAddDialog = () => {
    setEditingId(null);
    setFirstName('');
    setLastName('');
    setPhone('');
    setSide('groom');
    setInvitedCount(1);
    setIsAddDialogOpen(true);
  };

  const openEditDialog = (guest: any) => {
    setEditingId(guest.id);
    setFirstName(guest.firstName);
    setLastName(guest.lastName);
    setPhone(guest.phone || '');
    setSide(guest.side);
    setInvitedCount(guest.invitedCount);
    setIsAddDialogOpen(true);
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || invitedCount < 1) return;

    if (editingId) {
      updateGuest(editingId, {
        firstName,
        lastName,
        phone,
        side,
        invitedCount,
      });
    } else {
      addGuest({
        firstName,
        lastName,
        phone,
        side,
        invitedCount,
        rsvpStatus: 'pending',
        attendingCount: 0,
      });
    }

    setIsAddDialogOpen(false);
  };

  const totalInvited = guests.reduce((sum, g) => sum + g.invitedCount, 0);
  const totalGroom = guests.filter(g => g.side === 'groom').reduce((sum, g) => sum + g.invitedCount, 0);
  const totalBride = guests.filter(g => g.side === 'brideDad' || g.side === 'brideMom').reduce((sum, g) => sum + g.invitedCount, 0);
  const totalWorkLeumi = guests.filter(g => g.side === 'workLeumi').reduce((sum, g) => sum + g.invitedCount, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">רשימת מוזמנים</h1>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddDialog} className="font-bold text-md px-6 py-6 rounded-2xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all gap-2 w-full sm:w-auto">
              <Plus className="w-5 h-5" />
              הוסף מוזמן
            </Button>
          </DialogTrigger>
          <DialogContent dir="rtl" className="rounded-2xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{editingId ? 'ערוך מוזמן' : 'הוספת מוזמן חדש'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddGuest} className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">שם פרטי</label>
                  <Input required value={firstName} onChange={e => setFirstName(e.target.value)} className="rounded-xl h-11" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">שם משפחה</label>
                  <Input required value={lastName} onChange={e => setLastName(e.target.value)} className="rounded-xl h-11" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">טלפון</label>
                <Input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="rounded-xl h-11" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">צד</label>
                  <Select value={side} onValueChange={(v) => setSide(v as GuestSide)}>
                    <SelectTrigger className="rounded-xl h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent dir="rtl" className="rounded-xl">
                      {Object.entries(sideLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">כמות מוזמנים</label>
                  <Input type="number" min="1" required value={invitedCount} onChange={e => setInvitedCount(parseInt(e.target.value) || 1)} className="rounded-xl h-11" />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 text-lg font-bold rounded-xl shadow-md">
                שמור מוזמן
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-primary/10 rounded-xl text-primary">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">סה"כ מוזמנים</p>
            <p className="text-3xl font-bold">{totalInvited}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-blue-500/10 rounded-xl text-blue-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">צד חתן</p>
            <p className="text-3xl font-bold">{totalGroom}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-pink-500/10 rounded-xl text-pink-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">צד כלה (אב ואם)</p>
            <p className="text-3xl font-bold">{totalBride}</p>
          </div>
        </div>
        <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4">
          <div className="p-4 bg-sky-500/10 rounded-xl text-sky-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">עבודה (לאומי)</p>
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
        <Select value={filterSide} onValueChange={(v) => setFilterSide(v as GuestSide | 'all')}>
          <SelectTrigger className="w-full sm:w-56 h-12 rounded-xl text-md bg-secondary/50 border-transparent">
            <SelectValue placeholder="סנן לפי צד" />
          </SelectTrigger>
          <SelectContent dir="rtl" className="rounded-xl">
            <SelectItem value="all">הכל</SelectItem>
            {Object.entries(sideLabels).map(([key, label]) => (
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
            if (filterSide !== 'all' && filterSide !== sideKey) return null;
            
            const sideGuests = filteredGuests.filter(g => g.side === sideKey);
            if (sideGuests.length === 0) return null;

            return (
              <div key={sideKey} className="space-y-4">
                <h2 className="text-2xl font-bold px-2">{sideLabel} <span className="text-muted-foreground text-lg font-normal">({sideGuests.reduce((sum, g) => sum + g.invitedCount, 0)} מוזמנים)</span></h2>
                <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
                  <Table>
                    <TableHeader className="bg-secondary/50">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="text-right font-semibold py-4">שם</TableHead>
                        <TableHead className="text-right font-semibold">טלפון</TableHead>
                        <TableHead className="text-right font-semibold">צד</TableHead>
                        <TableHead className="text-right font-semibold">כמות</TableHead>
                        <TableHead className="text-right font-semibold">פעולות</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sideGuests.map((guest) => (
                        <TableRow key={guest.id} className="transition-colors hover:bg-muted/50 group">
                          <TableCell className="font-semibold py-4 text-md">{guest.firstName} {guest.lastName}</TableCell>
                          <TableCell dir="ltr" className="text-right text-muted-foreground">{guest.phone || '-'}</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary">
                              {sideLabels[guest.side]}
                            </span>
                          </TableCell>
                          <TableCell className="font-medium text-lg">{guest.invitedCount}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                onClick={() => openEditDialog(guest)}
                              >
                                <Edit2 className="w-5 h-5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                onClick={() => deleteGuest(guest.id)}
                              >
                                <Trash2 className="w-5 h-5" />
                              </Button>
                            </div>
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
