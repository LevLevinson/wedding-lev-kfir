import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, Heart, UserPlus } from "lucide-react";
import { Guest } from "@/types/guest";

interface DashboardProps {
  guests: Guest[];
}

export function Dashboard({ guests }: DashboardProps) {
  const totalInvitations = guests.length;
  const totalGuests = guests.reduce((sum, g) => sum + (Number(g.guestsCount) || 0), 0);
  
  const attendingGuests = guests
    .filter((g) => g.status === 'attending')
    .reduce((sum, g) => sum + (Number(g.guestsCount) || 0), 0);
    
  const groomSide = guests
    .filter((g) => g.side === 'groom')
    .reduce((sum, g) => sum + (Number(g.guestsCount) || 0), 0);
    
  const brideSide = guests
    .filter((g) => g.side === 'bride')
    .reduce((sum, g) => sum + (Number(g.guestsCount) || 0), 0);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-sage-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-sage-800">סה״כ מוזמנים</CardTitle>
          <Users className="w-4 h-4 text-sage-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-sage-900">{totalGuests}</div>
          <p className="text-xs text-sage-500 mt-1">מתוך {totalInvitations} הזמנות</p>
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-sage-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-sage-800">אישרו הגעה</CardTitle>
          <UserCheck className="w-4 h-4 text-emerald-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-emerald-600">{attendingGuests}</div>
          <p className="text-xs text-sage-500 mt-1">
            {totalGuests > 0 ? Math.round((attendingGuests / totalGuests) * 100) : 0}% מהמוזמנים
          </p>
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-sage-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-sage-800">צד החתן</CardTitle>
          <UserPlus className="w-4 h-4 text-amber-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-sage-900">{groomSide}</div>
          <p className="text-xs text-sage-500 mt-1">מוזמנים</p>
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-sage-100">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-sage-800">צד הכלה</CardTitle>
          <Heart className="w-4 h-4 text-rose-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-sage-900">{brideSide}</div>
          <p className="text-xs text-sage-500 mt-1">מוזמנים</p>
        </CardContent>
      </Card>
    </div>
  );
}
