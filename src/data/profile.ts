export type LinkItem = {
  id: string;
  title: string;
  /** 비워두면 클릭할 수 없는 "준비 중" 카드로 표시 */
  url: string;
  /** 제목 앞에 붙는 이모지 */
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 이미지 URL. 비워두면 이름 첫 글자로 표시 */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "장발장",
  bio: "배고픈 도둑|가족이 보고 싶어요",
  // 사진을 쓰려면 public/ 에 넣고 경로를 지정한다. 예: image: "/profile.jpg"
  // 비워 두면 이름 첫 글자("장")가 기본 프로필로 표시된다
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/PRUPRU885", emoji: "🍀" },
    // TODO: 블로그 주소가 생기면 채우기
    { id: "blog", title: "블로그", url: "", emoji: "🖊️" },
    { id: "email", title: "이메일", url: "mailto:junmin9810@gmail.com", emoji: "📮" },
  ],
};
