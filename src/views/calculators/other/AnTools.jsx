'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AN_SIZES, dashToMm, mmToDash, nearestAnSize,
  identifyAnByThread, fuelLineSize, identifyThread, inToMm,
} from '@/lib/anFittings';

const fmt = (n, d = 2) => (Number.isFinite(n) ? (Math.round((n + 1e-9) * 10 ** d) / 10 ** d).toFixed(d) : '—');

function Shell({ title, intro, children }) {
  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4 text-slate-100">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{title}</h1>
      <p className="text-slate-300 mb-6">{intro}</p>
      {children}
      <nav className="mt-10 flex flex-wrap gap-3 text-sm">
        <Link className="underline text-sky-300" href="/an-to-mm-converter">AN Fitting Size Chart</Link>
        <Link className="underline text-sky-300" href="/an-fuel-line-size-calculator">AN Fuel Line Size Calculator</Link>
        <Link className="underline text-sky-300" href="/thread-identifier">Thread Identifier</Link>
        <Link className="underline text-sky-300" href="/lifestyle/unit-converter">Unit Converter</Link>
        <Link className="underline text-sky-300" href="/lifestyle/fuel-cost-calculator">Fuel Cost Calculator</Link>
      </nav>
    </div>
  );
}

function Faqs({ items }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
      {items.map((f) => (
        <div key={f.q} className="mb-4">
          <h3 className="font-semibold">{f.q}</h3>
          <p className="text-slate-300">{f.a}</p>
        </div>
      ))}
    </section>
  );
}

const inputCls = 'w-full rounded-md bg-slate-800 border border-slate-600 px-3 py-2 text-white';
const cardCls = 'rounded-xl bg-slate-900 border border-slate-700 p-5 mb-6';

