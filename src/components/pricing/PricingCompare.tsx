import { Fragment } from "react";
import { pricingCopy } from "@/content/pricing";
import { cn } from "@/lib/utils/cn";
import { CompareValue } from "@/components/pricing/CompareValue";

const columns = pricingCopy.compareColumns;
const proIndex = columns.length - 1;
const guestIndex = 0;

const columnClass = (index: number) => cn("w-[19%]", index === guestIndex && "max-sm:hidden");

export function PricingCompare() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-separator bg-surface">
      <table className="w-full table-fixed text-left text-[13px] sm:text-sm">
        <thead className="bg-subtle">
          <tr>
            <th scope="col" className="px-3.5 py-4 font-semibold text-secondary sm:px-5">
              {pricingCopy.compareCorner}
            </th>
            {columns.map((column, index) => (
              <th
                key={column.label}
                scope="col"
                className={cn(
                  "px-2 py-4 text-center font-bold sm:px-3",
                  columnClass(index),
                  index === proIndex && "bg-primary font-extrabold text-primary-foreground",
                )}
              >
                <span className="sm:hidden">{column.short}</span>
                <span className="hidden sm:inline">{column.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pricingCopy.compareGroups.map((group) => (
            <Fragment key={group.title}>
              <tr className="border-t border-separator">
                <th scope="colgroup" colSpan={columns.length + 1} className="px-3.5 pt-4.5 pb-2 text-[11px] font-semibold tracking-[0.14em] text-secondary uppercase sm:px-5">
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-fill">
                  <th scope="row" className="px-3.5 py-3 font-medium sm:px-5">
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={index}
                      className={cn(
                        "px-2 py-3 text-center tabular-nums sm:px-3",
                        columnClass(index),
                        index === proIndex && "tone-lime tile-tint font-bold",
                      )}
                    >
                      <span className="inline-flex justify-center">
                        <CompareValue value={value} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
