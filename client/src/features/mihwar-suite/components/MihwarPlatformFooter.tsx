import React from 'react';
import { ArrowRight, ArrowUp, BookOpen, Compass, GraduationCap, Package } from 'lucide-react';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import type { PlatformMode } from './PlatformLauncherBar';

interface MihwarPlatformFooterProps {
  onSwitchMode: (mode: PlatformMode) => void;
  currentLabel?: string;
}

export const MihwarPlatformFooter: React.FC<MihwarPlatformFooterProps> = ({
  onSwitchMode,
  currentLabel = 'منصة مِحور',
}) => {
  const { subscriberSession, openAuthModal, navigationBridge } = useMihwarPlatform();

  const jumpTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      dir="rtl"
      className="no-print mt-12 border-t border-[#C4B293] dark:border-[#1B3A44] bg-[#DDD0B6] dark:bg-[#061014] text-[#142A2F] dark:text-[#EDE4D3] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Calm Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <MihwarBrandIcon className="w-8 h-8" />
              <div>
                <div className="font-editorial font-bold text-xl text-[#084F5A] dark:text-[#EDE4D3]">
                  منصة مِحور التعليمية والمهنية
                </div>
                <div className="text-xs font-semibold text-[#3D5358] dark:text-[#B8C9CC]">
                  من المعلومة إلى الوعي · {currentLabel}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B8C9CC] leading-relaxed max-w-md">
              نظام مرتّب يجمع المراجعات الدراسية، المسار الجامعي، الأكاديمية الهندسية، وأدوات الشرح المفتوحة مع تمييز واضح بين المعاينات المجانية وباقات المشتركين.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={navigationBridge.onGoHome}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold hover:bg-[#085964] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>العودة للمنصة الرئيسية</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthModal(subscriberSession.isLoggedIn ? 'login' : 'subscribe')}
                className="px-3.5 py-2 rounded-xl border border-[#B5A282] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#0E2027] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold hover:border-[#0B6E7A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {subscriberSession.isLoggedIn
                  ? `حساب المشترك: ${subscriberSession.name}`
                  : 'اشتراك / تسجيل الدخول'}
              </button>
            </div>
          </div>

          {/* 4 Main Categories Navigation */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-2">
              <div className="font-extrabold text-[#084F5A] dark:text-[#7AD7DC] flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>المراجعات والكليات</span>
              </div>
              <ul className="space-y-1.5 text-[#2A4247] dark:text-[#B8C9CC] font-semibold">
                <li>
                  <button type="button" onClick={() => onSwitchMode('grade3')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    الصف الثالث الابتدائي (JUNIOR)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('grade4')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    الصف الرابع الابتدائي
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('arabic_g5')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    موسوعات الصف الخامس (6 مواد)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('thanawiya')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    ملخصات الثانوية العامة
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-extrabold text-[#084F5A] dark:text-[#7AD7DC] flex items-center gap-1.5">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>الأكاديمية والأدوات</span>
              </div>
              <ul className="space-y-1.5 text-[#2A4247] dark:text-[#B8C9CC] font-semibold">
                <li>
                  <button type="button" onClick={() => onSwitchMode('engineering')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    المكتبة الهندسية (01 مفتوحة)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('academy')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    الأكاديمية المهنية (60 كورس)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('literary')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    الكتب السبعة المفتوحة (PDF)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onSwitchMode('catalog')} className="hover:text-[#084F5A] dark:hover:text-white cursor-pointer">
                    الدليل الموحد وباقات الاشتراك
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Scroll Top & Account Shortcut */}
          <div className="md:col-span-2 flex md:flex-col items-start md:items-end justify-between gap-2.5">
            <button
              type="button"
              onClick={jumpTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFE5D3] dark:bg-[#0E2027] border border-[#B5A282] dark:border-[#1E3A44] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] hover:border-[#0B6E7A] cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>أعلى الصفحة</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('account')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFE5D3] dark:bg-[#0E2027] border border-[#B5A282] dark:border-[#1E3A44] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] hover:border-[#0B6E7A] cursor-pointer whitespace-nowrap"
            >
              <Package className="w-3.5 h-3.5" aria-hidden="true" />
              <span>طلباتي وملف الفهم</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('marketplace')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFE5D3] dark:bg-[#0E2027] border border-[#B5A282] dark:border-[#1E3A44] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] hover:border-[#0B6E7A] cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>سوق الكليات والأجريتك</span>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[#C4B293] dark:border-[#1B3A44] flex flex-wrap items-center justify-between gap-2 text-xs text-[#3D5358] dark:text-[#9FC2C7]">
          <span>منصة مِحور · جميع الموارد المفتوحة متاحة فورًا، والباقات الكاملة محددة بوضوح.</span>
          <span>نسخة التطوير المستقلة — هوية البيج الدافئ الموحدة</span>
        </div>
      </div>
    </footer>
  );
};
