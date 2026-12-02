"use strict";

const menus = [
  { name: "야채김밥", price: 3000, unlockCost: 0, steps: ["김에 밥 펴기", "속재료 올리기", "말아서 썰기"],
    timing: { action: "속재료 정돈", from: 25 }, stepDelta: -300, burnDelta: 3000, tip: 500, trait: "빠른 손질 · 넉넉한 보온",
    toppings: [{ id: "sesame", name: "참기름 톡톡", bonus: 500 }, { id: "cheese-roll", name: "치즈 추가", bonus: 700 }] },
  { name: "떡볶이", price: 4000, unlockCost: 0, steps: ["양념장 풀기", "떡과 어묵 넣기", "양념에 졸이기"],
    timing: { action: "양념 섞기", from: 35 }, stepDelta: 0, burnDelta: 0, tip: 600, trait: "균형 조리 · 팁 우수",
    toppings: [{ id: "cheese-tteok", name: "치즈 토핑", bonus: 800 }, { id: "spicy", name: "매운 양념", bonus: 600 }] },
  { name: "라면", price: 3500, unlockCost: 0, steps: ["육수 끓이기", "면 풀어 넣기", "달걀 올리기"],
    timing: { action: "면 저어주기", from: 30 }, stepDelta: -300, burnDelta: -1500, tip: 500, trait: "빠른 조리 · 빨리 불음",
    toppings: [{ id: "cheese-ramen", name: "치즈 라면", bonus: 700 }, { id: "scallion", name: "파 듬뿍", bonus: 500 }] },
  { name: "꼬치어묵", price: 3000, unlockCost: 0, steps: ["어묵 접어 끼우기", "육수에 익히기", "국물 담기"],
    timing: { action: "꼬치 뒤집기", from: 50 }, stepDelta: -400, burnDelta: 4000, tip: 500, trait: "초고속 · 오래 보온",
    toppings: [{ id: "soy", name: "간장 듬뿍", bonus: 500 }, { id: "chili", name: "청양고추 추가", bonus: 600 }] },
  { name: "모둠튀김", price: 4500, unlockCost: 22000, steps: ["재료 손질하기", "튀김옷 입히기", "바삭하게 튀기기"],
    timing: { action: "튀김옷 털기", from: 45 }, stepDelta: 100, burnDelta: -1000, tip: 800, trait: "바삭 타이밍 고보너스",
    toppings: [{ id: "dip", name: "떡볶이 국물 찍먹", bonus: 700 }, { id: "salt", name: "소금 솔솔", bonus: 500 }] },
  { name: "순대", price: 4500, unlockCost: 8000, steps: ["찜기에 물 붓기", "순대 찌기", "썰어 소금 곁들이기"],
    timing: { action: "불 조절", from: 40 }, stepDelta: -100, burnDelta: 2500, tip: 500, trait: "여유로운 찜기 보온",
    toppings: [{ id: "liver", name: "내장 많이", bonus: 700 }, { id: "ssamjang", name: "쌈장 곁들이기", bonus: 600 }] },
  { name: "불고기덮밥", price: 6500, unlockCost: 45000, steps: ["고기 양념하기", "불고기 볶기", "밥 위에 담기"],
    timing: { action: "고기 뒤집기", from: 45 }, stepDelta: 300, burnDelta: 1000, tip: 800, trait: "고수익 · 정성 조리",
    toppings: [{ id: "yolk", name: "계란 노른자", bonus: 800 }, { id: "green-onion", name: "파채 듬뿍", bonus: 600 }] },
  { name: "군만두", price: 4000, unlockCost: 14000, steps: ["팬에 기름 두르기", "만두 굽기", "초간장 곁들이기"],
    timing: { action: "만두 뒤집기", from: 40 }, stepDelta: 0, burnDelta: -1000, tip: 800, trait: "노릇 타이밍 고보너스",
    toppings: [{ id: "bibim", name: "비빔양념 추가", bonus: 700 }, { id: "extra-crisp", name: "바삭 굽기", bonus: 600 }] },
  { name: "김치볶음밥", price: 5500, unlockCost: 32000, steps: ["김치 볶기", "밥 넣고 볶기", "달걀프라이 올리기"],
    timing: { action: "밥 뒤집기", from: 35 }, stepDelta: 200, burnDelta: 0, tip: 700, trait: "고수익 · 화력 요리",
    toppings: [{ id: "mozza", name: "모짜렐라 치즈", bonus: 800 }, { id: "seaweed", name: "김가루 듬뿍", bonus: 600 }] }
];
const starterMenus = [0, 1, 2, 3];
const allMenuIds = menus.map((_, i) => i);
const menuUnlockOrder = [5, 7, 4, 8, 6];

const setRecipes = [
  { id: "gim-ra", name: "김라 세트", items: [0, 2], bonus: 1200 },
  { id: "tteok-eo", name: "떡어 세트", items: [1, 3], bonus: 1200 },
  { id: "tteok-sun", name: "떡순 세트", items: [1, 5], bonus: 1500 },
  { id: "tteok-twi", name: "떡튀 세트", items: [1, 4], bonus: 1600 },
  { id: "man-tteok", name: "만떡 세트", items: [7, 1], bonus: 1500 },
  { id: "gim-twi", name: "김튀 세트", items: [0, 4], bonus: 1500 },
  { id: "deop-eo", name: "덮어 세트", items: [6, 3], bonus: 1800 },
  { id: "bok-man", name: "볶만 세트", items: [8, 7], bonus: 1800 }
];

const guestProfiles = [
  { name: "단골 학생", favorite: 1, bio: "하교길마다 친구들과 들르는 골목 붙박이", quote: "여기 떡볶이 양념이 제일 중독성 있어요!",
    stories: ["시험 끝난 날엔 꼭 사장님 떡볶이가 생각나요.", "반 애들한테 골목 비밀 맛집이라고 소문냈어요!", "졸업해도 이 골목 분식집은 평생 올 거예요!"] },
  { name: "퇴근길 회사원", favorite: 2, bio: "야근 후 따끈한 국물로 하루를 푸는 직장인", quote: "하루 피로가 라면 국물 한 모금에 싹 풀려요.",
    stories: ["지친 퇴근길에 불 켜진 간판만 봐도 안심이 돼요.", "사장님이 끓여주는 라면은 집에서 끓여도 안 나오는 맛이에요.", "이제 이 가게는 제 퇴근 후 쉼터나 다름없습니다."] },
  { name: "동네 책방 주인", favorite: 0, bio: "책 냄새를 풍기며 한 줄 포장해 가는 이웃", quote: "책 읽으면서 한 입씩 먹기엔 김밥이 최고죠.",
    stories: ["서점 정리할 때 한 줄씩 사 가는 재미가 쏠쏠해요.", "손님들 기다리며 읽으시라고 작은 문고본 몇 권 챙겨왔어요.", "골목의 불빛 두 곳, 우리 책방이랑 사장님 가게 오래 갑시다."] },
  { name: "자전거 배달원", favorite: 6, bio: "언덕길을 달린 뒤 든든한 한 끼를 찾는 라이더", quote: "불고기덮밥 먹고 나면 페달이 가벼워져요!",
    stories: ["동네 언덕길 오르다 보면 여기 냄새에 절로 멈춰요.", "바쁜 점심에도 금방 챙겨주셔서 늘 감사해요.", "사장님 덕분에 올해도 무사고로 신나게 달립니다!"] },
  { name: "시장 단골 할머니", favorite: 3, bio: "장바구니를 들고 정겹게 안부를 묻는 할머니", quote: "추운 날엔 역시 어묵 국물이 속을 데워주지.",
    stories: ["장사하는 손길이 야무져서 보기만 해도 흐뭇해.", "우리 집 장롱에 두던 복고양이 인형, 여기 놓으면 손님이 더 몰릴 거야.", "사장님 얼굴 보러 매일 시장 가는 길에 일부러 들른다니까."] },
  { name: "이웃 빵집 사장", favorite: 8, bio: "오븐 불을 끄고 매콤한 밥을 찾으러 오는 이웃", quote: "달콤한 빵 굽고 나면 김치볶음밥이 딱 당겨요.",
    stories: ["우리 빵집이랑 향기가 섞이면 골목이 더 포근해지네요.", "갓 구운 쿠키 병에 담아 왔어요. 카운터에 두고 드세요!", "우리 골목 자영업자 동지끼리 늘 응원합니다!"] },
  { name: "꽃집 사장", favorite: 0, bio: "꽃다발 손질 틈틈이 가볍게 들르는 플로리스트", quote: "속재료가 알록달록해서 꽃다발처럼 예쁘네요!",
    stories: ["가게 분위기가 따뜻해서 꽃도 잘 어울릴 것 같아요.", "직접 심은 미니 화분이에요! 카운터 옆에 놓아두세요.", "계절 바뀔 때마다 새 꽃 들고 또 놀러 올게요."] },
  { name: "골목 사진가", favorite: 7, bio: "노을과 간판 불빛을 필름에 담는 사진가", quote: "노릇하게 구운 군만두는 찍어도 예쁘고 먹어도 최고예요.",
    stories: ["저녁 노을 아래 주방 김이 모락모락 나는 순간이 제일 멋져요.", "비가 갠 날 찍은 가게 사진을 액자에 넣어 가져왔어요!", "사진전 대표작 제목이 ‘별밤 골목의 분식집’이랍니다."] },
  { name: "퇴근길 간호사", favorite: 5, bio: "교대근무를 마치고 따뜻한 분식을 찾는 간호사", quote: "따뜻한 순대 한 접시가 늘 큰 위로가 돼요.",
    stories: ["나이트 근무 끝나고 문 열려 있으면 그렇게 반가울 수가 없어요.", "동료 간호사들도 여기 순대 맛 보고 다 팬이 됐어요.", "따뜻한 밥 한 끼로 늘 힘 얻고 갑니다, 사장님!"] },
  { name: "택시 기사", favorite: 8, bio: "야간 운행 전 골목에 잠깐 들르는 베테랑 기사님", quote: "화력 좋게 볶은 밥이라 마지막 한 숟갈까지 맛있어요.",
    stories: ["손님들한테 동네 맛집 물어보면 무조건 여기 추천해요.", "빨리 나오는데 맛까지 깊어서 기사들 사이에 소문났습니다.", "오늘도 든든히 먹었으니 밤길 안전운행 다녀올게요!"] },
  { name: "바이올린 연주자", favorite: 4, bio: "연습실이 끝나면 바삭한 간식을 찾는 연주자", quote: "바삭한 튀김 소리가 꼭 경쾌한 리듬 같아요.",
    stories: ["연습이 잘 안 풀리는 날엔 바삭한 튀김으로 기분 전환해요.", "주방에서 리듬감 있게 요리하시는 모습이 꼭 연주 같아요.", "다음 독주회 초대장, 사장님 자리로 꼭 챙겨올게요!"] },
  { name: "낚시꾼 할아버지", favorite: 3, bio: "새벽 출조를 마치고 골목에서 몸을 녹이는 어르신", quote: "강바람 쐬고 와서 먹는 꼬치어묵은 못 참지!",
    stories: ["새벽 공기에 꽁꽁 언 손이 어묵 국물 한 컵에 사르르 녹네.", "월척 낚은 날보다 사장님 어묵 먹는 날이 더 신난다니까.", "오래오래 이 자리 지켜줘, 내 단골 쉼터니까!"] },
  { name: "도예가", favorite: 5, bio: "가마 앞 작업을 끝내고 느긋하게 찾아오는 작가", quote: "정성 들여 쪄낸 순대라 식감이 남다르네요.",
    stories: ["불 다루는 사람끼리는 손맛만 봐도 정성이 느껴져요.", "가마에서 제일 곱게 나온 청자 꽃병을 사장님께 선물할게요.", "이 집 음식처럼 담백하고 오래 가는 작품을 빚고 싶어요."] },
  { name: "스케이트보더", favorite: 1, bio: "골목 어귀에서 보드를 옆에 끼고 들르는 청년", quote: "매콤달콤 떡볶이 먹고 한 판 더 타러 가야죠!",
    stories: ["보드 타다 출출하면 여기 불빛이 등대처럼 보여요.", "크루 친구들 다 데려와서 떡볶이 회식해야겠어요!", "골목 최고의 힙플레이스는 무조건 사장님 분식집이죠!"] },
  { name: "우편집배원", favorite: 0, bio: "동네 구석구석 소식을 전하는 부지런한 집배원", quote: "배달 중간에 챙겨 먹기엔 이 집 김밥이 으뜸이에요.",
    stories: ["골목마다 사장님 분식집 칭찬 편지가 가득한 느낌이에요.", "빠르게 챙겨주셔서 오늘 배달도 시간 딱 맞췄습니다!", "동네에 기분 좋은 소식 생기면 제일 먼저 들러 전해드릴게요."] },
  { name: "태권도 선수", favorite: 6, bio: "도장 훈련 뒤 든든한 고기 반찬을 찾는 선수", quote: "불고기덮밥 한 그릇이면 기합이 절로 들어갑니다!",
    stories: ["도장 관장님도 여기 덮밥이 보약이라고 하세요!", "대회 전날엔 꼭 사장님 덮밥 먹고 기운을 채웁니다.", "금메달 따면 제일 먼저 가게 앞 명패 옆에 걸고 싶어요!"] },
  { name: "과일 가게 사장", favorite: 7, bio: "저녁 정리를 마치고 바삭한 만두를 즐기는 이웃", quote: "겉은 바삭하고 속은 촉촉해서 자꾸 생각나요.",
    stories: ["가게 문 닫고 먹는 바삭한 군만두가 하루의 보람이에요.", "오늘 제일 달달한 제철 과일 몇 알 몰래 두고 갈게요!", "우리 골목 장사꾼들끼리 다 같이 대박 납시다!"] },
  { name: "첼리스트", favorite: 2, bio: "늦은 합주 후 따뜻한 면 요리를 즐기는 연주자", quote: "깊은 육수 맛이 첼로 저음처럼 마음을 울리네요.",
    stories: ["합주가 늦게 끝나도 여기가 열려 있어 늘 든든해요.", "깊은 국물 향을 맡으면 저절로 선율이 떠올라요.", "이 골목 밤공기와 사장님 라면은 완벽한 이중주예요."] },
  { name: "버스 기사", favorite: 6, bio: "종점 회차 시간에 맞춰 찾아오는 친절한 기사님", quote: "늘 변함없는 손맛 덕분에 오늘도 힘내서 운행해요.",
    stories: ["종점 들를 때마다 정갈한 한 그릇 덕분에 피곤이 덜해요.", "승객들도 여기 골목 지나갈 때마다 맛있는 냄새난다고 해요.", "언제 와도 반갑게 맞아주셔서 가족처럼 편합니다."] },
  { name: "캠핑 여행자", favorite: 2, bio: "여행 다녀오는 길에 골목 라면을 꼭 들르는 여행객", quote: "산에서 먹던 라면보다 사장님 라면이 한 수 위예요!",
    stories: ["전국 팔도 다녀봐도 이 골목 밤 감성을 못 잊겠어요.", "여행 마지막 코스는 늘 사장님 가게로 정해뒀습니다.", "다음엔 여행 사진첩 들고 와서 이야기 나눌게요!"] },
  { name: "동네 파티시에", favorite: 4, bio: "디저트 마감 후 짭짤한 튀김을 찾는 제과사", quote: "튀김옷이 얇고 바삭해서 식감이 완벽해요!",
    stories: ["달콤한 크림만 만지다 먹는 바삭한 튀김이 천국 같아요.", "튀김 온도 잡는 타이밍이 정말 프로페셔널하세요!", "기념일엔 사장님 가게를 위한 미니 케이크를 꼭 구워올게요!"] }
];
const guests = guestProfiles.map(g => g.name);
const affinityRanks = [
  { level: 0, name: "방문", min: 0, tip: 0, starBonus: 0 },
  { level: 1, name: "단골", min: 3, tip: 200, starBonus: 0, favoriteOnlyTip: true },
  { level: 2, name: "찐단골", min: 8, tip: 300, starBonus: 0 },
  { level: 3, name: "골목 가족", min: 15, tip: 500, starBonus: 2 }
];
const tempers = {
  regular: { name: "보통", seconds: 40 },
  hasty: { name: "성미 급함", seconds: 30 },
  easy: { name: "느긋함", seconds: 50 }
};

