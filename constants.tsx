
import { CompetitionEvent } from './types';

export const EVENTS_DATA: CompetitionEvent[] = [
  {
    id: 'cooking',
    title: 'Cooking without Fire',
    description: 'Showcase your culinary skills without using heat. Healthy, tasty, and creative!',
    icon: '🍳',
    venue: 'Common Mess',
    time: '10:00 AM - 11:30 AM',
    date: '08/03/2026',
    rules: [
      'Team Size: Max 2 members',
      'Time limit: 45 Minutes.',
      'Use of fire, induction stove, or electric heating devices is strictly prohibited.',
      'Participants must bring ingredients and utensils.','Hygienic preparation mandatory.',
      'Participants must bring their own cutlery and presentation plates.'
    ]
  },
  {
    id: 'art-waste',
    title: 'Art from Waste',
    description: 'Turn everyday trash into masterpieces. Creativity meets sustainability.',
    icon: '🎨',
    venue: 'Media Room, Abhijith Banerjee Block',
    time: '12:00 PM - 01:30 PM',
    date: '08/03/2026',
    rules: [
      'Team Size	: Individual or team of 2',
	    'Time Limit : 60 Minutes.',
      'Only waste/recyclable materials to be used.',
      'Participants must bring their own materials and tools.',
      'Glue, tape, and basic tools permitted.'

    ]
  },
  {
    id: 'elocution',
    title: 'Elocution Competition (English)',
    description: 'Theme : Will be announced on the spot',
    icon: '🎤',
    venue: 'Smart Class, 2nd Floor, Abhijith Banerjee Block',
    time: '02:00 PM - 04:00 PM',
    date: '08/03/2026',
    rules: [
    'Theme : Will be announced on the spot',
	   'Team Size :	Individual',
     'Time Limit : Max. of 3 minutes',
     'No paper reading; only cue cards allowed.',
     'Jury decisions are final.'

    ]
  },
  {
    id: 'singing',
    title: 'Singing Competition (Solo/Group)',
    description: 'A tribute to melody. Classical, semi-classical, or light music.',
    icon: '🎵',
    venue: 'Music Department',
    time: '04:30 PM - 06:30 PM',
    date: '08/03/2026',
    rules: [
      'Theme	: Open',
      'Team Size :	Solo or group (max. 3 members)',
      'Time Limit :	Maximum of 3 Minutes',
      'Only karaoke or instrumental track allowed (to be brought by participants).',
      'Vulgar or offensive lyrics strictly prohibited.'
     ]
  },
  {
    id: 'essay',
    title: 'Essay Writing Competition (English)',
    description: 'Pen down your thoughts on the evolving role of women in 2026.',
    icon: '✍️',
    venue: 'Central Library Hall',
    time: '10:00 AM - 11:30 AM',
    date: '08/03/2026',
    rules: [
      'Topic :	Will be announced at the venue',
      'Duration : 45 Minutes',
      'Word : Limit	600 -800  words',
      'Team Size :	Individual',
      'Only A4 sheets will be provided; participants must bring their own stationery.',
      'Plagiarism will lead to disqualification'
    ]
  },
  {
    id: 'rangoli',
    title: 'Rangoli Competition',
    description: 'Colors of tradition. Traditional patterns with a modern message.',
    icon: '✨',
    venue: 'MP Hall',
    time: '08:00 AM - 10:00 AM',
    date: '08/03/2026',
    rules: [
      'Team Size	: Max 2 members',
      'Time Limit : 60 minutes',
      'Only organic or coloured powders allowed.',
      'Pre-drawn outlines are not permitted.'
    ]
  },
  {
    id: 'jewellery',
    title: 'Jewellery Making',
    description: 'Design and create ornaments using beads, clay, or thread.',
    icon: '📿',
    venue: 'Media Studio',
    time: '11:00 AM - 12:30 PM',
    date: '08/03/2026',
    rules: [
      'Team Size : Individual',
      'Time Limit :	60 Minutes',
      'Materials to be brought by participants.',
      'Any style (beads, metal, thread, clay) allowed.'
    ]
  },
  {
    id: 'solo-dance',
    title: 'Solo Dance',
    description: 'Express your individuality through movement. Classical, Contemporary, or Folk.',
    icon: '💃',
    venue: 'MP Hall',
    time: '07:00 PM - 09:00 PM',
    date: '08/03/2026',
    rules: [
      'Max 4 minutes for performance.',
      'Songs must be submitted 24 hours in advance.',
      'Classical, Contemporary, or Folk styles allowed.'
    ]
  },
  {
    id: 'group-dance',
    title: 'Dance Competition ( Solo/Group  )',
    description: 'Unity in motion. Powerful group performances celebrating womanhood.',
    icon: '👯‍♀️',
    venue: 'MP Hall',
    time: '07:00 PM - 09:00 PM',
    date: '08/03/2026',
    rules: [
      'Team Size	: Solo or group (max. 6 members)',
      'Time Limit :	Maximum of 5 Minutes',
      'Any classical, folk, western, or fusion form permitted.',
      'Props allowed but must be arranged personally.',
      'Costumes should be decent and culturally appropriate.'

    ]
  },
  {
    id: 'vegetable-carving',
    title: 'Vegetable Carving',
    description: 'Precision and art using the harvest of the earth.',
    icon: '🥕',
    venue: 'Culinary Lab Extension',
    time: '01:00 PM - 02:30 PM',
    date: '08/03/2026',
    rules: [
      'Team Size	: Max 2 members',
      'Time Limit :	60 Minutess',
      'Participants must bring vegetables and tools.',
      'No pre-carved materials allowed.'

    ]
  }
];

export const COLLEGE_INFO = {
  name: "Central University of Tamilnadu",
  eventDate: "March 8, 2026",
  location: "Media Theatre, Abijith Banerjee Block",
  email: "csoffice@cutn.ac.in",
  phone: "+91-99999-55555"
};
