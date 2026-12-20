import React, { useState } from 'react';
import { MIHWAR_LESSON_STAGES, UNDERSTANDING_DIMENSIONS } from './integrated-data/mihwarCoreIdentity';

export default function MihwarLearningJourney() {
  const [activeStep, setActiveStep] = useState(1);
  const active = MIHWAR_LESSON_STAGES.find(stage => stage.step === activeStep) ?? MIHWAR_LESSON_STAGES[0];
  const dimensionByStep = ['curiosity', 'thinking_analysis', 'comprehension', 'practical_application', 'collaboration', 'practical_application', 'independence', 'curiosity'] as const;
  const dimension = UNDERSTANDING_DIMENSIONS.find(item => item.id === dimensionByStep[activeStep - 1]) ?? UNDERSTANDING_DIMENSIONS[0];

  return (
    <section className="mt-8 rounded-3xl border border-[#27545B] bg-[#0D232A] p-5 sm:p-7" aria-labelledby="mihwar-learning-journey-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black tracking-[0.2em] text-[#65D1D2]">MIHWAR LEARNING METHOD</p>
          <h2 id="mihwar-learning-journey-title" className="mt-2 text-2xl font-black text-[#E7FAFA]">من المعلومة إلى الفهم والتطبيق</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-[#A8C8CC]">كل درس في مِحور يُبنى حول رحلة تعلم من ثماني محطات. لا نبدأ بحفظ القاعدة؛ نبدأ بالفضول، ثم نفهم ونجرّب ونربط المعرفة بالحياة.</p>
        </div>
        <span className="rounded-full border border-[#39737A] bg-[#102A31] px-3 py-2 text-xs font-bold text-[#8BE4E2]">8 مراحل مترابطة</span>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MIHWAR_LESSON_STAGES.map(stage => (
          <button key={stage.key} type="button" onClick={() => setActiveStep(stage.step)} aria-pressed={activeStep === stage.step}
            className={`rounded-2xl border p-3 text-start transition ${activeStep === stage.step ? 'border-[#65D1D2] bg-[#17434B]' : 'border-[#27545B] bg-[#102A31] hover:border-[#4D9299]'}`}>
            <span className="text-xs font-black text-[#65D1D2]">{String(stage.step).padStart(2, '0')}</span>
            <span className="mt-1 block text-sm font-extrabold text-[#E7FAFA]">{stage.titleAr}</span>
            <span className="mt-1 block text-[11px] text-[#8FB6BA]">{stage.titleEn}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-[#27545B] bg-[#102A31] p-5" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1A5159] text-sm font-black text-[#8BE4E2]">{active.step}</span>
          <div>
            <h3 className="font-black text-[#E7FAFA]">{active.titleAr}</h3>
            <p className="text-xs text-[#8FB6BA]">{active.titleEn}</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-8 text-[#C3DCDD]">{active.purposeAr}</p>
        <div className="mt-4 border-t border-[#27545B] pt-4">
          <p className="text-xs font-black text-[#65D1D2]">بُعد الفهم الذي نراقبه</p>
          <h4 className="mt-1 font-extrabold text-[#E7FAFA]">{dimension.titleAr}</h4>
          <p className="mt-2 text-sm leading-7 text-[#A8C8CC]">{dimension.guidingPromptAr}</p>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <button type="button" disabled={activeStep === 1} onClick={() => setActiveStep(step => Math.max(1, step - 1))}
            className="rounded-xl border border-[#39737A] px-4 py-2 text-sm font-bold text-[#B9DDE0] disabled:cursor-not-allowed disabled:opacity-40">السابق</button>
          <span className="text-xs text-[#8FB6BA]">المحطة {activeStep} من 8</span>
          <button type="button" disabled={activeStep === 8} onClick={() => setActiveStep(step => Math.min(8, step + 1))}
            className="rounded-xl bg-[#2CB1B8] px-4 py-2 text-sm font-extrabold text-[#062027] disabled:cursor-not-allowed disabled:opacity-40">التالي</button>
        </div>
      </div>
    </section>
  );
}