const shopGrades = [
  { level: 0, name: "골목 포장마차", desc: "소박하게 불을 밝힌 첫 분식집", priceBonus: 0, feverBonusMs: 0, waitBonusMs: 0, timingBonus: 0, req: null },
  { level: 1, name: "동네 사랑방 분식", desc: "모든 메뉴 +200원 · 야시장 챌린지 해금", priceBonus: 200, feverBonusMs: 0, waitBonusMs: 0, timingBonus: 0,
    req: { sales: 25, avgRating: 4.0, unlockedMenus: 5 } },
  { level: 2, name: "줄 서는 골목 맛집", desc: "판매가 +400원 · 피버 +5초 · 타이밍 팁 +150원", priceBonus: 400, feverBonusMs: 5000, waitBonusMs: 0, timingBonus: 150,
    req: { sales: 80, avgRating: 4.2, regulars: 4, unlockedMenus: 6 } },
  { level: 3, name: "지역 3대 분식 명가", desc: "판매가 +650원 · 손님 대기 +4초 · 피버 +5초 · 타이밍 +150원", priceBonus: 650, feverBonusMs: 5000, waitBonusMs: 4000, timingBonus: 150,
    req: { sales: 200, avgRating: 4.4, closeRegulars: 3, unlockedMenus: 8 } },
  { level: 4, name: "전설의 백년분식", desc: "판매가 +1,000원 · 대기 +6초 · 피버 +8초 · 타이밍 +250원 · 황금 간판 빛", priceBonus: 1000, feverBonusMs: 8000, waitBonusMs: 6000, timingBonus: 250,
    req: { sales: 450, avgRating: 4.6, familyRegulars: 3, unlockedMenus: 9 } }
];

const prepCards = [
  { id: "free-broth", name: "따뜻한 어묵 국물 나눔", cost: 0, icon: "heart", desc: "오늘 모든 손님의 대기 시간이 +8초 늘어납니다." },
  { id: "friendly-smile", name: "환한 아침 인사", cost: 0, icon: "star", desc: "오늘 단골 호감도 +1 추가 · 정상 서빙 평점 +0.2" },
  { id: "morning-market", name: "새벽 시장 대성공", cost: 4000, icon: "coin", desc: "오늘 모든 메뉴의 판매가가 +500원 오릅니다." },
  { id: "timing-batter", name: "바삭 반죽 비법", cost: 2500, icon: "timer", desc: "오늘 타이밍 구간 +15% · 타이밍 팁 +300원" },
  { id: "high-flame", name: "강불 화력 세팅", cost: 3000, icon: "fire", desc: "오늘 조리 속도 15% 단축 (대신 타기까지 -1.5초)" },
  { id: "regular-coupon", name: "단골 문자 쿠폰", cost: 2000, icon: "ticket", desc: "오늘 손님 입장 15% 빠름 · 3콤보 이상 팁 +200원" },
  { id: "chili-special", name: "태양초 고춧가루 특가", cost: 3000, icon: "spark", menus: [1, 8], desc: "오늘 떡볶이·김치볶음밥 판매가 +1,000원" },
  { id: "golden-oil", name: "신선한 황금 기름", cost: 3000, icon: "pan", menus: [4, 7], desc: "오늘 모둠튀김·군만두 판매가 +1,200원" }
];
const prepCardMap = Object.fromEntries(prepCards.map(c => [c.id, c]));

const propTipEach = 30;
const shopProps = [
  { id: "sticky-notes", name: "손님 감사 메모지", from: "첫 단골 손님", desc: "주방 벽에 붙는 따뜻한 응원 포스트잇", check: s => countRegulars(s, 1) >= 1 },
  { id: "flower-pot", name: "미니 꽃화분", from: "꽃집 사장", guest: 6, desc: "카운터 옆을 화사하게 밝히는 화분 선물", check: s => guestRank(s.records.guestAffinity[6] || 0).level >= 1 },
  { id: "lucky-cat", name: "복고양이 인형", from: "시장 단골 할머니", guest: 4, desc: "손님을 부르는 귀여운 복고양이 장식", check: s => guestRank(s.records.guestAffinity[4] || 0).level >= 1 },
  { id: "photo-frame", name: "골목 필름 액자", from: "골목 사진가", guest: 7, desc: "별밤 골목을 담은 감성 폴라로이드 액자", check: s => guestRank(s.records.guestAffinity[7] || 0).level >= 1 },
  { id: "cookie-jar", name: "이웃집 쿠키병", from: "이웃 빵집 사장", guest: 5, desc: "달콤한 향이 감도는 유리병 쿠키 선물", check: s => guestRank(s.records.guestAffinity[5] || 0).level >= 1 },
  { id: "mini-books", name: "골목 문고 책꽂이", from: "동네 책방 주인", guest: 2, desc: "기다리며 읽기 좋은 작은 문고본 더미", check: s => guestRank(s.records.guestAffinity[2] || 0).level >= 1 },
  { id: "porcelain-vase", name: "은은한 청자 꽃병", from: "도예가", guest: 12, desc: "가마에서 정성껏 구워 온 수제 꽃병", check: s => guestRank(s.records.guestAffinity[12] || 0).level >= 2 },
  { id: "golden-emblem", name: "명가 황금 엠블럼", from: "골목 상인회", desc: "지역 3대 분식 명가 또는 골목 가족 3명 달성", check: s => (s.shopGrade || 0) >= 3 || countRegulars(s, 3) >= 3 }
];

const waitDeadline = (temper, entered, extraMs = 0) => entered + tempers[temper].seconds * 1000 + extraMs;
const equipment = ["휴대용 가스레인지", "스테인리스 레인지", "황동 레인지"];
const stoveLimit = 2;
const installCost = 12000;
const stoveUpgradeCost = level => (level + 1) * 12000;
const interiors = ["나무", "벽돌", "대리석"];
const capacity = 5;
const equipmentStepReduction = 250;
const staffStepReduction = 500;
const staffBurnBonus = 3000;
const staffTimingBonus = 12;
const staffAutoDelay = 1500;
const feverComboThreshold = 5;
const feverDuration = 20_000;
const feverSpeedMultiplier = 0.85;
const featuredPriceBonus = 500;
const comboTipStep = 200;
const comboTipCap = 1000;
const nightMarketDuration = 90_000;
const rushDuration = 30_000;
const rushTargetDefault = 4;
const rushServeTip = 500;
const rushClearReward = 4000;
const vipSuccessBonus = 3500;
const viralDuration = 45_000;
const viralServeTip = 400;

const weathers = {
  clear: {
    id: "clear", name: "맑은 날", icon: "sun",
    desc: "평온한 골목 영업이에요.",
    menus: [], priceBonus: 0, arrivalFactor: 1, fiveStarTip: 0
  },
  rainy: {
    id: "rainy", name: "비 오는 날", icon: "rain",
    desc: "라면·꼬치어묵 주문 증가 및 판매가 +500원",
    menus: [2, 3], priceBonus: 500, arrivalFactor: 1.05, fiveStarTip: 0
  },
  chilly: {
    id: "chilly", name: "쌀쌀한 바람", icon: "wind",
    desc: "떡볶이·순대 주문 증가 및 판매가 +500원",
    menus: [1, 5], priceBonus: 500, arrivalFactor: 1, fiveStarTip: 0
  },
  festival: {
    id: "festival", name: "동네 운동회", icon: "flag",
    desc: "손님 입장 15% 빠름 · 김밥·군만두 +400원",
    menus: [0, 7], priceBonus: 400, arrivalFactor: 0.85, fiveStarTip: 0
  },
  payday: {
    id: "payday", name: "월급날 저녁", icon: "coin",
    desc: "덮밥·볶음밥·튀김 인기 및 판매가 +600원",
    menus: [4, 6, 8], priceBonus: 600, arrivalFactor: 0.94, fiveStarTip: 0
  },
  critic: {
    id: "critic", name: "맛집 소문", icon: "star",
    desc: "별점 5점 서빙마다 추가 팁 +300원",
    menus: [], priceBonus: 0, arrivalFactor: 0.92, fiveStarTip: 300
  }
};
const weatherIds = Object.keys(weathers);

