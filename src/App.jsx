import { useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import { Footer, NavBar } from '@/layout';
import { Guide } from '@/features/guide';
import { InputPanel } from '@/features/input';
import { ResultPanel } from '@/features/result';

export function App() {
  const [responseMatrix, setResponseMatrix] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const result = useRef(null);

  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-16 md:px-6">
        <section className="py-10 text-center md:py-14">
          <h1 className="text-ink text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Measure the reliability of your survey
          </h1>
          <p className="text-muted mx-auto mt-3 max-w-xl text-base text-balance">
            Upload your response data or enter it directly. CronCalc returns
            Cronbach's alpha along with every step used to calculate it.
          </p>
        </section>

        <div className="mx-auto max-w-5xl space-y-4">
          <Guide />
          <InputPanel
            setResponseMatrix={setResponseMatrix}
            setAnalysis={setAnalysis}
            onCalculated={() =>
              requestAnimationFrame(() =>
                result.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              )
            }
          />
        </div>

        <section ref={result} className="mx-auto mt-6 max-w-5xl scroll-mt-20">
          <ResultPanel responseMatrix={responseMatrix} analysis={analysis} />
        </section>
      </main>

      <Footer />
      <SpeedInsights />
      <Analytics />
    </div>
  );
}
