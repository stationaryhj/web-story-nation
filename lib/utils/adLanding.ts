/**
 * 쇼츠/광고 링크로 대화 페이지(/chat/번호)에 바로 들어온 방문인지 판단합니다.
 *
 * 이런 방문자에게는 공지(카카오친구 추가 등) 팝업과 채팅 튜토리얼을 띄우지 않아
 * 캐릭터와 첫 대사가 바로 보이도록 합니다.
 *
 * 판단 기준 (한 세션 동안 유지):
 * - 세션의 첫 페이지가 /chat/ 으로 시작함 (외부 링크로 대화 페이지에 바로 들어옴)
 * - 또는 URL에 from=shorts 또는 utm_source 파라미터가 있음
 */
const AD_LANDING_KEY = 'sn-ad-landing'
const LANDING_CHECKED_KEY = 'sn-landing-checked'

export function isAdLanding(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const params = new URLSearchParams(window.location.search)
    const hasAdParam = params.get('from') === 'shorts' || params.has('utm_source')

    if (!sessionStorage.getItem(LANDING_CHECKED_KEY)) {
      sessionStorage.setItem(LANDING_CHECKED_KEY, '1')
      if (window.location.pathname.startsWith('/chat/') || hasAdParam) {
        sessionStorage.setItem(AD_LANDING_KEY, '1')
      }
    } else if (hasAdParam) {
      sessionStorage.setItem(AD_LANDING_KEY, '1')
    }

    return sessionStorage.getItem(AD_LANDING_KEY) === '1'
  } catch {
    return false
  }
}
