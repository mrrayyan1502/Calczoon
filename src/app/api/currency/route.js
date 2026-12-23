import { NextResponse } from 'next/server';

const ALLOWED_CURRENCIES = new Set([
  'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'HKD', 'NZD', 'INR', 'SGD', 'ZAR',
]);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const amount = parseFloat(searchParams.get('amount') || '1');
  const from = (searchParams.get('from') || '').toUpperCase();
  const to = (searchParams.get('to') || '').toUpperCase();

  if (!Number.isFinite(amount) || amount <= 0 || !ALLOWED_CURRENCIES.has(from) || !ALLOWED_CURRENCIES.has(to)) {
    return NextResponse.json({ error: 'Invalid currency conversion parameters.' }, { status: 400 });
  }

  try {
    const upstream = await fetch(
      `https://api.frankfurter.dev/v1/latest?amount=${encodeURIComponent(amount)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
      { next: { revalidate: 3600 } }
    );
    if (!upstream.ok) {
      return NextResponse.json({ error: 'Upstream ECB rate service unavailable.' }, { status: 502 });
    }
    const data = await upstream.json();
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to reach ECB rate service.' }, { status: 502 });
  }
}