export function AnToMmConverter() {
  const [dash, setDash] = useState('6');
  const [mm, setMm] = useState('');
  const [threadOd, setThreadOd] = useState('');
  const [tpi, setTpi] = useState('');

  const dashNum = parseFloat(dash);
  const mmNum = parseFloat(mm);
  const fromDash = Number.isFinite(dashNum) && dashNum > 0 ? nearestAnSize(dashNum) : null;
  const fromMm = Number.isFinite(mmNum) && mmNum > 0 ? nearestAnSize(mmToDash(mmNum)) : null;
  const identified = threadOd ? identifyAnByThread(parseFloat(threadOd), parseFloat(tpi)) : null;

  return (
    <Shell
      title="AN Fitting Size Chart: 6AN = 9.53mm, Threads & Hose ID"
      intro="Quick answer: 6AN (-6) is 3/8 inch tube = 9.53 mm, with a 9/16-18 thread. 8AN is 1/2 inch = 12.70 mm (3/4-16 thread) and 10AN is 5/8 inch = 15.88 mm (7/8-14 thread). The dash number is the tube outside diameter in sixteenths of an inch, so millimetres = dash × 1.5875. Free, no sign-up — everything runs in your browser."
    >
      <div className={cardCls}>
        <h2 className="text-xl font-bold mb-4">AN to mm Converter</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm text-slate-300">AN dash size (e.g. 6 for 6AN)</span>
            <input className={inputCls} inputMode="decimal" value={dash}
              onChange={(e) => { setDash(e.target.value); setMm(''); }} />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Or tube outside diameter (mm)</span>
            <input className={inputCls} inputMode="decimal" value={mm} placeholder="e.g. 12.7"
              onChange={(e) => { setMm(e.target.value); }} />
          </label>
        </div>
        {fromDash && !mm && (
          <p className="mt-4 text-lg">
            <strong>-{fromDash.dash} AN</strong> = {fromDash.tubeIn} in tube ={' '}
            <strong>{fmt(dashToMm(fromDash.dash))} mm</strong>, thread{' '}
            <strong>{fromDash.thread}</strong>, nominal hose ID {fmt(inToMm(fromDash.nominalHoseIdIn))} mm
            (typical actual bore ≈ {fmt(inToMm(fromDash.approxHoseIdIn))} mm — varies by hose type).
          </p>
        )}
        {fromMm && (
          <p className="mt-4 text-lg">
            {fmt(mmNum)} mm tube ≈ dash {fmt(mmToDash(mmNum), 1)} → nearest standard size{' '}
            <strong>-{fromMm.dash} AN</strong> ({fromMm.tubeIn} in / {fmt(dashToMm(fromMm.dash))} mm, thread {fromMm.thread}).
          </p>
        )}
        {dash && !fromDash && <p className="mt-4 text-red-300">Enter a dash size above 0, for example 6.</p>}
      </div>

      <div className={cardCls}>
        <h2 className="text-xl font-bold mb-2">Identify a Fitting by Its Thread</h2>
        <p className="text-slate-300 mb-4">
          Measure across the outside of the male threads with calipers. A -6 fitting measures about
          14.3 mm across the threads (9/16 inch) — not 9.53 mm, which is the tube size.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm text-slate-300">Measured thread outside diameter (mm)</span>
            <input className={inputCls} inputMode="decimal" value={threadOd} placeholder="e.g. 14.1"
              onChange={(e) => setThreadOd(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Threads per inch (optional)</span>
            <input className={inputCls} inputMode="decimal" value={tpi} placeholder="e.g. 18"
              onChange={(e) => setTpi(e.target.value)} />
          </label>
        </div>
        {identified && !identified.error && (
          <p className="mt-4 text-lg">
            Best match: <strong>-{identified.row.dash} AN</strong> — thread {identified.row.thread}{' '}
            (nominal {fmt(identified.nominalMm)} mm), tube {identified.row.tubeIn} in /{' '}
            {fmt(dashToMm(identified.row.dash))} mm. Confidence: {identified.confidence}.
          </p>
        )}
        {identified?.error && <p className="mt-4 text-red-300">{identified.error}</p>}
      </div>

      <h2 className="text-2xl font-bold mb-3">Full AN Fitting Size Chart (-2 to -20)</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border border-slate-700">
          <thead className="bg-slate-800">
            <tr>
              <th className="p-2">AN size</th><th className="p-2">Tube OD</th>
              <th className="p-2">Tube OD (mm)</th><th className="p-2">Thread</th>
              <th className="p-2">Thread OD (mm)</th><th className="p-2">Nominal hose ID (mm)</th>
            </tr>
          </thead>
          <tbody>
            {AN_SIZES.map((r) => (
              <tr key={r.dash} className="border-t border-slate-700">
                <td className="p-2 font-semibold">-{r.dash} ({r.dash}AN)</td>
                <td className="p-2">{r.tubeIn} in</td>
                <td className="p-2">{fmt(dashToMm(r.dash))}</td>
                <td className="p-2">{r.thread}</td>
                <td className="p-2">{fmt(inToMm(r.threadIn))}</td>
                <td className="p-2">{fmt(inToMm(r.nominalHoseIdIn))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-slate-400 text-sm mt-3">
        Worked examples: 6 × 1.5875 = 9.53 mm (6AN). 8 × 1.5875 = 12.70 mm (8AN).
        10 × 1.5875 = 15.88 mm (10AN). Actual hose bore is smaller than the nominal size and
        depends on hose construction (rubber vs PTFE) — check the hose maker&apos;s specification
        when flow matters. AN fittings seal metal-to-metal on a 37° flare; SAE 45° flare fittings
        can share a thread size but will not seal against a 37° seat, so never mix them.
      </p>

      <Faqs items={[
        { q: 'How many mm is 6AN?', a: '6AN (-6) matches 3/8 inch tube, which is 9.53 mm outside diameter. Its thread is 9/16-18, measuring about 14.3 mm across the male threads.' },
        { q: 'How many mm is 8AN and 10AN?', a: '8AN is 1/2 inch tube = 12.70 mm with a 3/4-16 thread. 10AN is 5/8 inch tube = 15.88 mm with a 7/8-14 thread.' },
        { q: 'What does the dash number mean?', a: 'It is the tube outside diameter in sixteenths of an inch: -6 = 6/16 = 3/8 inch. Multiply the dash number by 1.5875 to get millimetres.' },
        { q: 'Is the AN size the thread size or the hose bore?', a: 'Neither. It is the nominal tube outside diameter. The thread is always larger, and the actual hose bore is usually smaller than nominal and varies by hose type.' },
        { q: 'Can I mix AN/JIC 37° with SAE 45° flare fittings?', a: 'No. They can share thread sizes but the sealing faces are different angles and the joint can leak. Match 37° with 37°.' },
      ]} />
    </Shell>
  );
}

export function AnFuelLineCalculator() {
  const [hp, setHp] = useState('400');
  const [fuel, setFuel] = useState('petrol');
  const [boosted, setBoosted] = useState(false);
  const result = useMemo(
    () => fuelLineSize({ horsepower: hp, fuel, boosted }),
    [hp, fuel, boosted]
  );
  return (
    <Shell
      title="AN Fuel Line Size Calculator: HP to Feed & Return Size"
      intro="Enter horsepower and fuel type to estimate required fuel flow and a sensible AN feed and return line size, with a 25% safety margin included. Free, no sign-up, calculated in your browser."
    >
      <div className={cardCls}>
        <div className="grid md:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-sm text-slate-300">Horsepower (hp)</span>
            <input className={inputCls} inputMode="decimal" value={hp} onChange={(e) => setHp(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Fuel</span>
            <select className={inputCls} value={fuel} onChange={(e) => setFuel(e.target.value)}>
              <option value="petrol">Petrol / gasoline</option>
              <option value="e85">E85</option>
              <option value="diesel">Diesel</option>
            </select>
          </label>
          <label className="flex items-center gap-2 pt-6">
            <input type="checkbox" checked={boosted} onChange={(e) => setBoosted(e.target.checked)} />
            <span className="text-sm">Turbo / supercharged</span>
          </label>
        </div>
        {result.error && <p className="mt-4 text-red-300">{result.error}</p>}
        {!result.error && (
          <div className="mt-5 text-lg space-y-1">
            <p>Estimated fuel demand: <strong>{fmt(result.gph, 1)} gal/hr</strong> ({fmt(result.lph, 0)} L/hr) including 25% margin.</p>
            <p>Recommended feed line: <strong>-{result.feed} AN</strong> · Return line: <strong>-{result.returnSize} AN</strong></p>
            <p className="text-sm text-slate-400">
              Worked example: {result.hp} hp × {fmt(result.bsfc)} BSFC ÷ fuel density = {fmt(result.gphRaw, 1)} gal/hr
              before margin. E85 needs about 35% more volume than petrol; boosted engines use more fuel per horsepower.
            </p>
          </div>
        )}
      </div>
      <p className="text-slate-400 text-sm">
        Planning estimate only. Line length, bends, filters, pump pressure and regulator type all affect
        real flow. Always confirm against your pump, regulator and hose manufacturer specifications,
        and have fuel-system work checked by a qualified person — fuel leaks are a fire risk.
      </p>
      <Faqs items={[
        { q: 'What AN size fuel line for 400 hp?', a: 'A 400 hp naturally aspirated petrol engine needs roughly 33 gal/hr before margin, about 41 gal/hr with a 25% safety margin — a -6 AN feed is the usual starting point, with -8 giving headroom for future power.' },
        { q: 'What size for 600 hp on E85?', a: 'E85 needs about 35% more volume. A boosted 600 hp E85 setup typically lands in -8 to -10 AN feed territory; use the calculator above with your exact figures.' },
        { q: 'Should the return line be the same size as the feed?', a: 'Common practice is the same size or one size smaller than the feed, never so small that it restricts the regulator. This calculator suggests one size smaller, minimum -6.' },
      ]} />
    </Shell>
  );
}

export function ThreadIdentifier() {
  const [od, setOd] = useState('');
  const [pitch, setPitch] = useState('');
  const [tpi, setTpi] = useState('');
  const result = od ? identifyThread(parseFloat(od), parseFloat(pitch), parseFloat(tpi)) : null;
  return (
    <Shell
      title="Thread Identifier: Measured OD + Pitch to Thread Size"
      intro="Measure the outside diameter of a male thread with calipers, add the pitch (mm) or threads per inch, and get the closest standard thread designations — AN/JIC, UNC and metric coarse. Free, no sign-up."
    >
      <div className={cardCls}>
        <div className="grid md:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-sm text-slate-300">Measured outside diameter (mm)</span>
            <input className={inputCls} inputMode="decimal" value={od} placeholder="e.g. 14.1" onChange={(e) => setOd(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Pitch (mm, metric)</span>
            <input className={inputCls} inputMode="decimal" value={pitch} placeholder="e.g. 1.5" onChange={(e) => setPitch(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Or threads per inch</span>
            <input className={inputCls} inputMode="decimal" value={tpi} placeholder="e.g. 18" onChange={(e) => setTpi(e.target.value)} />
          </label>
        </div>
        {result?.error && <p className="mt-4 text-red-300">{result.error}</p>}
        {result?.matches && (
          <ul className="mt-5 space-y-2">
            {result.matches.map((m) => (
              <li key={m.designation} className="flex flex-wrap gap-x-3">
                <strong>{m.name}</strong><span>{m.designation}</span>
                <span className="text-slate-400">nominal OD {fmt(m.odMm)} mm · pitch {fmt(m.pitchMm, 3)} mm</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-slate-400 text-sm mt-4">
          Real male threads measure slightly under nominal diameter. Example: 14.1 mm across the
          threads at 18 TPI is a -6 AN/JIC fitting (9/16-18). Diameter alone can match several
          threads — pitch is what separates them, so measure both when you can.
        </p>
      </div>
      <Faqs items={[
        { q: 'How do I measure thread pitch?', a: 'Use a thread pitch gauge, or count threads over a known length: pitch in mm = length ÷ number of threads. Threads per inch = 25.4 ÷ pitch in mm.' },
        { q: 'Why does my measured diameter not match the chart exactly?', a: 'Manufacturing tolerance means male threads measure up to about half a millimetre under nominal. Match the closest nominal size, then confirm with pitch.' },
      ]} />
    </Shell>
  );
}
