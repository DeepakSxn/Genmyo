import { useEffect, useMemo, useState } from "react";
import { format, getDaysInMonth, isValid, parse } from "date-fns";
import { cn } from "@/lib/utils";
import {
  isAdultDob,
  latestAdultBirthDate,
  MIN_BIRTH_YEAR,
} from "@/lib/ageFloor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Mirror expects dd/MM/yyyy */
const DOB_FORMAT = "dd/MM/yyyy";

type DateOfBirthPickerProps = {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  id?: string;
};

function parseDob(value: string): Date | undefined {
  if (!value) return undefined;
  const parsed = parse(value, DOB_FORMAT, new Date());
  return isValid(parsed) ? parsed : undefined;
}

const MONTHS = Array.from({ length: 12 }, (_, index) => ({
  value: String(index + 1).padStart(2, "0"),
  label: format(new Date(2000, index, 1), "MMM"),
}));

/**
 * Year → month → day selects. Emits dd/MM/yyyy when all three are chosen.
 * The youngest year is the current year minus 18, and a date that is still under 18 cannot be chosen.
 */
const DateOfBirthPicker = ({ value, onChange, hasError, id }: DateOfBirthPickerProps) => {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const latest = useMemo(() => latestAdultBirthDate(today), [today]);

  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");

  useEffect(() => {
    const parsed = parseDob(value);
    if (!parsed) return;
    if (!isAdultDob(parsed, today)) {
      onChange("");
      setYear("");
      setMonth("");
      setDay("");
      return;
    }
    setYear(String(parsed.getFullYear()));
    setMonth(String(parsed.getMonth() + 1).padStart(2, "0"));
    setDay(String(parsed.getDate()).padStart(2, "0"));
    // Sync from a completed value only. onChange identity must not reset an in-progress choice.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, today]);

  const years = useMemo(() => {
    const maxYear = latest.getFullYear();
    return Array.from({ length: maxYear - MIN_BIRTH_YEAR + 1 }, (_, i) => maxYear - i);
  }, [latest]);

  const months = useMemo(() => {
    if (year && Number(year) === latest.getFullYear()) {
      return MONTHS.filter((item) => Number(item.value) <= latest.getMonth() + 1);
    }
    return MONTHS;
  }, [year, latest]);

  const daysInMonth = useMemo(() => {
    if (!year || !month) return 31;
    return getDaysInMonth(new Date(Number(year), Number(month) - 1));
  }, [year, month]);

  const days = useMemo(() => {
    let max = daysInMonth;
    if (
      year &&
      month &&
      Number(year) === latest.getFullYear() &&
      Number(month) === latest.getMonth() + 1
    ) {
      max = Math.min(max, latest.getDate());
    }
    return Array.from({ length: max }, (_, i) => String(i + 1).padStart(2, "0"));
  }, [daysInMonth, year, month, latest]);

  const commitIfComplete = (nextYear: string, nextMonth: string, nextDay: string) => {
    if (!nextYear || !nextMonth || !nextDay) return;
    const maxDay = getDaysInMonth(new Date(Number(nextYear), Number(nextMonth) - 1));
    if (Number(nextDay) > maxDay) return;
    const date = new Date(Number(nextYear), Number(nextMonth) - 1, Number(nextDay));
    if (!isAdultDob(date, today)) return;
    onChange(format(date, DOB_FORMAT));
  };

  const clampDay = (nextYear: string, nextMonth: string, nextDay: string) => {
    if (!nextDay || !nextYear || !nextMonth) return nextDay;
    const maxDay = getDaysInMonth(new Date(Number(nextYear), Number(nextMonth) - 1));
    let allowed = maxDay;
    if (Number(nextYear) === latest.getFullYear() && Number(nextMonth) === latest.getMonth() + 1) {
      allowed = Math.min(allowed, latest.getDate());
    }
    if (Number(nextDay) > allowed) return "";
    return nextDay;
  };

  const clampMonth = (nextYear: string, nextMonth: string) => {
    if (!nextMonth || !nextYear) return nextMonth;
    if (Number(nextYear) === latest.getFullYear() && Number(nextMonth) > latest.getMonth() + 1) {
      return "";
    }
    return nextMonth;
  };

  const handleYearChange = (y: string) => {
    const nextMonth = clampMonth(y, month);
    const nextDay = clampDay(y, nextMonth, day);
    setYear(y);
    if (nextMonth !== month) setMonth(nextMonth);
    if (nextDay !== day) setDay(nextDay);
    commitIfComplete(y, nextMonth, nextDay);
  };

  const handleMonthChange = (m: string) => {
    const nextDay = clampDay(year, m, day);
    setMonth(m);
    if (nextDay !== day) setDay(nextDay);
    commitIfComplete(year, m, nextDay);
  };

  const handleDayChange = (d: string) => {
    setDay(d);
    commitIfComplete(year, month, d);
  };

  const triggerClass = cn("h-10 bg-background", hasError && "border-destructive");

  return (
    <div id={id} className="grid grid-cols-3 gap-2">
      <Select value={year || undefined} onValueChange={handleYearChange}>
        <SelectTrigger className={triggerClass} aria-label="Birth year">
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent className="max-h-72">
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={month || undefined} onValueChange={handleMonthChange}>
        <SelectTrigger className={triggerClass} aria-label="Birth month">
          <SelectValue placeholder="Month" />
        </SelectTrigger>
        <SelectContent className="max-h-72">
          {months.map((m) => (
            <SelectItem key={m.value} value={m.value}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={day || undefined} onValueChange={handleDayChange}>
        <SelectTrigger className={triggerClass} aria-label="Birth day">
          <SelectValue placeholder="Day" />
        </SelectTrigger>
        <SelectContent className="max-h-72">
          {days.map((d) => (
            <SelectItem key={d} value={d}>
              {Number(d)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default DateOfBirthPicker;
