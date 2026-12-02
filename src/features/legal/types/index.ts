export interface LegalSection {
  heading: string;
  // '· '로 시작하는 줄은 목록으로 표시
  lines: string[];
}

export interface LegalDocument {
  title: string;
  // 내용이 바뀌면 시행일을 올림
  version: string;
  sections: LegalSection[];
}
