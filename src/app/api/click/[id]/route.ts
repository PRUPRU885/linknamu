import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { incrementClick } from "@/lib/mongodb";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  // 등록된 링크만 집계해 임의 키가 DB에 쌓이지 않게 한다
  if (!profile.links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 404 });
  }

  try {
    const saved = await incrementClick(params.id);
    if (!saved) return NextResponse.json({ error: "database not configured" }, { status: 503 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[clicks] 클릭 수 저장 실패", err);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
