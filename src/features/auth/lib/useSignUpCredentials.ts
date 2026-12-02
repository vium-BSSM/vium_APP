import { Alert } from '@/shared/lib/alert';
import { signUpDraftStore } from './signUpDraftStore';
import { PASSWORD_MIN_LENGTH, isPasswordTooLong, isValidEmail } from './validators';

export const useSignUpCredentials = () => {
  const checkEmail = (email: string) => {
    if (!email.trim()) {
      Alert.alert('알림', '이메일을 입력해주세요.');
      return false;
    }
    if (!isValidEmail(email)) {
      Alert.alert('알림', '올바른 이메일 형식이 아닙니다.');
      return false;
    }
    return true;
  };

  const submit = (email: string, password: string, passwordConfirm: string, isAgreed: boolean) => {
    if (!checkEmail(email)) return false;

    if (password.length < PASSWORD_MIN_LENGTH) {
      Alert.alert('알림', `비밀번호는 ${PASSWORD_MIN_LENGTH}자 이상이어야 합니다.`);
      return false;
    }
    if (isPasswordTooLong(password)) {
      Alert.alert('알림', '비밀번호가 너무 깁니다.');
      return false;
    }
    if (password !== passwordConfirm) {
      Alert.alert('알림', '비밀번호가 일치하지 않습니다.');
      return false;
    }

    // 동의 없이는 가입 정보를 저장하지 않으므로 다음 단계의 가입·토큰 발급도 진행되지 않음
    if (!isAgreed) {
      Alert.alert('알림', '필수 약관에 모두 동의해주세요.');
      return false;
    }

    signUpDraftStore.set({ email: email.trim(), password });
    return true;
  };

  return {
    checkEmail,
    submit,
  };
};
