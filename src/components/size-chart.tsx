import { SIZE_CHARTS, SIZE_CHART_NOTE, SIZE_LABELS } from "@/config/size-charts";

/** The size chart for a product type, as a plain text table (no image). */
export function SizeChart({ kind }: { kind: "tee" | "hoodie" }) {
  const chart = SIZE_CHARTS[kind];
  return (
    <section aria-label="Size chart" className="mt-4 text-left">
      <h4 className="text-xs font-medium tracking-wide text-foreground">
        Size chart <span className="font-normal text-muted-foreground">· {chart.title}</span>
      </h4>
      <div className="mt-2 overflow-hidden rounded-lg border border-border">
        <table className="w-full table-fixed border-collapse text-center text-xs tabular-nums">
          <caption className="sr-only">
            {chart.title} measurements in inches for sizes {SIZE_LABELS.join(", ")}
          </caption>
          <thead>
            <tr className="bg-muted/60 text-muted-foreground">
              <th scope="col" className="w-[28%] px-2 py-1.5 text-left font-medium">
                <span className="sr-only">Measurement</span>
              </th>
              {SIZE_LABELS.map((size) => (
                <th key={size} scope="col" className="px-1 py-1.5 font-semibold text-foreground">
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((row) => (
              <tr key={row.label} className="border-t border-border">
                <th scope="row" className="px-2 py-1.5 text-left font-medium text-muted-foreground">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td key={SIZE_LABELS[i]} className="px-1 py-1.5 text-foreground">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{SIZE_CHART_NOTE}</p>
    </section>
  );
}
