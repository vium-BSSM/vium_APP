import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';

export interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  links?: FooterLink[];
  className?: string;
}

const DEFAULT_LINKS: FooterLink[] = [
  { label: '이용약관', href: '/terms' },
  { label: '개인정보처리방침', href: '/privacy' },
];

/** 화면 맨 아래 약관 링크 + 앱 버전 */
export const Footer: React.FC<FooterProps> = ({ links = DEFAULT_LINKS, className = '' }) => {
  const router = useRouter();
  const version = Constants.expoConfig?.version;

  return (
    <View className={`items-center gap-2 py-6 ${className}`}>
      <View className="flex-row items-center gap-2">
        {links.map((link, index) => (
          <React.Fragment key={link.label}>
            {index > 0 && <Text className="text-text14 font-sans text-text-300">·</Text>}
            <Pressable
              onPress={() => router.push(link.href as any)}
              hitSlop={8}
              accessibilityRole="link"
            >
              <Text className="text-text14 font-sans text-text-200 underline">{link.label}</Text>
            </Pressable>
          </React.Fragment>
        ))}
      </View>
      <Text className="text-text14 font-sans text-text-300">ViUM{version ? ` v${version}` : ''}</Text>
    </View>
  );
};
