import React from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Users, UserCheck, HelpCircle, Gift } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { sideLabels } from '../types';

export const Dashboard: React.FC = () => {
  const { guests } = useGuestStore();

  const totalInvited = guests.reduce((sum, g) => sum + g.invitedCount, 0);
  const totalAttending = guests.reduce((sum, g) => sum + (g.rsvpStatus === 'attending' ? g.attendingCount : 0), 0);
  const totalMaybe = guests.reduce((sum, g) => sum + (g.rsvpStatus === 'maybe' ? g.invitedCount : 0), 0);
  const totalNotAttending = guests.reduce((sum, g) => sum + (g.rsvpStatus === 'not_attending' ? g.invitedCount : 0), 0);
  const totalPending = totalInvited - totalAttending - totalMaybe - totalNotAttending;
  
  const totalGifts = guests.reduce((sum, g) => sum + (g.giftAmount || 0), 0);

  // Group by side for attending
  const sidesData = Object.entries(sideLabels).map(([key, label]) => {
    const count = guests
      .filter(g => g.side === key && g.rsvpStatus === 'attending')
      .reduce((sum, g) => sum + g.attendingCount, 0);
    return { name: label, value: count };
  }).filter(d => d.value > 0);

  const COLORS = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">דאשבורד (מבט על)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">סה"כ הוזמנו</CardTitle>
            <Users className="w-4 h-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInvited}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">אישרו הגעה</CardTitle>
            <UserCheck className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{totalAttending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">מתלבטים / טרם השיבו</CardTitle>
            <HelpCircle className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{totalMaybe + totalPending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">סה"כ מתנות (₪)</CardTitle>
            <Gift className="w-4 h-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-600">₪{totalGifts.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>פילוח מאשרים לפי צדדים</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {sidesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sidesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sidesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                אין עדיין נתונים להצגה
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>סטטוס מוזמנים</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">מגיעים</span>
                <span className="font-semibold text-emerald-600">{totalAttending}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${totalInvited ? (totalAttending / totalInvited) * 100 : 0}%` }}></div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-600">לא מגיעים</span>
                <span className="font-semibold text-rose-600">{totalNotAttending}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-rose-500 h-2 rounded-full" style={{ width: `${totalInvited ? (totalNotAttending / totalInvited) * 100 : 0}%` }}></div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-600">מתלבטים</span>
                <span className="font-semibold text-amber-600">{totalMaybe}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${totalInvited ? (totalMaybe / totalInvited) * 100 : 0}%` }}></div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-600">טרם השיבו</span>
                <span className="font-semibold text-slate-600">{totalPending}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-slate-400 h-2 rounded-full" style={{ width: `${totalInvited ? (totalPending / totalInvited) * 100 : 0}%` }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
