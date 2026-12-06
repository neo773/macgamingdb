import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

// Compare secrets in constant time. Both sides are hashed so the buffers are
// always the same length; a missing value never matches.
const isValidSecret = (received: string | null, expected: string | undefined) => {
  if (!received || !expected) return false;
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(received), hash(expected));
};

export const POST = async (request: Request) => {
  const secret = request.headers.get('x-revalidate-secret');
  if (!isValidSecret(secret, process.env.REVALIDATE_SECRET)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const { paths } = (await request.json()) as { paths: string[] };
  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json({ ok: true });
};
