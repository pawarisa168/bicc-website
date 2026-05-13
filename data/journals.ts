export const journals = [
  {
    slug: "october-2568",
    title: "วารสารประชาสัมพันธ์ ประจำเดือนตุลาคม",
    month: "ตุลาคม 2568",
    image: "https://placehold.co/840x1188.jpg?text=A4+JPG+October",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
  },
  {
    slug: "september-2568",
    title: "วารสารประชาสัมพันธ์ ประจำเดือนกันยายน",
    month: "กันยายน 2568",
    image: "https://placehold.co/840x1188.jpg?text=A4+JPG+September",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
  },
  {
    slug: "august-2568",
    title: "วารสารประชาสัมพันธ์ ประจำเดือนสิงหาคม",
    month: "สิงหาคม 2568",
    image: "https://placehold.co/840x1188.jpg?text=A4+JPG+August",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
  },
] as const;

export function getJournalBySlug(slug: string) {
  return journals.find((journal) => journal.slug === slug);
}
