'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { bonusPen, isPenBonusActive } from '@/lib/event/penBonus';

const HIDE_KEY = 'pen_bonus_1212_hide_until';
const ROWS = [250, 900, 1600, 5000];

// 연말 펜 +50% 팝업. 이벤트 기간에만, '오늘 하루 보지 않기'를 누르지 않은 경우에만 뜸.
export default function PenBonusPopup() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isPenBonusActive()) return;
    try {
      const until = Number(localStorage.getItem(HIDE_KEY) || 0);
      if (until > Date.now()) return;
    } catch {}
    setOpen(true);
  }, []);

  if (!open) return null;

  const hideToday = () => {
    try {
      const d = new Date();
      d.setHours(24, 0, 0, 0);
      localStorage.setItem(HIDE_KEY, String(d.getTime()));
    } catch {}
    setOpen(false);
  };

  return (
    <div
      className='fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-7'
      onClick={() => setOpen(false)}
    >
      <div
        className='relative w-full max-w-[340px] rounded-[22px] border px-[22px] pt-[26px] pb-[18px] text-white shadow-2xl'
        style={{
          background: 'linear-gradient(160deg,#3b1d4d,#1d1230 60%)',
          borderColor: 'rgba(255,190,230,.25)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='absolute right-5 top-[18px] text-[46px] leading-none'>🎁</div>
        <span className='inline-block rounded-full bg-[#ff5fa2] px-[10px] py-1 text-xs tracking-wider'>
          연말 한정
        </span>
        <h2 className='mt-[14px] mb-1 text-[28px] font-bold leading-tight'>
          펜 충전하면
          <br />
          <b className='text-[44px] text-[#ffd166]'>+50%</b> 더!
        </h2>
        <p className='mb-4 text-sm text-[#e8cfff]'>12/9(수) 낮 12시 ~ 12/25(금) · 1인당 최대 +2,500펜</p>
        <table className='w-full border-collapse text-[15px]'>
          <tbody>
            {ROWS.map((cnt) => (
              <tr key={cnt} className='border-t border-white/10'>
                <td className='py-[7px] text-[13px] text-[#9a8aa8] line-through'>
                  {cnt.toLocaleString()}펜
                </td>
                <td className='py-[7px] text-right font-bold text-[#ffd166]'>
                  {bonusPen(cnt).toLocaleString()}펜
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div
          className='mt-[14px] rounded-xl border border-dashed px-3 py-[10px] text-[13px] leading-relaxed text-[#f3e6ff]'
          style={{ background: 'rgba(255,209,102,.12)', borderColor: 'rgba(255,209,102,.5)' }}
        >
          💡 충전 화면 숫자는 신경 쓰지 마세요!
          <br />
          결제하면 <b className='text-[#ffd166]'>+50%가 자동으로</b> 들어가요.
        </div>
        <button
          type='button'
          className='mt-[18px] w-full rounded-[14px] py-[14px] text-[17px] font-bold'
          style={{ background: 'linear-gradient(90deg,#ff5fa2,#ff8a5f)' }}
          onClick={() => {
            setOpen(false);
            router.push('/shop-recharge');
          }}
        >
          지금 충전하러 가기
        </button>
        <div className='mt-3 flex justify-between text-xs text-[#a996b8]'>
          <button type='button' onClick={hideToday}>
            오늘 하루 보지 않기
          </button>
          <button type='button' onClick={() => setOpen(false)}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
