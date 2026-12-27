import type { LanguageShare } from '../i18n/types';
import { resolveLanguageIcon } from '../lib/language-icons';

export interface LanguageSlice {
  name: string;
  iconKey: string;
  color: string;
  token: string;
  percentage: number;
  offset: number;
  dash: string;
  label: string;
}

const SLICE_GAP = 0.7;
const MIN_VISUAL_SLICE = 2.4;

function resolveCanonicalKey(name: string, iconKey?: string): ReturnType<typeof resolveLanguageIcon> {
  const byName = resolveLanguageIcon(name);
  if (byName.key !== 'code' || !iconKey) return byName;
  return resolveLanguageIcon(iconKey);
}

export function languageSlices(languages: LanguageShare[], locale: string): LanguageSlice[] {
  const valid = languages.filter((lang) => lang.bytes > 0);
  const total = valid.reduce((sum, lang) => sum + lang.bytes, 0);
  if (!total) return [];

  const format = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const rawLengths = valid.map((lang) => (100 * lang.bytes) / total);
  const useFloor = valid.length > 1 && valid.length * MIN_VISUAL_SLICE < 85;
  let visualLengths = rawLengths;

  if (useFloor) {
    let boostedSum = 0;
    let remainingRaw = 0;
    const isSmall = rawLengths.map((len) => {
      if (len < MIN_VISUAL_SLICE) {
        boostedSum += MIN_VISUAL_SLICE;
        return true;
      }
      remainingRaw += len;
      return false;
    });

    if (boostedSum > 0 && remainingRaw > 0) {
      const available = 100 - boostedSum;
      visualLengths = rawLengths.map((len, i) =>
        isSmall[i] ? MIN_VISUAL_SLICE : (len * available) / remainingRaw,
      );
    }
  }

  const gap = valid.length > 1 ? SLICE_GAP : 0;
  let offset = 0;

  return valid.map((lang, index) => {
    const spec = resolveCanonicalKey(lang.name, lang.icon_key);
    const visual = visualLengths[index];
    const dashLen = valid.length === 1 ? 100 : Math.max(0.9, visual - gap);
    const sliceOffset = valid.length === 1 ? 0 : -(offset + gap / 2);
    offset += visual;

    return {
      name: lang.name,
      iconKey: spec.key,
      color: spec.color,
      token: spec.token,
      percentage: lang.percentage,
      offset: Number(sliceOffset.toFixed(3)),
      dash: valid.length === 1 ? 'none' : `${dashLen.toFixed(3)} 100`,
      label: `${format.format(lang.percentage)}%`,
    };
  });
}
