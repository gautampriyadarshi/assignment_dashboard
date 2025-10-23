import React from "react";
export default function TopSellingTable() {
  const rows = [
    ["ASOS Ridley High Waist", 79.49, 82, 6518.18],
    ["Marco Lightweight Shirt", 128.5, 37, 4754.5],
    ["Half Sleeve  Shirt", 39.99, 64, 2559.36],
    ["Lightweight Jacket", 20.0, 184, 3680.0],
    ["Marco Shoes", 79.49, 64, 1965.81],
  ];

  return (
    <div
      className="
        w-[662px] min-w-[662px] h-[336px]
        rounded-xl border border-gray-200 bg-[#F6F8FB]
        p-6 shadow-sm box-border
      "
    >
      {/* Title */}
      <h3 className="text-[14px] font-semibold text-black/90 mb-4">
        Top Selling Products
      </h3>

      {/* Header */}
      <div className="grid grid-cols-12 items-end text-black/50 text-[12px] pb-3 border-b border-gray-200">
        <div className="col-span-6">Name</div>
        <div className="col-span-2">Price</div>
        <div className="col-span-2">Quantity</div>
        <div className="col-span-2 text-right">Amount</div>
      </div>

      {/* Rows */}
      <div className="mt-4 space-y-4">
        {rows.map(([name, price, qty, amt], i) => (
          <div
            key={i}
            className="grid grid-cols-12 items-center text-[12px] text-black/80"
          >
            <div className="col-span-6">{name}</div>
            <div className="col-span-2">${price.toFixed(2)}</div>
            <div className="col-span-2">{qty}</div>
            <div className="col-span-2 text-right">
              $
              {amt.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
