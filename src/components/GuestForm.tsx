import { useState, useEffect } from "react";
import { Guest } from "@/types/guest";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface GuestFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (guest: Omit<Guest, "id">) => void;
  initialData?: Guest | null;
}

export function GuestForm({ open, onOpenChange, onSubmit, initialData }: GuestFormProps) {
  const [formData, setFormData] = useState<Omit<Guest, "id">>({
    name: "",
    guestsCount: 1,
    side: "groom",
    phone: "",
    status: "pending",
    notes: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        guestsCount: initialData.guestsCount,
        side: initialData.side,
        phone: initialData.phone,
        status: initialData.status,
        notes: initialData.notes || "",
      });
    } else {
      setFormData({
        name: "",
        guestsCount: 1,
        side: "groom",
        phone: "",
        status: "pending",
        notes: "",
      });
    }
  }, [initialData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-right text-sage-900">
            {initialData ? "עריכת מוזמן" : "הוספת מוזמן חדש"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-right block">שם המוזמן/המשפחה</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ישראל ישראלי"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="guestsCount" className="text-right block">כמות מוזמנים</Label>
              <Input
                id="guestsCount"
                type="number"
                min="1"
                required
                value={formData.guestsCount}
                onChange={(e) => setFormData({ ...formData, guestsCount: parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="side" className="text-right block">צד</Label>
              <Select
                value={formData.side}
                onValueChange={(value: 'groom' | 'bride') => setFormData({ ...formData, side: value })}
              >
                <SelectTrigger id="side">
                  <SelectValue placeholder="בחר צד" />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  <SelectItem value="groom">חתן</SelectItem>
                  <SelectItem value="bride">כלה</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-right block">טלפון</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="05X-XXXXXXX"
                dir="ltr"
                className="text-right"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-right block">סטטוס הגעה</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Guest['status']) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger id="status">
                  <SelectValue placeholder="סטטוס" />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  <SelectItem value="pending">ממתין</SelectItem>
                  <SelectItem value="attending">מגיע/ה</SelectItem>
                  <SelectItem value="maybe">אולי</SelectItem>
                  <SelectItem value="not_attending">לא מגיע/ה</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-right block">הערות</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="הערות מיוחדות (צמחוני/טבעוני, אלרגיות...)"
              className="resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              ביטול
            </Button>
            <Button type="submit" className="bg-sage-600 hover:bg-sage-700 text-white">
              {initialData ? "שמור שינויים" : "הוסף מוזמן"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
