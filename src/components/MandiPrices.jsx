import { useState, useEffect } from 'react';
import { t } from '../i18n';
import { CONFIG, API_ENDPOINTS } from '../config';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const COMMODITIES = [
  'Wheat', 'Rice', 'Maize', 'Bajra', 'Jowar', 'Barley',
  'Gram', 'Tur/Arhar', 'Moong', 'Urad', 'Masoor',
  'Groundnut', 'Mustard', 'Soybean', 'Sunflower', 'Sesamum', 'Castor Seed',
  'Cotton', 'Jute', 'Sugarcane',
  'Potato', 'Onion', 'Tomato', 'Cauliflower', 'Cabbage', 'Brinjal', 'Okra',
  'Apple', 'Banana', 'Mango', 'Orange', 'Grapes', 'Pomegranate',
];

export default function MandiPrices({ lang }) {
  const [state, setState] = useState('');
  const [commodity, setCommodity] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPrices = async () => {
    if (!CONFIG.DATA_GOV_IN_API_KEY) {
      setError('DATA_GOV_IN_API_KEY not configured');
      return;
    }
    if (!state || !commodity) return;

    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        'api-key': CONFIG.DATA_GOV_IN_API_KEY,
        format: 'json',
        'filters[state]': state,
        'filters[commodity]': commodity,
        limit: '50',
        sort: 'arrival_date:desc',
      });

      const response = await fetch(`${API_ENDPOINTS.AGMARKNET}?${params}`);
      if (!response.ok) throw new Error('Failed to fetch prices');

      const result = await response.json();
      setData(result.records || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (state && commodity) fetchPrices();
  }, [state, commodity]);

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}>Mp</span>
          {t(lang, 'mandiPrices')}
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'mandiDesc')}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2"
            style={{ 
              background: 'var(--color-paper-2)', 
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink)',
            }}
          >
            <option value="">{t(lang, 'state')}</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
            className="rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2"
            style={{ 
              background: 'var(--color-paper-2)', 
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink)',
            }}
          >
            <option value="">{t(lang, 'commodity')}</option>
            {COMMODITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <button
          onClick={fetchPrices}
          disabled={loading || !state || !commodity}
          className="w-full sm:w-auto px-6 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50"
          style={{ 
            background: 'var(--color-accent)', 
            color: 'var(--color-accent-ink)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          {loading ? t(lang, 'loading') : t(lang, 'search')}
        </button>

        {error && (
          <div className="mt-3 p-3 rounded-lg text-sm" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}>
            ! {error}
          </div>
        )}
      </div>

      {data.length > 0 && (
        <div className="rounded-xl overflow-hidden" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'var(--color-paper-2)', borderBottom: '1px solid var(--color-rule)' }}>
                  <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'market')}</th>
                  <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'commodity')}</th>
                  <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'state')}</th>
                  <th className="py-2 px-3 text-right" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'price')}</th>
                  <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'date')}</th>
                </tr>
              </thead>
              <tbody>
                {data.slice(0, 50).map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--color-paper-2)' }}>
                    <td className="py-2 px-3 font-medium" style={{ color: 'var(--color-ink)' }}>{row.market || '-'}</td>
                    <td className="py-2 px-3" style={{ color: 'var(--color-ink)' }}>{row.commodity || '-'}</td>
                    <td className="py-2 px-3" style={{ color: 'var(--color-ink-2)' }}>{row.state || '-'}</td>
                    <td className="py-2 px-3 text-right font-mono" style={{ color: 'var(--color-accent)' }}>
                      {row.modal_price ? `Rs.${Number(row.modal_price).toLocaleString()}/qtl` : '-'}
                    </td>
                    <td className="py-2 px-3" style={{ color: 'var(--color-ink-2)' }}>
                      {row.arrival_date ? new Date(row.arrival_date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN') : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 text-xs text-center" style={{ background: 'var(--color-paper-2)', color: 'var(--color-ink-2)' }}>
            Showing latest {Math.min(data.length, 50)} records. Source: Agmarknet (data.gov.in)
          </div>
        </div>
      )}

      {data.length === 0 && state && commodity && !loading && !error && (
        <div className="p-8 text-center rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)', color: 'var(--color-ink-2)' }}>
          No price data found for this combination.
        </div>
      )}
    </div>
  );
}