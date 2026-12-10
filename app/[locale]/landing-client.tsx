"use client";

import React from "react";
import { CheckCircle2, Timer, Coins, Users, Star } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { APP_STORE_URL } from "@/lib/download-links";
import { FREE_LIMITS } from "@/lib/plans";
import PricingSection from "./pricing-section";

const videoSrc = "/video.mp4";
const dayStyles = [
  "bg-orange-700 text-white",
  "bg-orange-200 text-orange-950",
  "bg-orange-50 text-orange-900 ring-1 ring-inset ring-orange-200",
] as const;

const copy = {
  ko: {
    localeLabel: "English",
    heroTitle: (
      <>
        아이의 좋은 습관,
        <br />
        <span className='text-orange-500'>부모의 따뜻한 응원.</span>
      </>
    ),
    heroDescription: "21days는 부모와 아이가 함께 만드는 습관 앱이에요. 작은 루틴을 정하고, Pro의 Family Board에서 아이가 오늘 할 일을 직접 확인하도록 도와주세요.",
    heroCtaIos: "iOS 앱 다운로드",
    heroCtaAndroid: "Android 앱 다운로드",
    introTitle: "좋은 부모가 되고 싶었습니다.",
    introDescription: [
      "첫째 아이에게 언어 발달 지연이 있었을 때, 처음엔 아이에게 무엇을 더 가르쳐야 할지 고민했습니다.",
      "그러다 부모인 저도 돌아보게 됐습니다. 아이를 얼마나 이해하고 있는지, 어떤 말을 건네고 어떤 하루를 함께 보내는지 생각해 봤습니다.",
      "그 과정에서 아이만큼 부모도 자란다는 걸 배웠습니다. 아이는 좋은 생활습관을, 부모는 좋은 양육습관을 배워갑니다.",
      "그 생각을 일상에서 실천하고 싶어 21days를 만들었습니다. 오늘 함께할 작은 약속 하나부터 시작해 보세요.",
    ],
    philosophyTitle: "아이와 부모가 함께 성장하는 세 가지 방법",
    philosophy: [
      ["좋은 양육습관", "아이에게 건네는 말 한마디부터 부모의 마음을 돌보는 일까지, 양육도 매일 조금씩 배워가는 과정이에요."],
      ["우리 아이 바로 알기", "아이와 이야기하고, 관찰하고, 기록하며 우리 아이만의 속도와 가능성을 이해해요."],
      ["좋은 생활습관", "작은 약속을 하나씩 실천하며 아이가 스스로 해내는 기쁨을 쌓아가요."],
    ],
    philosophyNote: "21days는 아이의 좋은 생활습관을 돕는 것부터 시작합니다.",
    featuresLabel: "Features",
    featuresTitle: "아이와 함께 쓰는 21days",
    feature1Title: "함께 정하는 작은 약속, 맞춤형 루틴",
    feature1Lead: "스스로 해내는 기쁨",
    feature1Body: "아이의 눈높이에 맞춰 오늘의 작은 약속을 함께 정해 보세요. 아이가 할 일을 직접 확인하고 실천할 수 있도록 돕고, 하나씩 해낸 순간을 함께 기뻐해주세요.",
    feature1ExamplesLabel: "예시",
    feature1Examples: ["아침에 세수하기", "놀고 난 장난감 정리하기", "잠들기 전 양치하기"],
    routineCardTitle: "아침 루틴",
    routineCardStatus: "2/3 완료",
    feature2Title: "시간을 함께 정하는 집중 타이머",
    feature2Lead: "시간을 이해하고 약속을 지키는 연습",
    feature2Body: "아이에게는 5분, 10분이 아직 어렵게 느껴질 수 있어요. 아이와 시간을 미리 정하고, 타이머로 남은 시간을 눈으로 확인해 보세요.",
    feature2ExamplesLabel: "예시",
    feature2Examples: ["책 읽는 시간 정하기", "놀이터에서 놀 시간 약속하기"],
    timerLabel: "책 읽기 집중",
    timerCtaPause: "일시정지",
    feature3Title: "작은 노력을 기억하는 칭찬 코인",
    feature3Lead: "따뜻한 말 한마디와 함께",
    feature3Body: "아이가 처음 해낸 일과 다시 도전한 순간을 따뜻한 말과 칭찬 코인으로 함께 기뻐해주세요. 모은 코인은 아이와 함께 정한 보상으로 바꿀 수 있어요.",
    feature3ExamplesLabel: "예시",
    feature3Examples: ["새로운 반찬에 도전하기", "스스로 장난감 정리하기"],
    coinsCardTitle: "칭찬 코인",
    coinCardOne: "도전반찬 성공",
    coinCardTwo: "스스로 장난감 정리 성공",
    familyLabel: "Family",
    familyTitle: "아이의 성장은 온 가족이 함께하는 일입니다.",
    familyDescription: "아이의 루틴과 약속, 작은 성취를 가족이 함께 살펴보세요. 보호자끼리 같은 약속을 이야기하고, 같은 방향으로 아이를 응원할 수 있어요. 돌봄의 부담은 나누고, 아이가 자라는 순간은 함께 기뻐해주세요.",
    familyBullets: [
      "공동 보호자 초대",
      "초대코드 생성/수락",
      "자녀 데이터 공유",
      "자녀당 보호자 수 제한 범위 내 협업",
    ],
    familyNote:
      `Free에서도 자녀 최대 ${FREE_LIMITS.children}명, 자녀당 보호자 최대 ${FREE_LIMITS.guardiansPerChild}명과 함께할 수 있어요.`,
    visionLabel: "왜 21일인가요?",
    visionTitle: "함께 성장하는 21일",
    visionLead: "21일은 우리 가족이 작은 변화를 시작하는 시간이에요.",
    visionDescription: "아이와 작은 약속을 만들고, 하루씩 실천해 보세요. 놓친 날이 있어도 다시 시작하며 우리 가족의 좋은 습관을 만들어가요.",
    outroTitle: (
      <>
        작은 습관, 말 한마디.
        <br />
        아이에게 좋은 하루를 선물하세요.
      </>
    ),
    outroCta: "무료로 시작하기",
    footerTerms: "이용약관",
    footerPrivacy: "개인정보처리방침",
    footerFaq: "자주 묻는 질문",
    footerSupport: "고객지원",
    footerAccountDeletion: "계정 및 데이터 삭제",
    footerContact: "문의:",
    footerCopyright: "© 2026 21days. 모든 권리 보유.",
  },
  en: {
    localeLabel: "한국어",
    heroTitle: (
      <>
        Good habits for kids.
        <br />
        <span className='text-orange-500'>Warm support from parents.</span>
      </>
    ),
    heroDescription: "21days is a routine app for kids and parents to use together. Start with a small routine and help your child see what’s next on Family Board with Pro.",
    heroCtaIos: "Download for iOS",
    heroCtaAndroid: "Download for Android",
    introTitle: "I wanted to be a good parent.",
    introDescription: [
      "When my first child experienced a delay in language development, I wondered what else I could teach them.",
      "I began to look at my own habits, too. How well did I understand my child? What did I say to them, and how did we spend our days together?",
      "I learned that parents grow alongside their children. Children build good daily habits, and parents build good parenting habits.",
      "I built 21days to put that idea into practice. Start with one small promise you can make together today.",
    ],
    philosophyTitle: "Three ways children and parents grow together",
    philosophy: [
      ["Build good parenting habits", "Parenting is something we learn day by day, from the words we choose to how we care for ourselves."],
      ["Get to know your child", "Talk, observe, and write down what you notice to understand how your child grows at their own pace."],
      ["Build good daily habits", "Small promises give children chances to experience the joy of doing things for themselves."],
    ],
    philosophyNote: "21days starts by helping children build good daily habits.",
    featuresLabel: "Features",
    featuresTitle: "How families use 21days",
    feature1Title: "Make small promises with custom routines",
    feature1Lead: "The joy of doing it themselves",
    feature1Body: "Choose a small promise that fits your child’s day. Help them check their routine and try each step on their own, then share in the joy of what they’ve done.",
    feature1ExamplesLabel: "Examples",
    feature1Examples: ["Wash up in the morning", "Put toys away after playing", "Brush teeth before bed"],
    routineCardTitle: "Morning Routine",
    routineCardStatus: "2/3 done",
    feature2Title: "Agree on a time with the focus timer",
    feature2Lead: "Practice understanding time and keeping promises",
    feature2Body: "Five or ten minutes can be hard for young children to picture. Agree on a length of time together and use the timer to see how much is left.",
    feature2ExamplesLabel: "Examples",
    feature2Examples: ["Pick a time for reading", "Agree on how long to stay at the playground"],
    timerLabel: "Reading Time",
    timerCtaPause: "Pause",
    feature3Title: "Recognize small efforts with praise coins",
    feature3Lead: "A little encouragement goes with every coin",
    feature3Body: "When your child tries again or does something for the first time, celebrate the effort with a kind word and a praise coin. Your child can trade saved coins for a reward you’ve agreed on together.",
    feature3ExamplesLabel: "Examples",
    feature3Examples: ["Try a new food", "Put toys away independently"],
    coinsCardTitle: "Coins",
    coinCardOne: "Tried a new side dish",
    coinCardTwo: "Cleaned up toys on my own",
    familyLabel: "Family",
    familyTitle: "Children grow with the support of the whole family.",
    familyDescription: "Share your child’s routines, promises, and small wins with the people who care for them. Caregivers can agree on what to expect and offer consistent encouragement. Share the work of caring and the joy of watching your child grow.",
    familyBullets: [
      "Invite co-guardians",
      "Create/accept invite codes",
      "Share child data",
      "Collaborate within guardian-per-child limits",
    ],
    familyNote:
      `Free includes up to ${FREE_LIMITS.children} children and up to ${FREE_LIMITS.guardiansPerChild} guardians per child.`,
    visionLabel: "Why 21 days?",
    visionTitle: "21 days of growing together",
    visionLead: "Twenty-one days give your family a place to start making small changes.",
    visionDescription: "Make a small promise with your child and try it one day at a time. If you miss a day, start again and keep building habits together.",
    outroTitle: (
      <>
        Small habits, a kind word.
        <br />
        Give your child a good day.
      </>
    ),
    outroCta: "Start for free",
    footerTerms: "Terms of Service",
    footerPrivacy: "Privacy Policy",
    footerFaq: "FAQ",
    footerSupport: "Support",
    footerAccountDeletion: "Account & Data Deletion",
    footerContact: "Contact:",
    footerCopyright: "© 2026 21days. All rights reserved.",
  },
} as const;

