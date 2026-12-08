// 연말 펜 충전 +50% 이벤트 (서버 CoinController PEN_BONUS_1212 와 같은 기간)
// 기간: 2026-12-12 00:00 ~ 2026-12-25 23:59:59 (한국 시간)
export const PEN_BONUS_START = Date.parse('2026-12-12T00:00:00+09:00');
export const PEN_BONUS_END = Date.parse('2026-12-25T23:59:59+09:00');
export const PEN_BONUS_RATE = 0.5;

export function isPenBonusActive(now: number = Date.now()): boolean {
  return now >= PEN_BONUS_START && now <= PEN_BONUS_END;
}

export function bonusPen(cnt: number): number {
  return cnt + Math.floor(cnt * PEN_BONUS_RATE);
}
