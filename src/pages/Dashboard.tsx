import React from 'react';
import { useGuestStore } from '../store/useGuestStore';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Users, UserCheck, HelpCircle, Gift, Download } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { sideLabels } from '../types';
import { exportToCSV } from '../utils/export';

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

  // High contrast palette matching the violet theme
  const COLORS = ['#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">דאשבורד</h1>
        <Button
          onClick={() => exportToCSV(guests)}
          className="shadow-lg rounded-2xl gap-2 font-medium"
          size="lg"
        >
          <Download className="w-4 h-4" />
          ייצא דוח נתונים
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="rounded-2xl border-none shadow-sm bg-card hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">סה"כ הוזמנו</CardTitle>
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <Users className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalInvited}</div>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-none shadow-sm bg-card hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">אישרו הגעה</CardTitle>
            <div className="p-2.5 bg-emerald-500/10 rounded-xl">
              <UserCheck className="w-5 h-5 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">{totalAttending}</div>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-none shadow-sm bg-card hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">מתלבטים / טרם השיבו</CardTitle>
            <div className="p-2.5 bg-amber-500/10 rounded-xl">
              <HelpCircle className="w-5 h-5 text-amber-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">{totalMaybe + totalPending}</div>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-none shadow-sm bg-card hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">סה"כ מתנות</CardTitle>
            <div className="p-2.5 bg-rose-500/10 rounded-xl">
              <Gift className="w-5 h-5 text-rose-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-600">₪{totalGifts.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1 rounded-2xl border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">פילוח מאשרים לפי צדדים</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {sidesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sidesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={6}
                    dataKey="value"
                    stroke="none"
                  >
                    {sidesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                אין עדיין נתונים להצגה
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1 rounded-2xl border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">סטטוס מוזמנים</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">מגיעים</span>
                  <span className="font-bold text-emerald-600">{totalAttending}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-emerald-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${totalInvited ? (totalAttending / totalInvited) * 100 : 0}%` }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">לא מגיעים</span>
                  <span className="font-bold text-rose-600">{totalNotAttending}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-rose-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${totalInvited ? (totalNotAttending / totalInvited) * 100 : 0}%` }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">מתלבטים</span>
                  <span className="font-bold text-amber-600">{totalMaybe}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-amber-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${totalInvited ? (totalMaybe / totalInvited) * 100 : 0}%` }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">טרם השיבו</span>
                  <span className="font-bold text-muted-foreground">{totalPending}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div className="bg-slate-300 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${totalInvited ? (totalPending / totalInvited) * 100 : 0}%` }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
