import { useT } from '../i18n/useLangContext';

/** Formats 'YYYY-MM-DD' without Date, so no time zone can shift the day. */
export default function useFormatDate(): (date: string) => string {
  const t = useT();
  return (date) => {
    const [year, month, day] = date.split('-').map(Number);
    return t.format_date(year, month, day);
  };
}
