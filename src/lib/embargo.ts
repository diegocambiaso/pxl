// Time-zone-safe embargo handling using Temporal (with lazy polyfill fallback)
type TemporalLike = {
  ZonedDateTime: {
    from: (
      input: string,
      options?: { disambiguation?: 'compatible' | 'reject' | 'earlier' | 'later' },
    ) => {
      toInstant: () => { toString: () => string; epochMilliseconds: number };
      withTimeZone: (tz: string) => {
        toLocaleString: (locale: string, opts: Intl.DateTimeFormatOptions) => string;
      };
      toString: () => string;
    };
  };
};

let temporalPromise: Promise<TemporalLike> | null = null;

async function getTemporal(): Promise<TemporalLike> {
  const g = globalThis as unknown as { Temporal?: TemporalLike };
  if (g.Temporal) return g.Temporal;
  temporalPromise ??= import('temporal-polyfill').then((mod) => {
    g.Temporal = mod.Temporal as unknown as TemporalLike;
    return g.Temporal;
  });
  return temporalPromise;
}

export interface EmbargoResolution {
  instantIso: string;
  hasDstConflict: boolean;
  formattedByZone: Array<{ zone: string; label: string; value: string }>;
}

export async function resolveEmbargo(
  dateTimeLocal: string,
  timeZone: string,
  locale = 'es',
): Promise<EmbargoResolution | null> {
  if (!dateTimeLocal || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(dateTimeLocal)) {
    return null;
  }
  const cleanDt = dateTimeLocal.slice(0, 16);
  const inputStr = `${cleanDt}[${timeZone || 'UTC'}]`;
  const Temporal = await getTemporal();

  let hasDstConflict = false;
  try {
    Temporal.ZonedDateTime.from(inputStr, { disambiguation: 'reject' });
  } catch (err) {
    if (err instanceof RangeError) {
      hasDstConflict = true;
    }
  }

  const zdt = Temporal.ZonedDateTime.from(inputStr, { disambiguation: 'compatible' });
  const instantIso = zdt.toInstant().toString();

  const zones = [
    { zone: 'America/Bogota', label: 'Bogotá (COT)' },
    { zone: 'Europe/Madrid', label: 'Madrid (CET/CEST)' },
    { zone: 'Europe/Rome', label: 'Roma (CET/CEST)' },
    { zone: 'UTC', label: 'UTC' },
  ];
  const loc = locale === 'it' ? 'it-IT' : locale === 'en' ? 'en-US' : 'es-CO';
  const fmtOpts: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };

  const formattedByZone = zones.map((z) => ({
    zone: z.zone,
    label: z.label,
    value: zdt.withTimeZone(z.zone).toLocaleString(loc, fmtOpts),
  }));

  return { instantIso, hasDstConflict, formattedByZone };
}

export function isEmbargoActive(embargoInstantIso?: string): boolean {
  if (!embargoInstantIso) return false;
  const ts = Date.parse(embargoInstantIso);
  if (Number.isNaN(ts)) return false;
  return ts > Date.now();
}

export function formatInstantForLocale(iso: string | undefined, lang: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const loc = lang === 'it' ? 'it-IT' : lang === 'en' ? 'en-US' : 'es-CO';
  return new Intl.DateTimeFormat(loc, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}
