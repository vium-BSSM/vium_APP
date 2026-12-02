import { useState } from 'react';

const AGREEMENT_KEYS = ['age', 'terms', 'privacy'] as const;
export type AgreementKey = (typeof AGREEMENT_KEYS)[number];

const allChecked = (value: boolean): Record<AgreementKey, boolean> => ({ age: value, terms: value, privacy: value });

/** 회원가입 필수 동의 — 모두 동의해야 다음 단계로 갈 수 있음 */
export const useAgreement = () => {
  const [checked, setChecked] = useState(() => allChecked(false));
  const isAllChecked = AGREEMENT_KEYS.every((key) => checked[key]);

  const toggle = (key: AgreementKey) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleAll = () => setChecked(allChecked(!isAllChecked));

  return { checked, isAllChecked, toggle, toggleAll };
};
