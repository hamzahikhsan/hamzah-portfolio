import { image, type CaseStudyItem } from "./types";

export const bbpvp: CaseStudyItem = {
  id: "bbpvp-ai-mentorship",
  title: "AI Creative Design Training at BBPVP Bekasi",
  seoTitle: "BBPVP AI Design Training",
  client: "BBPVP Bekasi (Kemnaker RI) & Koperasi BIB",
  role: "Lead Instructor",
  duration: "October 2026",
  status: "Completed",
  category: "Teaching",
  year: "2026",
  summary: "A vocational training program on creative design with AI, delivered to 29 trainees in 2 cohorts.",
  cover: image(
    "editorial/hamzah-vocational-class.webp",
    1280,
    800,
    "Illustration of a design classroom, not a photo from the program",
  ),
  theme: { bg: "#B80000", fg: "#FFFFFF" },
  tags: ["Teaching", "AI Design"],
  tools: [],
  sections: [
    {
      kind: "facts",
      title: "The program",
      items: [
        { label: "Length", value: "88 lesson hours: 80 technical and 8 soft skills" },
        { label: "Standard", value: "SKKNI, the Indonesian national work competency standard" },
        { label: "Participants", value: "29 trainees in 2 cohorts" },
        { label: "Cover image", value: "An illustration, not a photo from the program" },
      ],
    },
  ],
};
