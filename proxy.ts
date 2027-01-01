import { type NextRequest, NextResponse } from 'next/server';

// NICE 본인인증은 크롬에는 결과를 주소(GET)로, 파이어폭스 등 일부 브라우저에는 폼(POST)으로 돌려준다.
// 결과 페이지는 주소의 EncodeData 만 읽으므로, POST 로 온 값은 주소로 옮겨 다시 열어 준다.
export async function proxy(request: NextRequest) {
  if (request.method !== 'POST') return NextResponse.next();

  const body = new URLSearchParams(await request.text());
  const url = request.nextUrl.clone();
  const encData = body.get('EncodeData');
  if (encData) url.searchParams.set('EncodeData', encData);

  // 앞단 중계를 거치면 내부 주소나 http 로 보일 수 있어, 로컬이 아니면 항상 https 접속 주소로 보낸다
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '';
  const protocol = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? 'http' : 'https';
  return NextResponse.redirect(
    new URL(`${url.pathname}${url.search}`, `${protocol}://${host}`),
    303
  );
}

export const config = {
  matcher: ['/pass/pass_success', '/pass/pass_failed'],
};
