import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CMS_TAGS } from "@/lib/cms/client";
import { getRevalidateSecret } from "@/lib/env";

const ALL_TAGS = Object.values(CMS_TAGS);

export async function POST(request: Request) {
  const secret = getRevalidateSecret();
  if (!secret) {
    return NextResponse.json({ error: "Revalidate is not configured" }, { status: 501 });
  }

  const body = (await request.json().catch(() => null)) as {
    secret?: string;
    tags?: string[];
  } | null;

  if (!body?.secret || body.secret !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tags = body.tags?.length ? body.tags : ALL_TAGS;
  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({ revalidated: true, tags });
}
