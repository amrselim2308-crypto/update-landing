import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import LibraryFileLinks from "@/components/LibraryFileLinks";
import { Redirect, Route, Switch, useLocation } from "wouter";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { getPageSeo, SITE_NAME } from "@shared/siteSeo";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { trpc } from "./lib/trpc";
import { trackMetaPixelEvent, trackMetaPixelPageView } from "./lib/metaPixel";
import type { Language } from "./lib/i18n";
import { startLogin } from "./const";
import "./styles/entry-image-continuity.css";

const HomePage = lazy(() => import("./pages/Home"));
const PathwaysPage = lazy(() => import("./pages/PathwaysPage"));
const CommercialOffersPage = lazy(() => import("./pages/CommercialOffersPage"));
const CommercialPacksPage = lazy(() => import("./pages/CommercialPacksPage"));
const CommercialToolsPage = lazy(() => import("./pages/CommercialToolsPage"));
const UniversityPathPage = lazy(() => import("./pages/UniversityPathPage"));
const FounderVisionPage = lazy(() => import("./pages/FounderVisionPage"));
const DiscoverPage = lazy(() => import("./pages/DiscoverPage"));
const TeachersPage = lazy(() => import("./pages/Teachers"));
const TeacherProfilePage = lazy(() => import("./pages/TeacherProfile"));
const ParentDashboard = lazy(() => import("./pages/ParentDashboard"));
const TeacherPortal = lazy(() => import("./pages/TeacherPortal"));
const TeacherApplyPage = lazy(() => import("./pages/TeacherApplyPage"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const LibraryPage = lazy(() => import("./pages/LibraryPage"));
const ResourcesHubPage = lazy(() => import("./pages/ResourcesHubPage"));
const FreeResourcesHubPage = lazy(() => import("./pages/FreeResourcesHubPage"));
const PlatformLinksPage = lazy(() => import("./pages/PlatformLinksPage"));
const LiteraryLibraryPage = lazy(() => import("./pages/LiteraryLibraryPage"));
const ReviewCenterPage = lazy(() => import("./pages/ReviewCenterPage"));
const PreparatoryCurriculumPage = lazy(() => import("./pages/PreparatoryCurriculumPage"));
const ExplorePage = lazy(() => import("./pages/ExplorePage"));
const AgriDiplomaPage = lazy(() => import("./pages/AgriDiplomaPage"));
const UniversityLibraryPage = lazy(() => import("./pages/UniversityLibraryPage"));
const CurriculaHubPage = lazy(() => import("./pages/CurriculaHubPage"));
const SchoolStoriesPage = lazy(() => import("./pages/SchoolStoriesPage"));
const CognitiveCurriculumResourcesPage = lazy(() => import("./pages/CognitiveCurriculumResourcesPage"));
const HeavyTracksCatalogPage = lazy(() => import("./pages/HeavyTracksCatalogPage"));
const ImportedResourcesPage = lazy(() => import("./pages/ImportedResourcesPage"));
const MarketplaceInquiryPage = lazy(() => import("./pages/MarketplaceInquiryPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const BooksSuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.BooksSuitePage })));
const Book7AgriPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Book7AgriPage })));
const ThanawiyaSuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.ThanawiyaSuitePage })));
const Grade3SuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade3SuitePage })));
const Grade4SuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade4SuitePage })));
const ProphetStoriesPage = lazy(() => import("./pages/ProphetStoriesPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const PrimaryGradePackRoute = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.PrimaryGradePackRoute })));
const Grade5ArabicPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5ArabicPage })));
const Grade5EnglishPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5EnglishPage })));
const Grade5MathPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5MathPage })));
const Grade5SciencePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5SciencePage })));
const Grade5SocialStudiesPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5SocialStudiesPage })));
const Grade5IctPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.Grade5IctPage })));
const AgritechMarketPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.AgritechMarketPage })));
const StudentsMarketPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.StudentsMarketPage })));
const MarketplaceSuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.MarketplaceSuitePage })));
const EngineeringSuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.EngineeringSuitePage })));
const AcademySuitePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.AcademySuitePage })));
const B2BEnterprisePage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.B2BEnterprisePage })));
const CareerPathsPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.CareerPathsPage })));
const MethodologyPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.MethodologyPage })));
const IntegratedCurriculumHubPage = lazy(() => import("./features/mihwar-suite/MihwarSuiteEntry").then(m => ({ default: m.IntegratedCurriculumHubPage })));
const PublicInfoPage = lazy(() => import("./pages/PublicInfoPage"));
const AIEngineeringOfficePage = lazy(() => import("./pages/AIEngineeringOffice"));
const TechnicalOfficeStudioPage = lazy(() => import("./pages/TechnicalOfficeStudioPage"));

