import { Guest, sideLabels, rsvpLabels } from '../types';

export const exportToCSV = (guests: Guest[]) => {
  // Define CSV headers in Hebrew
  const headers = [
    'שם פרטי',
    'שם משפחה',
    'צד',
    'כמות שהוזמנו',
    'סטטוס',
    'כמות שמגיעים',
    'סכום מתנה',
    'תיאור מתנה'
  ];

  // Helper to escape CSV strings
  const escapeCSV = (str: string | undefined | null) => {
    if (!str) return '""';
    return `"${String(str).replace(/"/g, '""')}"`;
  };

  // Map guests to CSV rows
  const rows = guests.map(guest => [
    escapeCSV(guest.firstName),
    escapeCSV(guest.lastName),
    escapeCSV(sideLabels[guest.side] || guest.side),
    guest.invitedCount,
    escapeCSV(rsvpLabels[guest.rsvpStatus] || guest.rsvpStatus),
    guest.attendingCount,
    guest.giftAmount || 0,
    escapeCSV(guest.giftDescription)
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Add BOM for UTF-8 to support Hebrew in Excel
  const bom = '\uFEFF';
  const blob = new Blob([bom + csvContent], { type: 'text/csv;charset=utf-8;' });

  // Create download link
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  const date = new Date().toISOString().split('T')[0];
  
  link.setAttribute('href', url);
  link.setAttribute('download', `wedding_report_${date}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
