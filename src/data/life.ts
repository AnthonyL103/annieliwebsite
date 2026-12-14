import singing from '../assets/photos/singing.webp'
import { photos } from './photos'
import { links } from './profile'
import type { LinkRef } from './types'

type LifeStory = {
  id: string
  tag: string
  title: string
  copy: string
  image: string
  alt: string
  position?: string
  link?: LinkRef
}

export const life: readonly LifeStory[] = [
  {
    id: 'animals', tag: 'Animals', title: 'My pets',
    copy: 'I have two cats, three freshwater fish tanks, and one saltwater tank at home. Pictured is my son, Leo. They say cats bond to one person in each family, and I can say with total confidence that his person is me. Fun fact: a spiny flower praying mantis lives in a terrarium in my room at school. During covid I kept many species of mantids and wrote research papers on them.',
    image: photos.annieLeo, alt: 'Annie holding her cat Leo', position: '70% 50%',
  },
  {
    id: 'creator-work', tag: 'Fitness', title: 'The gym is my second home',
    copy: 'Weight lifting became a true passion last year. When school got hard, the gym gave me a reason to keep showing up, and my confidence grew from staying committed to a goal. It built discipline, a growth mindset, and patience for delayed rewards. When people started asking about my routines, I launched @annieliifts on TikTok. I plan, film, and edit short videos about workouts, nutrition, and fitting healthy habits into college life.',
    image: photos.gym, alt: 'Gym floor with rows of cardio machines', link: links.fitnessTikTok,
  },
  {
    id: 'cook', tag: 'Food', title: 'What I’m cooking',
    copy: 'To fuel my workouts I eat a protein rich diet built on whole foods, and that curiosity turned into a passion for nutrition education. Friends and family started asking about my meals, so I began posting recipe ideas on my food account. It makes me happy that my cooking inspires people to think about their health.',
    image: photos.food, alt: 'A collage of Annie’s home-cooked meals', link: links.foodInstagram,
  },
  {
    id: 'friends', tag: 'Friends', title: 'Around Santa Barbara with friends',
    copy: 'In my free time you will catch me exploring the beaches and towns around Santa Barbara with my best friends. A big part of my confidence is that I always show up for them, whether it is a major life change, a silly debrief, or an angry rant.',
    image: photos.beachFriends, alt: 'Friends laughing together on a Santa Barbara beach',
  },
  {
    id: 'art', tag: 'Art', title: 'What I make offline',
    copy: 'When I’m away from my laptop, I usually reach for a sketchbook or acrylic paints.',
    image: photos.art, alt: 'Colorful sketches and a painted dragon on a wooden table', link: links.artPortfolio,
  },
  {
    id: 'performing', tag: 'Performing', title: 'I grew up performing',
    copy: 'I have been on stage since I was little: a ballerina for more than seven years, a varsity cheerleader for three, an actress, and a competitive singer through middle and high school. Whenever I get a moment alone, in the car, in the shower, or at home, I sing my heart out.',
    image: singing, alt: 'Annie singing onstage',
  },
  {
    id: 'family', tag: 'Family', title: 'Very close with my family',
    copy: 'I feel a little left out now that my older brother Anthony has a job in Seattle, where I am from, and my younger brother Andy is finishing his last year of high school. So here is a picture I definitely did not edit myself onto of all of us at Dad’s birthday dinner. Truth be told, I miss my mom’s cooking the most.',
    image: photos.family, alt: 'Annie’s family at dinner, with Annie edited into the photo', position: '50% 30%',
  },
]

export const moments = [
  { src: photos.nyc, alt: 'The New York City skyline at dusk', caption: 'Summer in NYC' },
  { src: photos.backyardSunset, alt: 'An orange sunset over the ocean', caption: 'Sunset from my backyard' },
] as const
