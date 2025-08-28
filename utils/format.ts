import dayjs from 'dayjs';

export function formatDateTime(ts: number) {
  return dayjs(ts).format('DD.MM.YYYY HH:mm');
}
