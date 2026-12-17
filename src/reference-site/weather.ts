// Gaya Airport (VEGY) reports current conditions. A city forecast is only
// used in the gaps between reports and is labelled separately in the footer.
export type Conditions = {
  source: 'observation' | 'forecast';
  time: number;
  expires: number;
  temperature: number;
  condition: string;
  rain: 0 | 1 | 2 | 3;
};
type Report = {
  icaoId: string;
  obsTime: number;
  temp: number;
  wxString?: string;
  cover?: string;
  rawOb?: string;
};
type Hour = {
  time: string;
  data: {
    instant: { details: { air_temperature: number } };
    next_1_hours?: { summary: { symbol_code: string } };
  };
};
type Forecast = { properties: { meta: { updated_at: string }; timeseries: Hour[] } };
const hour = 3600000;
function temperature(t: unknown): t is number {
  return typeof t === 'number' && t >= -40 && t <= 65;
}

export function observed(records: Report[], now: number): Conditions | null {
  if (!Array.isArray(records)) return null;
  const record = records.find(
    (r) =>
      r?.icaoId === 'VEGY' &&
      temperature(r.temp) &&
      r.obsTime * 1000 <= now &&
      now - r.obsTime * 1000 < hour,
  );
  if (!record) return null;
  const time = record.obsTime * 1000;
  const codes = (record.wxString || '')
    .toUpperCase()
    .split(/\s+/)
    .filter((s) => !s.startsWith('VC') && !s.startsWith('RE'));
  const wet = codes.find((code) => /(RA|DZ)/.test(code));
  const rain = !wet
    ? 0
    : wet.startsWith('+')
      ? 3
      : wet.startsWith('-') || wet.includes('DZ')
        ? 1
        : 2;
  const wx = codes.join(' ');
  let condition = '';
  if (wx.includes('TS')) condition = rain ? 'Thunderstorms with rain' : 'Thunderstorms';
  else if (wet)
    condition = wet.includes('DZ')
      ? 'Drizzle'
      : rain === 3
        ? 'Heavy rain'
        : rain === 1
          ? 'Light rain'
          : 'Rain';
  else if (wx.includes('FG')) condition = 'Fog';
  else if (wx.includes('BR')) condition = 'Mist';
  else if (wx.includes('HZ')) condition = 'Haze';
  else if (wx.includes('FU')) condition = 'Smoke';
  else if (wx.includes('DU') || wx.includes('SA')) condition = 'Dust';
  else if (record.cover === 'OVC') condition = 'Overcast';
  else if (record.cover === 'BKN') condition = 'Cloudy';
  else if (['FEW', 'SCT'].includes(record.cover || '')) condition = 'Partly cloudy';
  else if (
    ['CLR', 'SKC', 'NSC', 'NCD'].includes(record.cover || '') ||
    record.rawOb?.includes('CAVOK')
  )
    condition = 'Clear';
  if (!condition) return null;
  return {
    source: 'observation',
    time,
    expires: time + hour,
    temperature: Math.round(record.temp),
    condition,
    rain,
  };
}

export function estimated(forecast: Forecast, now: number): Conditions | null {
  const data = forecast?.properties;
  const issued = Date.parse(data?.meta?.updated_at);
  if (
    !Number.isFinite(issued) ||
    issued > now + 300000 ||
    now - issued > 12 * hour ||
    !Array.isArray(data?.timeseries)
  )
    return null;
  const item = data.timeseries.find(
    (h) => Date.parse(h.time) <= now && now - Date.parse(h.time) < hour,
  );
  const t = item?.data?.instant?.details?.air_temperature;
  const code = item?.data?.next_1_hours?.summary?.symbol_code;
  if (!item || !temperature(t) || !code) return null;
  const time = Date.parse(item.time);
  const condition = code.includes('thunder')
    ? 'Thunderstorms'
    : code.includes('rain')
      ? 'Rain'
      : code.startsWith('fog')
        ? 'Fog'
        : code.startsWith('partlycloudy')
          ? 'Partly cloudy'
          : code.startsWith('cloudy')
            ? 'Cloudy'
            : code.startsWith('fair')
              ? 'Mostly clear'
              : code.startsWith('clearsky')
                ? 'Clear'
                : null;
  if (!condition) return null;
  // Rain in the coming hour is not evidence that it is raining right now.
  return {
    source: 'forecast',
    time,
    expires: time + hour,
    temperature: Math.round(t),
    condition,
    rain: 0,
  };
}
