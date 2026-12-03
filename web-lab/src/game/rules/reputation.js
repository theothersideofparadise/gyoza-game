// 口碑規則：打烊時星等怎麼變
// 對應規則書：「來客數與口碑星等」
// 驗收：npm run check 的「口碑規則」

import { MIN_STARS, MAX_STARS } from '../config.js';

// 輸入：
//   stars        今天開店時的星等
//   satisfied    滿意的客人數
//   neutral      普通的客人數
//   unsatisfied  不滿的客人數
// 回傳：打烊後的新星等
export function updateStars({ stars, satisfied, neutral, unsatisfied }) {
  const visitors = satisfied + neutral + unsatisfied;
  if (visitors === 0) return stars; // 沒有任何客人進店，星等不變

  const satRate = satisfied / visitors;
  const unsatRate = unsatisfied / visitors;

  // 規則書星等變化表：由上往下看，符合就停
  let change = 0;
  if (satRate >= 0.75) change = 1;
  else if (satRate >= 0.6) change = 0.5;
  else if (satRate < 0.15 || unsatRate >= 0.4) change = -1;
  else if (satRate < 0.3 || unsatRate >= 0.25) change = -0.5;

  return Math.min(MAX_STARS, Math.max(MIN_STARS, stars + change));
}
