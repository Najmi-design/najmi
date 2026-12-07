/**
 * Adds N working days (Mon-Fri) to a given UTC/local date.
 * Note: Per Blueprint 5.6, public holidays should be loaded from calendar_holidays
 * once approved by hospital/contractor.
 */
export function addWorkingDays(startDate: Date, workingDays: number): Date {
  const result = new Date(startDate.getTime());
  let added = 0;
  while (added < workingDays) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      added += 1;
    }
  }
  return result;
}

/**
 * Calculates contract end date from an approved SST date and duration in months.
 * Supports explicit inclusive (endDate = sst + 36m - 1 day) or exclusive (sst + 36m).
 */
export function calculateContractDates(
  sstDateIso: string,
  durationMonths: number,
  rule: "inclusive" | "exclusive"
): { startDate: string; endDate: string } {
  const start = new Date(`${sstDateIso}T00:00:00.000Z`);
  const end = new Date(start.getTime());
  end.setUTCMonth(end.getUTCMonth() + durationMonths);
  if (rule === "inclusive") {
    end.setUTCDate(end.getUTCDate() - 1);
  }
  return {
    startDate: sstDateIso,
    endDate: end.toISOString().slice(0, 10),
  };
}
