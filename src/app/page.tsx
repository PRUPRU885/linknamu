import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

// 클릭 수를 매 요청마다 최신으로 보여준다
export const dynamic = "force-dynamic";

// wireframe.png 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 3개(세로)
export default async function Home() {
  const counts = await getClickCounts();
  const hasCounts = Boolean(process.env.MONGODB_URI);

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-6 pb-16 pt-20 sm:pt-24">
      {/* 다크모드 토글: 와이어프레임 레이아웃을 밀지 않도록 모서리에 띄운다 */}
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      <ul className="mt-14 flex flex-col gap-6">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard
              id={link.id}
              title={link.title}
              url={link.url}
              clicks={hasCounts ? counts[link.id] ?? 0 : undefined}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
