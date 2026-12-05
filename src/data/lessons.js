import surfingImg from '../assets/Hero Section Images/optimized/SURF.jpg';
import supImg from '../assets/Hero Section Images/optimized/SUPP.jpg';
import singleKayakImg from '../assets/Hero Section Images/optimized/KAYAK.jpg';
import doubleKayakImg from '../assets/Hero Section Images/optimized/KAYAK.jpg';

export const WHATSAPP_BASE_URL = 'https://wa.me/919791351801';

export const buildLessonWhatsAppUrl = (lessonTitle) => {
  const message = `Hello East Coast Surf and Paddle,\n\nI would like to know more about your ${lessonTitle} lessons and available slots.\n\nThank you.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
};

export const LESSONS = [
  {
    slug: 'surfing',
    title: 'Surfing',
    subtitle: 'Group & Private Wave Coaching',
    image: surfingImg,
    shortDescription:
      'Learn to surf or build your technique with ISA-certified instructors on the coast north of Pondicherry. Share your swimming experience before booking so the team can help confirm a suitable session.',
    heroDescription:
      'Choose a supportive group lesson or a private course. Each option develops surf skills alongside ocean awareness and safety.',
    packages: [
      {
        id: 'surf-group',
        name: 'Surfing Group Lessons',
        image: surfingImg,
        description:
          'Learn in a fun, supportive group with ISA-certified instructors on the shores north of Pondicherry. Start with a safety briefing, then build your skills at a pace suited to your experience.',
        duration: '90 minutes',
        format: 'Group lesson',
        price: '1,499',
        priceLabel: 'per person',
        includes: ['Soft-top surfboard', 'Rash vest', 'Instructor support'],
        badge: '1-DAY BASIC COURSE',
      },
      {
        id: 'surf-private',
        name: 'Private Surf Lesson',
        image: surfingImg,
        description:
          'Personalised coaching for kids and learners who want focused skill-building. Discuss swimming ability with the instructor in advance so they can assess session suitability and conditions.',
        duration: '60 minutes',
        format: '1 instructor : max 2 students',
        price: '1,999',
        priceLabel: 'per person',
        includes: ['Safety theory', 'Ocean knowledge', 'Technique feedback'],
        badge: 'PRIVATE LESSON',
      },
      {
        id: 'surf-private-3',
        name: '3-Day Private Course',
        image: surfingImg,
        description:
          'Build a strong foundation with instructor-guided practice, ocean confidence, and the skills to catch and ride foam waves.',
        duration: '3 x 90 minutes',
        format: 'Private course',
        price: '5,999',
        priceLabel: 'per person',
        includes:
          ['Ocean confidence & safety awareness', 'Paddling & positioning', 'Pop-up technique & stance correction', 'Balance improvement & control'],
        badge: 'FOAM WAVES',
        goal: 'Gain the skills for catching and riding foam waves',
      },
      {
        id: 'surf-private-5',
        name: '5-Day Private Course',
        image: surfingImg,
        description:
          'Progress toward green waves with coaching in wave awareness, surf-zone safety, and controlled paddling and positioning.',
        duration: '5 x 90 minutes',
        format: 'Private course',
        price: '9,999',
        priceLabel: 'per person',
        includes:
          ['Wave reading & efficient paddling', 'Surf zone safety awareness', 'Green-wave direction', 'Body alignment & turning basics'],
        badge: 'GREEN WAVES',
        goal: 'Catch and ride unbroken waves',
      },
      {
        id: 'surf-private-10',
        name: '10-Day Private Course',
        image: surfingImg,
        description:
          'Build familiarity with the surf zone through guided practice, wave reading, surf etiquette, and more consistent board control.',
        duration: '11 x 60 minutes',
        format: 'Private course',
        price: '19,999',
        priceLabel: 'per person',
        includes:
          ['Surf etiquette basics', 'Advanced wave reading', 'Board control & trimming'],
        badge: '1 FREE BONUS SESSION',
        goal: 'Gain consistency and control riding green waves',
      },
    ],
  },
  {
    slug: 'sup',
    title: 'SUP',
    subtitle: 'Stand-Up Paddling Adventures',
    image: supImg,
    shortDescription:
      'Progress from your first balance and paddle strokes on calm water to planning your own SUP sessions, with instruction matched to your experience.',
    heroDescription:
      'Choose from three progressive SUP classes, from your first time on a board through independent session planning.',
    packages: [
      {
        id: 'sup-intro',
        name: 'Introductory Session: Learn to SUP',
        image: supImg,
        description:
          'A welcoming first lesson on calm water. An instructor guides you through a safety briefing, then helps you practise balance, paddle strokes, and turning.',
        duration: '2–2.5 hours',
        level: 'Beginner',
        price: '1,500',
        priceLabel: 'per session',
        bestFor: 'Anyone trying paddleboarding for the first time.',
        includesTitle: 'What you’ll learn',
        includes: [
          'Basic balance and body alignment',
          'Correct standing position and board control',
          'Fundamental paddle strokes',
          'Turning and safe movement on the water',
          'Confidence using SUP equipment',
        ],
        badge: '01 · FIRST SESSION',
      },
      {
        id: 'sup-level-1',
        name: 'Progressive Course: SUP Level 1',
        image: supImg,
        description:
          'Build confidence over four instructor-guided sessions, practising efficient strokes, steering, board control, and basic self-rescue.',
        duration: '4 sessions · 2 hours each',
        level: 'SUP Level 1',
        price: '5,000',
        priceLabel: 'course fee',
        bestFor: 'Beginners who want more time on the board across four sessions.',
        includesTitle: 'What you’ll learn',
        includes: [
          'Equipment knowledge and correct setup',
          'Efficient paddle techniques',
          'Basic safety and self-rescue',
          'Turning and manoeuvring techniques',
          'Correct posture, balance, and board control',
        ],
        badge: '02 · BUILD YOUR SKILLS',
      },
      {
        id: 'sup-level-2',
        name: 'Advanced Progression: SUP Level 2',
        image: supImg,
        description:
          'Develop the judgement to plan sessions, cover more distance, and adapt your paddling to wind, tide, and current, with video analysis and personalised feedback.',
        duration: '3–4 days · 16 hours total',
        level: 'SUP Level 2',
        price: '10,000',
        priceLabel: 'course fee',
        bestFor: 'Paddlers ready to improve their technique and plan sessions independently.',
        includesTitle: 'What you’ll learn',
        includes: [
          'Independent session planning',
          'Efficient power, speed, and endurance',
          'Wind, tide, and current awareness',
          'Equipment maintenance and preparation',
          'Video analysis and personalised feedback',
        ],
        badge: '03 · ADVANCED PROGRESSION',
      },
    ],
  },
  {
    slug: 'kayaking',
    title: 'Kayaking',
    subtitle: 'Sea & Mangrove Kayaking',
    image: doubleKayakImg,
    shortDescription:
      'Choose a mangrove or sea kayaking trip, solo or with a partner. Instructors guide your setup and safety briefing before you head out.',
    heroDescription:
      'Choose a single- or double-seater for a 90-minute mangrove or sea kayaking trip. Share your swimming experience before booking so the instructor can confirm suitability and conditions.',
    packages: [
      {
        id: 'kayak-sea-single',
        category: 'sea',
        name: 'Single Seater',
        image: singleKayakImg,
        description:
          'Enjoy a solo coastal paddle with an instructor-led briefing on your kayak, route, and conditions before setting out.',
        duration: '90 minutes',
        price: '1,400',
        priceLabel: 'per person',
      },
      {
        id: 'kayak-sea-double',
        category: 'sea',
        name: 'Double Seater',
        image: doubleKayakImg,
        description:
          'Share a coastal paddle with a partner. Your instructor will guide your setup and review the route and conditions before launch.',
        duration: '90 minutes',
        price: '2,000',
        priceLabel: 'per pair',
      },
      {
        id: 'kayak-mangrove-single',
        category: 'mangrove',
        name: 'Single Seater',
        image: singleKayakImg,
        description:
          'Take a solo paddle through scenic mangrove waterways, with an instructor-led setup and safety briefing before departure.',
        duration: '90 minutes',
        price: '900',
        priceLabel: 'per person',
        slotRequirement: 'Minimum slot required: 8',
      },
      {
        id: 'kayak-mangrove-double',
        category: 'mangrove',
        name: 'Double Seater',
        image: doubleKayakImg,
        description:
          'Explore the mangrove waterways together. Your instructor will guide your setup and review the route and conditions before departure.',
        duration: '90 minutes',
        price: '1,500',
        priceLabel: 'per pair',
        slotRequirement: 'Minimum slot required: 8',
      },
    ],
  },
];

export const getLessonBySlug = (slug) =>
  LESSONS.find((lesson) => lesson.slug === slug) || null;
