/**
 * 사용자 역할을 반환하는 함수를 작성하세요.
 * 
 * 출력 형식은 다음과 같아야 합니다:
 *   (사용자이름)님의 역할은 (역할)입니다.
 * 출력 예시:
 *   홍길동님의 역할은 관리자입니다.
 * 
 * 일치하는 역할이 없다면 "손님" 역할을 반환하세요.
 * 
 * @param {string} userName - 사용자 이름
 * @param {string} type - 사용자 유형 (예: 'admin', 'user', 'guest', 'something')
 * @returns {string} - 사용자 역할에 대한 응답 문자열
 */
export function getUserRoleResponse(userName, type) {
  // 아래 코드는 변경하지 마세요.
  const role = {
    admin: '관리자',
    user: '일반 사용자',
    guest: '손님',
  };

  // TODO: 이 아래를 수정해서 코드를 작성하세요.
  return '홍길동님의 역할은 관리자입니다.';
}