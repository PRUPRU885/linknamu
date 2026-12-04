import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-slate-800 bg-white shadow-md dark:border-slate-200 dark:bg-slate-800 sm:h-40 sm:w-40">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="160px"
            className="object-cover"
            // SVG는 Next 이미지 최적화를 거치지 않고 그대로 쓴다
            unoptimized={image.endsWith(".svg")}
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-600 text-5xl font-bold text-white">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-8 text-xl font-bold sm:text-2xl">{name}</h1>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 sm:text-base">{bio}</p>
    </header>
  );
}
