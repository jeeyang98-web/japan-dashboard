export type Series = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    type?: "line" | "bar";
    yAxisID?: "y" | "y1";
  }[];
};
export type DailyFunnelRow = { date: string; traffic: number; cart: number; orders: number; conversionRate: number };
export type ProductRow = { name: string; quantity: number };
export type DailyLineQty = {
  labels: string[];
  series: Record<string, number[]>;
  bySku?: Record<string, Record<string, number[]>>;
};
export type DashboardData = {
  updatedAt?: string;
  exchangeRates?: Record<string, number>;
  total?: {
    monthlyKr: number[];
    // 값이 있으면 monthlyKr이 셀인 기준이라는 뜻(예전 캐시에는 없음)
    krSellInMissing?: number[];
    monthlyJpJpy: number[];
    monthlyJpKrw?: number[];
    targets: number[];
    ordersKr: number[];
    ordersJp: number[];
    channels?: Record<string, number[]>;
    products?: Record<string, ProductRow[]>;
  };
  kr?: {
    monthlySales: number[];
    targets: number[];
    units?: number[];
    dailyByMonth?: Record<string, Series>;
    orders?: number[];
    products?: Record<string, ProductRow[]>;
    funnel?: Record<string, number>[];
    dailyProductQty?: DailyLineQty;
    channelRevenue?: Record<string, number[]>;
    channelRevenueSellIn?: Record<string, number[]>;
    sellInMissing?: number[];
    channelTargets?: {
      platforms: string[];
      targets: Record<string, number[]>;
      sales: Record<string, number[]>;
      sellOut?: Record<string, number[]>; targetSource?: string; targetFromSales?: string[];
    };
  };
  global?: {
    platforms: string[];
    targets: Record<string, number[]>;
    sales: Record<string, number[]>;
    monthlyTotalTargets: number[];
    monthlyTotalSales: number[];
    shopeeDaily?: { date: string; sales: number }[];
    shopeeOrders?: number[];
  };
  jp?: {
    monthlySales: number[];
    targets: number[];
    dailyByMonth?: Record<string, Series>;
    orders?: number[];
    products?: Record<string, ProductRow[]>;
    funnel?: Record<string, number>[];
    dailyFunnel?: DailyFunnelRow[];
    dailyProductQty?: DailyLineQty;
  };
  product?: Record<"KR" | "JP", { monthly?: Record<string, ProductRow[]> }>;
  promotion?: {
    megawariCampaigns?: { period: string; group: string; sales: number[] }[];
    megapoCampaigns?: { period: string; group: string; sales: number[] }[];
    megawariPeriod?: string;
    megapoPeriod?: string;
    megawariProductDaily?: DailyLineQty;
    megapoProductDaily?: DailyLineQty;
    megawariDailyFunnel?: DailyFunnelRow[];
    megapoDailyFunnel?: DailyFunnelRow[];
    megawariByPeriod?: Record<string, { period: string; productDaily: DailyLineQty; dailyFunnel: DailyFunnelRow[] }>;
    megapoByPeriod?: Record<string, { period: string; productDaily: DailyLineQty; dailyFunnel: DailyFunnelRow[] }>;
  };
  marketing?: Record<string, unknown>;
  competitor?: Record<string, unknown>;
  planning?: Record<string, unknown>;
};
