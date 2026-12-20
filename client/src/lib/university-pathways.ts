import type { ComponentType } from "react";
import {
  BriefcaseBusiness,
  Building2,
  Cpu,
  FlaskConical,
  Microscope,
  Pill,
  Sprout,
  Stethoscope,
} from "lucide-react";
import universityLibrary from "@/features/mihwar-suite/data/universityLibrary.json";

type PathwayIcon = ComponentType<{ size?: number; strokeWidth?: number }>;

type College = {
  id: string;
  sectorAr: string;
  courses: unknown[];
};

const colleges = universityLibrary.colleges as College[];
const iconByCollegeId: Record<string, PathwayIcon> = {
  engineering: Building2,
  agriculture: Sprout,
  medicine: Stethoscope,
  dentistry: Microscope,
  pharmacy: Pill,
  computers: Cpu,
  science: FlaskConical,
  commerce: BriefcaseBusiness,
};

const titleByCollegeId: Record<string, string> = {
  engineering: "الهندسة",
  agriculture: "الزراعة والهندسة الزراعية",
  medicine: "الطب البشري",
  dentistry: "طب الأسنان",
  pharmacy: "الصيدلة",
  computers: "الحاسبات والذكاء الاصطناعي",
  science: "العلوم",
  commerce: "التجارة وإدارة الأعمال",
};

const englishByCollegeId: Record<string, { title: string; sector: string }> = {
  engineering: { title: "Engineering", sector: "Engineering & applied sciences" },
  agriculture: { title: "Agriculture & agricultural engineering", sector: "Agriculture & modern food production" },
  medicine: { title: "Medicine", sector: "Medicine & health sciences" },
  dentistry: { title: "Dentistry", sector: "Medicine & health sciences" },
  pharmacy: { title: "Pharmacy", sector: "Medicine & health sciences" },
  computers: { title: "Computing & artificial intelligence", sector: "Technology & artificial intelligence" },
  science: { title: "Science", sector: "Science, environment & energy" },
  commerce: { title: "Commerce & business", sector: "Business, finance & management" },
};

export const UNIVERSITY_PATHWAYS = colleges.map((college) => ({
  collegeId: college.id,
  titleAr: titleByCollegeId[college.id] ?? college.id,
  titleEn: englishByCollegeId[college.id]?.title ?? college.id,
  subtitleAr: college.sectorAr,
  subtitleEn: englishByCollegeId[college.id]?.sector ?? "University pathway",
  courseCount: college.courses.length,
  href: `/curricula/university-library?college=${encodeURIComponent(college.id)}`,
  icon: iconByCollegeId[college.id] ?? Building2,
}));
