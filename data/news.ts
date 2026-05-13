export const newsPosts = [
  {
    slug: "admissions-2568",
    category: "ข่าวเด่น",
    title:
      "วิทยาลัยการอาชีพบางปะกง เปิดรับสมัครนักเรียน นักศึกษา ประจำปีการศึกษา 2568",
    date: "20 พฤษภาคม 2568",
    excerpt:
      "เปิดรับสมัครนักเรียน นักศึกษาใหม่ ระดับ ปวช. และ ปวส. หลากหลายสาขา ตั้งแต่วันนี้เป็นต้นไป พร้อมช่องทางการสมัครและรายละเอียดเพิ่มเติม",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus. Donec congue lectus sed nisl aliquet, vitae luctus lorem dignissim.",
    image: "https://placehold.co/1200x675.jpg?text=1200x675+JPG",
    views: "1,245",
    comments: "32",
  },
  {
    slug: "volunteer-community-2568",
    category: "กิจกรรม",
    title: "โครงการจิตอาสาพัฒนาชุมชนและสิ่งแวดล้อม",
    date: "18 พฤษภาคม 2568",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus. Donec congue lectus sed nisl aliquet, vitae luctus lorem dignissim.",
    image: "https://placehold.co/600x450.jpg?text=600x450+JPG",
    views: "842",
    comments: "18",
  },
  {
    slug: "student-awards-2568",
    category: "รางวัล",
    title: "ขอแสดงความยินดีกับนักเรียนที่ได้รับรางวัลระดับชาติ",
    date: "15 พฤษภาคม 2568",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus. Donec congue lectus sed nisl aliquet, vitae luctus lorem dignissim.",
    image: "https://placehold.co/600x450.jpg?text=600x450+JPG",
    views: "691",
    comments: "12",
  },
  {
    slug: "school-board-meeting-2-2568",
    category: "ประชุม",
    title: "ประชุมคณะกรรมการสถานศึกษา ครั้งที่ 2/2568",
    date: "10 พฤษภาคม 2568",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae tellus non lorem dignissim luctus. Donec congue lectus sed nisl aliquet, vitae luctus lorem dignissim.",
    image: "https://placehold.co/600x450.jpg?text=600x450+JPG",
    views: "530",
    comments: "9",
  },
] as const;

export const featuredNews = newsPosts[0];
export const latestNews = newsPosts.slice(1, 4);

export function getNewsBySlug(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
