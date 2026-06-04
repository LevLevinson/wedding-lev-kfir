import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dashboard } from "@/components/Dashboard";
import { GuestList } from "@/components/GuestList";
import { GuestForm } from "@/components/GuestForm";
import { useGuests } from "@/hooks/use-guests";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Guest } from "@/types/guest";

export default function Index() {
  const { guests, addGuest, updateGuest, deleteGuest } = useGuests();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);

  const handleEdit = (guest: Guest) => {
    setEditingGuest(guest);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (guestData: Omit<Guest, "id">) => {
    if (editingGuest) {
      updateGuest(editingGuest.id, guestData);
    } else {
      addGuest(guestData);
    }
    setEditingGuest(null);
  };

  const handleFormClose = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) {
      setTimeout(() => setEditingGuest(null), 200); // Wait for transition
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-sage-900 font-sans p-4 md:p-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-100/40 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50/40 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="text-center space-y-4 py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-sage-800 tracking-tight">
            ניהול מוזמנים
          </h1>
          <p className="text-sage-600 text-lg">
            מערכת חכמה לניהול רשימת המוזמנים לחתונה
          </p>
        </header>

        <main className="bg-white/40 backdrop-blur-md rounded-2xl p-4 md:p-6 shadow-xl shadow-sage-900/5 border border-white">
          <Tabs defaultValue="dashboard" className="w-full" dir="rtl">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <TabsList className="bg-sage-100/50 p-1">
                <TabsTrigger value="dashboard" className="data-[state=active]:bg-white data-[state=active]:text-sage-900">
                  לוח בקרה
                </TabsTrigger>
                <TabsTrigger value="guests" className="data-[state=active]:bg-white data-[state=active]:text-sage-900">
                  רשימת מוזמנים
                </TabsTrigger>
              </TabsList>
              
              <Button 
                onClick={() => setIsFormOpen(true)}
                className="bg-sage-600 hover:bg-sage-700 text-white rounded-full px-6 w-full md:w-auto shadow-md hover:shadow-lg transition-all"
              >
                <Plus className="w-4 h-4 ml-2" />
                הוסף מוזמן
              </Button>
            </div>

            <TabsContent value="dashboard" className="mt-0">
              <Dashboard guests={guests} />
            </TabsContent>
            
            <TabsContent value="guests" className="mt-0">
              <GuestList 
                guests={guests} 
                onEdit={handleEdit} 
                onDelete={deleteGuest} 
              />
            </TabsContent>
          </Tabs>
        </main>

        <GuestForm 
          open={isFormOpen} 
          onOpenChange={handleFormClose}
          onSubmit={handleFormSubmit}
          initialData={editingGuest}
        />
      </div>
    </div>
  );
}
