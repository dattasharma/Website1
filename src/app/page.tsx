'use client';

import dynamic from 'next/dynamic';
import { Crown, Trophy, Star, TrendingUp, Medal, Target } from 'lucide-react';

const WarpDriveShader = dynamic(
  () => import('@/components/ui/warp-drive-shader'),
  { ssr: false }
);

/* ─── Data ──────────────────────────────────────────────── */

const careerStats = [
  { label: 'Points', value: '40,474', icon: Target, note: 'All-Time Leading Scorer' },
  { label: 'Assists', value: '11,009', icon: TrendingUp, note: 'Top 5 All-Time' },
  { label: 'Rebounds', value: '11,181', icon: Star, note: 'Elite for a Forward' },
  { label: 'Championships', value: '4', icon: Trophy, note: '4x Finals MVP' },
];

const timeline = [
  {
    year: '2003',
    title: 'The Chosen One',
    description:
      'Selected as the #1 overall pick by the Cleveland Cavaliers straight out of high school. Named NBA Rookie of the Year.',
  },
  {
    year: '2012',
    title: 'First Championship',
    description:
      'Won his first NBA Championship with the Miami Heat, also earning Finals MVP. Silenced the doubters.',
  },
  {
    year: '2013',
    title: 'Back-to-Back',
    description:
      'Led the Heat to a second consecutive title with a legendary Game 7 performance against the San Antonio Spurs.',
  },
  {
    year: '2016',
    title: 'The Promise Fulfilled',
    description:
      'Delivered Cleveland\'s first championship in 52 years, coming back from a 3-1 deficit against the 73-win Warriors. The Block. The Shot. The legacy.',
  },
  {
    year: '2020',
    title: 'LA\'s King',
    description:
      'Won his 4th championship with the Los Angeles Lakers in the NBA Bubble, earning Finals MVP at age 35.',
  },
  {
    year: '2023',
    title: 'All-Time Scoring King',
    description:
      'Surpassed Kareem Abdul-Jabbar to become the NBA\'s all-time leading scorer with 40,000+ career points.',
  },
];

const awards = [
  { title: '4x NBA Champion', detail: '2012, 2013, 2016, 2020' },
  { title: '4x NBA Finals MVP', detail: '2012, 2013, 2016, 2020' },
  { title: '4x NBA MVP', detail: '2009, 2010, 2012, 2013' },
  { title: '20x NBA All-Star', detail: '2005–2024' },
  { title: '13x All-NBA First Team', detail: 'Most in history' },
  { title: 'NBA Rookie of the Year', detail: '2004' },
  { title: '2x Olympic Gold Medal', detail: '2008, 2012' },
  { title: 'All-Time Leading Scorer', detail: '40,474 points' },
];

