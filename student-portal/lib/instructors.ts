// lib/instructors.ts
//
// Kept separate from lib/courses.ts on purpose: instructor bios/titles
// change independently of course content, and this file has zero
// knowledge of courses — it's courses that reference an instructorSlug,
// not the other way around, so there's no circular import.

export type Instructor = {
  slug: string;
  name: string;
  title: string;
  bio: string;
};

export const instructors: Instructor[] = [
  {
    slug: "instructor-01",
    name: "Instructor 01",
    title: "Web & Cloud Systems",
    bio: "Focuses on practical web projects, from core concepts to deployment.",
  },
  {
    slug: "instructor-02",
    name: "Instructor 02",
    title: "Artificial Intelligence",
    bio: "Focuses on applied machine learning and clear explanations of model design.",
  },
  {
    slug: "instructor-03",
    name: "Instructor 03",
    title: "Cybersecurity",
    bio: "Focuses on security fundamentals and hands-on defensive practice.",
  },
];

export function getInstructorBySlug(slug: string): Instructor | undefined {
  return instructors.find((i) => i.slug === slug);
}
