import './suite.css';
import App from './App';
import IntegratedCurriculumPage from './IntegratedCurriculumPage';
import { Link } from 'wouter';
import { MihwarPlatformProvider } from './context/MihwarPlatformContext';
import PrimaryGradePackPage from './components/PrimaryGradePackPage';
import { UnifiedCommerceModals } from './components/UnifiedCommerceModals';

/**
 * Drop-in route entry components designed for direct integration inside
 * `amrselim2308-crypto/mihwar` (`client/src/App.tsx` using `wouter`).
 * Compatible with both `<Route path="..." component={...} />` and `{() => <... />}`.
 */
export function BooksSuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="literary" />;
}

export function Book7AgriPage(_props?: Record<string, unknown>) {
  return <App initialMode="literary" initialBookId="book7" />;
}

export function EngineeringSuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="engineering" />;
}

export function AcademySuitePage(_props?: Record<string, unknown>) {
  return (
    <>
      <div className="bg-[#F4F8F8] px-4 pt-4" dir="rtl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#BFD8D9] bg-white p-4 shadow-sm">
          <div>
            <span className="text-xs font-extrabold text-[#0B6E7A]">P05–P09 · خمسة مسارات تخصصية</span>
            <p className="mt-1 text-sm font-bold text-[#244B53]">فهرس تعريفي للمسارات الزراعية والهندسية المتقدمة — 20 مخطط كورس</p>
          </div>
          <Link href="/academy/heavy-tracks" className="rounded-xl bg-[#0B6E7A] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#08545D]">استكشف الفهرس</Link>
        </div>
      </div>
      <App initialMode="academy" initialAcademyTab="courses" />
    </>
  );
}

export function B2BEnterprisePage(_props?: Record<string, unknown>) {
  return <App initialMode="academy" initialAcademyTab="b2b" />;
}

export function CareerPathsPage(_props?: Record<string, unknown>) {
  return <App initialMode="academy" initialAcademyTab="careers" />;
}

export function ThanawiyaSuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="thanawiya" />;
}

export function Grade3SuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="grade3" />;
}

export function Grade4SuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="grade4" />;
}

export function Grade5ArabicPage(_props?: Record<string, unknown>) {
  return <App initialMode="arabic_g5" />;
}

export function Grade5EnglishPage(_props?: Record<string, unknown>) {
  return <App initialMode="english_g5" />;
}

export function Grade5MathPage(_props?: Record<string, unknown>) {
  return <App initialMode="math_g5" />;
}

export function Grade5SciencePage(_props?: Record<string, unknown>) {
  return <App initialMode="science_g5" />;
}

export function Grade5SocialStudiesPage(_props?: Record<string, unknown>) {
  return <App initialMode="social_g5" />;
}

export function Grade5IctPage(_props?: Record<string, unknown>) {
  return <App initialMode="ict_g5" />;
}

export function MarketplaceSuitePage(_props?: Record<string, unknown>) {
  return <App initialMode="marketplace" />;
}

export function AgritechMarketPage(_props?: Record<string, unknown>) {
  return <App initialMode="market-agritech" />;
}

export function StudentsMarketPage(_props?: Record<string, unknown>) {
  return <App initialMode="market-students" />;
}

export function MethodologyPage(_props?: Record<string, unknown>) {
  return <App initialMode="academy" initialAcademyTab="methodology" />;
}

export function IntegratedCurriculumHubPage(_props?: Record<string, unknown>) {
  return <IntegratedCurriculumPage />;
}

export const MIHWAR_SUITE_ROUTES = {
  books: '/books-suite',
  thanawiya: '/thanawiya',
  grade3: '/curricula/grade-3',
  grade4: '/curricula/grade-4',
  grade5Arabic: '/curricula/grade-5/arabic',
  grade5English: '/curricula/grade-5/english',
  grade5Math: '/curricula/grade-5/math',
  grade5Science: '/curricula/grade-5/science',
  grade5SocialStudies: '/curricula/grade-5/social-studies',
  grade5Ict: '/curricula/grade-5/ict',
  marketplace: '/marketplace',
  agritechMarket: '/marketplace/agritech',
  studentsMarket: '/marketplace/students',
  agricultureBook: '/books-suite/agriculture',
  engineering: '/engineering-hub',
  academy: '/academy',
  b2b: '/academy/b2b',
  careers: '/academy/careers',
  methodology: '/academy/methodology',
  integratedCurriculum: '/curricula/mihwar',
} as const;

/** Primary grades 1-6: the pack page needs the shared cart/catalog provider. */
export function PrimaryGradePackRoute({ grade }: { grade: 1 | 2 | 3 | 4 | 5 | 6 }) {
  return (
    <MihwarPlatformProvider>
      <PrimaryGradePackPage grade={grade} />
      <UnifiedCommerceModals onSwitchMode={() => undefined} />
    </MihwarPlatformProvider>
  );
}
