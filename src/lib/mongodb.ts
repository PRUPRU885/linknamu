import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드마다 연결이 새로 생기지 않도록 전역에 보관한다
const globalForMongo = globalThis as unknown as { _mongoClientPromise?: Promise<MongoClient> };

function getClientPromise(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

type ClickDoc = { _id: string; count: number };

async function getCollection() {
  const clientPromise = getClientPromise();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(dbName).collection<ClickDoc>("clicks");
}

/** 링크 클릭 수를 1 올린다. DB가 설정되지 않았으면 false */
export async function incrementClick(linkId: string): Promise<boolean> {
  const col = await getCollection();
  if (!col) return false;
  await col.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
  return true;
}

/** 링크별 클릭 수. DB가 없거나 오류가 나면 빈 객체 */
export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await getCollection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("[clicks] 클릭 수 조회 실패", err);
    return {};
  }
}
