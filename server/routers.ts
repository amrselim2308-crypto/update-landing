import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { z } from "zod";
import type { LibraryCategory, LibraryCountry, LibraryFormat, LibrarySubject, LibraryTerm } from "../shared/library-catalog";

export type AuthUser = {
  id: number;
  name: string | null;
  email: string | null;
  role: "user" | "admin" | "teacher";
  mfaEnabled: boolean;
};

export type TeacherRecord = {
  id: number;
  displayName: string;
  nationality: string;
  location: string;
  qualification: string;
  university: string;
  specialization: string;
  experienceYears: number;
  subjects: string;
  curricula: string;
  grades: string;
  languages: string;
  hourlyRate: number;
  bio: string;
  teachingMethodology: string;
  introVideoUrl: string | null;
  status: "pending" | "approved" | "rejected" | "suspended";
  credentialsVerified: boolean;
  isElite: boolean;
  ratingAverage: number;
  reviewCount: number;
};

export type StudentRecord = {
  id: number;
  fullName: string;
  grade: string;
  curriculum: string;
};

export type BookingRecord = {
  id: number;
  teacherProfileId: number;
  teacherName: string;
  child: { id: number; fullName: string } | null;
  subject: string;
  curriculum: string;
  grade: string;
  scheduledAt: string;
  durationMinutes: number;
  status: "requested" | "confirmed" | "completed" | "cancelled";
  reviewedByUser: boolean;
  payment: { status: "pending" | "captured" | "failed" | "expired" | "requires_review" } | null;
};

export type ReportRecord = {
  id: number;
  bookingRequestId: number;
  subject: string;
  scheduledAt: string;
  childName: string | null;
  teacherName: string;
  attended: boolean;
  summary: string;
  strengths: string;
  areasToImprove: string;
  homework: string;
};

export type LibraryResourceRecord = {
  id: number;
  countryCode: LibraryCountry;
  curriculumCode: string;
  gradeCode: string;
  subjectCode: LibrarySubject;
  termCode: LibraryTerm;
  category: LibraryCategory;
  format: LibraryFormat;
  title: string;
  description: string | null;
  academicYear: string | null;
  publisherName: string | null;
  sourceUrl: string | null;
  externalUrl: string | null;
  hasFile: boolean;
  rightsType: string;
  rightsNote: string;
  contributorName: string | null;
};

export type LibrarySavedRecord = {
  id: number;
  resourceId: number;
  pageNumber: number;
  resource: LibraryResourceRecord;
};

export type AcademyCourseRecord = {
  id: number;
  code: string;
  trackId: number;
  titleAr: string;
  titleEn: string;
  level: "تأسيسي" | "متوسط" | "متقدم";
  hours: number;
  definition: string;
  problemAddressed: string;
  generalObjective: string;
  targetAudience: string;
  prerequisites: string;
  competencies: string[];
  price: { launchPriceEgp: number; regularPriceEgp: number } | null;
  modules: Array<{
    moduleNumber: number;
    title: string;
    summary: string;
    lessons: Array<{
      id: string;
      title: string;
      durationMinutes: number;
      keyTerms: Array<{ term: string; explanation: string }>;
      explanation: string;
      practicalExample: string;
      commonPitfall: string;
    }>;
  }>;
  exercises: string[];
  finalProject: { title: string; scope: string; deliverables: string[] };
  assessment: { methods: string[]; passingCriteria: string };
  measurableOutcomes: string[];
  standardsNote?: string;
};

export type AcademyEnrollmentRecord = {
  id: number;
  userId: number;
  courseId: number;
  grantedByUserId: number;
  status: "active" | "revoked";
  source: string;
  createdAt: string;
  expiresAt: string | null;
  titleAr: string;
  titleEn: string;
  moduleCount: number;
  lessonCount: number;
  hours: number;
};

export type DigitalProductRecord = {
  id: number;
  slug: string;
  titleAr: string;
  audienceAr: string;
  descriptionAr: string;
  collection?: string;
  categoryAr?: string;
  ageRange?: string;
  pages?: number;
  sourceSku?: string;
  coverImage?: string;
  featured?: boolean;
  launchPriceEgp: number;
  regularPriceEgp: number;
  regionalPrices?: Partial<
    Record<"EG" | "AE" | "SA", { currency: "EGP" | "AED" | "SAR"; launchPrice: number; regularPrice: number }>
  >;
};