const isNightMarket = s => s.mode === "night-market";
const shiftDurationFor = s => isNightMarket(s) ? nightMarketDuration : shiftDuration;
const isFever = s => s.feverUntil != null && s.elapsed < s.feverUntil;
const isRush = s => s.rushUntil != null && s.elapsed < s.rushUntil;
const isViral = s => s.viralUntil != null && s.elapsed < s.viralUntil;
const shopGradeInfo = s => shopGrades[Math.max(0, Math.min(shopGrades.length - 1, s.shopGrade || 0))];

function countRegulars(s, minLevel) {
  const affs = s.records?.guestAffinity || [];
  let count = 0;
  for (const a of affs) if (guestRank(a).level >= minLevel) count++;
  return count;
}
function unlockedProps(s) {
  return shopProps.filter(p => p.check(s));
}
function activePropTip(s) {
  if (!s.decor || !Array.isArray(s.decor.props)) return 0;
  const valid = new Set(unlockedProps(s).map(p => p.id));
  let count = 0;
  for (const id of s.decor.props) if (valid.has(id)) count++;
  return count * propTipEach;
}
function syncUnlockedProps(s) {
  if (!s.decor) s.decor = defaultDecor();
  if (!Array.isArray(s.decor.props)) s.decor.props = [];
  if (!Array.isArray(s.decor.knownProps)) s.decor.knownProps = s.decor.props.slice();
  const newly = [];
  for (const prop of unlockedProps(s)) {
    if (!s.decor.knownProps.includes(prop.id)) {
      s.decor.knownProps.push(prop.id);
      if (!s.decor.props.includes(prop.id)) s.decor.props.push(prop.id);
      newly.push(prop);
    }
  }
  return newly;
}
function toggleProp(s, propId) {
  if (!unlockedProps(s).some(p => p.id === propId)) return false;
  if (!Array.isArray(s.decor.props)) s.decor.props = [];
  const idx = s.decor.props.indexOf(propId);
  if (idx >= 0) s.decor.props.splice(idx, 1);
  else s.decor.props.push(propId);
  return true;
}

function overallRating(s) {
  const reviews = (s.history || []).reduce((n, d) => n + (d.reviewCount || 0), s.reviewCount || 0);
  const stars = (s.history || []).reduce((n, d) => n + (d.reviewStars || 0), s.reviewStars || 0);
  return reviews ? stars / reviews : 0;
}
function shopGradeStatus(s) {
  const current = shopGradeInfo(s);
  const next = shopGrades[current.level + 1] || null;
  if (!next) return { current, next: null, checks: [], ready: false };
  const req = next.req;
  const rating = overallRating(s);
  const checks = [];
  if (req.sales) checks.push({ label: "누적 판매", current: s.total, target: req.sales, met: s.total >= req.sales, text: s.total + " / " + req.sales + "건" });
  if (req.avgRating) checks.push({ label: "가게 평점", current: rating, target: req.avgRating, met: rating >= req.avgRating, text: (rating ? rating.toFixed(1) : "0.0") + " / " + req.avgRating.toFixed(1) });
  if (req.unlockedMenus) {
    const n = (s.unlockedMenus || starterMenus).length;
    checks.push({ label: "해금 메뉴", current: n, target: req.unlockedMenus, met: n >= req.unlockedMenus, text: n + " / " + req.unlockedMenus + "종" });
  }
  if (req.regulars) {
    const n = countRegulars(s, 1);
    checks.push({ label: "단골 손님", current: n, target: req.regulars, met: n >= req.regulars, text: n + " / " + req.regulars + "명" });
  }
  if (req.closeRegulars) {
    const n = countRegulars(s, 2);
    checks.push({ label: "찐단골 손님", current: n, target: req.closeRegulars, met: n >= req.closeRegulars, text: n + " / " + req.closeRegulars + "명" });
  }
  if (req.familyRegulars) {
    const n = countRegulars(s, 3);
    checks.push({ label: "골목 가족", current: n, target: req.familyRegulars, met: n >= req.familyRegulars, text: n + " / " + req.familyRegulars + "명" });
  }
  return { current, next, checks, ready: checks.every(c => c.met) };
}
function promoteShop(s) {
  if (isNightMarket(s)) return null;
  const status = shopGradeStatus(s);
  if (!status.ready || !status.next) return null;
  const before = achievementCounts(s);
  s.shopGrade = status.next.level;
  const reward = s.shopGrade * 5000;
  s.balance += reward;
  const newProps = syncUnlockedProps(s);
  recordCelebration(s, before, null, { grade: status.next, gradeReward: reward, props: newProps });
  return { grade: status.next, reward, newProps };
}

function stepDuration(s, slot = 0, menu = null, bulk = false) {
  const base = 2500 - equipmentStepReduction * s.stoveLevels[slot] - (s.staff >= 1 ? staffStepReduction : 0);
  const delta = (menu != null && menus[menu] ? menus[menu].stepDelta : 0) + (bulk ? 400 : 0);
  let raw = Math.max(600, base + delta);
  if (s.activeBuff === "high-flame" && !isNightMarket(s)) raw = Math.round(raw * 0.85);
  const fMult = (s.shopGrade || 0) >= 4 ? 0.78 : feverSpeedMultiplier;
  return isFever(s) ? Math.max(450, Math.round(raw * fMult)) : Math.max(500, raw);
}
function burnDuration(s, menu = null, extraMs = 0) {
  const delta = menu != null && menus[menu] ? menus[menu].burnDelta : 0;
  const staffBonus = s.staff >= 2 ? staffBurnBonus : 0;
  const buffPenalty = s.activeBuff === "high-flame" && !isNightMarket(s) ? -1500 : 0;
  return Math.max(5000, burnDelay + delta + staffBonus + buffPenalty + extraMs);
}
function timingWindowFor(s) {
  const buffBonus = s.activeBuff === "timing-batter" && !isNightMarket(s) ? 15 : 0;
  return Math.min(72, timingWindowWidth + (s.staff >= 2 ? staffTimingBonus : 0) + buffBonus);
}
function dishTimingTip(s, menu) {
  const gradeBonus = shopGradeInfo(s).timingBonus;
  const buffBonus = s.activeBuff === "timing-batter" && !isNightMarket(s) ? 300 : 0;
  const base = (menus[menu]?.tip ?? timingTip) + gradeBonus + buffBonus;
  return isFever(s) ? base * 2 : base;
}
function guestRank(affinity) {
  let rank = affinityRanks[0];
  for (const item of affinityRanks) if (affinity >= item.min) rank = item;
  return rank;
}

const menuPriceBoost = 500;
const promotionBoost = 10;
const hospitalityBonus = 2;
const upgrades = [
  { key: "interior", name: "가게 인테리어", max: 2, base: 50000, icon: "store" },
  { key: "quality", name: "메뉴 연구", max: 6, base: 15000, icon: "menu" },
  { key: "staff", name: "직원 채용 · 교육", max: 3, base: 30000, icon: "people" },
  { key: "promotion", name: "동네 홍보", max: 3, base: 20000, icon: "store" },
  { key: "hospitality", name: "서비스 개선", max: 3, base: 18000, icon: "star" }
];
const upgradeCost = (s, upgrade) => upgrade.base * (s[upgrade.key] + 1);
const shopStyles = {
  awning: [
    { id: "red", name: "앵두빛", cost: 0 },
    { id: "mugwort", name: "쑥빛", cost: 40000 },
    { id: "indigo", name: "쪽빛", cost: 60000 }
  ],
  sign: [
    { id: "painted", name: "손글씨", cost: 0 },
    { id: "enamel", name: "청록 법랑", cost: 50000 },
    { id: "neon", name: "달빛 네온", cost: 90000 }
  ]
};
const defaultName = "별밤분식";
const defaultDecor = () => ({ name: defaultName, awning: "red", sign: "painted", title: "", owned: ["red", "painted"], props: [], knownProps: [] });
const nameSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("ko") : null;
function shopName(value) {
  if (typeof value !== "string") return "";
  const name = value.trim().normalize("NFC");
  const letters = nameSegmenter ? nameSegmenter.segment(name) : name;
  return Array.from(letters).length <= 4 && !/[\u0000-\u001f\u007f]/u.test(name) ? name : "";
}
function arrivalFactor(s) {
  let factor = ((100 - s.promotion * promotionBoost) / 100) * (weathers[s.weather]?.arrivalFactor ?? 1);
  if (s.activeBuff === "regular-coupon" && !isNightMarket(s)) factor *= 0.85;
  if (isRush(s)) factor *= 0.62;
  if (isViral(s)) factor *= 0.84;
  return factor;
}

const openMinute = 7 * 60;
const closeMinute = 22 * 60;
const shiftDuration = 180_000;
const burnDelay = 12_000;
const fastService = 10_000;
const dumplingMenu = 7;
const timingWindowWidth = 40;
const timingTip = 500;
const specialTipMultiplier = 5;
const specialGuestChance = .15;
const dailyGoalReward = 3000;
const dailyGoals = {
  crispy: { name: "바삭한 군만두 판매", target: 1, eligible: s => isMenuUnlocked(s, dumplingMenu), counts: result => result.menu === dumplingMenu && result.timingTip > 0 },
  lunch: { name: "점심(11~14시) 판매", target: 2, counts: (_, minute) => minute >= 11 * 60 && minute < 14 * 60 },
  fast: { name: "10초 이내 서빙", target: 3, counts: result => result.fast },
  dinner: { name: "저녁(17~20시) 판매", target: 3, counts: (_, minute) => minute >= 17 * 60 && minute < 20 * 60 },
  timing3: { name: "타이밍 성공 서빙", target: 3, counts: result => result.timingTip > 0 },
  fiveStar4: { name: "별점 5점 서빙", target: 4, counts: result => result.stars === 5 },
  combo3: { name: "연속 3콤보 달성", target: 1, counts: result => result.combo >= 3 },
  featured2: { name: "오늘의 추천 메뉴 판매", target: 2, counts: result => result.featured },
  favorite2: { name: "손님 최애 메뉴 만족", target: 2, eligible: s => s.unlockedMenus.length >= 5, counts: result => result.favorite && result.stars >= 4 },
  served8: { name: "하루 8건 판매", target: 8, counts: () => true },
  soup2: { name: "라면·꼬치어묵 판매", target: 2, counts: result => result.menu === 2 || result.menu === 3 },
  noBurn5: { name: "탄 음식 없이 5건 판매", target: 5, counts: (result, _, s) => s.burntServed === 0 },
  set1: { name: "세트 주문 1건 판매", target: 1, eligible: s => s.day >= 2 && s.stoveLevels.length >= 2 && availableSets(s).length > 0, counts: result => !!result.set },
  topping2: { name: "맞춤 토핑 2건 완성", target: 2, eligible: s => s.day >= 2, counts: result => result.toppingTip > 0 }
};

