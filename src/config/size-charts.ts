// Size charts shown in each product's detail view. All measurements are in inches.
// Tees use the "tee" chart, hoodies use the "hoodie" chart (see src/components/size-chart.tsx).

export const SIZE_LABELS = ["S", "M", "L", "XL", "XXL"] as const;

export type SizeChartData = {
  title: string;
  rows: { label: string; values: readonly number[] }[];
};

export const SIZE_CHARTS: Record<"tee" | "hoodie", SizeChartData> = {
  tee: {
    title: "Oversized T-shirt · 180/210 GSM",
    rows: [
      { label: "Chest", values: [42, 44, 46, 48, 50] },
      { label: "Length", values: [27.5, 28, 28.5, 29, 29.5] },
      { label: "Shoulder", values: [20, 21, 22, 23, 24] },
      { label: "Sleeve Length", values: [8.5, 9, 9.5, 10, 10.5] },
    ],
  },
  hoodie: {
    title: "Hoodie",
    rows: [
      { label: "Chest", values: [38, 40, 42, 44, 46] },
      { label: "Length", values: [27, 28, 29, 30, 31] },
      { label: "Shoulder", values: [16.5, 17.5, 18.5, 19.5, 20.5] },
      { label: "Sleeve Length", values: [23.5, 24, 24.5, 25, 25.5] },
    ],
  },
};

export const SIZE_CHART_NOTE = "All in inches. Expect a tolerance of ± 1 inch.";
