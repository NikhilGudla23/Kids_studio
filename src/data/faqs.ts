export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  confirmed: boolean;
}

export const FAQS: FaqItem[] = [
  {
    id: 'appointment',
    question: 'Is an appointment required?',
    answer:
      'Yes, sessions are by appointment so we can keep the studio floor ready for your child. Send your preferred date and slot on WhatsApp and we will confirm availability.',
    confirmed: true,
  },
  {
    id: 'slots',
    question: 'What are the available time slots?',
    answer:
      'We run three 3-hour windows every day: Morning (10:00 AM to 1:00 PM), Afternoon (1:00 PM to 4:00 PM), and Evening (5:00 PM to 8:00 PM).',
    confirmed: true,
  },
  {
    id: 'costumes',
    question: 'Are costumes provided for the shoot?',
    answer:
      'For Indoor Studio sessions, free kids costumes are provided. For Outdoor shoots, please confirm custom outfits and props with the studio on WhatsApp.',
    confirmed: true,
  },
  {
    id: 'deliverables',
    question: 'What will I receive after the photoshoot?',
    answer:
      'Both packages include 20 edited photos, unlimited raw photos, 1 free photo frame (A4 for indoor), and 1 Cake Smash Reel.',
    confirmed: true,
  },
  {
    id: 'parking',
    question: 'Where can we park?',
    answer:
      'Free on-site parking and free street parking are available at Arjun Theatre Road Number 2, Jal Vayu Vihar, Kukatpally KPHB.',
    confirmed: true,
  },
  {
    id: 'duration',
    question: 'How long does a photoshoot actually take?',
    answer: 'TODO: confirm with studio (exact session duration and outfit-change count).',
    confirmed: false,
  },
  {
    id: 'parents-in-shoot',
    question: 'Can parents and siblings join the shoot?',
    answer: 'TODO: confirm with studio (whether parents/siblings are included or carry an add-on fee).',
    confirmed: false,
  },
  {
    id: 'what-to-bring',
    question: 'What should we bring with us on shoot day?',
    answer: 'TODO: confirm with studio (checklist for cake, spare outfits, baby essentials).',
    confirmed: false,
  },
  {
    id: 'editing-delivery',
    question: 'How long does it take to receive edited photos and the reel?',
    answer: 'TODO: confirm with studio (turnaround days for raw, edited photos, frame, and reel).',
    confirmed: false,
  },
  {
    id: 'reschedule',
    question: 'What if my baby is unwell and we need to reschedule?',
    answer: 'TODO: confirm with studio (rescheduling and booking change policy).',
    confirmed: false,
  },
];
