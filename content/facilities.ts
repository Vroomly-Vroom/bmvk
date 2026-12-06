import type { IconName } from "@/components/ui/Icon";

export type FacilityCategoryId = "therapy" | "learning" | "skills" | "sports" | "free" | "campus";

export type Facility = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  icon: IconName;
  /** Alt text for the real photo, when it is added. */
  photoAlt: string;
  photo?: string;
};

export type FacilityCategory = {
  id: FacilityCategoryId;
  label: string;
  intro: string;
  tone: "teal" | "sky" | "marigold" | "lotus";
  items: Facility[];
};

export const differentiators: { title: string; text: string; icon: IconName }[] = [
  { title: "Completely free", text: "Education, uniforms, books, medicines and a mid-day meal.", icon: "heart" },
  { title: "Therapy twice a week", text: "Physiotherapy and speech therapy are part of every child's week.", icon: "activity" },
  { title: "Soundproof speech room", text: "A quiet, dedicated room for speech and language therapy.", icon: "ear" },
  { title: "Skills that lead to jobs", text: "16 alumni finished the AEPC sewing course and found work.", icon: "briefcase" },
];

export const facilityCategories: FacilityCategory[] = [
  {
    id: "therapy",
    label: "Therapy & health",
    intro: "Regular, hands-on therapy helps each child move, speak and take part with more confidence.",
    tone: "teal",
    items: [
      {
        id: "physio",
        title: "Physiotherapy & occupational therapy",
        summary: "A qualified physiotherapist works with children to build strength and daily-living skills.",
        detail:
          "Sessions focus on balance, movement and fine motor skills, so that children can do more for themselves at school and at home.",
        icon: "activity",
        photoAlt: "A physiotherapist helps a child with a balance exercise",
      },
      {
        id: "speech",
        title: "Speech & language therapy",
        summary: "One-to-one sessions in a soundproof room, free from noise and distraction.",
        detail:
          "Our speech therapist works on eye contact, sounds, words and everyday communication, at a pace that suits each child.",
        icon: "ear",
        photoAlt: "A child and speech therapist in the soundproof therapy room",
      },
      {
        id: "twice-weekly",
        title: "Therapy twice every week",
        summary: "Physiotherapy and speech therapy are built into each child's weekly timetable.",
        detail: "Regular sessions mean steady progress. Parents get simple exercises to continue at home.",
        icon: "calendar",
        photoAlt: "A weekly timetable with therapy sessions marked",
      },
      {
        id: "health",
        title: "Periodic health check-ups",
        summary: "Doctors visit the school to check every child's health at regular intervals.",
        detail: "Check-ups help us find health needs early and guide families to the right care.",
        icon: "stethoscope",
        photoAlt: "A doctor gently checks a child's health",
      },
    ],
  },
  {
    id: "learning",
    label: "Learning",
    intro: "Small groups, clear steps and plenty of practice — so every child can learn and move up.",
    tone: "sky",
    items: [
      {
        id: "classrooms",
        title: "Classrooms for six learning levels",
        summary: "Each class is set up for one stage of the six-level class system.",
        detail:
          "Children start with basic functions such as eye contact and speech, and move up step by step to life skills and work skills.",
        icon: "book",
        photoAlt: "A bright classroom with children at work",
      },
      {
        id: "av",
        title: "Audio-visual training",
        summary: "Pictures, sound and video make lessons easier to follow and remember.",
        detail: "Audio-visual material supports children who learn best by seeing and hearing.",
        icon: "monitorPlay",
        photoAlt: "Children watch a learning video together",
      },
      {
        id: "computers",
        title: "Computer training",
        summary: "Children learn to use computers with patient, step-by-step support.",
        detail: "Computer time builds focus, hand-eye coordination and useful skills for later life.",
        icon: "monitor",
        photoAlt: "A child uses a computer with a teacher beside them",
      },
      {
        id: "excursions",
        title: "Educational excursions",
        summary: "Trips outside school help children use what they learn in the real world.",
        detail: "Excursions build confidence, social skills and independence in new places.",
        icon: "bus",
        photoAlt: "Children and teachers on a school outing",
      },
    ],
  },
  {
    id: "skills",
    label: "Skills & vocational",
    intro: "Older students learn real, paid-work skills — and make products that people buy and use.",
    tone: "marigold",
    items: [
      {
        id: "tailoring",
        title: "Tailoring",
        summary: "Machine sewing, from simple stitches to finished cloth bags.",
        detail: "16 alumni completed the AEPC Advanced Sewing Machine Operator course and found jobs.",
        icon: "scissors",
        photoAlt: "A student sews on a sewing machine",
      },
      {
        id: "screen-printing",
        title: "Screen printing",
        summary: "Students print designs onto bags, cards and cloth.",
        detail: "Screen printing teaches careful steps, teamwork and pride in a finished product.",
        icon: "printer",
        photoAlt: "Students screen print a design onto a tote bag",
      },
      {
        id: "candles",
        title: "Candle making",
        summary: "Hand-made candles for festivals and gifts.",
        detail: "Students learn to measure, pour and finish candles safely, with close support.",
        icon: "flame",
        photoAlt: "Colourful hand-made candles on a table",
      },
      {
        id: "weaving",
        title: "Carpet & woollen mat weaving",
        summary: "Weaving builds patience, rhythm and fine motor skills.",
        detail: "Students weave carpets and woollen mats on simple looms.",
        icon: "grid",
        photoAlt: "A student weaves a woollen mat on a loom",
      },
      {
        id: "paper",
        title: "Gift bags, cards & paper arts",
        summary: "Greeting cards, envelopes, folders and gift bags, made by hand.",
        detail: "Paper products are sold at school events and to supporters.",
        icon: "gift",
        photoAlt: "Hand-made greeting cards and gift bags",
      },
      {
        id: "art",
        title: "Painting & jewellery making",
        summary: "Creative work that builds focus and self-expression.",
        detail: "Students paint and make simple jewellery, often for exhibitions and gifts.",
        icon: "palette",
        photoAlt: "A student paints with bright colours",
      },
      {
        id: "engineering",
        title: "Light engineering work",
        summary: "Simple assembly tasks that prepare students for workplaces.",
        detail: "Students learn to follow steps, use basic tools safely and finish a task.",
        icon: "wrench",
        photoAlt: "A student assembles small parts at a work table",
      },
      {
        id: "laundry",
        title: "Washing machine operation",
        summary: "Practical life skills for home and work.",
        detail: "Students learn to sort, wash and fold clothes using a washing machine.",
        icon: "washing",
        photoAlt: "A student loads a washing machine",
      },
    ],
  },
  {
    id: "sports",
    label: "Sports & activities",
    intro: "Play, music and sport — where many of our children first discover what they are good at.",
    tone: "lotus",
    items: [
      {
        id: "games",
        title: "Outdoor & indoor games equipment",
        summary: "Equipment for cycling, floor hockey, cricket and indoor games.",
        detail: "Our students have won medals at state level and at the Special Olympics.",
        icon: "trophy",
        photoAlt: "Children play floor hockey",
      },
      {
        id: "hall",
        title: "Bhajan & activity hall",
        summary: "A shared hall for music, celebrations and weekly Bhajan every Thursday.",
        detail: "Music and group activities build joy, rhythm and a sense of belonging.",
        icon: "music",
        photoAlt: "Children sing together in the activity hall",
      },
    ],
  },
  {
    id: "free",
    label: "Free support",
    intro: "No family pays to send their child to BMVK. Everything a child needs to learn is provided.",
    tone: "teal",
    items: [
      {
        id: "free-education",
        title: "Free education",
        summary: "There are no fees at BMVK, for any child.",
        detail: "Support from donors and the Government of Karnataka keeps education free.",
        icon: "graduation",
        photoAlt: "Children in class with their teacher",
      },
      {
        id: "uniforms",
        title: "Free uniforms, books & medicines",
        summary: "Every child receives uniforms, books and the medicines they need.",
        detail: "This removes cost as a reason for any child to miss school.",
        icon: "shirt",
        photoAlt: "Neatly folded school uniforms and books",
      },
      {
        id: "meal",
        title: "Free mid-day meal",
        summary: "A healthy meal every school day, courtesy of Sri Sai Mandali, Malleshwaram.",
        detail: "A good meal helps children stay healthy and ready to learn.",
        icon: "utensils",
        photoAlt: "Children share a mid-day meal",
      },
      {
        id: "scholarships",
        title: "Scholarships for children in need",
        summary: "Extra support for families who need it most.",
        detail: "Scholarships are funded by supporters and given where the need is greatest.",
        icon: "heart",
        photoAlt: "A parent and child at the school gate",
      },
    ],
  },
  {
    id: "campus",
    label: "Campus",
    intro: "A safe, well-run three-storey building, our home since June 2001.",
    tone: "sky",
    items: [
      {
        id: "building",
        title: "Three-storey building",
        summary: "Our home in Malleshwaram since June 2001.",
        detail: "Classrooms, therapy rooms, a skills workshop and an activity hall, all under one roof.",
        icon: "building",
        photoAlt: "The front of the BMVK school building",
      },
      {
        id: "safety",
        title: "CCTV & biometric attendance",
        summary: "Cameras and biometric attendance help keep every child safe.",
        detail: "Families can trust that children are accounted for throughout the day.",
        icon: "shield",
        photoAlt: "The school entrance with a biometric attendance device",
      },
      {
        id: "solar",
        title: "Solar power & UPS backup",
        summary: "Clean energy, with backup power so classes are never interrupted.",
        detail: "Solar panels and UPS backup keep lights, fans and computers running.",
        icon: "sun",
        photoAlt: "Solar panels on the school roof",
      },
      {
        id: "rainwater",
        title: "Rainwater harvesting",
        summary: "We collect and reuse rainwater on campus.",
        detail: "A small, everyday lesson in caring for the environment.",
        icon: "droplets",
        photoAlt: "The rainwater harvesting system on campus",
      },
    ],
  },
];
