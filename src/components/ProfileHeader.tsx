import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 듯한 입체감 */}
      <div className="relative h-28 w-28 overflow-hidden rounded-full shadow-[0_14px_34px_-10px_rgba(150,80,40,0.45),0_4px_10px_-4px_rgba(150,80,40,0.25)] ring-4 ring-white/80 dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.7)] dark:ring-white/10 sm:h-32 sm:w-32">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="128px"
            className="object-cover"
            // SVG와 외부 URL(placehold.co는 기본이 SVG)은 Next 이미지 최적화를 거치지 않고 그대로 쓴다
            unoptimized={image.endsWith(".svg") || /^https?:\/\//.test(image)}
            priority
          />
        ) : (
          <div
            aria-label={`${name} 프로필`}
            role="img"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-200 via-orange-300 to-rose-400 text-[2.75rem] font-semibold text-white shadow-[inset_0_2px_6px_rgba(255,255,255,0.55),inset_0_-8px_16px_rgba(180,70,40,0.25)] [text-shadow:0_1px_6px_rgba(160,60,30,0.3)] sm:text-5xl"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-[1.375rem] font-bold tracking-tight sm:text-2xl">{name}</h1>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
