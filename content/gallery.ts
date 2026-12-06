export type AlbumId = "events" | "sports" | "classrooms" | "skills";

export type GalleryPhoto = { id: string; album: AlbumId; caption: string; alt: string; src?: string };

export const albums: { id: AlbumId; label: string }[] = [
  { id: "events", label: "Events" },
  { id: "sports", label: "Sports" },
  { id: "classrooms", label: "Classrooms" },
  { id: "skills", label: "Skill work" },
];

/** Placeholder photos. Remove location data from real photos before adding them. */
export const photos: GalleryPhoto[] = [
  { id: "e1", album: "events", caption: "Children's Day celebration", alt: "Children dance at the Children's Day celebration" },
  { id: "e2", album: "events", caption: "Annual day performance", alt: "Students perform on stage at annual day" },
  { id: "e3", album: "events", caption: "Independence Day", alt: "Students at the flag hoisting" },
  { id: "s1", album: "sports", caption: "Floor hockey practice", alt: "Students practise floor hockey" },
  { id: "s2", album: "sports", caption: "Sports day races", alt: "Children race on sports day" },
  { id: "s3", album: "sports", caption: "Cycling training", alt: "A student rides a bicycle on the track" },
  { id: "c1", album: "classrooms", caption: "Morning circle", alt: "Children sit in a circle with their teacher" },
  { id: "c2", album: "classrooms", caption: "Computer class", alt: "A student works on a computer" },
  { id: "c3", album: "classrooms", caption: "Learning with pictures", alt: "A teacher uses picture cards with a child" },
  { id: "k1", album: "skills", caption: "Tailoring workshop", alt: "Students at sewing machines" },
  { id: "k2", album: "skills", caption: "Screen-printed tote bags", alt: "A row of printed tote bags" },
  { id: "k3", album: "skills", caption: "Hand-made candles", alt: "Candles made by students" },
];
