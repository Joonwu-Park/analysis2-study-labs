// Stable course and lesson IDs.
window.STUDY_LAB = {
  "id": "hw4-2-subspace",
  "pageTitle": "HW4.2 Study Lab — 부분공간 판정",
  "subjectLabel": "MAS242 · HW4.2",
  "sidebarTitle": "HW4.2 부분공간 판정",
  "sidebarDescription": "HW4 선행지식 · 2개 단원",
  "heroTitle": "HW4.2 Study Lab",
  "heroSubtitle": "부분공간 판정",
  "description": "HW4 Problem 1에서 왜 닫힘만 확인하면 되는지, 영벡터가 왜 자동으로 포함되는지 두 예제로 확인한다.",
  "roadmap": [
    "닫힘과 영벡터",
    "선형결합과 생성",
    "HW4 Problem 1로 복귀"
  ],
  "insight": "종료 조건: 비어 있지 않은 집합의 닫힘만 확인해도 되는 이유를 설명할 수 있으면 끝.",
  "relatedSite": {
    "label": "상위 Lab · HW4로 돌아가기",
    "url": "../#lesson-span-vector-space"
  },
  "lessons": [
    {
      "id": "closure-check",
      "title": "닫힘 · 영벡터는 언제 자동인가?",
      "stage": "선행지식 · 짧은 연습",
      "goal": "벡터공간의 공리를 처음부터 다시 확인할 필요가 없는 이유를 안다.",
      "exercise": "다음 세 부분집합을 비교하라.\n\\[\nU=\\{(t,2t):t\\in\\mathbb R\\},\\quad V=\\{(t,2t+1):t\\in\\mathbb R\\},\\quad W=\\varnothing.\n\\]\n1. 각각 영벡터를 포함하는가?\n2. \\(U\\)의 두 원소를 더하거나 스칼라배하면 어디에 속하는가?\n3. \\(V\\)에서 스칼라 \\(0\\)을 곱하면? \\(W\\)는 닫힘 조건을 위반하는 원소가 있는가?",
      "solution": "1. \\(U\\)만 \\((0,0)\\)을 포함한다.\n2. \\((s,2s)+(t,2t)=(s+t,2(s+t))\\in U\\), \\(c(t,2t)=(ct,2ct)\\in U\\).\n3. \\(0(0,1)=(0,0)\\notin V\\). \\(W\\)에는 검사할 원소가 없어 닫힘 조건 자체는 참이지만 벡터공간은 아니다.",
      "theory": "**부분공간 판정:** \\(U\\subseteq X\\)가 공집합이 아니고 모든 \\(u,v\\in U\\), 스칼라 \\(a,b\\)에 대해 \\(au+bv\\in U\\)이면 \\(U\\le X\\).",
      "proof": "\\(u\\in U\\) 하나를 고르면 \\(0u=0\\in U\\), \\((-1)u=-u\\in U\\). 기존 공간에서 성립하는 결합법칙·분배법칙 등은 그대로 성립한다. 닫힘과 nonempty만 확인하면 된다.",
      "key": "**공집합이 아님을 확인했다면 영벡터를 따로 확인하지 않아도 된다.**"
    },
    {
      "id": "span-generation",
      "title": "벡터를 넣으면 어디까지 강제로 들어갈까?",
      "stage": "선행지식 · 짧은 연습",
      "goal": "선형결합을 허용하면 만들어지는 집합을 손으로 추적한다.",
      "exercise": "\\(W\\le\\mathbb R^2\\)이고 \\(s=(1,1),\\ t=(1,-1)\\)가 \\(W\\)에 속한다.\n1. \\(s+t\\), \\(s-t\\), \\((s+t)/2\\), \\((s-t)/2\\)는 무엇인가? 모두 \\(W\\)에 들어가는가?\n2. \\((3,5)\\)를 \\(s,t\\)의 선형결합으로 써라.\n3. 두 벡터를 포함하는 가장 작은 부분공간은 무엇인가?",
      "solution": "1. \\((2,0),(0,2),(1,0),(0,1)\\). 닫힘 때문에 모두 포함된다.\n2. \\(4s-t=(3,5)\\).\n3. 임의의 \\((a,b)=ae_1+be_2\\)도 들어가므로 \\(W=\\mathbb R^2\\).",
      "theory": "\\(S\\subseteq W\\le X\\)이면 \\(S\\)의 모든 유한 선형결합이 \\(W\\)에 속한다.",
      "proof": "스칼라곱과 덧셈 닫힘을 반복 적용한다. \\(s_1,\\ldots,s_k\\in S\\)이면 각 \\(a_is_i\\in W\\), 따라서 \\(\\sum_{i=1}^k a_is_i\\in W\\).",
      "key": "부분공간에 벡터들을 포함시키면 그 벡터들의 모든 선형결합도 강제로 포함된다. 이제 HW4 Problem 1의 Span 증명으로 돌아가자."
    }
  ]
};
