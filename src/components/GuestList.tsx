import { Guest } from "@/types/guest";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GuestListProps {
  guests: Guest[];
  onEdit: (guest: Guest) => void;
  onDelete: (id: string) => void;
}

export function GuestList({ guests, onEdit, onDelete }: GuestListProps) {
  const getStatusBadge = (status: Guest['status']) => {
    switch (status) {
      case 'attending':
        return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200">מגיע/ה</Badge>;
      case 'not_attending':
        return <Badge className="bg-rose-100 text-rose-800 hover:bg-rose-200">לא מגיע/ה</Badge>;
      case 'maybe':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">אולי</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">ממתין</Badge>;
    }
  };

  const getSideText = (side: Guest['side']) => {
    return side === 'groom' ? 'חתן' : 'כלה';
  };

  const sendWhatsApp = (phone: string, name: string) => {
    if (!phone) return;
    // Clean phone number (remove all non-digits)
    const cleanPhone = phone.replace(/\D/g, '');
    // Assume Israel prefix if starts with 0
    const finalPhone = cleanPhone.startsWith('0') ? `972${cleanPhone.substring(1)}` : cleanPhone;
    
    const message = encodeURIComponent(`היי ${name}, נשמח לראותכם בחתונה שלנו! אנא אשרו הגעה.`);
    window.open(`https://wa.me/${finalPhone}?text=${message}`, '_blank');
  };

  if (guests.length === 0) {
    return (
      <div className="text-center py-12 bg-white/50 rounded-lg border border-dashed border-sage-200">
        <p className="text-sage-500">אין מוזמנים עדיין. הוסף את המוזמן הראשון!</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border bg-white/80 backdrop-blur-sm overflow-hidden">
      <Table dir="rtl">
        <TableHeader className="bg-sage-50/50">
          <TableRow>
            <TableHead className="text-right">שם</TableHead>
            <TableHead className="text-right">כמות</TableHead>
            <TableHead className="text-right">צד</TableHead>
            <TableHead className="text-right">סטטוס</TableHead>
            <TableHead className="text-center">פעולות</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {guests.map((guest) => (
            <TableRow key={guest.id} className="hover:bg-sage-50/30">
              <TableCell className="font-medium">{guest.name}</TableCell>
              <TableCell>{guest.guestsCount}</TableCell>
              <TableCell>{getSideText(guest.side)}</TableCell>
              <TableCell>{getStatusBadge(guest.status)}</TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => sendWhatsApp(guest.phone, guest.name)}
                    disabled={!guest.phone}
                    title="שלח וואטסאפ"
                    className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(guest)}
                    title="ערוך"
                    className="text-sage-600 hover:text-sage-900"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (window.confirm('האם אתה בטוח שברצונך למחוק מוזמן זה?')) {
                        onDelete(guest.id);
                      }
                    }}
                    title="מחק"
                    className="text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
