export default function ProductCardSkeleton() {
  return (
    <div className="bg-white border border-[#ece2d3] overflow-hidden">

      {/* IMAGE */}
      <div className="h-[220px] skeleton" />

      {/* CONTENT */}
      <div className="p-4">

        {/* TITLE */}
        <div className="h-[22px] w-[75%] skeleton rounded mb-4" />

        {/* PRICE */}
        <div className="flex items-center gap-3 mb-5">

          <div className="h-[18px] w-[60px] skeleton rounded" />

          <div className="h-[14px] w-[50px] skeleton rounded" />

        </div>

        {/* BUTTON */}
        <div className="h-[42px] w-full skeleton rounded" />

      </div>

    </div>
  );
}

