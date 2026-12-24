// REVIEWS: one entry per Facebook recommendation, in the order they should appear.
// To add a review:
//   1. Copy the { ... } block below and paste it after the last one (keep the comma between blocks).
//   2. Change "reviewer" to the name shown on Facebook, "source" to
//      "Recommended on Facebook, <Month Year>", and "text" to the review copied word for word.
//   3. Only add people who recommend Built Together LLC. Do not add ratings or stars.
//   4. Run "node scripts/build.mjs" to rebuild the site.
// With one review it shows as a single centered card; with more, the cards line up in a grid.
export const reviews = [
  {
    reviewer: "Hafele Landscaping & Snow Removal LLC",
    source: "Recommended on Facebook, December 2026",
    text: "Matt and Lisa are phenomenal people to not only work with, but build a project with. From start to finish, they are 100% professional and communicative. I highly highly recommend them for any and all apparel needs!",
  },
];
