import type { PackageId } from './packages';

export interface StudioService {
  id: string;
  anchor: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  recommendedPackages: PackageId[];
  bookingType: string;
  portfolioFilterType: string;
  themesToShow: string[];
}

export const SERVICES: StudioService[] = [
  {
    id: 'pre-birthday',
    anchor: 'pre-birthday',
    title: 'Pre-Birthday & 1st Birthday',
    eyebrow: 'Main specialty',
    description:
      'Turning one flies by faster than anyone warns you. We set up bright, playful themes — from yellow "One" doors to South Indian traditional backdrops — so you get genuine giggles and expressive portraits before the party begins.',
    highlights: [
      'Choice from 30+ indoor themed backdrops',
      'Free kids costumes for indoor sessions',
      'Patient pacing around naps and snack breaks',
      'Works nicely with traditional pavadai or silk dhoti outfits too',
    ],
    recommendedPackages: ['indoor', 'outdoor'],
    bookingType: 'pre-birthday',
    portfolioFilterType: 'pre-birthday',
    themesToShow: ['yellow-one-door', 'rustic-village', 'garden-chair'],
  },
  {
    id: 'cake-smash',
    anchor: 'cake-smash',
    title: 'Cake Smash',
    eyebrow: 'Messy, fun & reel-ready',
    description:
      'Frosting on the cheeks, curious fingers in the sponge, and a lot of clapping from parents. Our cake smash setups come paired with a short vertical reel so you can share the celebration right away.',
    highlights: [
      'Includes 1 Cake Smash Reel with both packages',
      'Indoor picket-fence or outdoor garden smash styles',
      'Cool air-conditioned floor to keep icing and baby comfortable',
      '20 edited photos plus unlimited raw clicks',
    ],
    recommendedPackages: ['indoor', 'outdoor'],
    bookingType: 'cake-smash',
    portfolioFilterType: 'cake-smash',
    themesToShow: ['cake-smash-purple', 'cake-smash-garden'],
  },
  {
    id: 'newborn',
    anchor: 'newborn',
    title: 'Newborn & Infant',
    eyebrow: 'Gentle, patient handling',
    description:
      'Those early weeks are quiet, sleepy, and tiny. We work unhurriedly in a cool, comfortable indoor space with gentle, patient handling so your baby stays settled throughout the shoot.',
    highlights: [
      'Gentle, patient handling at your baby’s pace',
      'Quiet indoor A/C studio environment',
      'Soft props, fur rugs, and cosy neutral layers',
      'Free on-site parking for easy stroller arrival',
    ],
    recommendedPackages: ['indoor'],
    bookingType: 'newborn',
    portfolioFilterType: 'newborn',
    themesToShow: ['mermaid-shell', 'floral-arch'],
  },
  {
    id: 'kids-portraits',
    anchor: 'kids-portraits',
    title: 'Toddler & Kids Portraits',
    eyebrow: 'Playful character themes',
    description:
      'From tiny doctors and police officers to cowboys, school desks, and floral swings, kids light up when they get to play a part. We photograph both baby boy and baby girl themes across western and traditional styles.',
    highlights: [
      'Character sets: Doctor, Police, School, Cowboy, Beach, Mermaid',
      'Traditional sets with wooden cots, carts, and silk outfits',
      'Wooden chairs, rocking horses, and miniature props',
      'More themes covered depending on your child’s cooperation',
    ],
    recommendedPackages: ['indoor'],
    bookingType: 'kids-portrait',
    portfolioFilterType: 'kids-portrait',
    themesToShow: ['traditional-kurta', 'school', 'cowboy'],
  },
  {
    id: 'family',
    anchor: 'family',
    title: 'Family & Candid',
    eyebrow: 'Together in the frame',
    description:
      'Parents rarely end up in the same photo with their little one. Bring along warm, coordinated outfits for relaxed candid frames under starry galaxy backdrops or clean indoor setups.',
    highlights: [
      'Relaxed, unforced poses with your baby',
      'Starry galaxy cloud backdrop and soft neutral sets',
      'Comfortable A/C studio seating between frames',
      'Ask on WhatsApp about extra family or sibling slots',
    ],
    recommendedPackages: ['indoor', 'outdoor'],
    bookingType: 'family',
    portfolioFilterType: 'family',
    themesToShow: ['galaxy-family'],
  },
  {
    id: 'outdoor',
    anchor: 'outdoor',
    title: 'Outdoor Location Shoots',
    eyebrow: 'Golden hour in Hyderabad',
    description:
      'Prefer sunlight through trees and open grass? We head out to scenic Hyderabad spots like Tank Bund and local parks with white wooden chairs, teddy bears, and simple props for natural outdoor portraits.',
    highlights: [
      '5 outdoor themes available in the ₹6,500* package',
      'Golden-hour portraits at parks and scenic spots',
      'Includes 20 edited photos, unlimited raw, frame & reel',
      'Locations and custom props are confirmed on WhatsApp',
    ],
    recommendedPackages: ['outdoor'],
    bookingType: 'outdoor',
    portfolioFilterType: 'outdoor',
    themesToShow: ['garden-chair', 'teddy-bear-park', 'cake-smash-garden'],
  },
];
