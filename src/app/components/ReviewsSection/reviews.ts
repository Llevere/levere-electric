interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}

// Three recent reviews of similar length, so the cards come out the same size.
// Dates are worked back from Google's "x weeks ago" on 2026-12-25, so the day
// is approximate. Only the month is shown.
export const REVIEWS: Review[] = [
  {
    name: "David McNeill",
    rating: 5,
    date: "2026-12-18",
    text: "Brandon was great! Fast, efficient, detailed and completed the projects precisely and is a friendly and conscientious electrician! Highly recommend, will be working with him again on my future electrical projects!",
  },
  {
    name: "Josh Cousins",
    rating: 5,
    date: "2026-12-04",
    text: "Called Brandon for an urgent electrical issue I was having. He came that afternoon and was very friendly and honest about my situation. I would strongly recommend choosing Levere Electric as your next electrician.",
  },
  {
    name: "Jami Kelly",
    rating: 5,
    date: "2026-11-27",
    text: "Brandon did an awesome job on updating our electrical box. Very friendly and professional, great prices as well. Will definitely recommend him to family and friends.",
  },
];
