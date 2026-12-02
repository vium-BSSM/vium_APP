import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppHeader, BackHeader } from '@/shared/ui';
import { PRIVACY_POLICY } from '../lib/privacyPolicy';
import { TERMS_OF_SERVICE } from '../lib/termsOfService';
import { LegalDocument } from '../types';

const BULLET = '· ';

const LegalLine = ({ text }: { text: string }) => {
  if (!text.startsWith(BULLET)) {
    return <Text className="text-text14 leading-body font-sans text-text-200">{text}</Text>;
  }
  return (
    <View className="flex-row gap-2">
      <Text className="text-text14 leading-body font-sans text-text-200">·</Text>
      <Text className="flex-1 text-text14 leading-body font-sans text-text-200">{text.slice(BULLET.length)}</Text>
    </View>
  );
};

/** 로그인 여부와 관계없이 볼 수 있는 약관 화면 */
const LegalDocumentPage: React.FC<{ document: LegalDocument }> = ({ document }) => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      {/* 주소로 바로 들어온 경우 돌아갈 화면이 없어 시작 화면으로 이동 */}
      <BackHeader
        title={document.title}
        onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 60 }}>
        <View className="items-center px-screen md:px-10 lg:px-20 pt-6">
          <View className="w-full max-w-[480px] gap-8">
            <Text className="text-text13 font-sans text-text-200">
              시행일 {document.version.replaceAll('-', '.')}
            </Text>
            {document.sections.map((section) => (
              <View key={section.heading} className="gap-2">
                <Text className="text-text16 font-medium font-sans text-text-100">{section.heading}</Text>
                {section.lines.map((line) => (
                  <LegalLine key={line} text={line} />
                ))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export const TermsPage = () => <LegalDocumentPage document={TERMS_OF_SERVICE} />;
export const PrivacyPage = () => <LegalDocumentPage document={PRIVACY_POLICY} />;
