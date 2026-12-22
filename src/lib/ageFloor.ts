/** Earliest birth year the date-of-birth picker offers. */
export const MIN_BIRTH_YEAR = 1920;

/** Latest calendar date on which someone is already 18 on `today`. */
export function latestAdultBirthDate(today: Date): Date {
  return new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
}

/** Youngest year shown in the picker: the current year minus 18. */
export function youngestBirthYear(today: Date): number {
  return today.getFullYear() - 18;
}

function dateOnly(value: Date): Date {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

/** True when `birth` is a real date and the person is 18 or older on `today`. */
export function isAdultDob(birth: Date, today: Date): boolean {
  if (Number.isNaN(birth.getTime())) return false;
  const day = dateOnly(birth);
  const latest = dateOnly(latestAdultBirthDate(today));
  const earliest = new Date(MIN_BIRTH_YEAR, 0, 1);
  return day >= earliest && day <= latest;
}
