import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { DASHBOARD } from "./dashboard-api";
import { toYearMonth } from "../../lib/year-month/year-month";

export function useDashboard() {
  const [month] = useState(() => toYearMonth(new Date()));
  const { data, previousData, error, refetch } = useQuery(DASHBOARD, {
    variables: { month },
  });

  return { dashboard: data ?? previousData, error, refetch };
}
