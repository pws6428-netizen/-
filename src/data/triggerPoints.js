/** @typedef {{ id: number; title: string; muscle: string; symptom: string; img: string; massage: string; stretching: string }} TriggerGuide */

/** @type {TriggerGuide[]} */
export const triggerGuides = [
  {
    id: 1,
    title: '정수리 통증',
    muscle: '두판상근',
    symptom: '머리 꼭대기가 묵직하거나 찌릿하게 아픈 정수리 통증',
    img: '/images/guide1.jpg',
    massage:
      '목 뒤쪽 가장 윗부분(후두골 바로 아래)의 굵은 근육을 엄지손가락으로 깊게 압박하며 10초 유지하세요.',
    stretching:
      '턱을 몸쪽으로 당긴 상태(Tuck)에서 고개를 앞으로 천천히 숙여 뒷목을 늘려주세요.',
  },
  {
    id: 2,
    title: '눈 피로 / 안구 통증',
    muscle: '경판상근',
    symptom: '안구 깊숙한 곳의 쑤시는 통증과 시야가 흐려지는 느낌',
    img: '/images/guide2.jpg',
    massage:
      '목 뒤쪽 중간 부위의 튀어나온 근육 옆면을 깊게 눌러주세요. 눈 주변으로 자극이 오면 정확합니다.',
    stretching:
      '고개를 아픈 쪽 반대 방향으로 돌린 뒤 대각선 앞쪽으로 부드럽게 숙여줍니다.',
  },
  {
    id: 3,
    title: '뒷골 통증 / 편두통',
    muscle: '후두하근',
    symptom: '뒤통수 뼈 바로 아래가 아프고 머리 전체로 퍼지는 심한 두통',
    img: '/images/guide3.jpg',
    massage:
      '뒤통수 뼈가 끝나는 움푹 파인 지점에 마사지볼을 대고 천천히 고개를 좌우로 돌려주세요.',
    stretching:
      '턱을 목 쪽으로 강하게 당기며(C-Spine 정렬) 뒤통수를 위로 뽑는 느낌으로 10초 유지합니다.',
  },
  {
    id: 4,
    title: '안면 통증 / 턱 저림',
    muscle: '흉쇄유돌근 (SCM)',
    symptom: '뺨, 이마, 턱관절 주변의 원인 모를 통증과 뻐근함',
    img: '/images/guide4.jpg',
    massage:
      '목 옆의 굵은 근육을 엄지와 검지로 가볍게 꼬집듯 잡고 위에서 아래로 부드럽게 당겨주세요.',
    stretching:
      '고개를 반대쪽으로 돌린 상태에서 턱을 위로 들어 올려 목 앞쪽을 길게 늘려줍니다.',
  },
  {
    id: 5,
    title: '날개뼈 사이 통증',
    muscle: '능형근',
    symptom: '등 중앙, 날개뼈 사이가 집중적으로 뻐근하고 결리는 통증',
    img: '/images/guide5.jpg',
    massage:
      '날개뼈와 척추 사이 빈 공간에 폼롤러나 테니스공을 두고 등을 좌우로 문질러 줍니다.',
    stretching:
      '양팔을 앞으로 뻗어 깍지를 끼고, 등을 둥글게 말면서 날개뼈를 양옆으로 멀리 보냅니다.',
  },
  {
    id: 6,
    title: '목 뻣뻣함 / 낙침',
    muscle: '견갑거근',
    symptom: '목이 뻣뻣해서 옆으로 안 돌아가거나 날개뼈 위가 아픈 증상',
    img: '/images/guide6.jpg',
    massage:
      '날개뼈 안쪽 위 모서리(가장 툭 튀어나온 뼈 위)를 손가락으로 꾹 누르며 고개를 반대로 돌리세요.',
    stretching:
      '의자 아래를 한 손으로 잡고, 고개를 반대쪽 45도 앞 방향으로 숙여 목 옆뒤를 늘립니다.',
  },
  {
    id: 7,
    title: '어깨 뭉침 / 관자놀이 두통',
    muscle: '상부 승모근',
    symptom: '어깨가 무겁고 귀 뒤쪽부터 관자놀이까지 이어지는 물음표 모양 통증',
    img: '/images/guide7.jpg',
    massage:
      '어깨 위 두툼한 살을 반대쪽 손으로 꽉 쥐고, 어깨를 으쓱 올렸다가 툭 떨어뜨리기를 10회 반복합니다.',
    stretching:
      '한 손을 등 뒤로 하고, 반대쪽 손으로 머리를 옆으로 지그시 당겨 목 옆선을 스트레칭합니다.',
  },
  {
    id: 8,
    title: '어깨 바깥쪽 찌릿함',
    muscle: '극상근',
    symptom: '팔을 옆으로 들어 올릴 때 어깨 바깥쪽 깊은 곳이 찌릿한 통증',
    img: '/images/guide8.jpg',
    massage:
      '날개뼈 위쪽 뼈마디(견갑극) 바로 위의 움푹 패인 곳에 손가락을 깊게 넣어 압박합니다.',
    stretching:
      '아픈 쪽 팔을 등 뒤로 보내고, 반대쪽 손으로 손목을 잡아 반대편으로 더 당겨줍니다.',
  },
  {
    id: 9,
    title: '어깨 앞쪽 통증',
    muscle: '극하근',
    symptom: '어깨 앞쪽 깊숙한 통증과 손가락까지 전해지는 저림 증상',
    img: '/images/guide9.jpg',
    massage:
      '날개뼈 등쪽 넓은 면적의 정중앙 부위를 마사지볼을 이용해 벽에 기대어 강하게 문지릅니다.',
    stretching:
      '벽 모서리에 팔꿈치를 대고 몸을 앞으로 기울여 날개뼈 뒤쪽이 아니라 어깨 안쪽을 늘려줍니다.',
  },
  {
    id: 10,
    title: '어깨 뒤쪽 / 손목 시큰함',
    muscle: '견갑하근',
    symptom: '등 긁는 자세가 안 되고 어깨 뒤와 손목이 시큰거리는 통증',
    img: '/images/guide10.jpg',
    massage:
      '겨드랑이 안쪽 깊숙이 손가락을 넣어 날개뼈 앞면을 만지는 느낌으로 지그시 압박합니다.',
    stretching:
      '의자에 앉아 양팔을 머리 위로 올리고 팔꿈치를 뒤로 젖히며 가슴을 활짝 펴주세요.',
  },
];
