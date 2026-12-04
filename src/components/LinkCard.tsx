"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
  clicks?: number;
};

// 반투명 흰 유리 + 배경 블러 + 얇은 하이라이트 테두리
const cardBase =
  "relative flex min-h-[3.75rem] w-full items-center justify-center rounded-[1.375rem] border border-white/70 bg-white/45 px-14 py-4 text-center text-[0.975rem] font-medium shadow-[0_6px_24px_-8px_rgba(150,80,40,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_6px_24px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]";

const sideText = "absolute right-5 top-1/2 -translate-y-1/2 text-xs tabular-nums text-stone-400 dark:text-stone-500";

export default function LinkCard({ id, title, url, emoji, clicks }: Props) {
  const label = (
    <>
      {emoji && (
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl leading-none" aria-hidden="true">
          {emoji}
        </span>
      )}
      <span>{title}</span>
    </>
  );

  // 주소가 아직 없으면 클릭할 수 없는 카드로 보여 준다
  if (!url) {
    return (
      <div className={`${cardBase} cursor-not-allowed opacity-55`} aria-disabled="true">
        {label}
        <span className={sideText}>준비 중</span>
      </div>
    );
  }

  const trackClick = () => {
    const endpoint = `/api/click/${encodeURIComponent(id)}`;
    // 새 탭이 열려도 요청이 끊기지 않도록 sendBeacon을 우선 사용한다
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  // mailto: 링크는 새 탭 대신 메일 앱으로 바로 연다
  const isWebLink = /^https?:\/\//.test(url);

  return (
    <a
      href={url}
      {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={trackClick}
      className={`${cardBase} outline-none transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_10px_28px_-10px_rgba(150,80,40,0.26),inset_0_1px_0_rgba(255,255,255,0.8)] focus-visible:ring-2 focus-visible:ring-orange-300/70 active:translate-y-0 active:scale-[0.99] dark:hover:bg-white/[0.09] dark:focus-visible:ring-orange-400/50`}
    >
      {label}
      {clicks !== undefined && (
        <span className={sideText} aria-label={`클릭 ${clicks}회`}>
          {clicks.toLocaleString()}
        </span>
      )}
    </a>
  );
}
