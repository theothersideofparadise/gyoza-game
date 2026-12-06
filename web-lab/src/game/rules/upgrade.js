// 升級商店規則：新鍋子
// 對應規格書：docs/specs/upgrade-shop.md；規則書：「升級商店：新鍋子」
// 驗收：規格書的驗收案例

import { DAILY_CAPACITY } from '../config.js';
import { formatMoney } from '../validatePlan.js';

export const NEW_POT = {
  name: '新鍋子',
  cost: 800, // 價格（直接從資金扣，不算進當天淨利）
  capacity: 90, // 買了之後的每日產能
};

// 今天所有菜合計最多可以備幾份：沒買 80，買了 90
export function capacityOf(state) {
  return state.hasNewPot ? NEW_POT.capacity : DAILY_CAPACITY;
}

// 現在能不能買。可以買回傳 null，不能買回傳原因
//   state  遊戲狀態（engine.js 的 { cash, hasNewPot, ... }）
//   phase  畫面階段：'plan'（開店前）| 'playing' | 'report' | 'final'
export function whyCannotBuy(state, phase) {
  if (state.hasNewPot) return '已經買過新鍋子';
  if (phase !== 'plan') return '只能在開店前購買';
  if (state.cash < NEW_POT.cost) {
    return `資金不足：新鍋子要 ${formatMoney(NEW_POT.cost)} 元，現有 ${formatMoney(state.cash)} 元`;
  }
  return null;
}

// 買下新鍋子之後的狀態：資金 -800，記下買過了
export function buyNewPot(state) {
  return { ...state, cash: state.cash - NEW_POT.cost, hasNewPot: true };
}