const menuAchievementTitles = [
  { id: "gimbap", unit: "줄", titles: ["김밥 솜씨", "김밥 장인"] },
  { id: "tteokbokki", unit: "접시", titles: ["매콤한 한 접시", "떡볶이의 달인"] },
  { id: "ramen", unit: "그릇", titles: ["보글보글 한 그릇", "라면의 달인"] },
  { id: "fish-cake", unit: "인분", titles: ["따끈한 어묵", "어묵꼬치 장인"] },
  { id: "fritters", unit: "접시", titles: ["바삭한 첫걸음", "튀김의 달인"] },
  { id: "sundae", unit: "접시", titles: ["찜기 앞 단골", "순대의 달인"] },
  { id: "bulgogi", unit: "그릇", titles: ["한 그릇 든든하게", "불고기덮밥 장인"] },
  { id: "dumplings", unit: "접시", titles: ["노릇한 한 접시", "만두 굽기의 달인"] },
  { id: "fried-rice", unit: "접시", titles: ["볶음밥 손맛", "김치볶음밥 장인"] }
];
const achievements = [
  { id: "first-sale", title: "첫 장사", name: "첫 주문 판매", metric: "sales", target: 1, icon: "ticket" },
  { id: "sales-50", title: "골목의 인기 가게", name: "음식 50개 판매", metric: "sales", target: 50, icon: "ticket" },
  { id: "sales-200", title: "동네 분식 명가", name: "음식 200개 판매", metric: "sales", target: 200, icon: "ticket" },
  { id: "sales-500", title: "분식의 전설", name: "음식 500개 판매", metric: "sales", target: 500, icon: "ticket" },
  { id: "five-stars-10", title: "칭찬받는 주방", name: "별점 5점 손님 10명", metric: "fiveStars", target: 10, icon: "star" },
  { id: "five-stars-100", title: "별 다섯 맛집", name: "별점 5점 손님 100명", metric: "fiveStars", target: 100, icon: "star" },
  { id: "timing-10", title: "손끝 감각", name: "타이밍 성공 음식 10개 판매", metric: "timed", target: 10, icon: "timer" },
  { id: "timing-100", title: "타이밍의 달인", name: "타이밍 성공 음식 100개 판매", metric: "timed", target: 100, icon: "timer" },
  { id: "goal-1", title: "목표 첫걸음", name: "오늘 목표 첫 달성", metric: "goals", target: 1, icon: "target" },
  { id: "goal-10", title: "꾸준한 사장님", name: "오늘 목표 10회 달성", metric: "goals", target: 10, icon: "target" },
  { id: "days-7", title: "일주일 단골집", name: "영업 7일 마감", metric: "days", target: 7, icon: "moon" },
  { id: "days-30", title: "한 달의 땀방울", name: "영업 30일 마감", metric: "days", target: 30, icon: "moon" },
  { id: "menu-master", title: "전 메뉴 제패", name: "9가지 메뉴 모두 해금", metric: "unlockedMenus", target: 9, icon: "menu" },
  { id: "set-10", title: "찰떡궁합 장인", name: "세트 주문 10건 판매", metric: "setsServed", target: 10, icon: "pan" },
  { id: "regular-5", title: "골목 인싸 사장님", name: "단골 손님 5명 만들기", metric: "regulars", target: 5, icon: "heart" },
  { id: "grade-2", title: "줄 서는 분식집", name: "가게 등급 3단계 승급", metric: "shopGrade", target: 2, icon: "store" },
  { id: "vip-3", title: "입소문 맛집", name: "맛집 블로거 3회 만족", metric: "vipServed", target: 3, icon: "spark" },
  { id: "nm-play-1", title: "야시장의 별", name: "야시장 챌린지 1회 완주", metric: "nightMarketPlays", target: 1, icon: "moon" },
  ...menuAchievementTitles.flatMap(({ id, unit, titles }, menu) => [25, 200].map((target, tier) => ({
    id: id + "-" + target,
    title: titles[tier],
    name: menus[menu].name + " " + target + unit + " 판매",
    menu,
    target,
    icon: "pan"
  })))
];

const crowds = {
  quiet: { name: "한산한 날", min: 11_000, max: 18_000 },
  usual: { name: "평소 같은 날", min: 7_000, max: 13_000 },
  busy: { name: "붐비는 날", min: 4_500, max: 9_000 }
};
const dayparts = [
  { from: 7, name: "아침", image: "storefront-morning", icon: "sunrise" },
  { from: 11, name: "점심", image: "storefront-midday", icon: "sun" },
  { from: 17, name: "저녁", image: "storefront-evening", icon: "sunset" },
  { from: 20, name: "밤", image: "storefront", icon: "moon" }
];
const clockMinutes = s => openMinute + Math.floor(Math.min(shiftDuration, s.elapsed) * (closeMinute - openMinute) / shiftDuration);
const daypartAt = minutes => dayparts.reduce((part, next) => minutes >= next.from * 60 ? next : part);
const emptyReviewStats = () => ({ reviewCount: 0, reviewStars: 0, burntServed: 0, unservedAtClose: 0 });
const emptyAchievementRecords = () => ({
  fiveStars: 0, timed: 0, dishSales: Array(menus.length).fill(0),
  bestCombo: 0, guestVisits: Array(guests.length).fill(0), guestAffinity: Array(guests.length).fill(0),
  setsServed: 0, toppingsServed: 0, vipServed: 0, rushCleared: 0,
  nightMarketPlays: 0, nightMarketBestSales: 0, nightMarketBestServed: 0, nightMarketBestCombo: 0
});
const storageKey = "byeolbam.bunsik.v1";
const pick = items => items[Math.floor(Math.random() * items.length)];

function isMenuUnlocked(s, menu) {
  return Array.isArray(s.unlockedMenus) ? s.unlockedMenus.includes(menu) : true;
}
function availableSets(s) {
  return setRecipes.filter(r => r.items.every(m => isMenuUnlocked(s, m)));
}
function isNightMarketUnlocked(s) {
  return s.day >= 2 || (s.shopGrade || 0) >= 1 || s.total >= 10;
}

function unlockMenu(s, menu) {
  if (!Number.isInteger(menu) || !menus[menu] || isMenuUnlocked(s, menu) || isNightMarket(s)) return false;
  const cost = menus[menu].unlockCost || 0;
  if (s.balance < cost) return false;
  const before = achievementCounts(s);
  s.balance -= cost;
  s.unlockedMenus = [...s.unlockedMenus, menu].sort((a, b) => a - b);
  if (!s.deck.includes(menu)) s.deck.push(menu);
  recordCelebration(s, before);
  return true;
}

function pickWeather(exclude = null, unlocked = allMenuIds) {
  const pool = weatherIds.filter(id => {
    if (id === exclude) return false;
    const w = weathers[id];
    return !w.menus.length || w.menus.some(m => unlocked.includes(m));
  });
  return pick(pool.length ? pool : ["clear"]);
}

function menuDeck(first, unlocked = allMenuIds) {
  const source = unlocked.length ? unlocked : starterMenus;
  const deck = source.filter(index => index !== first);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (first !== undefined) deck.unshift(first);
  return deck;
}

