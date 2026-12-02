import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import ChevronDownIcon from '@/../assets/icons/chevron-down-icon.svg';
import { Check } from '@/shared/ui';
import { AgreementKey } from '../lib/useAgreement';

const ROWS: { key: AgreementKey; label: string; href?: string }[] = [
  { key: 'age', label: '[필수] 만 14세 이상이에요' },
  { key: 'terms', label: '[필수] 이용약관 동의', href: '/terms' },
  { key: 'privacy', label: '[필수] 개인정보 수집·이용 동의', href: '/privacy' },
];

interface CheckRowProps {
  label: string;
  isChecked: boolean;
  onPress: () => void;
  textClassName: string;
}

const CheckRow = ({ label, isChecked, onPress, textClassName }: CheckRowProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="checkbox"
    accessibilityLabel={label}
    aria-checked={isChecked}
    className="flex-1 min-h-[34px] flex-row items-center gap-2.5"
  >
    {isChecked ? <Check /> : <View className="w-[18px] h-[18px] rounded-full border-2 border-neutral-100" />}
    <Text className={`flex-1 font-sans ${textClassName}`}>{label}</Text>
  </Pressable>
);

interface AgreementSectionProps {
  checked: Record<AgreementKey, boolean>;
  isAllChecked: boolean;
  onToggle: (key: AgreementKey) => void;
  onToggleAll: () => void;
}

/** 약관 동의 한 줄 — 화살표를 누르면 항목별 동의가 펼쳐짐 */
export const AgreementSection: React.FC<AgreementSectionProps> = ({ checked, isAllChecked, onToggle, onToggleAll }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View>
      <View className="flex-row items-center gap-3 px-1">
        <CheckRow
          label="약관에 모두 동의해요"
          isChecked={isAllChecked}
          onPress={onToggleAll}
          textClassName="text-text14 text-text-100"
        />
        <Pressable
          onPress={() => setIsOpen((prev) => !prev)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={isOpen ? '약관 접기' : '약관 자세히 보기'}
          aria-expanded={isOpen}
          className="h-[36px] w-8 items-end justify-center"
        >
          <View style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}>
            <ChevronDownIcon width={14} height={14} color="#A7A9B5" />
          </View>
        </Pressable>
      </View>

      {isOpen &&
        ROWS.map((row) => (
          <View key={row.key} className="flex-row items-center gap-3 px-1">
            <CheckRow
              label={row.label}
              isChecked={checked[row.key]}
              onPress={() => onToggle(row.key)}
              textClassName="text-text13 text-text-200"
            />
            {row.href && (
              <Pressable
                onPress={() => router.push(row.href as any)}
                hitSlop={10}
                accessibilityRole="link"
                accessibilityLabel={`${row.label} 내용 보기`}
              >
                <Text className="text-text13 font-sans text-text-300 underline">보기</Text>
              </Pressable>
            )}
          </View>
        ))}
    </View>
  );
};
