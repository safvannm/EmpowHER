
import { CompetitionEvent } from './types';

export const EVENTS_DATA: CompetitionEvent[] = [
  {
    id: 'cooking',
    title: 'Cooking without Fire',
    description: 'Showcase your culinary skills without using heat. Healthy, tasty, and creative!',
    icon: '🍳',
    venue: 'Room No : AB303, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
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
    venue: 'Room No : AB304, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '06/03/2026',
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
    description: 'Express your ideas with confidence and clarity. Let your voice inspire and influence.',
    icon: '🎤',
    venue: 'Smart Class Room, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '05/03/2026',
    rules: [
    'Theme : Will be announced on the spot',
	   'Team Size :	Individual',
     'Time Limit : Max. of 3 minutes',
     'No paper reading; only cue cards allowed.',
     'Jury decisions are final.'

    ]
  },
  {
    id: 'group-singing',
    title: 'Singing Competition (Solo/Group)',
    description: 'A tribute to melody. Classical, semi-classical, or light music.',
    icon: '🎵',
    venue: 'Smart Class Room, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '05/03/2026',
    rules: [
      'Solo Participants ignore add members part while registering',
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
    venue: 'Room No : AB304, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '05/03/2026',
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
    venue: 'Ground Floor, Abhijt Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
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
    venue: 'Room No : AB303, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '06/03/2026',
    rules: [
      'Team Size : Individual',
      'Time Limit :	60 Minutes',
      'Materials to be brought by participants.',
      'Any style (beads, metal, thread, clay) allowed.'
    ]
  },

  {
    id: 'group-dance',
    title: 'Dance (Solo/Group)',
    description: 'Unity in motion. Powerful group performances celebrating womanhood.',
    icon: '👯‍♀️',
    venue: 'Conference Hall,Room No: RT127',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
    rules: [
      'Solo Participants : ignore add members part while registering',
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
    venue: 'Room No : AB304, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '06/03/2026',
    rules: [
      'Team Size	: Max 2 members',
      'Time Limit :	60 Minutess',
      'Participants must bring vegetables and tools.',
      'No pre-carved materials allowed.'

    ]
  }
];

export const EVENTS_DATA_LIVE: CompetitionEvent[] = [
  {
    id: 'cooking',
    title: 'Cooking without Fire',
    description: 'Showcase your culinary skills without using heat. Healthy, tasty, and creative!',
    icon: '🍳',
    venue: 'Room No : AB303, Abhijit Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
    rules: [
      'Team Size: Max 2 members',
      'Time limit: 45 Minutes.',
      'Use of fire, induction stove, or electric heating devices is strictly prohibited.',
      'Participants must bring ingredients and utensils.','Hygienic preparation mandatory.',
      'Participants must bring their own cutlery and presentation plates.'
    ]
  },
  {
    id: 'rangoli',
    title: 'Rangoli Competition',
    description: 'Colors of tradition. Traditional patterns with a modern message.',
    icon: '✨',
    venue: 'Ground Floor, Abhijt Banerjee Block',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
    rules: [
      'Team Size	: Max 2 members',
      'Time Limit : 60 minutes',
      'Only organic or coloured powders allowed.',
      'Pre-drawn outlines are not permitted.'
    ]
  },
  {
    id: 'group-dance',
    title: 'Dance (Solo/Group)',
    description: 'Unity in motion. Powerful group performances celebrating womanhood.',
    icon: '👯‍♀️',
    venue: 'Conference Hall,Room No: RT127',
    time: '04:15 PM - 05:15 PM',
    date: '09/03/2026',
    rules: [
      'Solo Participants : ignore add members part while registering',
      'Team Size	: Solo or group (max. 6 members)',
      'Time Limit :	Maximum of 5 Minutes',
      'Any classical, folk, western, or fusion form permitted.',
      'Props allowed but must be arranged personally.',
      'Costumes should be decent and culturally appropriate.'

    ]
  },
];

export const COLLEGE_INFO = {
  name: "Central University of Tamil Nadu",
  eventDate: "March 10, 2026",
  location: "Abijit Banerjee Block",
  email: "icc@cutn.ac.in",
  phone: "94420 63892",
  mobile: "99524 86602"
};
