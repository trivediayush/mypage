import { marqueeItems } from '../data/portfolio';

export function MarqueeRibbon() {
  const loop = [...marqueeItems, ...marqueeItems];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#FFC670]/15 bg-[#21131B] py-4 text-[#FAF5F2] select-none"
    >
      <div className="flex w-max animate-marquee items-center gap-10">
        {loop.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm font-semibold tracking-tight md:text-base">
              {item}
            </span>
            <span
              className={`h-2 w-2 rounded-sm rotate-45 ${
                idx % 4 === 0
                  ? 'bg-[#FF4D2E]'
                  : idx % 4 === 1
                    ? 'bg-[#F59E0B]'
                    : idx % 4 === 2
                      ? 'bg-[#D91B5C]'
                      : 'bg-[#FFC978]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
