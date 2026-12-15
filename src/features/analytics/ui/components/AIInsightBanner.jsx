import { Sparkles } from "lucide-react";

const AIInsightBanner = ({ insight }) => {
  return (
    <div className="flex items-start gap-3.5 rounded-xl border border-teal-200/80 bg-linear-to-r from-teal-50/80 via-white to-indigo-50/50 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm shadow-teal-600/20">
        <Sparkles size={16} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-slate-900">
            {insight.title}
          </h2>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${insight.levelColor}`}
          >
            {insight.level}
          </span>
        </div>

        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {insight.message}
        </p>
      </div>
    </div>
  );
};

export default AIInsightBanner;
