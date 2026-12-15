# 솜사탕 오락실 v0.5.28

index.html 단일 파일 배포. release.js와 template.html 수정 후 npm install 및 npm run build.

- 타코야끼: 공 50개로 시작. 동시 포획 개수 제한 제거. 집게 범위 안 같은 높이의 공을 상대 위치 그대로 운반하고 여러 공을 독립된 강체로 방출. 공 재충전 시 판 위에 남은 공 유지. 한 플레이 당 경품은 최대 하나.
- 유키미쿠: 2010–2027 연례 디자인 18종의 봉제 인형식 해석. 의상, 색상, 모자와 소품을 구분. 원본 모델/이미지를 게임에 포함하지 않음. 행사별 파생 상품 전체를 재현한 것은 아님.
- 스페셜 경품 선택: 연도별 유키미쿠 또는 오리지널 시리즈 선택 가능. 도감·진열장·기존 자동 저장에 연결. 기존 저장 키 유지.
- 기존 크리스마스 트리 및 9종 경품, 두 줄 뽑기, 일반 뽑기, 가구 기능 유지.

집게와 공의 결합, 상자에 가하는 힘은 게임용 근사 모델. 잡힌 공은 운반 중 집게에 연결되며, 떨어뜨린 후 충돌은 cannon-es에서 계산. 완전한 실제 집게 접촉 시뮬레이션은 아님.

참조: https://snowmiku.com/about.html
캐릭터: 雪ミク / 初音ミク © Crypton Future Media, INC. www.piapro.net
비공식 팬 프로젝트. 공식 제품 또는 공식 서비스가 아님.

검증: Playwright Chromium + SwiftShader, 모바일 390×844 및 PC 렌더링. tests/validation.cjs, tests/snowqa.cjs. python3 -m http.server 8093 --bind 127.0.0.1 로 실행 후 별도 터미널에서 node tests/validation.cjs. 실제 iPhone Safari 기기 검증은 별도.