function AppRouter() {
  const [location] = useLocation();
  const [lang, setLangState] = useState<Language>(() => {
    try { return localStorage.getItem("mihwar-language") === "en" ? "en" : "ar"; } catch { return "ar"; }
  });
  const auth = trpc.auth.me.useQuery();
  const user = auth.data ?? null;
  const setLang = (language: Language) => {
    setLangState(language);
    try { localStorage.setItem("mihwar-language", language); } catch { /* local preferences are optional */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    const language = lang === "en" ? "en" : "ar";
    const seo = getPageSeo(location, window.location.search, language);
    document.title = seo.title;

    const setMeta = (attribute: "name" | "property", key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = value;
    };

    setMeta("name", "description", seo.description);
    setMeta("name", "robots", seo.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    setMeta("property", "og:type", seo.ogType);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:image", seo.image);
    setMeta("property", "og:image:alt", seo.imageAlt);
    setMeta("name", "twitter:card", seo.ogType === "profile" ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", seo.image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (seo.canonical) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = seo.canonical;
      setMeta("property", "og:url", seo.canonical);
      setMeta("name", "twitter:url", seo.canonical);
    } else {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
      document.head.querySelector('meta[name="twitter:url"]')?.remove();
    }

    const existingIdentity = document.getElementById("mihwar-site-identity") as HTMLScriptElement | null;
    if (seo.jsonLd) {
      const identity = existingIdentity ?? document.createElement("script");
      identity.id = "mihwar-site-identity";
      identity.type = "application/ld+json";
      identity.textContent = seo.jsonLd;
      if (!existingIdentity) document.head.appendChild(identity);
    } else {
      existingIdentity?.remove();
    }
  }, [lang, location]);

  const isFirstRouteRef = useRef(true);
  useEffect(() => {
    if (isFirstRouteRef.current) {
      isFirstRouteRef.current = false;
      return;
    }
    trackMetaPixelPageView();
  }, [location]);

  useEffect(() => {
    const handleWhatsAppClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.includes("wa.me/") || href.includes("whatsapp.com/")) {
        const label = anchor.textContent?.trim() || "WhatsApp Inquiry";
        trackMetaPixelEvent("Lead", { content_name: label, content_category: "WhatsApp" });
      }
    };
    document.addEventListener("click", handleWhatsAppClick);
    return () => document.removeEventListener("click", handleWhatsAppClick);
  }, []);
  const onLogin = () => {
    try { startLogin(); } catch (error) { console.error("Login is not configured", error); }
  };
  const shared = { lang, setLang, user, onLogin };

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <LibraryFileLinks lang={lang} />
          <Suspense fallback={<div className="route-loading" role="status">{lang === "ar" ? "جارٍ التحميل…" : "Loading page…"}</div>}>
            <Switch>
              <Route path="/login">{() => <LoginPage lang={lang} setLang={setLang} />}</Route>
              <Route path="/reset-password">{() => <LoginPage lang={lang} setLang={setLang} />}</Route>
              <Route path="/verify-email">{() => <LoginPage lang={lang} setLang={setLang} />}</Route>
              <Route path="/contact">{() => <PublicInfoPage {...shared} kind="contact" />}</Route>
              <Route path="/privacy">{() => <PublicInfoPage {...shared} kind="privacy" />}</Route>
              <Route path="/privacy-policy">{() => <Redirect to="/privacy" />}</Route>
              <Route path="/terms">{() => <PublicInfoPage {...shared} kind="terms" />}</Route>
              <Route path="/paths">{() => <PathwaysPage {...shared} />}</Route>
              <Route path="/">{() => <HomePage {...shared} />}</Route>
              <Route path="/offers">{() => <CommercialOffersPage {...shared} />}</Route>
              <Route path="/offers/packs">{() => <CommercialPacksPage {...shared} />}</Route>
              <Route path="/tools">{() => <CommercialToolsPage {...shared} />}</Route>
              <Route path="/offers/:slug">{params => <CommercialOffersPage {...shared} slug={params?.slug} />}</Route>
              <Route path="/discover">{() => <DiscoverPage {...shared} />}</Route>
              <Route path="/teachers">{() => <TeachersPage {...shared} />}</Route>
              <Route path="/teachers/:id">{params => <TeacherProfilePage {...shared} teacherId={Number(params?.id)} />}</Route>
              <Route path="/parent">{() => <ParentDashboard {...shared} />}</Route>
              <Route path="/teacher/apply">{() => <TeacherApplyPage {...shared} />}</Route>
              <Route path="/resources">{() => <ResourcesHubPage {...shared} />}</Route>
              <Route path="/free">{() => <FreeResourcesHubPage {...shared} />}</Route>
              <Route path="/links">{() => <PlatformLinksPage {...shared} />}</Route>
              <Route path="/teacher">{() => <TeacherPortal {...shared} />}</Route>
              <Route path="/admin">{() => <AdminDashboard {...shared} />}</Route>
              <Route path="/library">{() => <LibraryPage {...shared} />}</Route>
              <Route path="/literary-library">{() => <LiteraryLibraryPage {...shared} />}</Route>
              <Route path="/founder-vision">{() => <FounderVisionPage {...shared} />}</Route>
              <Route path="/reviews">{() => <ReviewCenterPage {...shared} />}</Route>
              <Route path="/university">{() => <UniversityPathPage {...shared} />}</Route>
              <Route path="/catalog/imported">{() => <ImportedResourcesPage {...shared} />}</Route>
              <Route path="/ai-engineering-office">{() => <AIEngineeringOfficePage {...shared} />}</Route>
              <Route path="/technical-office-studio">{() => <TechnicalOfficeStudioPage {...shared} />}</Route>
              <Route path="/books-suite">{() => <BooksSuitePage />}</Route>
              <Route path="/books-suite/agriculture">{() => <Book7AgriPage />}</Route>
              <Route path="/thanawiya">{() => <ThanawiyaSuitePage />}</Route>
              <Route path="/library/prophets-stories">{() => <ProphetStoriesPage {...shared} />}</Route>
              <Route path="/prophets-stories">{() => <Redirect to="/library/prophets-stories" />}</Route>
              <Route path="/prophets-stories/">{() => <Redirect to="/library/prophets-stories" />}</Route>
              <Route path="/careers">{() => <CareersPage {...shared} />}</Route>
              <Route path="/jobs">{() => <Redirect to="/careers" />}</Route>
              <Route path="/curricula/grade-1">{() => <Redirect to="/curricula/primary/1" />}</Route>
              <Route path="/curricula/grade-2">{() => <Redirect to="/curricula/primary/2" />}</Route>
              <Route path="/curricula/grade-5">{() => <Redirect to="/curricula/primary/5" />}</Route>
              <Route path="/curricula/primary/:grade">{(params) => { const g = Number(params?.grade); return Number.isInteger(g) && g >= 1 && g <= 6 ? <PrimaryGradePackRoute grade={g as 1 | 2 | 3 | 4 | 5 | 6} /> : <NotFound />; }}</Route>
              <Route path="/curricula/grade-3">{() => <Grade3SuitePage />}</Route>
              <Route path="/curricula/grade-4">{() => <Grade4SuitePage />}</Route>
              <Route path="/curricula/grade-6">{() => <Redirect to="/curricula/primary/6" />}</Route>
              <Route path="/school-stories">{() => <SchoolStoriesPage {...shared} />}</Route>
              <Route path="/curricula">{() => <CurriculaHubPage {...shared} />}</Route>
              <Route path="/curricula/preparatory">{() => <PreparatoryCurriculumPage {...shared} />}</Route>
              <Route path="/explore/:section">{() => <ExplorePage {...shared} />}</Route>
              <Route path="/academy/agri-diploma">{() => <AgriDiplomaPage {...shared} />}</Route>
              <Route path="/curricula/university-library">{() => <UniversityLibraryPage {...shared} />}</Route>
              <Route path="/curricula/grade-5/arabic">{() => <Grade5ArabicPage />}</Route>
              <Route path="/curricula/grade-5/english">{() => <Grade5EnglishPage />}</Route>
              <Route path="/curricula/grade-5/math">{() => <Grade5MathPage />}</Route>
              <Route path="/curricula/grade-5/science">{() => <Grade5SciencePage />}</Route>
              <Route path="/curricula/grade-5/social-studies">{() => <Grade5SocialStudiesPage />}</Route>
              <Route path="/curricula/grade-5/ict">{() => <Grade5IctPage />}</Route>
              <Route path="/curricula/uae/resources">{() => <CognitiveCurriculumResourcesPage {...shared} country="uae" />}</Route>
              <Route path="/curricula/saudi/resources">{() => <CognitiveCurriculumResourcesPage {...shared} country="saudi" />}</Route>
              <Route path="/market/agritech">{() => <Redirect to="/marketplace/agritech" />}</Route>
              <Route path="/market/students">{() => <Redirect to="/marketplace/students" />}</Route>
              <Route path="/curricula/egypt">{() => <Redirect to="/curricula?country=egypt" />}</Route>
              <Route path="/curricula/saudi">{() => <Redirect to="/curricula/saudi/resources" />}</Route>
              <Route path="/curricula/uae">{() => <Redirect to="/curricula/uae/resources" />}</Route>
              <Route path="/faculties/:slug">{() => <TeachersPage {...shared} />}</Route>
              <Route path="/marketplace/requests">{() => <MarketplaceInquiryPage {...shared} />}</Route>
              <Route path="/marketplace/agritech">{() => <AgritechMarketPage />}</Route>
              <Route path="/marketplace/students">{() => <StudentsMarketPage />}</Route>
              <Route path="/marketplace">{() => <MarketplaceSuitePage />}</Route>
              <Route path="/engineering-hub">{() => <EngineeringSuitePage />}</Route>
              <Route path="/academy/heavy-tracks">{() => <HeavyTracksCatalogPage {...shared} />}</Route>
              <Route path="/academy">{() => <AcademySuitePage />}</Route>
              <Route path="/academy/b2b">{() => <B2BEnterprisePage />}</Route>
              <Route path="/academy/careers">{() => <CareerPathsPage />}</Route>
              <Route path="/academy/methodology">{() => <MethodologyPage />}</Route>
              <Route path="/curricula/mihwar">{() => <IntegratedCurriculumHubPage />}</Route>
              <Route path="/404">{() => <NotFound />}</Route>
              <Route>{() => <NotFound />}</Route>
            </Switch>
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default AppRouter;