/* ─── Component ─────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      {/* Animated background */}
      <WarpDriveShader />

      {/* Dark overlay for readability */}
      <div className="fixed inset-0 bg-black/60 z-0 pointer-events-none" />

      {/* Page content — sits above shader & overlay */}
      <div className="relative z-10">
        {/* ── Navigation ─── */}
        <nav className="fixed top-0 w-full z-50 glass-card border-b border-gold/20 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-[#FFD700]" />
              <span className="text-lg font-bold shimmer-text">KING JAMES</span>
            </div>
            <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-gray-300">
              <a href="#stats" className="hover:text-[#FFD700] transition-colors">Stats</a>
              <a href="#timeline" className="hover:text-[#FFD700] transition-colors">Timeline</a>
              <a href="#awards" className="hover:text-[#FFD700] transition-colors">Awards</a>
              <a href="#legacy" className="hover:text-[#FFD700] transition-colors">Legacy</a>
            </div>
          </div>
        </nav>

        {/* ── Hero Section ─── */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Crown className="w-10 h-10 md:w-14 md:h-14 text-[#FFD700]" />
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tight shimmer-text leading-none">
              LeBRON
            </h1>
            <h1 className="text-6xl md:text-9xl font-black tracking-tight shimmer-text leading-none mt-1">
              JAMES
            </h1>
            <p className="mt-6 text-xl md:text-3xl font-light tracking-[0.3em] uppercase text-[#FFD700]/80">
              King James
            </p>
            <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-gray-400 leading-relaxed">
              4× NBA Champion · 4× MVP · All-Time Leading Scorer · A legacy that transcends basketball.
            </p>
            <div className="mt-10 flex gap-4 justify-center">
              <a
                href="#stats"
                className="px-8 py-3 bg-[#FFD700] text-black font-bold rounded-full hover:bg-[#FFA500] transition-all hover:scale-105"
              >
                Explore Legacy
              </a>
              <a
                href="#timeline"
                className="px-8 py-3 border border-[#FFD700]/50 text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700]/10 transition-all"
              >
                Career Timeline
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#FFD700]/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[#FFD700] rounded-full mt-2" />
            </div>
          </div>
        </section>

        {/* ── Career Stats ─── */}
        <section id="stats" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black shimmer-text">
                BY THE NUMBERS
              </h2>
              <p className="mt-4 text-gray-400 text-lg">Two decades of dominance</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {careerStats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-2xl p-8 text-center pulse-gold hover:border-[#FFD700]/40 transition-all hover:-translate-y-1"
                >
                  <stat.icon className="w-8 h-8 text-[#FFD700] mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-black text-gold-gradient">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-sm text-gray-500">{stat.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Career Timeline ─── */}
        <section id="timeline" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black shimmer-text">
                THE JOURNEY
              </h2>
              <p className="mt-4 text-gray-400 text-lg">
                Key moments in the King&apos;s reign
              </p>
            </div>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FFD700] via-[#FFD700]/50 to-transparent" />

              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-start mb-12 ${
                    index % 2 === 0
                      ? 'md:flex-row'
                      : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#FFD700] rounded-full border-4 border-black z-10 mt-1" />

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] glass-card rounded-2xl p-6 hover:border-[#FFD700]/40 transition-all ${
                      index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <span className="text-[#FFD700] font-mono text-sm tracking-widest">
                      {item.year}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Awards Section ─── */}
        <section id="awards" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black shimmer-text">
                AWARDS &amp; HONORS
              </h2>
              <p className="mt-4 text-gray-400 text-lg">
                A trophy case like no other
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {awards.map((award) => (
                <div
                  key={award.title}
                  className="glass-card rounded-2xl p-6 hover:border-[#FFD700]/40 transition-all hover:-translate-y-1 group"
                >
                  <Medal className="w-6 h-6 text-[#FFD700] mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold text-white">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{award.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Legacy Quote ─── */}
        <section id="legacy" className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Crown className="w-12 h-12 text-[#FFD700] mx-auto mb-8" />
            <blockquote className="text-2xl md:text-4xl font-light italic text-gray-200 leading-relaxed">
              &ldquo;I&apos;m going to use all my tools, my God-given ability,
              and make the best life I can with it.&rdquo;
            </blockquote>
            <p className="mt-6 text-[#FFD700] font-semibold tracking-widest uppercase">
              — LeBron James
            </p>
          </div>
        </section>

        {/* ── Fun Facts ─── */}
        <section className="py-24 px-6 border-t border-[#FFD700]/10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black shimmer-text">
                THE KING&apos;S REIGN
              </h2>
              <p className="mt-4 text-gray-400 text-lg">What makes LeBron legendary</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card rounded-2xl p-8">
                <div className="text-5xl mb-4">👑</div>
                <h3 className="text-xl font-bold text-white mb-2">Longevity</h3>
                <p className="text-gray-400">
                  21+ NBA seasons and still competing at the highest level. The only player to score
                  40,000+ points, grab 11,000+ rebounds, and dish 11,000+ assists.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8">
                <div className="text-5xl mb-4">🏀</div>
                <h3 className="text-xl font-bold text-white mb-2">Versatility</h3>
                <p className="text-gray-400">
                  Can play and guard all five positions. A 6&apos;9&quot; point forward with the
                  court vision of a point guard and the power of a center.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-xl font-bold text-white mb-2">Beyond Basketball</h3>
                <p className="text-gray-400">
                  Founded the &ldquo;I PROMISE&rdquo; School in Akron. Built a billion-dollar
                  empire. Opened doors for athlete empowerment worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ─── */}
        <footer className="py-12 px-6 border-t border-[#FFD700]/10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm font-bold shimmer-text">KING JAMES TRIBUTE</span>
            </div>
            <p className="text-sm text-gray-600">
              Built with Next.js, Tailwind CSS &amp; Three.js · A tribute to greatness
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