function getOtherLocale(locale: "ko" | "en") {
  return locale === "ko" ? "en" : "ko";
}

function toLocalePath(pathname: string, locale: "ko" | "en") {
  if (!pathname || pathname === "/") return `/${locale}`;

  if (/^\/(ko|en)(?=\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(ko|en)(?=\/|$)/, `/${locale}`);
  }

  return `/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`;
}

export default function LandingClient() {
  const rawLocale = useLocale();
  const locale = rawLocale.toLowerCase().startsWith("en") ? "en" : "ko";
  const t = copy[locale];
  const isEnglish = locale === "en";
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className='font-sans text-gray-900 antialiased bg-white selection:bg-orange-200'>
      <nav className='w-full bg-white border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between'>
          <div className='text-2xl font-bold text-orange-500 tracking-tighter'>
            21days
          </div>
          <div className='flex items-center gap-4 sm:gap-6'>
            <a
              href='#pricing'
              className='text-sm font-semibold text-gray-600 hover:text-orange-600'
            >
              {"21days Pro"}
            </a>
            <button
              className='bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-gray-800 transition-colors'
              onClick={() => {
                const nextLocale = getOtherLocale(locale);
                router.replace(toLocalePath(pathname, nextLocale));
              }}
              type='button'
            >
              {t.localeLabel}
            </button>
          </div>
        </div>
      </nav>

      <main>
        <section className='pt-12 pb-20 lg:pt-28 lg:pb-32 overflow-hidden'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex flex-col lg:flex-row items-center'>
            <div className='w-full lg:w-1/2 lg:pr-8 relative z-20 mb-16 lg:mb-0'>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`font-extrabold tracking-tight mb-6 ${
                  isEnglish
                    ? "text-balance text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.02]"
                    : "text-balance break-keep text-4xl sm:text-5xl lg:text-7xl leading-[1.15]"
                }`}
              >
                {t.heroTitle}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`text-gray-600 mb-10 leading-relaxed ${
                  isEnglish
                    ? "max-w-xl text-[1.05rem] sm:text-lg lg:text-[1.15rem]"
                    : "max-w-lg text-lg md:text-xl"
                }`}
              >
                {t.heroDescription}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`flex gap-4 ${
                  isEnglish
                    ? "flex-col items-start sm:flex-row sm:items-center"
                    : "flex-col sm:flex-row"
                }`}
              >
                <a
                  href={APP_STORE_URL}
                  className={`flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors ${
                    isEnglish
                      ? "text-base sm:text-lg min-w-[220px]"
                      : "text-lg w-full sm:w-auto"
                  }`}
                >
                  {t.heroCtaIos}
                </a>
                <a
                  href='/download/?platform=android'
                  className={`flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-colors ${
                    isEnglish
                      ? "text-base sm:text-lg min-w-[220px]"
                      : "text-lg w-full sm:w-auto"
                  }`}
                >
                  {t.heroCtaAndroid}
                </a>
              </motion.div>
            </div>

            <div className='w-full lg:w-1/2 flex justify-center lg:justify-end relative z-10'>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className='relative w-full flex items-center justify-center'
              >
                <div className='w-[320px] h-[650px] bg-white rounded-[50px] border-[12px] border-gray-900 shadow-2xl relative overflow-hidden z-20 flex flex-col'>
                  <div className='absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-3xl w-40 mx-auto z-30'></div>
                  <div className='flex-1 bg-black relative overflow-hidden flex flex-col'>
                    <video
                      className='absolute inset-0 w-full h-full object-cover'
                      autoPlay
                      loop
                      muted
                      playsInline
                      src={videoSrc}
                    />
                  </div>
                </div>
                <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] bg-orange-400/20 rounded-full mix-blend-multiply filter blur-3xl z-10'></div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id='story' aria-labelledby='story-title' className='bg-gray-50 py-20 sm:py-24'>
          <div className='mx-auto max-w-2xl px-4 text-center sm:px-6'>
            <motion.h2
              id='story-title'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className='mb-8 text-3xl font-bold text-gray-900 md:text-4xl'
            >
              {t.introTitle}
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`space-y-5 text-pretty text-base leading-relaxed text-gray-600 sm:text-lg ${
                isEnglish ? "" : "break-keep"
              }`}
            >
              {t.introDescription.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </motion.div>
          </div>
        </section>

        <section id='philosophy' aria-labelledby='philosophy-title' className='border-y border-orange-100 bg-orange-50/60 py-20 sm:py-24'>
          <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
            <h2 id='philosophy-title' className='mx-auto max-w-3xl text-balance text-center text-3xl font-bold sm:text-4xl'>
              {t.philosophyTitle}
            </h2>
            <ul className='mt-10 grid gap-5 md:grid-cols-3'>
              {t.philosophy.map(([title, description]) => (
                <li key={title} className='rounded-3xl border border-orange-100 bg-white p-6 sm:p-7'>
                  <h3 className='text-xl font-bold'>{title}</h3>
                  <p className='mt-3 leading-7 text-gray-600'>{description}</p>
                </li>
              ))}
            </ul>
            <p className='mt-8 text-center font-semibold text-orange-800'>{t.philosophyNote}</p>
          </div>
        </section>

        <section id='features' className='py-32'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='text-center mb-24'>
              <h2 className='text-sm font-bold text-orange-500 tracking-widest uppercase mb-3'>
                {t.featuresLabel}
              </h2>
              <h3 className='text-3xl md:text-5xl font-bold text-gray-900'>
                {t.featuresTitle}
              </h3>
            </div>

            <div className='space-y-32'>
              <div className='flex flex-col lg:flex-row items-center gap-16'>
                <div className='lg:w-1/2'>
                  <div className='w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6'>
                    <CheckCircle2 className='w-7 h-7 text-orange-500' />
                  </div>
                  <h4 className='text-3xl md:text-4xl font-bold mb-6 leading-tight'>
                    {t.feature1Title}
                  </h4>
                  <p className='text-lg text-gray-600 leading-relaxed'>
                    <strong className='text-gray-900 block mb-2 text-xl'>
                      {t.feature1Lead}
                    </strong>
                    {t.feature1Body}
                  </p>
                  <div className='mt-6'>
                    <div className='text-sm font-bold text-gray-500 mb-2'>
                      {t.feature1ExamplesLabel}
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {t.feature1Examples.map((item) => (
                        <span
                          key={item}
                          className='inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='lg:w-1/2 w-full'>
                  <div className='aspect-square md:aspect-[4/3] bg-orange-50/50 rounded-[40px] border border-orange-100 shadow-xl overflow-hidden relative flex items-center justify-center p-8'>
                    <div className='w-full max-w-sm bg-white rounded-3xl shadow-lg border border-gray-100 p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500'>
                      <div className='flex items-center justify-between mb-6'>
                        <div className='font-bold text-lg'>
                          {t.routineCardTitle}
                        </div>
                        <div className='text-sm text-orange-500 font-bold bg-orange-50 px-3 py-1 rounded-full'>
                          {t.routineCardStatus}
                        </div>
                      </div>
                      <div className='space-y-3'>
                        <div className='flex items-center gap-4 p-4 bg-orange-50 rounded-2xl'>
                          <div className='w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center'>
                            <CheckCircle2 className='w-4 h-4 text-white' />
                          </div>
                          <div className='h-4 bg-gray-800 rounded w-1/2'></div>
                        </div>
                        <div className='flex items-center gap-4 p-4 bg-orange-50 rounded-2xl'>
                          <div className='w-6 h-6 rounded-full bg-orange-300 flex items-center justify-center'></div>
                          <div className='h-4 bg-gray-200 rounded w-2/3'></div>
                        </div>
                        <div className='flex items-center gap-4 p-4 bg-orange-50 rounded-2xl opacity-70'>
                          <div className='w-6 h-6 rounded-full bg-gray-200'></div>
                          <div className='h-4 bg-gray-200 rounded w-1/3'></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className='flex flex-col lg:flex-row-reverse items-center gap-16'>
                <div className='lg:w-1/2'>
                  <div className='w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6'>
                    <Timer className='w-7 h-7 text-blue-500' />
                  </div>
                  <h4 className='text-3xl md:text-4xl font-bold mb-6 leading-tight'>
                    {t.feature2Title}
                  </h4>
                  <p className='text-lg text-gray-600 leading-relaxed'>
                    <strong className='text-gray-900 block mb-2 text-xl'>
                      {t.feature2Lead}
                    </strong>
                    {t.feature2Body}
                  </p>
                  <div className='mt-6'>
                    <div className='text-sm font-bold text-gray-500 mb-2'>
                      {t.feature2ExamplesLabel}
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {t.feature2Examples.map((item) => (
                        <span
                          key={item}
                          className='inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='lg:w-1/2 w-full'>
                  <div className='aspect-square md:aspect-[4/3] bg-blue-50/50 rounded-[40px] border border-blue-100 shadow-xl overflow-hidden relative flex items-center justify-center p-8'>
                    <div className='w-full max-w-sm bg-white rounded-3xl shadow-lg border border-gray-100 p-6'>
                      <div className='flex items-center justify-between mb-6'>
                        <div className='font-bold text-lg'>{t.timerLabel}</div>
                        <div className='text-sm text-blue-500 font-bold bg-blue-50 px-3 py-1 rounded-full'>
                          10:00
                        </div>
                      </div>
                      <div className='relative w-48 h-48 mx-auto mb-8'>
                        <div className='absolute inset-0 rounded-full border-8 border-blue-100'></div>
                        <div className='absolute inset-0 rounded-full border-8 border-blue-500 border-t-transparent rotate-45'></div>
                        <div className='absolute inset-0 flex items-center justify-center'>
                          <div className='text-4xl font-bold text-gray-900'>
                            03:24
                          </div>
                        </div>
                      </div>
                      <button className='w-full bg-blue-500 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-colors'>
                        {t.timerCtaPause}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div
                id='praise-coins'
                className='scroll-mt-8 flex flex-col lg:flex-row items-center gap-16'
              >
                <div className='lg:w-1/2'>
                  <div className='w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6'>
                    <Coins className='w-7 h-7 text-yellow-500' />
                  </div>
                  <h4 className='text-3xl md:text-4xl font-bold mb-6 leading-tight'>
                    {t.feature3Title}
                  </h4>
                  <p className='text-lg text-gray-600 leading-relaxed'>
                    <strong className='text-gray-900 block mb-2 text-xl'>
                      {t.feature3Lead}
                    </strong>
                    {t.feature3Body}
                  </p>
                  <div className='mt-6'>
                    <div className='text-sm font-bold text-gray-500 mb-2'>
                      {t.feature3ExamplesLabel}
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {t.feature3Examples.map((item) => (
                        <span
                          key={item}
                          className='inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className='lg:w-1/2 w-full'>
                  <div className='aspect-square md:aspect-[4/3] bg-yellow-50/50 rounded-[40px] border border-yellow-100 shadow-xl overflow-hidden relative flex items-center justify-center p-8'>
                    <div className='w-full max-w-sm bg-white rounded-3xl shadow-lg border border-gray-100 p-6'>
                      <div className='flex items-center justify-between mb-6'>
                        <div className='font-bold text-lg'>
                          {t.coinsCardTitle}
                        </div>
                        <div className='text-sm text-yellow-500 font-bold bg-yellow-50 px-3 py-1 rounded-full'>
                          120
                        </div>
                      </div>
                      <div className='space-y-4'>
                        <div className='flex items-center justify-between p-4 bg-yellow-50 rounded-2xl'>
                          <div className='font-medium'>{t.coinCardOne}</div>
                          <div className='flex items-center gap-1 text-yellow-500 font-bold'>
                            <Star className='w-4 h-4 fill-yellow-500' />
                            +10
                          </div>
                        </div>
                        <div className='flex items-center justify-between p-4 bg-yellow-50 rounded-2xl'>
                          <div className='font-medium'>{t.coinCardTwo}</div>
                          <div className='flex items-center gap-1 text-yellow-500 font-bold'>
                            <Star className='w-4 h-4 fill-yellow-500' />
                            +8
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id='family-sharing' className='scroll-mt-8 py-24 bg-white'>
          <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid gap-10 lg:grid-cols-2 lg:gap-16 items-start'>
              <div>
                <div className='inline-flex items-center gap-2 text-sm font-bold text-orange-600 bg-orange-50 px-4 py-2 rounded-full mb-5'>
                  <Users className='w-4 h-4' />
                  <span>{t.familyLabel}</span>
                </div>
                <h3 className='text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-5'>
                  {t.familyTitle}
                </h3>
                <p className='text-lg text-gray-600 leading-relaxed'>
                  {t.familyDescription}
                </p>
              </div>

              <div className='bg-gray-50 border border-gray-100 rounded-3xl p-8 shadow-sm'>
                <ul className='space-y-4'>
                  {t.familyBullets.map((item) => (
                    <li key={item} className='flex items-start gap-3'>
                      <span className='mt-1 w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-bold'>
                        ✓
                      </span>
                      <span className='text-gray-800 font-medium leading-relaxed'>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className='mt-6 text-sm text-gray-500'>{t.familyNote}</p>
              </div>
            </div>
          </div>
        </section>

        <PricingSection locale={locale} />

        <section
          id='vision'
          aria-labelledby='vision-title'
          className='bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8'
        >
          <div className='mx-auto max-w-6xl rounded-[32px] border border-orange-100 bg-orange-50/70 px-4 py-10 text-center sm:px-10 sm:py-14 lg:py-16'>
            <header className='mx-auto max-w-4xl'>
              <p className='mb-3 text-sm font-bold uppercase tracking-wider text-orange-800'>
                {t.visionLabel}
              </p>
              <h2 id='vision-title' className='text-balance break-keep text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl'>
                {t.visionTitle}
              </h2>
            </header>

            <div aria-hidden='true' className='mx-auto my-8 grid max-w-xl grid-cols-7 place-items-center gap-x-1.5 gap-y-2.5 sm:my-10 sm:gap-x-4 sm:gap-y-4'>
              {dayStyles.flatMap((style, week) =>
                Array.from({length: 7}, (_, index) => {
                  const day = week * 7 + index + 1;
                  return (
                    <span key={day} className={`grid aspect-square w-full max-w-14 place-items-center rounded-full text-xs font-semibold tabular-nums sm:max-w-16 sm:text-xl ${style}`}>
                      {day}
                    </span>
                  );
                }),
              )}
            </div>

            <div className='mx-auto max-w-2xl'>
              <p className='text-balance break-keep text-lg font-semibold text-gray-900 sm:text-xl'>
                {t.visionLead}
              </p>
              <p className='mt-3 text-pretty break-keep leading-relaxed text-gray-600 sm:text-lg'>
                {t.visionDescription}
              </p>
            </div>
          </div>
        </section>

        <section className='py-32 bg-orange-500 text-white text-center px-4'>
          <div className='max-w-4xl mx-auto'>
            <h2 className='text-4xl md:text-6xl font-extrabold mb-12 leading-tight tracking-tight'>
              {t.outroTitle}
            </h2>
            <button className='bg-white text-orange-500 px-12 py-6 rounded-full font-bold text-2xl hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1'>
              {t.outroCta}
            </button>
          </div>
        </section>
      </main>

      <footer className='bg-white py-16 border-t border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8'>
          <div className='text-3xl font-extrabold text-orange-500 tracking-tighter'>
            21days
          </div>
          <div className='flex flex-wrap justify-center gap-8 text-base text-gray-500 font-medium'>
            <a href='/terms/' className='hover:text-gray-900 transition-colors'>
              {t.footerTerms}
            </a>
            <a
              href='/privacy/'
              className='hover:text-gray-900 transition-colors'
            >
              {t.footerPrivacy}
            </a>
            <a
              href={toLocalePath("/faq", locale)}
              className='hover:text-gray-900 transition-colors'
            >
              {t.footerFaq}
            </a>
            <a
              href={toLocalePath("/support", locale)}
              className='hover:text-gray-900 transition-colors'
            >
              {t.footerSupport}
            </a>
            <a
              href='/account-deletion/'
              className='hover:text-gray-900 transition-colors'
            >
              {t.footerAccountDeletion}
            </a>
            <a href='#' className='hover:text-gray-900 transition-colors'>
              parenting-now
            </a>
          </div>
          <div className='text-sm text-gray-400 text-center md:text-right'>
            <p className='mb-2'>
              {t.footerContact}{" "}
              <a
                href='mailto:parentingnow.support@gmail.com'
                className='hover:text-gray-600 transition-colors'
              >
                parentingnow.support@gmail.com
              </a>
            </p>
            <p>{t.footerCopyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
