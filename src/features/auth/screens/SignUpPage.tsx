import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Alert } from '@/shared/lib/alert';
import { useAgreement } from '../lib/useAgreement';
import { useSignUpCredentials } from '../lib/useSignUpCredentials';
import { Button } from '@/shared/ui/Button';
import { InputBox } from '@/shared/ui/InputBox';
import { AgreementSection } from '../ui/AgreementSection';
import { router } from 'expo-router';
import { AppHeader, PageTitle } from '@/shared/ui';

export const SignUpPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const { checked, isAllChecked, toggle, toggleAll } = useAgreement();
  const { checkEmail, submit } = useSignUpCredentials();

  const handleSignUp = () => {
    if (!submit(email, password, passwordConfirm, isAllChecked)) return;
    router.push('/profile');
  };

  // TODO: 이메일 중복 확인 API가 생기면 연동 (현재는 가입 요청 시 서버에서 중복 여부 확인)
  const handleCheckDuplicate = () => {
    if (!checkEmail(email)) return;
    Alert.alert('알림', '이메일 중복 여부는 가입 완료 시 함께 확인돼요.');
  };

  return (
    <View className="flex-1 bg-white">
      {/* 약관을 펼쳤을 때 작은 화면에서 하단 버튼과 겹치지 않도록 스크롤 */}
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-screen md:px-10 lg:px-20 pt-[161px] pb-2 items-center"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="absolute top-0 left-0 right-0">
          <AppHeader />
        </View>
        <View className="w-full max-w-[480px]">
          <View>
            <PageTitle className="mb-[40px]">
              어서오세요,{'\n'}비움이 처음이신가요?
            </PageTitle>

            <View>
              <Text className="text-text16 md:text-text18 font-medium text-text-100 mb-[14px] font-sans">
                회원가입
              </Text>
              <View className="gap-4">
                <View className="flex-row items-center gap-3">
                  <InputBox
                    type="email"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="이메일 입력"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="email"
                    textContentType="emailAddress"
                    style={{ flex: 1 }}
                  />
                  <Pressable
                    onPress={handleCheckDuplicate}
                    hitSlop={{ top: 6, bottom: 6 }}
                    className="w-[72px] py-1.5 bg-primary-400 border-2 border-primary-200 rounded-lg items-center justify-center"
                  >
                    <Text className="text-text14 text-text-100 font-sans">중복 확인</Text>
                  </Pressable>
                </View>
                <InputBox
                  type="password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="비밀번호 입력"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="new-password"
                  textContentType="newPassword"
                />
                <InputBox
                  type="password"
                  value={passwordConfirm}
                  onChangeText={setPasswordConfirm}
                  placeholder="비밀번호 재입력"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="new-password"
                  textContentType="newPassword"
                />
              </View>
              <View className="mt-5 pt-3 border-t border-neutral-50">
                <AgreementSection
                  checked={checked}
                  isAllChecked={isAllChecked}
                  onToggle={toggle}
                  onToggleAll={toggleAll}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="w-full items-center pt-2 pb-[100px]">
        <View className="flex-row items-center mb-2">
          <Text className="text-text14 md:text-text15 text-text-300 font-sans">
            이미 계정이 있나요?{' '}
          </Text>
          {/* 로그인 화면에서 push로 들어오므로 back으로 돌아가 스택이 쌓이지 않게 함 */}
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/login'))}
            hitSlop={8}
          >
            <Text className="text-text14 md:text-text15 text-text-100 font-medium font-sans">
              로그인하기
            </Text>
          </Pressable>
        </View>

        <Button onPress={handleSignUp}>
          회원가입
        </Button>
      </View>
    </View>
  );
};
