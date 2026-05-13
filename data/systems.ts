import {
  BookOpen,
  Building2,
  Cloud,
  GraduationCap,
  LibraryBig,
  Network,
  Radio,
  UserRoundCog,
} from "lucide-react";

export const systems = [
  {
    title: "ระบบบริหารสถานศึกษา ศธ.02 ออนไลน์",
    description: "ระบบบริหารข้อมูลสถานศึกษา นักเรียน นักศึกษา และงานทะเบียน",
    href: "https://std2018.vec.go.th/web/",
    icon: UserRoundCog,
  },
  {
    title: "ระบบสารสนเทศวิทยาลัย",
    description: "ระบบเข้าสู่ระบบสำหรับบริการสารสนเทศภายในวิทยาลัย",
    href: "http://101.51.55.156/?p=login",
    icon: Network,
  },
  {
    title: "สำนักงานคณะกรรมการการอาชีวศึกษา",
    description: "เว็บไซต์หลักของสำนักงานคณะกรรมการการอาชีวศึกษา",
    href: "https://vec.go.th/",
    icon: Building2,
  },
  {
    title: "V-COP",
    description: "ระบบศูนย์กำลังคนอาชีวศึกษาและบริการข้อมูลที่เกี่ยวข้อง",
    href: "https://v-cop.go.th/",
    icon: GraduationCap,
  },
  {
    title: "R-Radio Network",
    description: "เครือข่ายวิทยุและสื่อสารประชาสัมพันธ์",
    href: "http://www.r-radionetwork.com/website/home",
    icon: Radio,
  },
  {
    title: "BICC VL Cloud",
    description: "คลังทรัพยากรและบริการออนไลน์ของวิทยาลัย",
    href: "http://bicc.vlcloud.net/",
    icon: Cloud,
  },
  {
    title: "MOE Media Center",
    description: "ศูนย์กลางสื่อการเรียนรู้และสื่อการศึกษา",
    href: "https://media-center.moe.go.th/Home",
    icon: LibraryBig,
  },
  {
    title: "Learning Hub LMS",
    description: "ระบบจัดการเรียนรู้ออนไลน์สำหรับรายวิชาและบทเรียน",
    href: "https://lms.learninghub.in.th/login/index.php",
    icon: BookOpen,
  },
] as const;