function rollPrepChoices(s) {
  const unlocked = s.unlockedMenus || starterMenus;
  const eligible = prepCards.filter(c => !c.menus || c.menus.some(m => unlocked.includes(m)));
  const frees = eligible.filter(c => c.cost === 0);
  const paids = eligible.filter(c => c.cost > 0);
  const chosen = [];
  if (frees.length) chosen.push(pick(frees));
  const pool = paids.slice();
  while (chosen.length < 3 && pool.length) {
    const idx = Math.floor(Math.random() * pool.length);
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen.map(c => c.id);
}

function choosePrepCard(s, cardId) {
  if (s.prepResolved || isNightMarket(s)) return false;
  if (!cardId || cardId === "skip") {
    s.activeBuff = null;
    s.prepResolved = true;
    return true;
  }
  if (!Array.isArray(s.prepChoices) || !s.prepChoices.includes(cardId)) return false;
  const card = prepCardMap[cardId];
  if (!card || s.balance < card.cost) return false;
  const prevFactor = arrivalFactor(s);
  s.balance -= card.cost;
  s.activeBuff = card.id;
  s.prepResolved = true;
  if (card.id === "regular-coupon" && s.nextArrival !== null) {
    s.nextArrival = s.elapsed + Math.round((s.nextArrival - s.elapsed) * arrivalFactor(s) / prevFactor);
  }
  return true;
}

function dismissTutorial(s) {
  s.tutorialStep = null;
}

function scheduleArrival(s) {
  s.nextArrival = null;
  const limit = shiftDurationFor(s);
  if (s.closed || s.elapsed >= limit || s.queue.length >= capacity) return;
  if (isNightMarket(s)) {
    const delay = s.arrived === 0 ? 600 : (2800 + Math.random() * 2400) * Math.min(1, arrivalFactor(s));
    const next = s.elapsed + Math.round(delay);
    if (next < limit) s.nextArrival = next;
    return;
  }
  const { min, max } = crowds[s.crowd];
  const hour = clockMinutes(s) / 60;
  const rush = (hour >= 11 && hour < 14) || (hour >= 17 && hour < 20);
  const delay = s.arrived === 0 ? 1800 + Math.random() * 2500 : (min + Math.random() * (max - min)) * (rush ? .78 : 1);
  const next = s.elapsed + Math.round(delay * arrivalFactor(s));
  if (next < limit) s.nextArrival = next;
}

function stationMenu(s, station) {
  if (!station) return null;
  if (Number.isInteger(station.menu) && menus[station.menu]) return station.menu;
  const order = s.queue.find(q => q.id === station.ticket);
  if (!order) return null;
  return station.part === "side" && order.set ? order.set.sideMenu : order.menu;
}

function pendingItems(s) {
  const free = s.stations.filter(k => k === null).length;
  if (!free) return [];
  const items = [];
  for (const q of s.queue) {
    if (q.set) {
      if (!q.set.mainPlated && !s.stations.some(k => k?.ticket === q.id && (k.part || "main") === "main")) {
        items.push({ order: q, menu: q.menu, part: "main" });
      }
      if (!q.set.sidePlated && !s.stations.some(k => k?.ticket === q.id && k.part === "side")) {
        items.push({ order: q, menu: q.set.sideMenu, part: "side" });
      }
    } else if (!s.stations.some(k => k?.ticket === q.id)) {
      items.push({ order: q, menu: q.menu, part: "main" });
    }
    if (items.length >= free) break;
  }
  return items.slice(0, free);
}

function pendingOrders(s) {
  const seen = new Set();
  const list = [];
  for (const item of pendingItems(s)) {
    if (!seen.has(item.order.id)) { seen.add(item.order.id); list.push(item.order); }
  }
  return list;
}

function syncStaffAuto(s) {
  const limit = shiftDurationFor(s);
  if (s.staff < 3 || s.closed || s.elapsed >= limit) {
    s.staffAutoAt = null;
    return;
  }
  const hasSlot = s.stations.includes(null);
  const hasPending = pendingItems(s).length > 0;
  if (hasSlot && hasPending) {
    if (s.staffAutoAt == null) s.staffAutoAt = s.elapsed + staffAutoDelay;
  } else {
    s.staffAutoAt = null;
  }
}

function chooseOrderMenu(s, guest, first) {
  if (first) return s.deck[0];
  const base = s.deck[s.arrived % s.deck.length];
  if (s.day === 1 && s.arrived === 1 && s.goal?.id === "crispy" && isMenuUnlocked(s, dumplingMenu)) return base;
  const profile = guestProfiles[guest];
  const rank = guestRank(s.records.guestAffinity[guest] || 0);
  const weather = weathers[s.weather];
  const roll = Math.random();
  const favChance = rank.level >= 2 ? 0.35 : rank.level >= 1 ? 0.25 : 0.16;
  if (isMenuUnlocked(s, profile.favorite) && roll < favChance) return profile.favorite;
  if (s.featuredMenu != null && isMenuUnlocked(s, s.featuredMenu) && roll < favChance + 0.18) return s.featuredMenu;
  const weatherMenus = (weather?.menus || []).filter(m => isMenuUnlocked(s, m));
  if (weatherMenus.length && roll < favChance + 0.34) return pick(weatherMenus);
  return base;
}

function orderExtraWaitMs(s, { set = null, bulk = false, vip = false } = {}) {
  let extra = shopGradeInfo(s).waitBonusMs;
  if (s.activeBuff === "free-broth" && !isNightMarket(s)) extra += 8000;
  if (set) extra += 18000;
  if (bulk) extra += 15000;
  if (vip) extra += 10000;
  return extra;
}

function admit(s, opts = {}) {
  const limit = shiftDurationFor(s);
  if (s.closed || s.elapsed >= limit || s.queue.length >= capacity) return null;
  if (s.returning && !opts.vip && !opts.bulk) {
    const { order, pausedAt } = s.returning;
    order.entered += s.elapsed - pausedAt;
    order.expires += s.elapsed - pausedAt;
    s.queue.push(order);
    s.returning = null;
    scheduleArrival(s);
    syncStaffAuto(s);
    return order;
  }
  const deckLen = Math.max(1, s.deck.length);
  if (s.arrived > 0 && s.arrived % deckLen === 0) s.deck = menuDeck(undefined, s.unlockedMenus);
  const first = !isNightMarket(s) && s.lastTicket === 0 && !opts.vip && !opts.bulk;
  const free = guests.map((_, i) => i).filter(i => !s.queue.some(q => q.guest === i));
  const roll = Math.random();
  const temper = first || opts.vip || opts.bulk ? "regular" : roll < .2 ? "hasty" : roll < .48 ? "easy" : "regular";
  const vip = !!opts.vip || (!opts.bulk && !!s.pendingVip);
  const bulk = !vip && (!!opts.bulk || !!s.pendingBulk);
  if (vip) s.pendingVip = false;
  if (bulk) s.pendingBulk = false;

  const special = !isNightMarket(s) && !first && !vip && !bulk && s.arrived >= 2 && s.arrived - s.lastSpecialArrival >= 4 &&
    Math.random() < specialGuestChance;
  const guest = first ? 0 : pick(free.length ? free : [0]);

  let menu = chooseOrderMenu(s, guest, first);
  let set = null;
  let topping = null;

  const sets = availableSets(s);
  const canSet = !first && !special && !vip && !bulk && s.stoveLevels.length >= 2 && sets.length > 0 &&
    (isNightMarket(s) || s.day >= 2);
  if (canSet && Math.random() < (isNightMarket(s) ? 0.16 : 0.2)) {
    const recipe = pick(sets);
    menu = recipe.items[0];
    set = {
      id: recipe.id, name: recipe.name, sideMenu: recipe.items[1], bonus: recipe.bonus,
      mainPlated: false, sidePlated: false, mainTiming: 0, sideTiming: 0
    };
  } else if (!first && !set && !bulk && (isNightMarket(s) || s.day >= 2) && Math.random() < 0.26) {
    const options = menus[menu]?.toppings;
    if (options?.length) topping = { ...pick(options) };
  }

  const extraMs = orderExtraWaitMs(s, { set, bulk, vip });
  const order = {
    id: ++s.lastTicket, menu, guest,
    temper, special, vip, bulk, set, topping,
    entered: s.elapsed, expires: waitDeadline(temper, s.elapsed, extraMs)
  };
  if (special) s.lastSpecialArrival = s.arrived;
  if (!isNightMarket(s)) s.records.guestVisits[guest] = (s.records.guestVisits[guest] || 0) + 1;
  s.queue.push(order);
  s.arrived++;
  scheduleArrival(s);
  syncStaffAuto(s);
  return order;
}

function pickGoalId(s, previousGoalId = null) {
  const starterOrder = ["fast", "lunch", "timing3"];
  const eligible = Object.keys(dailyGoals).filter(id => !dailyGoals[id].eligible || dailyGoals[id].eligible(s));
  if (s.day <= 3) {
    const preferred = starterOrder[s.day - 1];
    if (eligible.includes(preferred)) return preferred;
  }
  const pool = eligible.filter(id => id !== previousGoalId);
  return pick(pool.length ? pool : eligible);
}

function startDay(s) {
  if (!Array.isArray(s.unlockedMenus) || !s.unlockedMenus.length) s.unlockedMenus = starterMenus.slice();
  const prevGoal = s.goal?.id ?? null;
  const goalId = pickGoalId(s, prevGoal);
  const weather = s.day === 1 ? "clear" : (weathers[s.nextWeather] ? s.nextWeather : pickWeather(s.weather, s.unlockedMenus));
  const nextWeather = pickWeather(weather, s.unlockedMenus);
  const fallbackFeatured = s.unlockedMenus[0] ?? 0;
  const featuredMenu = Number.isInteger(s.nextFeaturedMenu) && isMenuUnlocked(s, s.nextFeaturedMenu)
    ? s.nextFeaturedMenu
    : (Number.isInteger(s.featuredMenu) && isMenuUnlocked(s, s.featuredMenu) ? s.featuredMenu : fallbackFeatured);
  const deck = menuDeck(s.day === 1 ? 0 : undefined, s.unlockedMenus);
  if (goalId === "crispy" && deck.includes(dumplingMenu)) {
    const index = deck.indexOf(dumplingMenu);
    [deck[index], deck[1]] = [deck[1], deck[index]];
  }
  const hasEvent = s.day >= 2;
  const eventAt = hasEvent ? Math.round(55_000 + Math.random() * 70_000) : null;
  const eventKind = hasEvent ? pick(["vip", "rush", "bulk"]) : null;
  const prepChoices = s.day >= 2 ? rollPrepChoices(s) : [];
  Object.assign(s, emptyReviewStats(), {
    mode: "main", savedMainShift: null,
    served: 0, missed: 0, sales: 0, elapsed: 0, arrived: 0,
    queue: [], returning: null, pendingTip: null, lastSpecialArrival: -2,
    combo: 0, dayBestCombo: 0, feverUntil: null, staffAutoAt: null,
    weather, nextWeather, featuredMenu, nextFeaturedMenu: null,
    stations: s.stoveLevels.map(() => null),
    closed: false, crowd: pick(["quiet", "usual", "usual", "busy"]), deck,
    goal: { id: goalId, progress: 0 },
    prepChoices, prepResolved: s.day < 2, activeBuff: null,
    eventAt, eventKind, eventTriggered: false,
    rushUntil: null, rushServed: 0, rushTarget: rushTargetDefault, rushCleared: false,
    viralUntil: null, pendingVip: false, pendingBulk: false, nmMult: 1
  });
  scheduleArrival(s);
  return s;
}

function fresh() {
  return startDay({
    version: 15, day: 1, balance: 10000, total: 0, lastTicket: 0,
    staff: 0, stoveLevels: [0], interior: 0, quality: 0, promotion: 0, hospitality: 0,
    shopGrade: 0, unlockedMenus: starterMenus.slice(),
    history: [], sound: true, music: true, haptics: true, tutorialStep: 0,
    records: emptyAchievementRecords(), celebration: null, decor: defaultDecor(),
    featuredMenu: 0, nextFeaturedMenu: null, weather: "clear", nextWeather: null
  });
}

function buffPriceBonus(s, menu) {
  if (isNightMarket(s) || !s.activeBuff) return 0;
  if (s.activeBuff === "morning-market") return 500;
  if (s.activeBuff === "chili-special" && (menu === 1 || menu === 8)) return 1000;
  if (s.activeBuff === "golden-oil" && (menu === 4 || menu === 7)) return 1200;
  return 0;
}

function salePrice(s, menu) {
  const weatherBonus = !isNightMarket(s) && weathers[s.weather]?.menus.includes(menu) ? weathers[s.weather].priceBonus : 0;
  const featuredBonus = !isNightMarket(s) && s.featuredMenu === menu ? featuredPriceBonus : 0;
  const gradeBonus = shopGradeInfo(s).priceBonus;
  return menus[menu].price + s.quality * menuPriceBoost + gradeBonus + weatherBonus + featuredBonus + buffPriceBonus(s, menu);
}

function setFeaturedMenu(s, menu, forTomorrow = false) {
  if (!Number.isInteger(menu) || !menus[menu] || !isMenuUnlocked(s, menu) || isNightMarket(s)) return false;
  if (!forTomorrow && !s.closed && s.arrived === 0 && s.served === 0) {
    s.featuredMenu = menu;
    s.nextFeaturedMenu = null;
  } else {
    s.nextFeaturedMenu = menu;
  }
  return true;
}

function installStove(s) {
  if (isNightMarket(s) || s.stoveLevels.length >= stoveLimit || s.balance < installCost) return false;
  s.balance -= installCost;
  s.stoveLevels.push(0);
  s.stations.push(null);
  syncStaffAuto(s);
  return true;
}

function upgradeStove(s, slot) {
  if (isNightMarket(s)) return false;
  const level = s.stoveLevels[slot];
  if (!Number.isInteger(slot) || level === undefined || level >= equipment.length - 1 || s.stations[slot]) return false;
  const cost = stoveUpgradeCost(level);
  if (s.balance < cost) return false;
  s.balance -= cost;
  s.stoveLevels[slot]++;
  return true;
}

function buyUpgrade(s, key) {
  if (isNightMarket(s)) return false;
  const upgrade = upgrades.find(item => item.key === key);
  if (!upgrade || s[key] >= upgrade.max || (key !== "interior" && s.stations.some(Boolean))) return false;
  const cost = upgradeCost(s, upgrade);
  if (s.balance < cost) return false;
  const previousArrivalFactor = arrivalFactor(s);
  s.balance -= cost;
  s[key]++;
  if (key === "promotion") {
    if (s.nextArrival === null) scheduleArrival(s);
    else s.nextArrival = s.elapsed + Math.round((s.nextArrival - s.elapsed) * arrivalFactor(s) / previousArrivalFactor);
  }
  if (key === "staff") syncStaffAuto(s);
  return true;
}

function removeOrder(s, order) {
  const wasFull = s.queue.length === capacity;
  const idx = s.queue.indexOf(order);
  if (idx >= 0) s.queue.splice(idx, 1);
  for (let i = 0; i < s.stations.length; i++) {
    if (s.stations[i]?.ticket === order.id) s.stations[i] = null;
  }
  if (wasFull) scheduleArrival(s);
  syncStaffAuto(s);
}

function completeStep(station) {
  station.finish = null;
  station.step++;
}

function recordReview(s, stars) {
  if (isNightMarket(s)) return;
  s.reviewCount++;
  s.reviewStars = Math.round((s.reviewStars + stars) * 10) / 10;
}

function resetCombo(s) {
  s.combo = 0;
  s.feverUntil = null;
  if (isNightMarket(s)) s.nmMult = 1;
}

function triggerMiddayEvent(s) {
  const kind = s.eventKind;
  s.eventAt = null;
  s.eventTriggered = true;
  if (kind === "rush") {
    s.rushUntil = Math.min(shiftDuration, s.elapsed + rushDuration);
    s.rushServed = 0;
    s.rushTarget = rushTargetDefault;
    s.rushCleared = false;
    if (s.queue.length < capacity) {
      s.nextArrival = Math.min(shiftDuration - 1000, s.elapsed + 1200);
    }
    return { type: "event-rush", target: s.rushTarget };
  }
  if (kind === "vip") {
    if (s.queue.length < capacity) {
      const order = admit(s, { vip: true });
      return { type: "event-vip", order };
    }
    s.pendingVip = true;
    return { type: "event-vip", order: null };
  }
  if (kind === "bulk") {
    if (s.queue.length < capacity) {
      const order = admit(s, { bulk: true });
      return { type: "event-bulk", order };
    }
    s.pendingBulk = true;
    return { type: "event-bulk", order: null };
  }
  return null;
}

// Resolve events at their actual play times, including simultaneous deadlines.
function advance(s, delta) {
  const events = [];
  if (s.pendingTip) return events;
  const limit = shiftDurationFor(s);
  const target = s.elapsed + Math.max(0, delta);
  while (!s.closed) {
    const next = Math.min(limit, s.nextArrival ?? Infinity,
      s.staffAutoAt ?? Infinity,
      s.feverUntil ?? Infinity,
      s.eventAt ?? Infinity,
      s.rushUntil ?? Infinity,
      s.viralUntil ?? Infinity,
      ...s.stations.map(k => k?.finish ?? Infinity),
      ...s.stations.map(k => k && !k.burnt ? k.burnAt : Infinity),
      ...s.queue.map(q => q.expires));
    if (next > target) { s.elapsed = target; break; }
    s.elapsed = next;
    if (next === limit) {
      s.unservedAtClose = s.queue.length + (s.returning ? 1 : 0);
      s.queue = []; s.stations.fill(null); s.returning = null; s.nextArrival = null;
      s.feverUntil = null; s.staffAutoAt = null;
      s.rushUntil = null; s.viralUntil = null; s.eventAt = null;
      s.closed = true;
      events.push({ type: isNightMarket(s) ? "nm-closed" : "closed" });
      break;
    }
    if (s.feverUntil != null && s.feverUntil <= next) {
      s.feverUntil = null;
      events.push({ type: "fever-end" });
    }
    if (s.rushUntil != null && s.rushUntil <= next) {
      const cleared = !!s.rushCleared;
      const served = s.rushServed || 0;
      s.rushUntil = null;
      events.push({ type: "rush-end", cleared, served });
    }
    if (s.viralUntil != null && s.viralUntil <= next) {
      s.viralUntil = null;
      events.push({ type: "viral-end" });
    }
    for (const q of s.queue.filter(q => q.expires <= next)) {
      removeOrder(s, q);
      s.missed++;
      resetCombo(s);
      recordReview(s, 1);
      events.push({ type: "left", order: q });
    }
    for (const k of s.stations) {
      if (k && !k.burnt && k.burnAt <= next) {
        k.burnt = true;
        k.finish = null;
        events.push({ type: "burnt", ticket: k.ticket, part: k.part || "main" });
      } else if (k?.finish != null && k.finish <= next) {
        completeStep(k);
        events.push({ type: "prepared" });
      }
    }
    if (s.eventAt != null && s.eventAt <= next) {
      const ev = triggerMiddayEvent(s);
      if (ev) events.push(ev);
    }
    if (s.nextArrival != null && s.nextArrival <= next) {
      const order = admit(s);
      if (order) events.push({ type: order.vip ? "event-vip" : order.bulk ? "event-bulk" : "arrival", order });
    }
    if (s.staffAutoAt != null && s.staffAutoAt <= next) {
      s.staffAutoAt = null;
      const slot = s.stations.indexOf(null);
      const pending = pendingItems(s)[0];
      if (slot >= 0 && pending) {
        s.stations[slot] = startCooking(s, pending.order.id, slot, pending.menu, pending.part, !!pending.order.bulk);
        events.push({ type: "staff-auto", slot, order: pending.order, menu: pending.menu });
      }
      syncStaffAuto(s);
    }
  }
  return events;
}

function placeDish(s, slot, menu) {
  if (s.stations[slot] !== null || s.closed) return false;
  const item = pendingItems(s).find(p => p.menu === menu);
  if (!item) return false;
  s.stations[slot] = startCooking(s, item.order.id, slot, item.menu, item.part, !!item.order.bulk);
  if (s.tutorialStep === 0) s.tutorialStep = 1;
  syncStaffAuto(s);
  return true;
}
function startCooking(s, ticket, slot = 0, menu = null, part = "main", bulk = false) {
  const order = s.queue.find(q => q.id === ticket);
  const resolvedMenu = menu ?? (part === "side" && order?.set ? order.set.sideMenu : order?.menu) ?? null;
  const isBulk = bulk || !!order?.bulk;
  const extraBurn = (order?.set || isBulk) ? 3000 : 0;
  return {
    ticket, menu: resolvedMenu, part, step: 0,
    finish: s.elapsed + stepDuration(s, slot, resolvedMenu, isBulk),
    burnAt: s.elapsed + burnDuration(s, resolvedMenu, extraBurn),
    burnt: false, topped: false
  };
}
function findStationSlot(s, ticket, slot = null, predicate = null) {
  if (Number.isInteger(slot) && s.stations[slot]?.ticket === ticket && (!predicate || predicate(s.stations[slot]))) {
    return slot;
  }
  return s.stations.findIndex(k => k?.ticket === ticket && (!predicate || predicate(k)));
}
function remakeDish(s, ticket, slot = null) {
  const idx = findStationSlot(s, ticket, slot, k => k.burnt);
  if (idx < 0) return false;
  const k = s.stations[idx];
  const order = s.queue.find(q => q.id === ticket);
  s.stations[idx] = startCooking(s, ticket, idx, stationMenu(s, k), k.part || "main", !!order?.bulk);
  return true;
}
function prepareStep(s, ticket, step, slot = null) {
  const idx = findStationSlot(s, ticket, slot, k => !k.burnt && k.step === step && k.finish == null);
  const k = s.stations[idx];
  const order = s.queue.find(q => q.id === ticket);
  const menu = stationMenu(s, k);
  if (!k || k.burnt || !order || menu === null || k.step !== step || k.finish != null || !menus[menu].steps[step]) return false;
  k.finish = s.elapsed + stepDuration(s, idx, menu, !!order.bulk);
  if (step === 1) {
    k.timingStarted = s.elapsed;
    if (s.tutorialStep === 1) s.tutorialStep = 2;
  }
  if (step === 2 && s.tutorialStep != null && s.tutorialStep <= 2) s.tutorialStep = 3;
  return true;
}

function timingProgress(s, station) {
  if (station.burnt || station.step !== 1 || station.finish == null || station.timingStarted == null) return null;
  return 100 * (s.elapsed - station.timingStarted) / (station.finish - station.timingStarted);
}

function hitTimingWindow(menu, progress, width = timingWindowWidth) {
  const from = menus[menu].timing.from;
  const end = Math.min(100, from + width);
  return progress >= from && progress <= end;
}

function tryTiming(s, ticket, slot = null) {
  const idx = findStationSlot(s, ticket, slot, k => !k.burnt && k.step === 1 && !k.timingResult);
  const station = s.stations[idx];
  const order = s.queue.find(q => q.id === ticket);
  const menu = stationMenu(s, station);
  if (!station || !order || menu === null || station.timingResult) return null;
  const progress = timingProgress(s, station);
  if (progress === null || progress < 0 || progress >= 100) return null;
  station.timingResult = hitTimingWindow(menu, progress, timingWindowFor(s)) ? "hit" : "missed";
  if (station.timingResult === "hit") completeStep(station);
  if (s.tutorialStep != null && s.tutorialStep <= 2) s.tutorialStep = 3;
  return station.timingResult;
}

function applyTopping(s, ticket, slot = null) {
  const idx = findStationSlot(s, ticket, slot, k => !k.burnt && !k.topped);
  const k = s.stations[idx];
  const order = s.queue.find(q => q.id === ticket);
  const menu = stationMenu(s, k);
  if (!k || !order || !order.topping || k.burnt || k.topped || menu === null || k.step < menus[menu].steps.length) return null;
  k.topped = true;
  k.burnAt = Math.max(k.burnAt, s.elapsed + 3000);
  return order.topping;
}

function plateSetItem(s, ticket, slot = null) {
  const idx = findStationSlot(s, ticket, slot, k => !k.burnt);
  const k = s.stations[idx];
  const order = s.queue.find(q => q.id === ticket);
  const menu = stationMenu(s, k);
  if (!k || !order || !order.set || k.burnt || menu === null || k.step < menus[menu].steps.length) return null;
  const part = k.part || "main";
  const tip = k.timingResult === "hit" ? dishTimingTip(s, menu) : 0;
  if (part === "side") {
    if (order.set.sidePlated) return null;
    order.set.sidePlated = true;
    order.set.sideTiming = tip;
  } else {
    if (order.set.mainPlated) return null;
    order.set.mainPlated = true;
    order.set.mainTiming = tip;
  }
  s.stations[idx] = null;
  syncStaffAuto(s);
  return { part, menu, tip, allPlated: order.set.mainPlated && order.set.sidePlated };
}

function setOrderReadiness(s, order) {
  if (!order?.set) return null;
  const mainSt = s.stations.find(k => k?.ticket === order.id && (k.part || "main") === "main");
  const sideSt = s.stations.find(k => k?.ticket === order.id && k.part === "side");
  const mainReady = order.set.mainPlated || (!!mainSt && !mainSt.burnt && mainSt.step >= menus[order.menu].steps.length);
  const sideReady = order.set.sidePlated || (!!sideSt && !sideSt.burnt && sideSt.step >= menus[order.set.sideMenu].steps.length);
  return { mainSt, sideSt, mainReady, sideReady, bothReady: mainReady && sideReady };
}

function goalReward(goal) {
  return goal && dailyGoals[goal.id] && goal.progress >= dailyGoals[goal.id].target ? dailyGoalReward : 0;
}

function achievementCounts(s) {
  return {
    sales: s.total,
    fiveStars: s.records.fiveStars,
    dishSales: s.records.dishSales.slice(),
    timed: s.records.timed,
    goals: s.history.filter(day => day.goalReward > 0).length + Number(goalReward(s.goal) > 0),
    days: s.history.length,
    unlockedMenus: (s.unlockedMenus || starterMenus).length,
    setsServed: s.records.setsServed || 0,
    regulars: countRegulars(s, 1),
    shopGrade: s.shopGrade || 0,
    vipServed: s.records.vipServed || 0,
    nightMarketPlays: s.records.nightMarketPlays || 0
  };
}

function achievementProgress(counts, achievement) {
  return achievement.menu === undefined ? (counts[achievement.metric] || 0) : counts.dishSales[achievement.menu];
}

function earnedTitles(s) {
  const counts = achievementCounts(s);
  return achievements.filter(a => achievementProgress(counts, a) >= a.target);
}

function decorPrice(s, choice) {
  if (!shopName(choice.name ?? s.decor.name)) return null;
  if (choice.title !== "" && !earnedTitles(s).some(a => a.id === choice.title)) return null;
  let cost = 0;
  for (const [group, options] of Object.entries(shopStyles)) {
    const item = options.find(o => o.id === choice[group]);
    if (!item) return null;
    if (!s.decor.owned.includes(item.id)) cost += item.cost;
  }
  return cost;
}

function applyDecor(s, choice) {
  const cost = decorPrice(s, choice);
  if (cost === null || cost > s.balance) return false;
  const { awning, sign, title } = choice;
  const validProps = new Set(unlockedProps(s).map(p => p.id));
  const props = Array.isArray(choice.props) ? choice.props.filter(id => validProps.has(id)) : (s.decor.props || []);
  s.balance -= cost;
  s.decor = {
    name: shopName(choice.name ?? s.decor.name), awning, sign, title,
    owned: [...new Set([...s.decor.owned, awning, sign])],
    props: [...new Set(props)],
    knownProps: s.decor.knownProps ? s.decor.knownProps.slice() : []
  };
  return true;
}

function restoreDecor(s) {
  const decor = defaultDecor(), saved = s.decor;
  if (!saved) return decor;
  decor.name = shopName(saved.name) || defaultName;
  for (const [group, options] of Object.entries(shopStyles)) {
    for (const item of options) {
      if (item.cost && Array.isArray(saved.owned) && saved.owned.includes(item.id)) decor.owned.push(item.id);
      if (saved[group] === item.id && decor.owned.includes(item.id)) decor[group] = item.id;
    }
  }
  if (saved.title && earnedTitles(s).some(a => a.id === saved.title)) decor.title = saved.title;
  const validProps = new Set(unlockedProps(s).map(p => p.id));
  if (Array.isArray(saved.props)) decor.props = [...new Set(saved.props.filter(id => validProps.has(id)))];
  if (Array.isArray(saved.knownProps)) decor.knownProps = [...new Set(saved.knownProps.filter(id => validProps.has(id)))];
  return decor;
}

function recordCelebration(s, before, goalId = null, extra = null) {
  const after = achievementCounts(s);
  const unlocked = achievements.filter(a =>
    achievementProgress(before, a) < a.target && achievementProgress(after, a) >= a.target).map(a => a.id);
  const hasExtra = extra && (extra.rankUp || extra.grade || (extra.props && extra.props.length));
  if (!goalId && !unlocked.length && !hasExtra) return;
  const pending = s.celebration;
  s.celebration = {
    goalId: goalId ?? pending?.goalId ?? null,
    unlocked: [...new Set([...(pending?.unlocked ?? []), ...unlocked])],
    rankUps: [...(pending?.rankUps ?? []), ...(extra?.rankUp ? [extra.rankUp] : [])],
    props: [...new Set([...(pending?.props ?? []), ...((extra?.props || []).map(p => p.id))])],
    grade: extra?.grade ? { level: extra.grade.level, name: extra.grade.name, reward: extra.gradeReward || 0 } : (pending?.grade ?? null)
  };
}

function serve(s, ticket, slot = null) {
  const head = s.queue[0];
  if (!head || head.id !== ticket || head.expires <= s.elapsed) return null;

  let burnt = false;
  let timingBonus = 0;
  let toppingTip = 0;
  let missedTopping = false;
  let setBonus = 0;
  let basePrice = 0;

  if (head.set) {
    const chosenSt = Number.isInteger(slot) ? s.stations[slot] : null;
    const ready = setOrderReadiness(s, head);
    if (chosenSt?.ticket === ticket && chosenSt.burnt) {
      burnt = true;
    } else if (!ready.bothReady) {
      if ((ready.mainSt?.burnt || ready.sideSt?.burnt) && slot == null) burnt = true;
      else return null;
    } else {
      timingBonus =
        (head.set.mainPlated ? head.set.mainTiming : (ready.mainSt?.timingResult === "hit" ? dishTimingTip(s, head.menu) : 0)) +
        (head.set.sidePlated ? head.set.sideTiming : (ready.sideSt?.timingResult === "hit" ? dishTimingTip(s, head.set.sideMenu) : 0));
      basePrice = salePrice(s, head.menu) + salePrice(s, head.set.sideMenu);
      setBonus = head.set.bonus;
    }
  } else {
    const idx = findStationSlot(s, ticket, slot);
    const k = s.stations[idx];
    if (!k || (!k.burnt && k.step !== menus[head.menu].steps.length)) return null;
    burnt = k.burnt;
    if (!burnt) {
      timingBonus = k.timingResult === "hit" ? dishTimingTip(s, head.menu) : 0;
      basePrice = salePrice(s, head.menu) * (head.bulk ? 2 : 1);
      if (head.topping) {
        if (k.topped) toppingTip = head.topping.bonus;
        else missedTopping = true;
      }
    }
  }

  const nm = isNightMarket(s);
  const before = nm ? null : achievementCounts(s);
  const goalWasDone = nm ? true : goalReward(s.goal) > 0;
  const profile = guestProfiles[head.guest];
  const favorite = profile.favorite === head.menu || (head.set && profile.favorite === head.set.sideMenu);
  const featured = !nm && (s.featuredMenu === head.menu || (head.set && s.featuredMenu === head.set.sideMenu));
  const prevAffinity = s.records.guestAffinity[head.guest] || 0;
  const rankBefore = guestRank(prevAffinity);
  const fastThreshold = head.set ? fastService + 8000 : fastService;
  const fast = !burnt && s.elapsed - head.entered <= fastThreshold;
  const baseStars = burnt ? 1 : fast ? 5 : pick([3, 4, 5]);

  let starTenths = baseStars * 10;
  if (!burnt) {
    starTenths += s.hospitality * hospitalityBonus + rankBefore.starBonus;
    if (!nm && s.activeBuff === "friendly-smile") starTenths += 2;
    if (toppingTip > 0) starTenths += 3;
    if (missedTopping) starTenths = Math.max(20, starTenths - 5);
    starTenths = Math.min(50, starTenths);
  }
  const stars = burnt ? 1 : starTenths / 10;

  let comboTip = 0, regularTip = 0, weatherTip = 0, rushTip = 0, rushClearBonus = 0, vipBonus = 0, viralTip = 0, propTip = 0;
  let feverTriggered = false, rankUp = null, viralTriggered = false, rushClearedNow = false, newProps = [];
  if (burnt) {
    resetCombo(s);
  } else {
    if (stars === 5 || timingBonus > 0) {
      s.combo++;
      if (s.combo > s.dayBestCombo) s.dayBestCombo = s.combo;
      if (!nm && s.combo > s.records.bestCombo) s.records.bestCombo = s.combo;
      if (nm) s.nmMult = Math.min(2.5, Math.round((1 + Math.floor(s.combo / 3) * 0.1) * 10) / 10);
      const extraComboStep = !nm && s.activeBuff === "regular-coupon" ? 200 : 0;
      if (s.combo >= 3) comboTip = Math.min(comboTipCap, (s.combo - 2) * comboTipStep) + extraComboStep;
      if (s.combo >= feverComboThreshold && s.combo % feverComboThreshold === 0) {
        const limit = shiftDurationFor(s);
        const dur = nm ? 15_000 : feverDuration + shopGradeInfo(s).feverBonusMs;
        const baseStart = nm && s.feverUntil ? Math.max(s.elapsed, s.feverUntil) : s.elapsed;
        s.feverUntil = Math.min(limit, baseStart + dur);
        feverTriggered = true;
      }
    } else {
      resetCombo(s);
    }
    if (rankBefore.tip > 0 && (!rankBefore.favoriteOnlyTip || favorite)) regularTip = rankBefore.tip;
    if (!nm && stars === 5 && weathers[s.weather]?.fiveStarTip) weatherTip = weathers[s.weather].fiveStarTip;
    if (!nm) propTip = activePropTip(s);
    if (!nm && isRush(s)) {
      rushTip = rushServeTip;
      s.rushServed = (s.rushServed || 0) + 1;
      if (s.rushServed >= (s.rushTarget || rushTargetDefault) && !s.rushCleared) {
        s.rushCleared = true;
        rushClearBonus = rushClearReward;
        rushClearedNow = true;
        s.records.rushCleared = (s.records.rushCleared || 0) + 1;
      }
    }
    if (!nm && isViral(s)) viralTip = viralServeTip;
    if (!nm && head.vip && stars >= 4.5) {
      vipBonus = vipSuccessBonus;
      s.viralUntil = Math.min(shiftDuration, s.elapsed + viralDuration);
      viralTriggered = true;
      s.records.vipServed = (s.records.vipServed || 0) + 1;
    }
    if (!nm && stars >= 4) {
      const smileBonus = s.activeBuff === "friendly-smile" ? 1 : 0;
      const gain = (favorite ? 2 : 1) + smileBonus;
      s.records.guestAffinity[head.guest] = prevAffinity + gain;
      const rankAfter = guestRank(s.records.guestAffinity[head.guest]);
      if (rankAfter.level > rankBefore.level) {
        rankUp = { ...rankAfter, guest: head.guest, story: profile.stories?.[rankAfter.level - 1] || profile.quote };
      }
      newProps = syncUnlockedProps(s);
    }
  }

  const tip = timingBonus + comboTip + regularTip + weatherTip + toppingTip + setBonus + rushTip + rushClearBonus + vipBonus + viralTip + propTip;
  const price = burnt ? 0 : basePrice;
  const rawAmount = burnt ? 0 : price + tip;
  const amount = nm ? Math.round(rawAmount * (s.nmMult || 1)) : rawAmount;

  if (!nm) s.balance += amount;
  s.sales += amount;
  if (burnt) s.burntServed++;
  else {
    s.served++;
    if (!nm) {
      s.total++;
      s.records.dishSales[head.menu]++;
      if (head.set) {
        s.records.dishSales[head.set.sideMenu]++;
        s.records.setsServed = (s.records.setsServed || 0) + 1;
      }
      if (toppingTip > 0) s.records.toppingsServed = (s.records.toppingsServed || 0) + 1;
      if (stars === 5) s.records.fiveStars++;
      if (timingBonus) s.records.timed++;
    }
  }
  recordReview(s, stars);
  if (s.tutorialStep != null && !nm) s.tutorialStep = null;

  const result = {
    amount, price, stars, fast, burnt, guest: head.guest, menu: head.menu,
    set: head.set ? { id: head.set.id, name: head.set.name, sideMenu: head.set.sideMenu, bonus: setBonus } : null,
    bulk: !!head.bulk, vip: !!head.vip,
    tip, timingTip: timingBonus, comboTip, regularTip, weatherTip, toppingTip, missedTopping,
    setBonus, rushTip, rushClearBonus, rushClearedNow, vipBonus, viralTip, viralTriggered, propTip,
    combo: s.combo, feverTriggered, favorite, featured, rankUp, newProps,
    nmMult: nm ? s.nmMult : 1
  };
  if (!nm && head.special && !burnt) {
    s.pendingTip = {
      ticket: head.id, guest: head.guest, menu: head.menu,
      amount: salePrice(s, head.menu) * specialTipMultiplier
    };
  }
  if (!nm && s.goal && !burnt) {
    const goal = dailyGoals[s.goal.id];
    if (goal && s.goal.progress < goal.target && goal.counts(result, clockMinutes(s), s)) s.goal.progress++;
  }
  removeOrder(s, head);
  if (!nm) {
    recordCelebration(s, before, !goalWasDone && goalReward(s.goal) > 0 ? s.goal.id : null,
      rankUp || newProps.length ? { rankUp, props: newProps } : null);
  }
  return result;
}

function resolveSpecialTip(s, ticket, rewarded) {
  const pending = s.pendingTip;
  if (!pending || pending.ticket !== ticket) return 0;
  s.pendingTip = null;
  if (!rewarded) return 0;
  s.balance += pending.amount;
  s.sales += pending.amount;
  return pending.amount;
}

function settleDay(s, chosenFeaturedMenu = null) {
  if (!s.closed || isNightMarket(s)) return;
  if (Number.isInteger(chosenFeaturedMenu) && isMenuUnlocked(s, chosenFeaturedMenu)) {
    s.nextFeaturedMenu = chosenFeaturedMenu;
  }
  const before = achievementCounts(s);
  const reward = goalReward(s.goal);
  s.history.push({
    day: s.day, sales: s.sales, served: s.served, missed: s.missed, arrived: s.arrived,
    reviewCount: s.reviewCount, reviewStars: s.reviewStars, burntServed: s.burntServed, unservedAtClose: s.unservedAtClose,
    goal: s.goal, goalReward: reward, weather: s.weather, featuredMenu: s.featuredMenu, bestCombo: s.dayBestCombo,
    buff: s.activeBuff || null
  });
  s.balance += reward;
  s.day++;
  startDay(s);
  recordCelebration(s, before);
}

const shiftSnapshotKeys = [
  "elapsed", "arrived", "served", "missed", "sales", "queue", "returning", "stations",
  "nextArrival", "closed", "crowd", "deck", "goal", "reviewCount", "reviewStars",
  "burntServed", "unservedAtClose", "combo", "dayBestCombo", "feverUntil", "staffAutoAt",
  "weather", "featuredMenu", "pendingTip", "lastSpecialArrival", "eventAt", "eventKind",
  "eventTriggered", "rushUntil", "rushServed", "rushTarget", "rushCleared", "viralUntil",
  "pendingVip", "pendingBulk", "activeBuff", "prepChoices", "prepResolved"
];

function startNightMarket(s) {
  if (isNightMarket(s) || !isNightMarketUnlocked(s)) return false;
  const snap = {};
  for (const k of shiftSnapshotKeys) snap[k] = JSON.parse(JSON.stringify(s[k] ?? null));
  s.savedMainShift = snap;
  Object.assign(s, emptyReviewStats(), {
    mode: "night-market",
    served: 0, missed: 0, sales: 0, elapsed: 0, arrived: 0,
    queue: [], returning: null, pendingTip: null, lastSpecialArrival: 999,
    combo: 0, dayBestCombo: 0, feverUntil: null, staffAutoAt: null,
    weather: "clear", crowd: "busy",
    stations: s.stoveLevels.map(() => null),
    closed: false, deck: menuDeck(undefined, s.unlockedMenus),
    eventAt: null, eventKind: null, eventTriggered: true,
    rushUntil: null, rushServed: 0, rushCleared: false, viralUntil: null,
    pendingVip: false, pendingBulk: false, nmMult: 1
  });
  scheduleArrival(s);
  return true;
}

function finishNightMarket(s, aborted = false) {
  if (!isNightMarket(s) || !s.savedMainShift) return null;
  const sales = s.sales || 0;
  const served = s.served || 0;
  const bestCombo = s.dayBestCombo || 0;
  const rank = sales >= 85000 || served >= 18 ? "S" : sales >= 55000 || served >= 13 ? "A" : sales >= 30000 || served >= 8 ? "B" : "C";
  const newRecord = !aborted && sales > 0 && sales > (s.records.nightMarketBestSales || 0);
  const payout = aborted ? 0 : Math.round(sales * 0.25) + (newRecord ? 5000 : 0);

  const before = achievementCounts(s);
  if (!aborted) {
    s.records.nightMarketPlays = (s.records.nightMarketPlays || 0) + 1;
    if (sales > (s.records.nightMarketBestSales || 0)) s.records.nightMarketBestSales = sales;
    if (served > (s.records.nightMarketBestServed || 0)) s.records.nightMarketBestServed = served;
    if (bestCombo > (s.records.nightMarketBestCombo || 0)) s.records.nightMarketBestCombo = bestCombo;
  }

  const snap = s.savedMainShift;
  for (const k of shiftSnapshotKeys) s[k] = snap[k];
  s.savedMainShift = null;
  s.mode = "main";
  s.nmMult = 1;
  s.balance += payout;
  syncStaffAuto(s);
  if (!aborted) recordCelebration(s, before);
  return { sales, served, bestCombo, rank, payout, newRecord, aborted };
}

function legacyStoves(speed) {
  const level = Number.isInteger(speed) ? Math.max(0, Math.min(2, speed)) : 0;
  return level ? [level, level] : [0];
}
function ensureRecords(records) {
  const base = emptyAchievementRecords();
  if (!records || typeof records !== "object") return base;
  base.fiveStars = Number.isFinite(records.fiveStars) ? records.fiveStars : 0;
  base.timed = Number.isFinite(records.timed) ? records.timed : 0;
  if (Array.isArray(records.dishSales) && records.dishSales.length === menus.length) {
    base.dishSales = records.dishSales.map(n => Number.isFinite(n) ? n : 0);
  }
  base.bestCombo = Number.isFinite(records.bestCombo) ? records.bestCombo : 0;
  if (Array.isArray(records.guestVisits) && records.guestVisits.length === guests.length) {
    base.guestVisits = records.guestVisits.map(n => Number.isFinite(n) ? n : 0);
  }
  if (Array.isArray(records.guestAffinity) && records.guestAffinity.length === guests.length) {
    base.guestAffinity = records.guestAffinity.map(n => Number.isFinite(n) ? n : 0);
  }
  for (const key of ["setsServed", "toppingsServed", "vipServed", "rushCleared", "nightMarketPlays", "nightMarketBestSales", "nightMarketBestServed", "nightMarketBestCombo"]) {
    base[key] = Number.isFinite(records[key]) ? records[key] : 0;
  }
  return base;
}

function restore(raw) {
  if (!raw || !Number.isInteger(raw.day) || raw.day < 1 || !Array.isArray(raw.history)) return fresh();
  // Finish steps already in progress using the timing of the original migration.
  const legacyStaffMultiplier = 1.5;
  if ([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].includes(raw.version)) {
    if (raw.version < 12) {
      raw.stoveLevels = legacyStoves(raw.speed);
      raw.interior = 0;
      delete raw.speed;
    }
    if (!Array.isArray(raw.stoveLevels) || !raw.stoveLevels.length || raw.stoveLevels.length > stoveLimit ||
        !raw.stoveLevels.every(level => Number.isInteger(level) && level >= 0 && level < equipment.length)) return fresh();
    if (!Number.isInteger(raw.interior) || !interiors[raw.interior]) raw.interior = 0;
    if (!Array.isArray(raw.queue) || raw.queue.length > (raw.version === 2 ? 6 : capacity) || !Array.isArray(raw.deck) ||
        !raw.deck.length || !raw.deck.every(i => menus[i]) ||
        !raw.queue.every(q => q && menus[q.menu] && guests[q.guest] && tempers[q.temper] &&
          Number.isFinite(q.expires) && q.expires >= raw.elapsed)) return fresh();
    if (raw.version === 2) {
      raw.stations = raw.stoveLevels.map(() => null);
      raw.stations[0] = raw.kitchen ?? null;
      delete raw.kitchen;
      delete raw.selected;
      raw.returning = raw.queue.length > capacity ? { order: raw.queue.pop(), pausedAt: raw.elapsed } : null;
      if (raw.queue.length === capacity) raw.nextArrival = null;
      raw.version = 3;
    }
    if (!Array.isArray(raw.stations) || raw.stations.length !== raw.stoveLevels.length) return fresh();
    if (raw.version === 3) {
      const elapsed = raw.closed ? shiftDuration : Math.min(raw.elapsed, shiftDuration * 2 / 3);
      const offset = elapsed - raw.elapsed;
      for (const q of raw.queue) { q.entered += offset; q.expires += offset; }
      if (raw.returning) {
        raw.returning.pausedAt += offset;
        raw.returning.order.entered += offset;
        raw.returning.order.expires += offset;
      }
      for (const k of raw.stations.filter(Boolean)) {
        if (k.finish !== null) k.finish += offset;
        k.burnAt = elapsed + burnDelay;
        k.burnt = false;
      }
      Object.assign(raw, emptyReviewStats(), { version: 4, crowd: "usual", elapsed });
      raw.promotion = 0;
      scheduleArrival(raw);
    }
    if (raw.version === 4) {
      raw.staff = raw.branches > 1 ? 1 : 0;
      for (const station of raw.stations) {
        if (raw.staff && station?.finish != null) {
          station.finish = raw.elapsed + (station.finish - raw.elapsed) / legacyStaffMultiplier;
        }
      }
      delete raw.branches;
      raw.version = 5;
    }
    if (raw.version === 5) {
      raw.goal = raw.closed ? null : { id: "fast", progress: 0 };
      raw.version = 6;
    }
    if (raw.version === 6) {
      raw.promotion = 0;
      raw.hospitality = 0;
      for (const station of raw.stations) {
        if (!station) continue;
        if (station.step === 1 && station.finish != null) {
          station.timingStarted = station.flipStarted ?? station.finish - stepDuration(raw);
        }
        if (station.flip) station.timingResult = station.flip === "crispy" ? "hit" : "missed";
        delete station.flipStarted;
        delete station.flip;
      }
      raw.version = 7;
    }
    if (raw.version === 7 || raw.version === 8) {
      for (const order of raw.queue) {
        order.expires = Math.max(raw.elapsed, waitDeadline(order.temper, order.entered));
      }
      if (raw.returning) {
        const { order, pausedAt } = raw.returning;
        order.expires = waitDeadline(order.temper, order.entered);
        if (order.expires <= pausedAt) {
          raw.returning = null;
          raw.missed++;
          recordReview(raw, 1);
        }
      }
      for (const station of raw.stations) {
        if (station?.step === 1 && !station.burnt && station.timingResult === "hit") completeStep(station);
      }
      raw.version = 9;
      advance(raw, 0);
    }
    if (raw.version === 9) {
      raw.records = emptyAchievementRecords();
      raw.celebration = null;
      raw.version = 10;
    }
    raw.records = ensureRecords(raw.records);
    if (raw.version < 13) {
      raw.pendingTip = null;
      raw.lastSpecialArrival = -2;
    }
    if (raw.version < 14) {
      raw.combo = 0;
      raw.dayBestCombo = 0;
      raw.feverUntil = null;
      raw.staffAutoAt = null;
      raw.weather = "clear";
      raw.nextWeather = pickWeather("clear");
      raw.featuredMenu = 0;
      raw.nextFeaturedMenu = null;
    }
    const wasLegacy = raw.version < 15;
    if (wasLegacy) {
      raw.unlockedMenus = allMenuIds.slice();
      raw.shopGrade = 0;
      raw.haptics = true;
      raw.tutorialStep = null;
      raw.mode = "main";
      raw.savedMainShift = null;
      raw.prepChoices = [];
      raw.prepResolved = true;
      raw.activeBuff = null;
      raw.eventAt = null;
      raw.eventKind = null;
      raw.eventTriggered = true;
      raw.rushUntil = null;
      raw.rushServed = 0;
      raw.rushTarget = rushTargetDefault;
      raw.rushCleared = false;
      raw.viralUntil = null;
      raw.pendingVip = false;
      raw.pendingBulk = false;
      raw.nmMult = 1;
    }
    if (!Array.isArray(raw.unlockedMenus) || !raw.unlockedMenus.length) raw.unlockedMenus = starterMenus.slice();
    raw.unlockedMenus = [...new Set(raw.unlockedMenus.filter(i => Number.isInteger(i) && menus[i]))].sort((a, b) => a - b);
    for (const m of starterMenus) if (!raw.unlockedMenus.includes(m)) raw.unlockedMenus.push(m);
    raw.unlockedMenus.sort((a, b) => a - b);

    if (!Number.isInteger(raw.shopGrade) || !shopGrades[raw.shopGrade]) raw.shopGrade = 0;
    raw.music ??= true;
    raw.haptics ??= true;
    if (raw.tutorialStep !== null && (!Number.isInteger(raw.tutorialStep) || raw.tutorialStep < 0 || raw.tutorialStep > 3)) {
      raw.tutorialStep = null;
    }
    if (raw.mode !== "night-market" || !raw.savedMainShift) {
      raw.mode = "main";
      raw.savedMainShift = null;
    }
    if (!Array.isArray(raw.prepChoices)) raw.prepChoices = [];
    raw.prepChoices = raw.prepChoices.filter(id => !!prepCardMap[id]);
    raw.prepResolved ??= true;
    if (raw.activeBuff && !prepCardMap[raw.activeBuff]) raw.activeBuff = null;
    if (!Number.isInteger(raw.staff) || raw.staff < 0 || raw.staff > 3) raw.staff = 0;
    if (!weathers[raw.weather]) raw.weather = "clear";
    if (!weathers[raw.nextWeather]) raw.nextWeather = pickWeather(raw.weather, raw.unlockedMenus);
    if (!Number.isInteger(raw.featuredMenu) || !menus[raw.featuredMenu]) raw.featuredMenu = raw.unlockedMenus[0] ?? 0;
    if (raw.nextFeaturedMenu != null && (!Number.isInteger(raw.nextFeaturedMenu) || !menus[raw.nextFeaturedMenu])) raw.nextFeaturedMenu = null;
    if (raw.goal && !dailyGoals[raw.goal.id]) raw.goal = { id: "fast", progress: 0 };
    if (!Number.isFinite(raw.combo) || raw.combo < 0) raw.combo = 0;
    if (!Number.isFinite(raw.dayBestCombo) || raw.dayBestCombo < 0) raw.dayBestCombo = 0;
    if (raw.feverUntil != null && (!Number.isFinite(raw.feverUntil) || raw.feverUntil <= raw.elapsed)) raw.feverUntil = null;
    if (raw.rushUntil != null && (!Number.isFinite(raw.rushUntil) || raw.rushUntil <= raw.elapsed)) raw.rushUntil = null;
    if (raw.viralUntil != null && (!Number.isFinite(raw.viralUntil) || raw.viralUntil <= raw.elapsed)) raw.viralUntil = null;
    if (raw.staffAutoAt != null && !Number.isFinite(raw.staffAutoAt)) raw.staffAutoAt = null;
    if (raw.eventAt != null && !Number.isFinite(raw.eventAt)) raw.eventAt = null;
    raw.rushServed = Number.isFinite(raw.rushServed) ? raw.rushServed : 0;
    raw.rushTarget = Number.isFinite(raw.rushTarget) ? raw.rushTarget : rushTargetDefault;
    raw.rushCleared = !!raw.rushCleared;
    raw.pendingVip = !!raw.pendingVip;
    raw.pendingBulk = !!raw.pendingBulk;
    raw.nmMult = Number.isFinite(raw.nmMult) && raw.nmMult >= 1 ? raw.nmMult : 1;

    for (const station of raw.stations) {
      if (!station) continue;
      station.part ||= "main";
      if (!Number.isInteger(station.menu) || !menus[station.menu]) {
        const order = raw.queue.find(q => q.id === station.ticket);
        station.menu = order ? (station.part === "side" && order.set ? order.set.sideMenu : order.menu) : 0;
      }
      station.topped = !!station.topped;
    }

    raw.decor = restoreDecor(raw);
    if (wasLegacy) syncUnlockedProps(raw);
    raw.version = 15;
    syncStaffAuto(raw);
    return raw;
  }
  // Keep the original shop economy and honor an order already cooking or ready.
  const legacySequence = [0, 1, 2, 0, 2, 1, 1, 0, 2, 1, 0];
  const s = fresh();
  s.unlockedMenus = allMenuIds.slice();
  s.tutorialStep = null;
  for (const key of ["day", "balance", "total", "quality", "sales", "served", "sound"])
    if (raw[key] !== undefined) s[key] = raw[key];
  s.staff = raw.branches > 1 ? 1 : 0;
  s.goal = raw.phase === "closed" ? null : { id: "fast", progress: 0 };
  s.history = raw.history.map(entry => ({ ...entry, served: 8, missed: 0 }));
  s.queue = [];
  s.stoveLevels = legacyStoves(raw.speed);
  s.stations = s.stoveLevels.map(() => null);
  s.lastTicket = s.total;
  s.arrived = s.served;
  if (raw.phase === "closed") {
    s.closed = true;
    s.elapsed = shiftDuration;
    s.nextArrival = null;
  } else {
    const menu = legacySequence[s.total % legacySequence.length];
    s.deck = menuDeck(menu, s.unlockedMenus);
    [s.deck[0], s.deck[s.arrived % s.deck.length]] = [s.deck[s.arrived % s.deck.length], s.deck[0]];
    admit(s);
    if (raw.phase === "ready" || raw.phase === "cooking") {
      const remaining = Math.max(0, (raw.end || 0) - Date.now());
      const done = raw.phase === "ready" || !remaining;
      s.stations[0] = { ...startCooking(s, s.queue[0].id), step: done ? 3 : 2,
        finish: done ? null : remaining / (s.staff ? legacyStaffMultiplier : 1) };
    }
  }
  return s;
}
