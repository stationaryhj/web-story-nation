/**
 * 검색·미리보기 로봇인지 이름(User-Agent)으로 판단합니다.
 * 로봇이 대화 링크를 따라 들어와 비회원 계정을 만드는 것을 막는 데 씁니다.
 * (?<!cu) 는 휴대폰 상표 CUBOT 을 로봇으로 잘못 보지 않기 위함
 */
const BOT_UA =
  /(?<!cu)bot\b|(?<!cu)bot[\/;_-]|crawl|spider|slurp|externalhit|externalagent|webindexer|facebookcatalog|kakaotalk-scrap|yeti|InspectionTool|GoogleOther|Google-Read-Aloud|HeadlessChrome|Lighthouse|BingPreview|python-requests|curl\/|^$/i

export const isBotUserAgent = (ua?: string | null): boolean => BOT_UA.test(ua ?? '')

// 메타(페이스북·인스타그램)가 공개한 자사 서버 대역. 링크 미리보기 로봇이 일반 크롬 이름으로 들어올 때가 있어 주소로도 가린다.
// 앱 안에서 링크를 누른 사람은 자기 통신사 주소로 들어오므로 해당되지 않는다.
const META_IP =
  /^(31\.13\.(2[4-9]|3[01]|6[4-9]|[7-9]\d|1[01]\d|12[0-7])|57\.141|66\.220\.1(4[4-9]|5\d)|69\.63\.1(7[6-9]|8\d|9[01])|69\.171\.2(2[4-9]|[34]\d|5[0-5])|157\.240|173\.252\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\./

/** @param forwardedFor x-forwarded-for 머리글 (맨 앞이 방문자 주소) */
export const isMetaServer = (forwardedFor?: string | null): boolean =>
  META_IP.test((forwardedFor ?? '').split(',')[0].trim())
