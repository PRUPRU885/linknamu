"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  clicks?: number;
};

export default function LinkCard({ id, title, url, clicks }: Props) {
  const trackClick = () => {
    const endpoint = `/api/click/${encodeURIComponent(id)}`;
    // 새 탭이 열려도 요청이 끊기지 않도록 sendBeacon을 우선 사용한다
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      className="relative block w-full rounded-2xl border border-slate-200 bg-white px-5 py-5 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500"
    >
      {title}
      {clicks !== undefined && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" aria-label={`클릭 ${clicks}회`}>
          {clicks.toLocaleString()}
        </span>
      )}
    </a>
  );
}
