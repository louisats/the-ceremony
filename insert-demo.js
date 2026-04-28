const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://budhnxqrenkxmlkgdznw.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1ZGhueHFyZW5reG1sa2dkem53Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjE3NzAyNiwiZXhwIjoyMDkxNzUzMDI2fQ.U3GjdAOt39GNje9vxgVaOmECeufWM0MiynlbOQOfUNA'
);

const demoWedding = {
  slug: 'louisa-steuart',
  bride_name: 'Louisa Hartanto',
  groom_name: 'Steuart Mäkinen',
  wedding_date: '2026-09-20',
  wedding_time: '10:00 AM',
  venue_name: 'Kapel Katedral Jakarta',
  venue_address: 'Jl. Katedral No. 7B, Lapangan Banteng, Jakarta Pusat',
  venue_maps_url: 'https://maps.google.com',
  reception_date: '2026-09-20',
  reception_time: '06:00 PM',
  reception_venue_name: 'The Dharmawangsa Jakarta',
  reception_venue_addr: 'Nusantara Ballroom, Jl. Brawijaya Raya No. 26, South Jakarta',
  love_story: `We began as colleagues. Nothing crossed, nothing rushed — just work that slowly turned into friendship. Conversations that flowed without effort. Singing the same songs on quiet car rides. Sharing stories that mattered — our fears, our visions, our principles in life. One night, waiting for a dawn flight, we talked until the sky changed. A green light fell across the darkness — a meteor we both thought we imagined. But we hadn't. It was real. The season of the Leonids. That green light felt like a sign. A quiet certainty. The moment we knew — this was the beginning of forever.`,
  cover_photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop',
  gallery_photos: ['https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=500&fit=crop', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=500&fit=crop', 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=500&fit=crop'],
  theme: 'minimal',
  language: 'both',
  rsvp_deadline: '2026-09-01',
  show_countdown: true,
  show_gallery: true,
  show_gift: true,
  show_guestbook: true,
  show_livestream: false,
  is_active: true,
  pay_bca_number: '866 5035995',
  pay_bca_name: 'Louisa Hartanto',
  pay_mandiri_number: '0120182145',
  pay_mandiri_name: 'Steuart Mäkinen'
};

(async () => {
  const { data, error } = await supabase.from('weddings').insert([demoWedding]).select();
  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('✓ Demo wedding inserted:', data[0]?.slug);
  }
})();