export type PublicTeacherApplicationRecord = {
  id: number;
  fullName: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  countryCode: string;
  city: string;
  subjects: string[];
  curricula: string[];
  grades: string;
  experienceYears: number;
  languages: string;
  qualificationSummary: string;
  professionalSummary: string;
  cvDriveUrl: string;
  certificatesDriveUrl: string;
  introVideoDriveUrl: string;
  status: "pending" | "contacted" | "closed";
  createdAt: string;
};

export type PaymentOperationRecord = {
  id: number;
  bookingRequestId: number;
  subject: string | null;
  amountMinor: number;
  platformAmountMinor: number;
  teacherAmountMinor: number;
  currency: string;
  paymobOrderId: string | null;
  paymobTransactionId: string | null;
  status: "pending" | "captured" | "failed" | "expired" | "requires_review";
  createdAt: string;
};

export type MarketplaceInquiryRecord = {
  id: number;
  inquiryType: "seller" | "buyer";
  category: string;
  fullName: string;
  phone: string;
  email: string | null;
  country: string;
  city: string;
  details: string;
  adminNote: string | null;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;

const dbUnavailable = () =>
  new TRPCError({
    code: "SERVICE_UNAVAILABLE",
    message: "قاعدة البيانات غير متاحة حاليًا في بيئة المعاينة.",
  });

const inMemoryMarketplaceInquiries: MarketplaceInquiryRecord[] = [];
const inMemoryPublicTeacherApps: PublicTeacherApplicationRecord[] = [];

export const appRouter = t.router({
  auth: t.router({
    me: publicProcedure.query((): AuthUser | null => null),
    logout: publicProcedure.mutation(() => ({ success: true as const })),
  }),

  system: t.router({
    paymentReadiness: publicProcedure.query(() => ({
      status: "not_configured" as "not_configured" | "configured" | "owner_confirmed",
    })),
  }),

  teachers: t.router({
    search: publicProcedure
      .input(
        z
          .object({
            query: z.string().optional(),
            subject: z.string().optional(),
            curriculum: z.string().optional(),
            grade: z.string().optional(),
            language: z.string().optional(),
            minPrice: z.number().optional(),
            maxPrice: z.number().optional(),
            minExperienceYears: z.number().optional(),
            minRating: z.number().optional(),
          })
          .optional(),
      )
      .query((): TeacherRecord[] => []),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query((): TeacherRecord | null => null),
    myProfile: publicProcedure.query((): TeacherRecord | null => null),
    myBookings: publicProcedure.query((): BookingRecord[] => []),
    submitApplication: publicProcedure
      .input(
        z.object({
          displayName: z.string(),
          nationality: z.string(),
          location: z.string(),
          qualification: z.string(),
          university: z.string(),
          specialization: z.string(),
          experienceYears: z.number(),
          subjects: z.array(z.string()),
          curricula: z.array(z.string()),
          grades: z.array(z.string()),
          languages: z.array(z.string()),
          hourlyRate: z.number(),
          bio: z.string(),
          teachingMethodology: z.string(),
          introVideoUrl: z.string().optional(),
        }),
      )
      .mutation(() => {
        throw dbUnavailable();
      }),
    submitPublicApplication: publicProcedure
      .input(
        z.object({
          fullName: z.string(),
          phone: z.string(),
          whatsappNumber: z.string().optional().default(""),
          email: z.string().optional().default(""),
          countryCode: z.string(),
          city: z.string(),
          subjects: z.array(z.string()),
          curricula: z.array(z.string()),
          grades: z.string(),
          experienceYears: z.number(),
          languages: z.string(),
          qualificationSummary: z.string().optional().default(""),
          professionalSummary: z.string().optional().default(""),
          cvDriveUrl: z.string().optional().default(""),
          certificatesDriveUrl: z.string().optional().default(""),
          introVideoDriveUrl: z.string().optional().default(""),
          contactConsent: z.boolean(),
          website: z.string().optional().default(""),
        }),
      )
      .mutation(({ input }) => {
        const record: PublicTeacherApplicationRecord = {
          id: inMemoryPublicTeacherApps.length + 1,
          fullName: input.fullName,
          phone: input.phone,
          whatsappNumber: input.whatsappNumber,
          email: input.email,
          countryCode: input.countryCode,
          city: input.city,
          subjects: input.subjects,
          curricula: input.curricula,
          grades: input.grades,
          experienceYears: input.experienceYears,
          languages: input.languages,
          qualificationSummary: input.qualificationSummary,
          professionalSummary: input.professionalSummary,
          cvDriveUrl: input.cvDriveUrl,
          certificatesDriveUrl: input.certificatesDriveUrl,
          introVideoDriveUrl: input.introVideoDriveUrl,
          status: "pending",
          createdAt: new Date().toISOString(),
        };
        inMemoryPublicTeacherApps.push(record);
        return { id: record.id, success: true as const };
      }),
    updateBooking: publicProcedure
      .input(z.object({ id: z.number(), status: z.enum(["confirmed", "cancelled", "completed"]) }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    writeReport: publicProcedure
      .input(
        z.object({
          bookingRequestId: z.number(),
          attended: z.boolean(),
          summary: z.string(),
          strengths: z.string().optional().default(""),
          areasToImprove: z.string().optional().default(""),
          homework: z.string().optional().default(""),
        }),
      )
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  students: t.router({
    mine: publicProcedure.query((): StudentRecord[] => []),
    reports: publicProcedure.query((): ReportRecord[] => []),
    create: publicProcedure
      .input(z.object({ fullName: z.string(), grade: z.string(), curriculum: z.string() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  bookings: t.router({
    mine: publicProcedure.query((): BookingRecord[] => []),
    create: publicProcedure
      .input(
        z.object({
          teacherProfileId: z.number(),
          studentProfileId: z.number().nullable(),
          subject: z.string(),
          curriculum: z.string(),
          grade: z.string(),
          scheduledAt: z.string(),
          durationMinutes: z.number(),
          notes: z.string().optional(),
        }),
      )
      .mutation(() => {
        throw dbUnavailable();
      }),
    cancel: publicProcedure.input(z.object({ id: z.number() })).mutation(() => {
      throw dbUnavailable();
    }),
    review: publicProcedure
      .input(z.object({ bookingRequestId: z.number(), rating: z.number(), comment: z.string().optional() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  payments: t.router({
    startCheckout: publicProcedure
      .input(z.object({ bookingId: z.number(), phoneNumber: z.string() }))
      .mutation((): { checkoutUrl: string } => {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "بوابة الدفع Paymob غير مهيأة في هذه البيئة.",
        });
      }),
  }),

  marketplace: t.router({
    submitInquiry: publicProcedure
      .input(
        z.object({
          inquiryType: z.enum(["seller", "buyer"]),
          category: z.string(),
          fullName: z.string(),
          phone: z.string(),
          email: z.string().optional().default(""),
          country: z.string(),
          city: z.string(),
          details: z.string(),
          contactConsent: z.boolean(),
          website: z.string().optional().default(""),
        }),
      )
      .mutation(({ input }) => {
        const record: MarketplaceInquiryRecord = {
          id: inMemoryMarketplaceInquiries.length + 1,
          inquiryType: input.inquiryType,
          category: input.category,
          fullName: input.fullName,
          phone: input.phone,
          email: input.email || null,
          country: input.country,
          city: input.city,
          details: input.details,
          adminNote: null,
          status: "new",
          createdAt: new Date().toISOString(),
        };
        inMemoryMarketplaceInquiries.push(record);
        return { id: record.id, success: true as const };
      }),
  }),

  library: t.router({
    list: publicProcedure
      .input(
        z
          .object({
            countryCode: z.string().optional(),
            curriculumCode: z.string().optional(),
            gradeCode: z.string().optional(),
            subjectCode: z.string().optional(),
            termCode: z.string().optional(),
            category: z.string().optional(),
            format: z.string().optional(),
            query: z.string().optional(),
            page: z.number().optional(),
            pageSize: z.number().optional(),
          })
          .optional(),
      )
      .query((): { items: LibraryResourceRecord[]; total: number; hasMore: boolean } => ({
        items: [],
        total: 0,
        hasMore: false,
      })),
    saved: publicProcedure.query((): LibrarySavedRecord[] => []),
    downloadUrl: publicProcedure
      .input(z.object({ resourceId: z.number() }))
      .query((): { url: string } => {
        throw dbUnavailable();
      }),
    saveBookmark: publicProcedure
      .input(z.object({ resourceId: z.number(), pageNumber: z.number() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    removeBookmark: publicProcedure
      .input(z.object({ resourceId: z.number() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    canContribute: publicProcedure.query(() => false),
    submitContribution: publicProcedure
      .input(z.record(z.string(), z.unknown()))
      .mutation(() => {
        throw dbUnavailable();
      }),
    reviewQueue: publicProcedure.query((): LibraryResourceRecord[] => []),
    review: publicProcedure
      .input(
        z.object({
          resourceId: z.number(),
          decision: z.enum(["approve", "reject", "archive"]),
          reviewNote: z.string().optional(),
          rightsVerified: z.boolean().optional(),
        }),
      )
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  academy: t.router({
    catalog: publicProcedure.query((): AcademyCourseRecord[] => []),
    course: publicProcedure
      .input(z.object({ courseId: z.number() }))
      .query(
        (): {
          course: AcademyCourseRecord;
          hasAccess: boolean;
          price: { launchPriceEgp: number; regularPriceEgp: number } | null;
        } => {
          throw dbUnavailable();
        },
      ),
    startCheckout: publicProcedure
      .input(z.object({ courseId: z.number(), phoneNumber: z.string() }))
      .mutation((): { checkoutUrl: string } => {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "بوابة الدفع Paymob غير مهيأة في هذه البيئة.",
        });
      }),
    digitalProducts: publicProcedure.query((): DigitalProductRecord[] => []),
    myEnrollments: publicProcedure.query((): AcademyEnrollmentRecord[] => []),
    myProductAccess: publicProcedure.query((): number[] => []),
    adminListEnrollments: publicProcedure.query((): AcademyEnrollmentRecord[] => []),
    adminSearchUsers: publicProcedure
      .input(z.object({ query: z.string() }))
      .query((): Array<{ id: number; name: string | null; email: string | null }> => []),
    adminGrantEnrollment: publicProcedure
      .input(z.object({ userId: z.number(), courseId: z.number() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    adminRevokeEnrollment: publicProcedure
      .input(z.object({ userId: z.number(), courseId: z.number() }))
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  admin: t.router({
    overview: publicProcedure.query(() => ({
      users: 0,
      teachers: 0,
      pendingTeachers: 0,
      bookings: { total: 0, completed: 0 },
    })),
    applications: publicProcedure.query((): TeacherRecord[] => []),
    publicTeacherApplications: publicProcedure.query((): PublicTeacherApplicationRecord[] => inMemoryPublicTeacherApps),
    bookings: publicProcedure.query((): BookingRecord[] => []),
    paymentOperations: publicProcedure.query((): PaymentOperationRecord[] => []),
    marketplaceInquiries: publicProcedure.query((): MarketplaceInquiryRecord[] => inMemoryMarketplaceInquiries),
    reviewTeacher: publicProcedure
      .input(
        z.object({
          id: z.number(),
          decision: z.enum(["approve", "reject"]),
          credentialsVerified: z.boolean(),
          isElite: z.boolean().optional(),
        }),
      )
      .mutation(() => {
        throw dbUnavailable();
      }),
    updatePublicTeacherApplication: publicProcedure
      .input(z.object({ id: z.number(), status: z.enum(["pending", "contacted", "closed"]) }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    updateBooking: publicProcedure
      .input(z.object({ id: z.number(), status: z.enum(["requested", "confirmed", "completed", "cancelled"]) }))
      .mutation(() => {
        throw dbUnavailable();
      }),
    updateMarketplaceInquiry: publicProcedure
      .input(z.object({ id: z.number(), status: z.enum(["new", "contacted", "closed"]) }))
      .mutation(() => {
        throw dbUnavailable();
      }),
  }),

  ai: t.router({
    chat: publicProcedure
      .input(z.object({ messages: z.array(z.object({ role: z.string(), content: z.string() })) }))
      .mutation(() => {
        throw new TRPCError({
          code: "SERVICE_UNAVAILABLE",
          message: "خدمة الذكاء الاصطناعي غير متصلة حاليًا.",
        });
      }),
    tutor: publicProcedure
      .input(z.record(z.string(), z.unknown()))
      .mutation((): { content: string } => {
        throw new TRPCError({
          code: "SERVICE_UNAVAILABLE",
          message: "المساعد الدراسي غير مهيأ حاليًا في بيئة المعاينة.",
        });
      }),
  }),
});

export type AppRouter = typeof appRouter;
