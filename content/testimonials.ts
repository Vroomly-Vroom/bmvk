export type Testimonial = {
  quote: string;
  name: string;
  relationship: string;
  isPlaceholder: boolean;
};

/** Placeholder quotes. Replace with the five real testimonials from the school. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "When my daughter joined, she could not hold a pencil. Today she helps me at home and greets every visitor by name. The teachers never gave up on her.",
    name: "Lakshmi",
    relationship: "Parent",
    isPlaceholder: true,
  },
  {
    quote:
      "BMVK taught me tailoring. Now I have a job and I bring home my own salary. I still visit my teachers every year.",
    name: "Suresh",
    relationship: "Alumnus",
    isPlaceholder: true,
  },
  {
    quote:
      "I came to volunteer for one afternoon and stayed for three years. The joy in that building is something you have to feel for yourself.",
    name: "Ananya",
    relationship: "Volunteer",
    isPlaceholder: true,
  },
  {
    quote:
      "The therapists showed us exercises to do at home. Small things, every day — and slowly our son started to speak.",
    name: "Prakash",
    relationship: "Parent",
    isPlaceholder: true,
  },
  {
    quote:
      "Free education, a good meal and teachers who treat every child like their own. We are grateful every single day.",
    name: "Meena",
    relationship: "Grandparent",
    isPlaceholder: true,
  },
];
