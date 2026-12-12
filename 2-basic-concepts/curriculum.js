window.STUDY_LAB = {
  "id": "analysis2-basic-concepts",
  "pageTitle": "기초 개념 Study Lab",
  "subjectLabel": "MAS242 · BASIC REVIEW",
  "sidebarTitle": "기초 개념 복습",
  "sidebarDescription": "선형대수부터 적분·미분 교환까지",
  "heroTitle": "기초 개념 Study Lab",
  "heroSubtitle": "Bottom-up · 40개 복습 단원",
  "description": "기초 개념을 하나씩 복습하는 40개 단원. 기존 25단원은 그대로 유지하고 Foundation Drill의 선별 문제 15개를 관련 개념 사이에 삽입했다. 각 Exercise를 먼저 풀고 풀이와 정리를 확인한 뒤 완료 체크. HW4–8과 Lecture 9–20을 참고한 복습용 문제이며 강의노트 원문 문제 모음은 아니다.",
  "roadmap": [
    "01–06 선형대수",
    "07–08 미분 준비",
    "09–22 다변수 미분",
    "23–31 국소 정리",
    "32–35 Rank",
    "36–38 Determinant",
    "39–40 추가 강의"
  ],
  "insight": "폴더 안에서는 번호 순서대로 진행하고, 폴더 사이는 필요한 선행 개념을 알고 있다면 자유롭게 이동하세요. 선형대수·미분·고정점·행렬식의 독립적인 경로를 활용하세요. 각 폴더의 시작 버튼은 첫 미완료 문제로 이동합니다.",
  "relatedSites": [
    {
      "label": "전체 Study Lab 목록",
      "url": "../"
    },
    {
      "label": "Final Roadmap",
      "url": "../0-roadmap/"
    },
    {
      "label": "선형대수",
      "url": "../1-linear-algebra/"
    },
    {
      "label": "HW4",
      "url": "../4-hw4/"
    },
    {
      "label": "HW5",
      "url": "../5-hw5/"
    }
  ],
  "lessons": [
    {
      "id": "span",
      "title": "벡터공간 · Span · Basis",
      "stage": "A · 선형대수",
      "goal": "선형결합과 부분공간을 구분한다.",
      "exercise": "\\(u=(1,2),v=(2,4),w=(0,1)\\). \\(\\operatorname{span}\\{u,v\\}\\)와 \\(\\operatorname{span}\\{u,w\\}\\)를 구하고 각각의 기저와 차원을 적어라.",
      "solution": "**1. \\(\\operatorname{span}\\{u,v\\}\\)**\n\\[v=(2,4)=2(1,2)=2u.\\]\n\\[\\begin{aligned}au+bv&=au+2bu\\\\&=(a+2b)u\\\\&=(a+2b,2(a+2b)).\\end{aligned}\\]\n\\(t=a+2b\\)로 두면\n\\[\\operatorname{span}\\{u,v\\}=\\{(t,2t):t\\in\\mathbb R\\}.\\]\n\\[\\boxed{\\text{Basis}=\\{u\\},\\quad \\dim=1}\\]\n**2. \\(\\operatorname{span}\\{u,w\\}\\)**\n\\[au+bw=(a,2a)+(0,b)=(a,2a+b).\\]\n임의의 \\((x,y)\\in\\mathbb R^2\\)에 대해\n\\[\\begin{aligned}a&=x,\\\\b&=y-2x,\\end{aligned}\\]\n\\[(x,y)=xu+(y-2x)w.\\]\n따라서 \\(\\operatorname{span}\\{u,w\\}=\\mathbb R^2\\).\n독립성도 확인하면\n\\[au+bw=0\\Rightarrow a=0,\\ 2a+b=0\\Rightarrow b=0.\\]\n\\[\\boxed{\\text{Basis}=\\{u,w\\},\\quad \\dim=2}\\]",
      "theory": "**Def. Span**\n\\[\\operatorname{span}\\{v_1,\\ldots,v_k\\}=\\{a_1v_1+\\cdots+a_kv_k:a_i\\in\\mathbb R\\}.\\]\n**Def. Basis**\n기저는 생성과 선형독립을 동시에 만족한다.\n\\[\\operatorname{span}\\{v_1,\\ldots,v_k\\}=V.\\]\n\\[a_1v_1+\\cdots+a_kv_k=0\\Rightarrow a_1=\\cdots=a_k=0.\\]\n\\[\\dim V=k.\\]",
      "proof": "\\(V=\\operatorname{span}\\{v_1,\\ldots,v_k\\}\\)가 부분공간임을 보이자.\n**1. 영벡터**\n\\[0=0v_1+\\cdots+0v_k\\in V.\\]\n**2. 덧셈**\n\\[x=a_1v_1+\\cdots+a_kv_k,\\quad y=b_1v_1+\\cdots+b_kv_k.\\]\n\\[\\begin{aligned}x+y&=(a_1+b_1)v_1+\\cdots\\\\&\\quad +(a_k+b_k)v_k\\in V.\\end{aligned}\\]\n**3. 스칼라곱**\n\\[\\lambda x=(\\lambda a_1)v_1+\\cdots+(\\lambda a_k)v_k\\in V.\\]\n따라서 \\(V\\)는 부분공간이다.",
      "key": "Span은 집합 자체가 아니라 그 벡터들로 만들 수 있는 전체 공간이다."
    },
    {
      "id": "linear-map",
      "title": "선형변환과 표준행렬",
      "stage": "A · 선형대수",
      "goal": "열이 기저의 이미지라는 의미를 복습한다.",
      "exercise": "\\(T(e_1)=(1,2),T(e_2)=(-1,3)\\)인 선형변환의 행렬과 \\(T(2,-1)\\)을 구하라.",
      "solution": "**1. 표준기저의 이미지를 열에 배치한다.**\n\\[T(e_1)=\\binom12,\\qquad T(e_2)=\\binom{-1}3.\\]\n\\[\\boxed{A=[T(e_1)\\ T(e_2)]=\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix}}\\]\n**2. 선형성을 적용한다.**\n\\[\\begin{aligned}T(2,-1)&=T(2e_1-e_2)\\\\&=2T(e_1)-T(e_2)\\\\&=2\\binom12-\\binom{-1}3\\\\&=\\binom31.\\end{aligned}\\]\n행렬곱으로도 같은 값이 나온다.\n\\[A\\binom2{-1}=\\binom{2+1}{4-3}=\\binom31.\\]",
      "theory": "**Def. Linear transformation**\n\\[T(ax+by)=aT(x)+bT(y).\\]\n**Thm. Standard matrix**\n\\[A=[T(e_1)\\ T(e_2)\\ \\cdots\\ T(e_n)].\\]\n\\[T(x)=Ax.\\]",
      "proof": "임의의 \\(x\\in\\mathbb R^n\\)을 표준기저로 전개한다.\n\\[x=x_1e_1+x_2e_2+\\cdots+x_ne_n.\\]\n\\[\\begin{aligned}T(x)&=T(x_1e_1+x_2e_2+\\cdots+x_ne_n)\\\\&=x_1T(e_1)+x_2T(e_2)+\\cdots+x_nT(e_n)\\\\&=[T(e_1)\\ T(e_2)\\ \\cdots\\ T(e_n)]\\begin{pmatrix}x_1\\\\x_2\\\\\\vdots\\\\x_n\\end{pmatrix}\\\\&=Ax.\\end{aligned}\\]\n이것이 표준기저의 이미지를 행렬의 열로 배치하는 이유이다.",
      "key": "입력 방향 하나를 바꿀 때 출력이 어떻게 변하는가를 열에서 읽는다."
    },
    {
      "id": "composition",
      "title": "합성과 행렬곱",
      "stage": "A · 선형대수",
      "goal": "합성 순서와 행렬곱 순서를 연결한다.",
      "exercise": "\\(A(x,y)=(x+y,y)\\), \\(B(u,v)=(2u,v-u)\\)일 때 \\(B\\circ A\\)와 \\(A\\circ B\\)를 구하라.",
      "solution": "**1. \\(B\\circ A\\)**\n\\[\\begin{aligned}(B\\circ A)(x,y)&=B(A(x,y))\\\\&=B(x+y,y)\\\\&=(2(x+y),y-(x+y))\\\\&=\\boxed{(2x+2y,-x)}.\\end{aligned}\\]\n행렬로 확인하면\n\\[[A]=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\quad [B]=\\begin{pmatrix}2&0\\\\-1&1\\end{pmatrix}.\\]\n\\[[B][A]=\\begin{pmatrix}2&2\\\\-1&0\\end{pmatrix}.\\]\n**2. \\(A\\circ B\\)**\n\\[\\begin{aligned}(A\\circ B)(x,y)&=A(B(x,y))\\\\&=A(2x,y-x)\\\\&=\\boxed{(x+y,y-x)}.\\end{aligned}\\]\n\\[[A][B]=\\begin{pmatrix}1&1\\\\-1&1\\end{pmatrix}.\\]\n\\[[B][A]\\ne[A][B].\\]",
      "theory": "\\[[B\\circ A]=[B][A],\\qquad [A\\circ B]=[A][B].\\]\n오른쪽 변환부터 적용한다.",
      "proof": "\\[\\begin{aligned}(B\\circ A)(\\alpha u+\\beta v)&=B(A(\\alpha u+\\beta v))\\\\&=B(\\alpha A(u)+\\beta A(v))\\\\&=\\alpha B(A(u))+\\beta B(A(v))\\\\&=\\alpha(B\\circ A)(u)+\\beta(B\\circ A)(v).\\end{aligned}\\]\n따라서 합성도 선형이다.",
      "key": "오른쪽 행렬이 먼저 작용한다. Chain rule의 순서와 같다."
    },
    {
      "id": "kernel-range",
      "title": "Kernel · Range · Rank",
      "stage": "A · 선형대수",
      "goal": "선형변환의 잃어버린 방향과 출력 공간을 계산한다.",
      "exercise": "\\(A(x,y,z)=(x+y,2x+2y)\\). \\(N(A),R(A)\\), rank, nullity를 구하라.",
      "solution": "**1. Kernel**\n\\[\\begin{aligned}A(x,y,z)=0&\\iff (x+y,2x+2y)=(0,0)\\\\&\\iff x+y=0\\\\&\\iff y=-x.\\end{aligned}\\]\n\\[(x,-x,z)=x(1,-1,0)+z(0,0,1).\\]\n\\[\\boxed{N(A)=\\operatorname{span}\\{(1,-1,0),(0,0,1)\\}}\\]\n**2. Range**\n\\[\\begin{aligned}A(x,y,z)&=(x+y,2(x+y))\\\\&=(x+y)(1,2).\\end{aligned}\\]\n\\[\\boxed{R(A)=\\operatorname{span}\\{(1,2)\\}}\\]\n**3. 차원**\n\\[\\operatorname{rank}A=1,\\qquad\\operatorname{nullity}A=2.\\]",
      "theory": "\\[N(A)=\\{x:Ax=0\\},\\qquad R(A)=\\{Ax:x\\in\\mathbb R^n\\}.\\]\n\\[\\operatorname{rank}A=\\dim R(A),\\quad\\operatorname{nullity}A=\\dim N(A).\\]",
      "proof": "**Kernel의 닫힘**\n\\[Au=Av=0\\Rightarrow A(\\alpha u+\\beta v)=\\alpha Au+\\beta Av=0.\\]\n**Range의 닫힘**\n\\[p=Au,\\quad q=Av.\\]\n\\[\\alpha p+\\beta q=\\alpha Au+\\beta Av=A(\\alpha u+\\beta v)\\in R(A).\\]\n\\(A0=0\\)이므로 두 공간 모두 영벡터를 포함한다.",
      "key": "rank는 출력 공간 차원이고 nullity는 사라지는 입력 방향의 차원이다."
    },
    {
      "id": "invertibility",
      "title": "단사 · 전사 · 가역성",
      "stage": "A · 선형대수",
      "goal": "정사각 행렬의 가역성 조건을 구분한다.",
      "exercise": "\\(A_a=\\begin{pmatrix}1&a\\\\2&4\\end{pmatrix}\\). 단사, 전사, 가역인 \\(a\\)의 범위를 구하라. \\(a=2\\)일 때 kernel을 구하라.",
      "solution": "**1. Kernel을 구한다.**\n\\[A_a\\binom xy=\\binom{x+ay}{2x+4y}=\\binom00.\\]\n\\[\\begin{cases}x+ay=0,\\\\2x+4y=0.\\end{cases}\\]\n첫 번째 식의 두 배를 두 번째 식에서 빼면\n\\[(4-2a)y=0.\\]\n**2. \\(a\\ne2\\)인 경우**\n\\[4-2a\\ne0\\Rightarrow y=0\\Rightarrow x=0.\\]\n\\[N(A_a)=\\{0\\}\\Rightarrow A_a\\text{ is invertible}.\\]\n**3. \\(a=2\\)인 경우**\n\\[x=-2y,\\quad (x,y)=y(-2,1).\\]\n\\[\\boxed{N(A_2)=\\operatorname{span}\\{(-2,1)\\}}\\]\n**결론**\n\\[\\det A_a=4-2a\\ne0\\iff a\\ne2.\\]\n단사, 전사, 가역의 범위는 모두 \\(a\\ne2\\)이다.",
      "theory": "정사각행렬 \\(A\\in\\mathbb R^{n\\times n}\\)에 대해\n\\[\\begin{aligned}N(A)=\\{0\\}&\\iff A\\text{ is injective}\\\\&\\iff\\operatorname{rank}A=n\\\\&\\iff A\\text{ is surjective}\\\\&\\iff A\\text{ is invertible}\\\\&\\iff\\det A\\ne0.\\end{aligned}\\]",
      "proof": "\\[Ax=Ay\\iff A(x-y)=0.\\]\n\\(N(A)=\\{0\\}\\)이면\n\\[A(x-y)=0\\Rightarrow x-y=0\\Rightarrow x=y.\\]\n반대로 단사라면\n\\[Ax=0=A0\\Rightarrow x=0.\\]\n정사각행렬에서는 열의 선형독립과 기저 조건이 동치이므로 단사와 전사도 동치이다.",
      "key": "직사각형 행렬에서는 단사와 전사가 일반적으로 동치가 아니다."
    },
    {
      "id": "norm",
      "title": "내적 · Cauchy–Schwarz · Operator norm",
      "stage": "A · 선형대수",
      "goal": "오차 추정에 필요한 norm을 복습한다.",
      "exercise": "\\(T(x,y)=3x+4y\\). \\(\\|T\\|=\\sup_{|h|\\le1}|Th|\\)를 구하고 최댓값이 달성되는 벡터를 찾아라.",
      "solution": "**1. 상계**\n\\[\\begin{aligned}|T(x,y)|&=|3x+4y|\\\\&=|(3,4)\\cdot(x,y)|\\\\&\\le\\sqrt{3^2+4^2}\\sqrt{x^2+y^2}\\\\&=5|(x,y)|.\\end{aligned}\\]\n\\[\\|T\\|=\\sup_{|h|\\le1}|Th|\\le5.\\]\n**2. 상계가 달성되는 벡터**\n\\[h=\\left(\\frac35,\\frac45\\right),\\qquad |h|=1.\\]\n\\[Th=3\\cdot\\frac35+4\\cdot\\frac45=\\frac{25}5=5.\\]\n\\[\\|T\\|\\ge5.\\]\n\\[\\boxed{\\|T\\|=5}\\]",
      "theory": "**Cauchy–Schwarz**\n\\[|u\\cdot v|\\le |u||v|.\\]\n**Operator norm**\n\\[\\|A\\|=\\sup_{|h|\\le1}|Ah|.\\]\n\\[|Ah|\\le\\|A\\||h|,\\qquad \\|BA\\|\\le\\|B\\|\\|A\\|.\\]",
      "proof": "\\(h\\ne0\\)일 때\n\\[\\left|\\frac{h}{|h|}\\right|=1.\\]\n\\[\\left|A\\frac{h}{|h|}\\right|\\le\\|A\\|.\\]\n\\[|Ah|\\le\\|A\\||h|.\\]\n\\(h=0\\)에서도 성립한다.\n합성에 적용하면\n\\[\\begin{aligned}|BAh|&\\le\\|B\\||Ah|\\\\&\\le\\|B\\|\\|A\\||h|.\\end{aligned}\\]\n\\[\\boxed{\\|BA\\|\\le\\|B\\|\\|A\\|}\\]",
      "key": "Operator norm은 단위 입력이 얼마나 늘어날 수 있는지 나타낸다."
    },
    {
      "id": "open-convex",
      "title": "열린집합 · 공 · 볼록성 · 연결성",
      "stage": "B · 미분 준비",
      "goal": "MVT와 국소 정리의 정의역 조건을 구분한다.",
      "exercise": "\\(E=\\mathbb R^2\\setminus\\{0\\}\\)는 열린집합인가? 볼록한가? 연결인가? \\(a=(1,0)\\) 주변에 \\(E\\)에 포함된 공을 하나 적어라.",
      "solution": "**1. 열린집합**\n임의의 \\(p\\in E\\)에 대해 \\(p\\ne0\\)이므로\n\\[r=\\frac{|p|}{2}>0.\\]\n\\(q\\in B(p,r)\\)이면\n\\[|q|\\ge |p|-|q-p|>\\frac{|p|}{2}>0.\\]\n\\[q\\in E\\Rightarrow B(p,r)\\subset E.\\]\n따라서 \\(E\\)는 열린집합이다.\n특히 \\(a=(1,0)\\)에서는\n\\[\\boxed{B(a,1/2)\\subset E}.\\]\n**2. 볼록하지 않다.**\n\\[p=(1,0),\\quad q=(-1,0)\\in E.\\]\n\\[\\frac{p+q}{2}=(0,0)\\notin E.\\]\n**3. 연결이다.**\n임의의 두 점을 먼저 반지름 방향으로 단위원 위에 옮기고 원호로 연결할 수 있다.\n\\[p\\longrightarrow\\frac p{|p|}\\longrightarrow\\frac q{|q|}\\longrightarrow q.\\]\n이 경로는 원점을 지나지 않는다.\n경로연결이므로 연결이다.",
      "theory": "**Open**\n\\[\\forall p\\in E,\\ \\exists r>0:\\ B(p,r)\\subset E.\\]\n**Convex**\n\\[p,q\\in E,\\ t\\in[0,1]\\Rightarrow (1-t)p+tq\\in E.\\]\n**Connected**\n서로소인 두 공집합 아닌 상대적 열린집합으로 분리되지 않는다.\n\\[\\text{convex}\\Rightarrow\\text{path connected}\\Rightarrow\\text{connected}.\\]",
      "proof": "\\(x,y\\in B(a,r)\\), \\(0\\le t\\le1\\)이라 하자.\n\\[\\begin{aligned}|(1-t)x+ty-a|&=|(1-t)(x-a)+t(y-a)|\\\\&\\le(1-t)|x-a|+t|y-a|\\\\&< (1-t)r+tr=r.\\end{aligned}\\]\n\\[(1-t)x+ty\\in B(a,r).\\]\n따라서 공은 볼록하다.\n볼록집합에서는 \\(\\gamma(t)=(1-t)x+ty\\)가 두 점을 잇는 경로이다.",
      "key": "연결집합에 전역 MVT를 곧바로 적용하면 안 된다. 작은 공에서 시작한다."
    },
    {
      "id": "operator-continuity",
      "title": "가역 연산자의 열린성",
      "stage": "B · 미분 준비",
      "goal": "작은 행렬 변화가 가역성을 유지하는 이유를 익힌다.",
      "exercise": "\\(A=I\\), \\(\\|H\\|<1\\). \\((I+H)x=0\\)이면 \\(x=0\\)임을 보여라.",
      "solution": "\\[(I+H)x=0\\]\n\\[\\Rightarrow x=-Hx.\\]\nNorm을 취하면\n\\[|x|=|Hx|\\le\\|H\\||x|.\\]\n따라서\n\\[(1-\\|H\\|)|x|\\le0.\\]\n그런데\n\\[\\|H\\|<1\\Rightarrow 1-\\|H\\|>0.\\]\n\\[\\boxed{x=0}.\\]\nKernel이 자명하므로 \\(I+H\\)는 가역이다.",
      "theory": "**Rudin Thm. 9.8**\n가역 선형연산자의 집합은 열려 있다.\n\\[A\\text{ invertible},\\ \\|H\\|<1/\\|A^{-1}\\|\\Rightarrow A+H\\text{ invertible}.\\]\n역변환도 연속이다.\n\\[B\\to A\\Rightarrow B^{-1}\\to A^{-1}.\\]",
      "proof": "**1. 작은 변화에도 가역이다.**\n\\[A+H=A(I+A^{-1}H).\\]\n\\[\\|A^{-1}H\\|\\le\\|A^{-1}\\|\\|H\\|<1.\\]\n앞의 결과를 \\(K=A^{-1}H\\)에 적용한다.\n**2. 역변환이 연속이다.**\n\\(y=(I+K)x\\)라 두면\n\\[|y|\\ge |x|-|Kx|\\ge(1-\\|K\\|)|x|.\\]\n\\[\\|(I+K)^{-1}\\|\\le\\frac1{1-\\|K\\|}.\\]\n\\(B=A+H\\)에 대해\n\\[B^{-1}-A^{-1}=B^{-1}(A-B)A^{-1}.\\]\n\\[\\|B^{-1}-A^{-1}\\|\\le\\|B^{-1}\\|\\|H\\|\\|A^{-1}\\|.\\]\n\\(\\|B^{-1}\\|\\le\\|A^{-1}\\|/(1-\\|A^{-1}H\\|)\\)이므로 \\(H\\to0\\)이면 우변은 0으로 수렴한다.",
      "key": "IFT에서는 도함수가 한 점에서 가역이면 근방에서도 가역인 성질이 사용된다."
    },
    {
      "id": "partial",
      "title": "편미분과 Gradient",
      "stage": "C · 다변수 미분",
      "goal": "좌표 방향을 고정한 일변수 미분을 계산한다.",
      "exercise": "\\(f(x,y)=x^2y+\\sin y\\). \\(D_1f,D_2f,\\nabla f(1,0)\\)을 계산하라.",
      "solution": "**1. \\(x\\)에 대해 미분**\n\\[D_1f(x,y)=\\frac{\\partial}{\\partial x}(x^2y+\\sin y)=2xy.\\]\n**2. \\(y\\)에 대해 미분**\n\\[D_2f(x,y)=\\frac{\\partial}{\\partial y}(x^2y+\\sin y)=x^2+\\cos y.\\]\n**3. Gradient**\n\\[\\nabla f(x,y)=(2xy,x^2+\\cos y).\\]\n\\[\\boxed{\\nabla f(1,0)=(0,2)}.\\]",
      "theory": "\\[D_jf(a)=\\lim_{t\\to0}\\frac{f(a+te_j)-f(a)}t.\\]\n\\[\\nabla f(a)=(D_1f(a),D_2f(a),\\ldots,D_nf(a)).\\]",
      "proof": "",
      "key": "편미분은 한 좌표 방향만 조사한다. 모든 방향에 대한 일차근사와는 다르다."
    },
    {
      "id": "foundation-drill-06",
      "title": "선형항과 비선형항 분리하기",
      "stage": "C · 다변수 미분 · 기초 Drill 6",
      "goal": "미분의 정의를 적용하기 전에 일차항을 직접 찾는다.",
      "exercise": "\\(f(x,y)=x^2+xy,\\ a=(1,2),\\ h=(u,v)\\)라 하자. \\(f(a+h)-f(a)\\)를 전개하고 일차항과 이차항으로 분리하라.",
      "solution": "**1. 증분을 전개한다.**\n\\[f(a)=f(1,2)=3.\\]\n\\[\\begin{aligned}f(a+h)-f(a)&=(1+u)^2+(1+u)(2+v)-3\\\\&=1+2u+u^2+2+2u+v+uv-3\\\\&=4u+v+u^2+uv.\\end{aligned}\\]\n**2. 차수에 따라 분리한다.**\n\\[f(a+h)-f(a)=\\underbrace{4u+v}_{\\text{linear}}+\\underbrace{u^2+uv}_{\\text{remainder}}.\\]\n\\[\\boxed{A(u,v)=4u+v,\\quad r(h)=u^2+uv}\\]\n아직 \\(A\\)는 도함수의 후보이다.\n다음 문제에서 오차항의 극한을 확인한다.",
      "theory": "\\[f(a+h)-f(a)=Ah+r(h).\\]\n\\[A\\text{ linear},\\quad\\frac{|r(h)|}{|h|}\\to0\\Rightarrow f'(a)=A.\\]",
      "proof": "",
      "key": "먼저 선형항을 찾고, 다음 문제에서 오차를 검사한다."
    },
    {
      "id": "foundation-drill-07",
      "title": "오차항을 |h|로 나눈 극한",
      "stage": "C · 다변수 미분 · 기초 Drill 7",
      "goal": "이차항이 일차항보다 빠르게 작아짐을 증명한다.",
      "exercise": "\\(h=(u,v)\\)에 대해\n\\[\\lim_{h\\to0}\\frac{|u^2+uv|}{|h|}\\]\n를 구하라.",
      "solution": "**1. 각 좌표를 norm으로 상계한다.**\n\\[|h|=\\sqrt{u^2+v^2},\\quad |u|\\le|h|,\\quad |v|\\le|h|.\\]\n\\[\\begin{aligned}|u^2+uv|&\\le |u|^2+|u||v|\\\\&\\le |h|^2+|h|^2\\\\&=2|h|^2.\\end{aligned}\\]\n**2. \\(|h|\\)로 나눈다.**\n\\[0\\le\\frac{|u^2+uv|}{|h|}\\le2|h|\\qquad(h\\ne0).\\]\n\\(h\\to0\\)이면\n\\[\\boxed{\\lim_{h\\to0}\\frac{|u^2+uv|}{|h|}=0}.\\]",
      "theory": "\\[r(h)=o(|h|)\\iff\\lim_{h\\to0}\\frac{|r(h)|}{|h|}=0.\\]\n\\[|r(h)|\\le C|h|^2\\Rightarrow r(h)=o(|h|).\\]",
      "proof": "",
      "key": "각 좌표의 절댓값을 전체 벡터의 norm으로 상계한다."
    },
    {
      "id": "foundation-drill-08",
      "title": "미분 정의 직접 적용: 영도함수",
      "stage": "C · 다변수 미분 · 기초 Drill 8",
      "goal": "가장 단순한 벡터값 함수에서 정의로 미분가능성을 증명한다.",
      "exercise": "\\(f(x,y)=(x^2,y^2)\\)가 원점에서 미분가능하고 \\(f'(0)=0\\)임을 정의로 보여라.",
      "solution": "**목표:** \\(f'(0)=0\\).\n\\[\\lim_{h\\to0}\\frac{|f(h)-f(0)-0h|}{|h|}=0.\\]\n**1. 나머지항**\n\\[h=(u,v),\\quad f(h)-f(0)-0h=(u^2,v^2).\\]\n**2. Norm 추정**\n\\[\\begin{aligned}|(u^2,v^2)|&=\\sqrt{u^4+v^4}\\\\&\\le\\sqrt{u^4+2u^2v^2+v^4}\\\\&=u^2+v^2=|h|^2.\\end{aligned}\\]\n**3. 극한**\n\\[0\\le\\frac{|f(h)-f(0)-0h|}{|h|}\\le |h|\\to0.\\]\n\\[\\boxed{f'(0)=0}.\\]",
      "theory": "선형변환 \\(A\\)가\n\\[\\lim_{h\\to0}\\frac{|f(a+h)-f(a)-Ah|}{|h|}=0\\]\n을 만족하면 \\(f\\)는 \\(a\\)에서 미분가능하다.\n\\[f'(a)=A.\\]",
      "proof": "",
      "key": "후보 설정 → 오차 계산 → norm 상계 → 극한. 이 순서를 다음 종합 문제에도 적용한다."
    },
    {
      "id": "derivative",
      "title": "미분가능성 · 일차근사",
      "stage": "C · 다변수 미분",
      "goal": "미분의 정의에서 선형항과 오차항을 분리한다.",
      "exercise": "\\(f(x,y)=(x^2+xy,y^2)\\), \\(a=(1,2)\\), \\(h=(u,v)\\). \\(f(a+h)-f(a)\\)의 일차항을 구하고 미분가능함을 보여라.",
      "solution": "**1. 함수값의 변화량**\n\\[f(a)=(3,4).\\]\n\\[\\begin{aligned}f(a+h)-f(a)&=\\binom{(1+u)^2+(1+u)(2+v)-3}{(2+v)^2-4}\\\\&=\\binom{4u+v+u^2+uv}{4v+v^2}.\\end{aligned}\\]\n**2. 선형항과 나머지항**\n\\[\\begin{aligned}f(a+h)-f(a)&=\\binom{4u+v}{4v}+\\binom{u^2+uv}{v^2}\\\\&=\\underbrace{\\begin{pmatrix}4&1\\\\0&4\\end{pmatrix}\\binom uv}_{Ah}+\\underbrace{\\binom{u^2+uv}{v^2}}_{r(h)}.\\end{aligned}\\]\n**3. 오차의 극한**\n\\[\\begin{aligned}|r(h)|&\\le |u^2+uv|+|v|^2\\\\&\\le |u|^2+|u||v|+|v|^2\\\\&\\le3|h|^2.\\end{aligned}\\]\n\\[0\\le\\frac{|f(a+h)-f(a)-Ah|}{|h|}\\le3|h|\\to0.\\]\n\\[\\boxed{f'(1,2)=\\begin{pmatrix}4&1\\\\0&4\\end{pmatrix}}\\]",
      "theory": "**Rudin Def. 9.11**\n선형변환 \\(A\\)에 대해\n\\[\\lim_{h\\to0}\\frac{|f(a+h)-f(a)-Ah|}{|h|}=0\\]\n이면 \\(f'(a)=A\\)이다.",
      "proof": "**목표:** 도함수의 유일성.\n\\(A,B\\)가 모두 도함수의 정의를 만족한다고 하자.\n\\[\\begin{aligned}\\frac{|(A-B)h|}{|h|}&\\le\\frac{|f(a+h)-f(a)-Ah|}{|h|}\\\\&\\quad+\\frac{|f(a+h)-f(a)-Bh|}{|h|}\\to0.\\end{aligned}\\]\n임의의 \\(v\\ne0\\)에 대해 \\(h=tv\\)를 대입한다.\n\\[\\frac{|(A-B)(tv)|}{|tv|}=\\frac{|(A-B)v|}{|v|}.\\]\n좌변은 \\(t\\to0\\)일 때 0으로 수렴한다.\n따라서 상수인 우변도 0이다.\n\\[(A-B)v=0\\quad(\\forall v)\\Rightarrow A=B.\\]",
      "key": "미분은 단순 편미분 목록이 아니라 모든 작은 입력에 대한 선형근사다."
    },
    {
      "id": "jacobian",
      "title": "Jacobian matrix · 방향미분",
      "stage": "C · 다변수 미분",
      "goal": "행렬의 크기와 각 성분의 의미를 확인한다.",
      "exercise": "\\(F(x,y,z)=(xy+z,x^2+\\sin z)\\). \\(F'(1,2,0)\\)과 \\(F'(1,2,0)(1,-1,2)^T\\)를 구하라.",
      "solution": "**1. 출력 성분별 편미분**\n\\[F_1=xy+z,\\quad F_2=x^2+\\sin z.\\]\n\\[\\nabla F_1=(y,x,1),\\quad \\nabla F_2=(2x,0,\\cos z).\\]\n\\[\\begin{aligned}F'(x,y,z)&=\\begin{pmatrix}y&x&1\\\\2x&0&\\cos z\\end{pmatrix},\\\\ F'(1,2,0)&=\\boxed{\\begin{pmatrix}2&1&1\\\\2&0&1\\end{pmatrix}}.\\end{aligned}\\]\n**2. 방향벡터에 적용**\n\\[\\begin{aligned}F'(1,2,0)\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}&=\\begin{pmatrix}2-1+2\\\\2+0+2\\end{pmatrix}\\\\&=\\boxed{\\binom34}.\\end{aligned}\\]",
      "theory": "**Rudin Thm. 9.17**\n\\[F'(a)=\\begin{pmatrix}D_1F_1(a)&\\cdots&D_nF_1(a)\\\\\\vdots&&\\vdots\\\\D_1F_m(a)&\\cdots&D_nF_m(a)\\end{pmatrix}.\\]\n\\[F:\\mathbb R^n\\to\\mathbb R^m\\Rightarrow F'(a)\\in\\mathbb R^{m\\times n}.\\]\n실수값 함수에서는\n\\[Df(a)h=\\nabla f(a)\\cdot h.\\]",
      "proof": "미분가능성에서 \\(h=te_j\\)를 대입한다.\n\\[F(a+te_j)-F(a)=tF'(a)e_j+r(te_j).\\]\n\\[\\begin{aligned}F'(a)e_j&=\\lim_{t\\to0}\\frac{F(a+te_j)-F(a)}t\\\\&=\\begin{pmatrix}D_jF_1(a)\\\\D_jF_2(a)\\\\\\vdots\\\\D_jF_m(a)\\end{pmatrix}.\\end{aligned}\\]\n\\(F'(a)e_j\\)가 행렬의 \\(j\\)번째 열이므로 위 Jacobian 공식이 성립한다.",
      "key": "입력 차원은 열 개수, 출력 차원은 행 개수."
    },
    {
      "id": "foundation-drill-10",
      "title": "Gradient · 임의 방향 · 단위 방향",
      "stage": "C · 다변수 미분 · 기초 Drill 10",
      "goal": "도함수를 벡터에 적용하는 값과 단위 방향미분을 구분한다.",
      "exercise": "\\(f(x,y)=x^2+3xy\\). (1) \\(\\nabla f(1,2)\\), (2) \\(f'(1,2)(2,-1)\\), (3) \\((2,-1)\\) 방향의 단위벡터에 대한 방향미분을 구하라.",
      "solution": "**1. Gradient**\n\\[\\nabla f(x,y)=(2x+3y,3x).\\]\n\\[\\boxed{\\nabla f(1,2)=(8,3)}.\\]\n**2. 벡터에 도함수를 적용한다.**\n\\[\\begin{aligned}f'(1,2)(2,-1)&=(8,3)\\cdot(2,-1)\\\\&=16-3=\\boxed{13}.\\end{aligned}\\]\n**3. 단위 방향미분**\n\\[|(2,-1)|=\\sqrt5,\\quad v=\\frac{(2,-1)}{\\sqrt5}.\\]\n\\[\\begin{aligned}D_vf(1,2)&=\\nabla f(1,2)\\cdot v\\\\&=\\boxed{\\frac{13}{\\sqrt5}}.\\end{aligned}\\]",
      "theory": "\\(f\\)가 미분가능할 때\n\\[Df(a)h=\\nabla f(a)\\cdot h.\\]\n\\(v=h/|h|\\)이면\n\\[D_vf(a)=\\frac{Df(a)h}{|h|}.\\]",
      "proof": "",
      "key": "벡터 자체의 크기를 포함한 변화율과 단위 길이당 변화율은 다르다."
    },
    {
      "id": "c1",
      "title": "편미분 존재와 C¹",
      "stage": "C · 다변수 미분",
      "goal": "연속·미분가능·C¹의 함의를 정확히 구분한다.",
      "exercise": "\\(f(x,y)=xy/\\sqrt{x^2+y^2}\\) (원점 밖), \\(f(0,0)=0\\). 원점에서 연속인가? 편미분이 존재하는가? 미분가능한가?",
      "solution": "**1. 원점에서 연속이다.**\n\\[2|xy|\\le x^2+y^2.\\]\n\\[\\begin{aligned}|f(x,y)|&=\\frac{|xy|}{\\sqrt{x^2+y^2}}\\\\&\\le\\frac12\\sqrt{x^2+y^2}\\to0.\\end{aligned}\\]\n\\[\\lim_{(x,y)\\to0}f(x,y)=0=f(0,0).\\]\n**2. 두 편미분이 존재한다.**\n\\[f(t,0)=f(0,t)=0.\\]\n\\[D_1f(0,0)=\\lim_{t\\to0}\\frac{0-0}{t}=0.\\]\n\\[D_2f(0,0)=0.\\]\n**3. 미분가능하지 않다.**\n미분가능하다면 도함수는 영변환이어야 한다.\n\\[A=(D_1f(0,0),D_2f(0,0))=(0,0).\\]\n\\(h=(t,t)\\), \\(t\\ne0\\)으로 접근한다.\n\\[\\begin{aligned}\\frac{|f(h)-f(0)-Ah|}{|h|}&=\\frac{t^2/(\\sqrt2|t|)}{\\sqrt2|t|}\\\\&=\\frac12\\ne0.\\end{aligned}\\]\n따라서 미분가능성의 정의에 모순이다.",
      "theory": "**Rudin Thm. 9.21**\n열린집합에서 모든 편도함수가 존재하고 연속이면 \\(C^1\\)이다.\n\\[\\begin{array}{c}C^1\\\\\\Downarrow\\\\\\text{differentiable}\\\\\\swarrow\\qquad\\searrow\\\\\\text{continuous}\\qquad\\text{partials exist}\\end{array}\\]\n역방향은 일반적으로 성립하지 않는다.",
      "proof": "",
      "key": "편미분 존재만으로 미분가능성이나 역함수 정리의 가정을 얻을 수 없다."
    },
    {
      "id": "chain",
      "title": "Chain rule · 직선 제한",
      "stage": "C · 다변수 미분",
      "goal": "합성 미분을 행렬곱으로 계산한다.",
      "exercise": "\\(f(x,y)=x^2+xy,\\ \\gamma(t)=(1+t,2-3t)\\). \\((f\\circ\\gamma)'(0)\\)을 직접 계산한 뒤 chain rule로 계산하라.",
      "solution": "**1. 직접 전개**\n\\[\\begin{aligned}(f\\circ\\gamma)(t)&=(1+t)^2+(1+t)(2-3t)\\\\&=3+t-2t^2.\\end{aligned}\\]\n\\[(f\\circ\\gamma)'(t)=1-4t.\\]\n\\[\\boxed{(f\\circ\\gamma)'(0)=1}.\\]\n**2. Chain rule**\n\\[\\nabla f(x,y)=(2x+y,x).\\]\n\\[\\gamma(0)=(1,2),\\quad \\gamma'(0)=\\binom1{-3}.\\]\n\\[\\begin{aligned}(f\\circ\\gamma)'(0)&=f'(\\gamma(0))\\gamma'(0)\\\\&=(4,1)\\binom1{-3}\\\\&=4-3=\\boxed1.\\end{aligned}\\]",
      "theory": "**Rudin Thm. 9.15**\n\\[(g\\circ f)'(a)=g'(f(a))f'(a).\\]\n직선 \\(\\gamma(t)=a+tv\\)에서는\n\\[(f\\circ\\gamma)'(t)=f'(a+tv)v.\\]",
      "proof": "",
      "key": "입력과 출력 차원을 쓰고 합성 순서에 맞춰 도함수를 곱한다."
    },
    {
      "id": "foundation-drill-15",
      "title": "좌표를 하나씩 이동하는 분해",
      "stage": "C · 다변수 미분 · 기초 Drill 15",
      "goal": "MVT를 적용하기 위한 중간점을 직접 만든다.",
      "exercise": "\\(f(x+h,y+k)-f(x,y)\\)를 한 번에 하나의 좌표만 변하는 두 변화량의 합으로 분해하라.",
      "solution": "**1. 중간점**\n\\[(x,y)\\longrightarrow(x+h,y)\\longrightarrow(x+h,y+k).\\]\n**2. 중간 함수값을 더하고 뺀다.**\n\\[\\begin{aligned}f(x+h,y+k)-f(x,y)={}&f(x+h,y+k)-f(x+h,y)\\\\&+f(x+h,y)-f(x,y).\\end{aligned}\\]\n첫 번째 변화량에서는 \\(y\\)만 변한다.\n두 번째 변화량에서는 \\(x\\)만 변한다.",
      "theory": "\\[\\begin{aligned}f(b)-f(a)&=[f(b)-f(c)]+[f(c)-f(a)],\\\\c&=(b_1,a_2).\\end{aligned}\\]\n각 좌표 선분이 정의역 안에 있으면 일변수 MVT를 각각 적용할 수 있다.",
      "proof": "",
      "key": "부등식에 바로 접근하지 말고 먼저 좌표 경로로 분해한다."
    },
    {
      "id": "mvt",
      "title": "평균값정리 · 좌표 경로",
      "stage": "C · 다변수 미분",
      "goal": "변화량을 도함수의 상계로 제어한다.",
      "exercise": "\\(f(x,y)=x^2+y^2\\)를 \\((-1,1)^2\\)에서 생각하자. \\(|D_jf|\\le2\\)를 이용해 \\(|f(a)-f(b)|\\)의 상계를 구하라.",
      "solution": "**1. 편미분의 상계**\n\\[D_1f(x,y)=2x,\\quad D_2f(x,y)=2y.\\]\n\\[|D_1f|\\le2,\\quad |D_2f|\\le2.\\]\n**2. 좌표별 변화량**\n\\[a=(a_1,a_2),\\quad b=(b_1,b_2),\\quad c=(b_1,a_2).\\]\n\\[\\begin{aligned}|f(c)-f(a)|&\\le2|b_1-a_1|,\\\\|f(b)-f(c)|&\\le2|b_2-a_2|.\\end{aligned}\\]\n**3. 전체 상계**\n\\[\\begin{aligned}|f(b)-f(a)|&\\le |f(b)-f(c)|+|f(c)-f(a)|\\\\&\\le2(|b_1-a_1|+|b_2-a_2|)\\\\&\\le\\boxed{2\\sqrt2|b-a|}.\\end{aligned}\\]",
      "theory": "**Rudin Thm. 9.19**\n볼록한 열린집합에서\n\\[\\|f'\\|\\le M\\Rightarrow |f(b)-f(a)|\\le M|b-a|.\\]\n좌표 경로는 각 편미분의 상계를 이용하는 별도의 방법이다.",
      "proof": "좌표 선분 위의 일변수 함수를 정의한다.\n\\[g_1(t)=f(t,a_2),\\quad g_2(t)=f(b_1,t).\\]\n\\[g_1'(t)=D_1f(t,a_2),\\quad g_2'(t)=D_2f(b_1,t).\\]\nMVT를 각각 적용하면\n\\[|g_1(b_1)-g_1(a_1)|\\le2|b_1-a_1|,\\]\n\\[|g_2(b_2)-g_2(a_2)|\\le2|b_2-a_2|.\\]\n두 부등식을 더하면 원하는 결과가 나온다.",
      "key": "벡터값 MVT에서 하나의 중간점에 대한 등식을 일반적으로 주장하면 안 된다."
    },
    {
      "id": "foundation-drill-16",
      "title": "Bounded partials에서 연속성까지",
      "stage": "C · 다변수 미분 · 기초 Drill 16",
      "goal": "특정 함수 없이 편도함수 상계만으로 일반적인 부등식을 증명한다.",
      "exercise": "모든 점에서 편미분이 존재하는 \\(f:\\mathbb R^2\\to\\mathbb R\\)가 \\(|D_1f|\\le3,\\ |D_2f|\\le5\\)를 만족한다. 다음 부등식을 증명하고 연속성을 보여라.\n\\[|f(x+h,y+k)-f(x,y)|\\le3|h|+5|k|.\\]",
      "solution": "**1. 좌표 경로로 분리**\n\\[\\begin{aligned}f(x+h,y+k)-f(x,y)={}&f(x+h,y+k)-f(x+h,y)\\\\&+f(x+h,y)-f(x,y).\\end{aligned}\\]\n**2. 각 좌표에 MVT 적용**\n\\[|D_1f|\\le3\\Rightarrow |f(x+h,y)-f(x,y)|\\le3|h|.\\]\n\\[|D_2f|\\le5\\Rightarrow |f(x+h,y+k)-f(x+h,y)|\\le5|k|.\\]\n**3. 삼각부등식**\n\\[\\begin{aligned}|f(x+h,y+k)-f(x,y)|&\\le3|h|+5|k|\\\\&\\le8\\sqrt{h^2+k^2}\\to0.\\end{aligned}\\]\n\\[\\lim_{(h,k)\\to(0,0)}f(x+h,y+k)=f(x,y).\\]\n따라서 \\(f\\)는 연속이다.",
      "theory": "편미분이 존재하고 국소적으로 유계이면 좌표 경로를 이용해 연속성을 얻을 수 있다.\n\\[\\text{locally bounded partials}\\Rightarrow\\text{continuous}.\\]\n이것만으로 미분가능성을 보장하지는 않는다.",
      "proof": "",
      "key": "HW5-1의 일반화 연습. 편미분의 연속성을 가정하지 않아도 된다."
    },
    {
      "id": "foundation-drill-17",
      "title": "영도함수이면 상수: 먼저 볼록한 경우",
      "stage": "C · 다변수 미분 · 기초 Drill 17",
      "goal": "연결집합 일반화에 앞서 직선 제한으로 핵심 논증을 연습한다.",
      "exercise": "미분가능한 \\(f:\\mathbb R^2\\to\\mathbb R\\)에 대해 모든 점에서 \\(f'=0\\)이라 하자. \\(f\\)가 상수임을 보여라.",
      "solution": "**목표:** 임의의 \\(a,b\\in\\mathbb R^2\\)에 대해 \\(f(a)=f(b)\\).\n**1. 직선 제한**\n\\[g(t)=f(a+t(b-a)),\\quad t\\in[0,1].\\]\n\\[g(0)=f(a),\\qquad g(1)=f(b).\\]\n**2. Chain rule**\n\\[\\begin{aligned}g'(t)&=f'(a+t(b-a))(b-a)\\\\&=0(b-a)=0.\\end{aligned}\\]\n**3. MVT**\n\\[g(1)-g(0)=g'(c)(1-0)=0.\\]\n\\[\\boxed{f(b)=f(a)}.\\]\n\\(a,b\\)가 임의이므로 \\(f\\)는 상수이다.",
      "theory": "볼록한 열린집합 \\(E\\)에서는\n\\[f'=0\\text{ on }E\\Rightarrow f\\text{ is constant on }E.\\]\n일반적인 연결 열린집합에서는 작은 공과 연결성을 이용한다.",
      "proof": "",
      "key": "다음 종합 문제에서는 직선을 전역에서 쓸 수 없는 경우까지 확장한다."
    },
    {
      "id": "extremum-constant",
      "title": "극값 · 영도함수 · 연결성",
      "stage": "C · 다변수 미분",
      "goal": "도함수 0의 두 가지 대표 활용을 구분한다.",
      "exercise": "(1) \\(f(x,y)=x^2+y^2\\)의 원점에서 도함수를 구하라. (2) 연결된 열린집합 \\(E\\)에서 \\(F'=0\\)이면 \\(F\\)가 상수임을 설명하라.",
      "solution": "**1. 원점에서의 도함수**\n\\[f(x,y)=x^2+y^2,\\quad f'(x,y)=(2x,2y).\\]\n\\[\\boxed{f'(0,0)=(0,0)}.\\]\n**2. 연결 열린집합에서 영도함수이면 상수**\n**Step 2.1. 작은 공에서 상수이다.**\n\\(a\\in E\\)이면 어떤 \\(r>0\\)에 대해 \\(B(a,r)\\subset E\\).\n\\(b\\in B(a,r)\\)에 대해\n\\[\\gamma(t)=a+t(b-a)\\in B(a,r).\\]\n\\[(F\\circ\\gamma)'(t)=F'(\\gamma(t))(b-a)=0.\\]\n성분별 MVT로\n\\[F(b)=F(a).\\]\n**Step 2.2. 연결성으로 전체가 상수이다.**\n\\(a_0\\in E\\)를 고정한다.\n\\[S=\\{a\\in E:F(a)=F(a_0)\\}.\\]\n국소 상수성에 의해\n\\[a\\in S\\Rightarrow B(a,r_a)\\subset S,\\]\n\\[a\\in E\\setminus S\\Rightarrow B(a,r_a)\\subset E\\setminus S.\\]\n따라서 \\(S,E\\setminus S\\)는 상대적으로 열린집합이다.\n\\[a_0\\in S,\\quad E=S\\cup(E\\setminus S),\\quad S\\cap(E\\setminus S)=\\varnothing.\\]\n연결성에 의해 \\(E\\setminus S=\\varnothing\\).\n\\[\\boxed{F(a)=F(a_0)\\quad(\\forall a\\in E)}.\\]",
      "theory": "**극값의 필요조건**\n내부점 \\(a\\)에서 미분가능한 실수값 함수가 국소 극값을 가지면 \\(f'(a)=0\\).\n**영도함수**\n\\[E\\text{ connected and open},\\quad F'=0\\Rightarrow F\\text{ constant}.\\]",
      "proof": "\\(a\\)에서 국소 극값을 갖는다고 하자.\n임의의 방향 \\(v\\)에 대해\n\\[g(t)=f(a+tv).\\]\n\\(t=0\\)에서 \\(g\\)가 국소 극값을 가지므로 Fermat 정리로 \\(g'(0)=0\\).\n\\[\\begin{aligned}0=g'(0)&=f'(a)v.\\end{aligned}\\]\n\\[\\forall v,\\ f'(a)v=0\\Rightarrow f'(a)=0.\\]",
      "key": "극값이면 도함수 0이지만 역은 거짓이다. 국소 상수와 전역 상수는 연결성으로 이어진다."
    },
    {
      "id": "fixed-point",
      "title": "Compactness · 고정점 · Contraction",
      "stage": "D · 국소 정리 준비",
      "goal": "엄격한 거리 감소와 균일 수축을 구분한다.",
      "exercise": "\\(g(x)=(x+2)/3\\)을 \\([0,1]\\)에서 생각하자. 자기 자신으로 보내는지, 수축인지, 고정점이 무엇인지 확인하라.",
      "solution": "**1. 자기 사상**\n\\[0\\le x\\le1\\Rightarrow\\frac23\\le\\frac{x+2}{3}\\le1.\\]\n\\[g([0,1])=[2/3,1]\\subset[0,1].\\]\n**2. 수축**\n\\[\\begin{aligned}|g(x)-g(y)|&=\\left|\\frac{x+2}{3}-\\frac{y+2}{3}\\right|\\\\&=\\frac13|x-y|.\\end{aligned}\\]\n수축 상수는 \\(c=1/3<1\\).\n**3. 고정점**\n\\[\\begin{aligned}g(x)=x&\\iff \\frac{x+2}{3}=x\\\\&\\iff x+2=3x\\\\&\\iff \\boxed{x=1}.\\end{aligned}\\]",
      "theory": "**Def. Uniform contraction**\n\\[d(gx,gy)\\le c\\,d(x,y),\\quad 0\\le c<1.\\]\n**Rudin Thm. 9.23**\n공집합 아닌 완비 거리공간에서 균일 수축 자기 사상은 유일한 고정점을 갖는다.\nCompact 집합에서는 엄격한 거리 감소 자기 사상도 고정점을 갖는다.",
      "proof": "**1. 존재성**\n\\[\\rho(x)=d(x,g(x)).\\]\n연속인 \\(\\rho\\)는 compact 집합에서 최소점 \\(p\\)를 갖는다.\n\\[\\rho(p)\\le\\rho(x)\\quad(\\forall x).\\]\n\\(g(p)\\ne p\\)라고 가정하면\n\\[\\begin{aligned}\\rho(g(p))&=d(g(p),g(g(p)))\\\\&<d(p,g(p))=\\rho(p).\\end{aligned}\\]\n최소성에 모순이다.\n\\[\\rho(p)=0\\Rightarrow g(p)=p.\\]\n**2. 유일성**\n서로 다른 고정점 \\(p,q\\)가 있다고 가정하면\n\\[d(p,q)=d(g(p),g(q))<d(p,q).\\]\n모순이다.",
      "key": "완비성과 균일 수축, compactness와 엄격한 거리 감소를 혼동하지 말자."
    },
    {
      "id": "foundation-drill-19",
      "title": "엄격한 거리 감소지만 고정점이 없는 반례",
      "stage": "D · 국소 정리 준비 · 기초 Drill 19",
      "goal": "엄격한 거리 감소와 균일 수축의 차이를 직접 확인한다.",
      "exercise": "\\(f:\\mathbb R\\to\\mathbb R,\\ f(x)=\\sqrt{x^2+1}\\). 고정점이 없는지 확인하고 서로 다른 두 점의 거리가 엄격하게 감소함을 보여라.",
      "solution": "**1. 고정점이 없다.**\n\\[\\begin{aligned}f(x)=x&\\Rightarrow\\sqrt{x^2+1}=x\\\\&\\Rightarrow x^2+1=x^2\\\\&\\Rightarrow1=0.\\end{aligned}\\]\n**2. 거리는 엄격히 감소한다.**\n\\[f'(x)=\\frac{x}{\\sqrt{x^2+1}},\\quad |f'(x)|<1.\\]\nMVT에 의해 서로 다른 \\(a,b\\)에 대해\n\\[\\begin{aligned}|f(a)-f(b)|&=|f'(c)||a-b|\\\\&<|a-b|.\\end{aligned}\\]\n**3. 균일 수축은 아니다.**\n\\[\\lim_{x\\to\\infty}|f'(x)|=1.\\]\n만약 공통 상수 \\(c_0<1\\)이 존재한다면\n\\[\\left|\\frac{f(x+h)-f(x)}h\\right|\\le c_0\\Rightarrow |f'(x)|\\le c_0.\\]\n이는 위 극한과 모순이다.",
      "theory": "엄격한 거리 감소:\n\\[d(f(x),f(y))<d(x,y)\\quad(x\\ne y).\\]\n균일 수축:\n\\[\\exists c<1,\\ \\forall x,y:\\ d(f(x),f(y))\\le c\\,d(x,y).\\]\n두 조건은 같지 않다.",
      "proof": "",
      "key": "첨부 문제에서 가장 가치 있는 반례 중 하나. Compactness가 왜 필요한지 연결한다."
    },
    {
      "id": "foundation-drill-20",
      "title": "Compactness와 잔차 함수의 최솟값",
      "stage": "D · 국소 정리 준비 · 기초 Drill 20",
      "goal": "고정점 문제를 연속함수의 최소화 문제로 바꾼다.",
      "exercise": "\\(f:[0,1]\\to[0,1],\\ f(x)=(x+1)/3\\). \\(\\rho(x)=|x-f(x)|\\)를 계산하고 최솟값과 그 점에서의 고정점 관계를 설명하라.",
      "solution": "**1. 잔차 함수**\n\\[\\begin{aligned}\\rho(x)&=|x-f(x)|\\\\&=\\left|x-\\frac{x+1}{3}\\right|\\\\&=\\left|\\frac{2x-1}{3}\\right|.\\end{aligned}\\]\n**2. 최소값**\n\\[\\rho(x)\\ge0.\\]\n\\[\\rho(1/2)=0.\\]\n\\[\\boxed{\\min_{x\\in[0,1]}\\rho(x)=0}.\\]\n**3. 고정점**\n\\[\\rho(x)=0\\iff x=f(x).\\]\n\\[f(1/2)=\\frac{1/2+1}{3}=\\boxed{\\frac12}.\\]",
      "theory": "공집합 아닌 compact 거리공간의 엄격한 거리 감소 자기 사상에 대해\n\\[\\rho(x)=d(x,f(x))\\]\n는 연속이고 최소값을 갖는다.",
      "proof": "최소점 \\(p\\)를 잡는다.\n\\[\\rho(p)\\le\\rho(x)\\quad(\\forall x).\\]\n\\(p\\ne f(p)\\)라면\n\\[\\begin{aligned}\\rho(f(p))&=d(f(p),f(f(p)))\\\\&<d(p,f(p))\\\\&=\\rho(p).\\end{aligned}\\]\n최소성에 모순이다.\n\\[\\boxed{\\rho(p)=0\\Rightarrow f(p)=p}.\\]",
      "key": "HW5-5의 증명에서 최소화할 함수가 왜 필요한지를 구체적인 예제로 익힌다."
    },
    {
      "id": "foundation-drill-21",
      "title": "역함수 정리를 적용할 수 있는 점 전체",
      "stage": "D · 국소 정리 · 기초 Drill 21",
      "goal": "한 점에서의 판정에서 매개변수 조건 판정으로 확장한다.",
      "exercise": "\\(f(x,y)=(2x+y,x+y^2)\\)에 대해 Inverse Function Theorem을 적용할 수 있는 모든 점을 구하라.",
      "solution": "**1. \\(C^1\\) 조건**\n\\(f\\)는 다항함수이므로 \\(C^1\\).\n**2. 도함수의 가역성**\n\\[f'(x,y)=\\begin{pmatrix}2&1\\\\1&2y\\end{pmatrix}.\\]\n\\[\\det f'(x,y)=4y-1.\\]\n\\[\\det f'(x,y)\\ne0\\iff y\\ne\\frac14.\\]\n**3. 결론**\n\\[\\boxed{\\{(x,y)\\in\\mathbb R^2:y\\ne1/4\\}}\\]\n\\(y=1/4\\)에서는 정리만으로 국소 단사 여부를 판단할 수 없다.",
      "theory": "\\[f\\in C^1,\\quad f'(a)\\text{ invertible}\\Rightarrow\\text{local inverse exists}.\\]\n충분조건이 실패한다고 결론이 거짓인 것은 아니다.",
      "proof": "",
      "key": "HW6처럼 점 전체를 묻는 문제에서는 먼저 determinant가 0인 집합을 구한다."
    },
    {
      "id": "inverse",
      "title": "Inverse Function Theorem",
      "stage": "D · 국소 정리",
      "goal": "국소 가역성의 충분조건을 판별한다.",
      "exercise": "\\(F(x,y)=(x+y,x-y^2)\\). 원점 근방에서 역함수가 존재하는지 판정하고 \\(D(F^{-1})(0,0)\\)을 구하라.",
      "solution": "**1. 역함수 정리의 가정**\n\\(F\\)는 다항함수이므로 \\(C^1\\).\n\\[DF(x,y)=\\begin{pmatrix}1&1\\\\1&-2y\\end{pmatrix}.\\]\n\\[DF(0,0)=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}.\\]\n\\[\\det DF(0,0)=-1\\ne0.\\]\n따라서 원점 근방에서 국소 역함수가 존재한다.\n**2. 역함수의 도함수**\n\\[F(0,0)=(0,0).\\]\n\\[\\begin{aligned}D(F^{-1})(0,0)&=[DF(0,0)]^{-1}\\\\&=\\frac1{-1}\\begin{pmatrix}0&-1\\\\-1&1\\end{pmatrix}\\\\&=\\boxed{\\begin{pmatrix}0&1\\\\1&-1\\end{pmatrix}}.\\end{aligned}\\]",
      "theory": "**Rudin Thm. 9.24**\n\\(F:E\\subset\\mathbb R^n\\to\\mathbb R^n\\)이 \\(C^1\\)이고 \\(DF(a)\\)가 가역이면 근방에서 \\(C^1\\) 역함수가 존재한다.\n\\[D(F^{-1})(F(a))=[DF(a)]^{-1}.\\]",
      "proof": "\\[F^{-1}\\circ F=I.\\]\n양변을 \\(a\\)에서 미분하면\n\\[D(F^{-1})(F(a))DF(a)=I.\\]\n오른쪽에 \\(DF(a)^{-1}\\)를 곱한다.\n\\[\\boxed{D(F^{-1})(F(a))=DF(a)^{-1}}.\\]",
      "key": "det=0이면 정리 적용 불가일 뿐, 국소 단사가 실패한다고 결론 내릴 수 없다."
    },
    {
      "id": "foundation-drill-22",
      "title": "도함수가 0인 두 함수의 국소 단사성",
      "stage": "D · 국소 정리 · 기초 Drill 22",
      "goal": "정리의 가정 실패에서 정반대 결론이 나오는 경우를 비교한다.",
      "exercise": "\\(f(x)=x^2,\\ g(x)=x^3\\). 두 함수의 원점 도함수가 가역인지, 원점 근방에서 단사인지 각각 판정하라.",
      "solution": "**1. 도함수**\n\\[f'(x)=2x,\\quad g'(x)=3x^2.\\]\n\\[f'(0)=g'(0)=0.\\]\n두 함수 모두 원점에서 도함수가 가역이 아니다.\n**2. \\(f(x)=x^2\\)의 국소 단사성**\n임의의 \\(r>0\\)에 대해 \\(t=r/2\\)로 둔다.\n\\[t,-t\\in(-r,r),\\quad t\\ne-t.\\]\n\\[f(t)=t^2=f(-t).\\]\n따라서 어떤 원점 근방에서도 단사가 아니다.\n**3. \\(g(x)=x^3\\)의 국소 단사성**\n\\[x<y\\Rightarrow x^3<y^3.\\]\n엄격 증가하므로 전역 단사이고, 따라서 국소 단사이다.",
      "theory": "정리의 논리 구조가\n\\[P\\Rightarrow Q\\]\n라 하더라도\n\\[\\neg P\\not\\Rightarrow\\neg Q.\\]\nIFT가 적용되지 않는 점은 별도로 조사해야 한다.",
      "proof": "",
      "key": "HW6의 특이점은 IFT 적용 불가에서 멈추고 실제 단사성을 따로 조사한다."
    },
    {
      "id": "local-global",
      "title": "Local vs. Global · 특이점",
      "stage": "D · 국소 정리",
      "goal": "정리의 역과 전역 성질을 잘못 추론하지 않는다.",
      "exercise": "(1) \\(f(x)=x^3\\)는 0 근방에서 단사인가? \\(f'(0)\\)은? (2) \\(F(x,y)=(e^x\\cos y,e^x\\sin y)\\)는 국소 단사인가? 전역 단사인가?",
      "solution": "**1. \\(f(x)=x^3\\)**\n\\[f'(x)=3x^2,\\quad f'(0)=0.\\]\n\\[x<y\\Rightarrow x^3<y^3.\\]\n전역 단사이므로 원점 근방에서도 단사이다.\n**2. \\(F(x,y)=(e^x\\cos y,e^x\\sin y)\\)**\n\\[\\begin{aligned}DF(x,y)&=\\begin{pmatrix}e^x\\cos y&-e^x\\sin y\\\\e^x\\sin y&e^x\\cos y\\end{pmatrix},\\\\\\det DF(x,y)&=e^{2x}(\\cos^2y+\\sin^2y)\\\\&=e^{2x}>0.\\end{aligned}\\]\n\\(F\\in C^1\\)이므로 IFT에 의해 모든 점에서 국소 단사이다.\n그러나\n\\[F(x,y+2\\pi)=F(x,y),\\quad (x,y+2\\pi)\\ne(x,y).\\]\n따라서 전역 단사는 아니다.",
      "theory": "국소 단사: 각 점 주변의 어떤 열린 근방에서 단사.\n전역 단사:\n\\[F(a)=F(b)\\Rightarrow a=b\\quad(a,b\\in E).\\]\n전역 단사이면 국소 단사이지만 역은 성립하지 않는다.",
      "proof": "",
      "key": "IFT의 충분조건과 실제 국소 단사 여부를 따로 판단한다."
    },
    {
      "id": "implicit",
      "title": "Implicit Function Theorem",
      "stage": "D · 국소 정리",
      "goal": "음함수 미분에서 풀 변수에 대한 블록을 찾는다.",
      "exercise": "\\(F(x,y)=x^2+y^2-5\\). \\((1,2)\\) 근방에서 \\(y=g(x)\\)로 나타낼 수 있는지 판정하고 \\(g'(1)\\)을 구하라.",
      "solution": "**1. 음함수 정리 적용**\n\\[F(1,2)=1+4-5=0.\\]\n\\(F\\)는 다항함수이므로 \\(C^1\\).\n\\[F_y(x,y)=2y,\\quad F_y(1,2)=4\\ne0.\\]\n따라서 \\(y=g(x)\\), \\(g(1)=2\\)인 국소 음함수가 존재한다.\n**2. 양변 미분**\n\\[F(x,g(x))=x^2+g(x)^2-5=0.\\]\n\\[2x+2g(x)g'(x)=0.\\]\n\\[g'(x)=-\\frac{x}{g(x)}.\\]\n\\[\\boxed{g'(1)=-\\frac12}.\\]",
      "theory": "**Rudin Thm. 9.28**\n\\(F(a,b)=0\\), \\(F\\in C^1\\), \\(F_y(a,b)\\)가 가역이면 \\(y=g(x)\\)인 국소 \\(C^1\\) 음함수가 존재한다.\n\\[Dg=-F_y^{-1}F_x.\\]",
      "proof": "\\[F(x,g(x))=0.\\]\nChain rule로\n\\[F_x(x,g(x))+F_y(x,g(x))Dg(x)=0.\\]\n\\[F_yDg=-F_x.\\]\n왼쪽에 \\(F_y^{-1}\\)를 곱한다.\n\\[\\boxed{Dg=-F_y^{-1}F_x}.\\]",
      "key": "강의에서 풀어내는 변수를 x로 쓰는 경우도 있다. 변수 이름이 아니라 가역 블록을 확인한다."
    },
    {
      "id": "foundation-drill-25",
      "title": "입력이 두 개인 음함수 미분",
      "stage": "D · 국소 정리 · 기초 Drill 25",
      "goal": "한 입력의 음함수에서 여러 입력 방향으로 확장한다.",
      "exercise": "\\(F(x,y,z)=x^2+x+y^2+z\\). \\(F=0\\)이 \\((0,1,-1)\\) 근방에서 \\(x=G(y,z)\\)를 정의하는지 확인하고 \\(D_1G(1,-1),D_2G(1,-1)\\)를 구하라.",
      "solution": "**1. 존재 조건**\n\\[F(0,1,-1)=0^2+0+1-1=0.\\]\n\\(F\\in C^1\\).\n\\[F_x=2x+1,\\quad F_x(0,1,-1)=1\\ne0.\\]\n따라서 \\(x=G(y,z)\\), \\(G(1,-1)=0\\)인 국소 음함수가 존재한다.\n**2. \\(y\\) 방향**\n\\[F(G(y,z),y,z)=0.\\]\n\\[F_xD_1G+F_y=0.\\]\n\\(F_y=2y\\)이므로 해당 점에서\n\\[1\\cdot D_1G(1,-1)+2=0.\\]\n\\[\\boxed{D_1G(1,-1)=-2}.\\]\n**3. \\(z\\) 방향**\n\\[F_xD_2G+F_z=0.\\]\n\\(F_z=1\\)이므로\n\\[1\\cdot D_2G(1,-1)+1=0.\\]\n\\[\\boxed{D_2G(1,-1)=-1}.\\]",
      "theory": "\\(x=G(w)\\), \\(w=(y,z)\\)라 하면\n\\[F(G(w),w)=0.\\]\n\\[F_xDG+F_w=0\\Rightarrow DG=-F_x^{-1}F_w.\\]",
      "proof": "",
      "key": "HW7-5의 핵심. 입력이 늘어나도 각 방향의 chain rule을 적용하면 된다."
    },
    {
      "id": "foundation-drill-26",
      "title": "Jacobian의 Rank와 원래 함수의 Range",
      "stage": "E · Rank · 기초 Drill 26",
      "goal": "미분의 rank와 비선형 함수의 치역을 분리한다.",
      "exercise": "\\(f(x,y)=(x^2+y^2,2x^2+2y^2)\\)에 대해 (1) \\(f'(x,y)\\), (2) \\(\\operatorname{rank}f'(x,y)\\), (3) \\(R(f)\\)를 구하라.",
      "solution": "**1. Jacobian**\n\\[f'(x,y)=\\begin{pmatrix}2x&2y\\\\4x&4y\\end{pmatrix}.\\]\n**2. Rank**\n\\[\\text{row}_2=2\\,\\text{row}_1.\\]\n\\[\\operatorname{rank}f'(x,y)=\\begin{cases}0,&(x,y)=(0,0),\\\\1,&(x,y)\\ne(0,0).\\end{cases}\\]\n**3. 함수의 치역**\n\\[t=x^2+y^2\\ge0,\\quad f(x,y)=(t,2t).\\]\n반대로 모든 \\(t\\ge0\\)에 대해\n\\[f(\\sqrt t,0)=(t,2t).\\]\n\\[\\boxed{R(f)=\\{(t,2t):t\\ge0\\}}.\\]",
      "theory": "\\[\\operatorname{rank}f'(a)=\\dim R(f'(a)).\\]\n\\[R(f)=\\{f(x):x\\in E\\}.\\]\n도함수의 치역은 선형 부분공간이지만 원래 비선형 함수의 치역은 그럴 필요가 없다.",
      "proof": "",
      "key": "HW8-1의 핵심: 함수의 치역은 도함수의 rank만으로 결정되지 않는다."
    },
    {
      "id": "projection",
      "title": "Projection · Rank–Nullity",
      "stage": "E · Rank",
      "goal": "사영의 제곱과 공간 분해를 확인한다.",
      "exercise": "\\(P(x,y,z)=(x,y,0)\\). \\(P^2=P\\)인지, \\(N(P),R(P)\\) 및 두 차원의 합을 구하라.",
      "solution": "**1. Projection 조건**\n\\[\\begin{aligned}P^2(x,y,z)&=P(P(x,y,z))\\\\&=P(x,y,0)\\\\&=(x,y,0)=P(x,y,z).\\end{aligned}\\]\n\\[\\boxed{P^2=P}.\\]\n**2. Kernel**\n\\[P(x,y,z)=0\\iff x=y=0.\\]\n\\[(0,0,z)=z(0,0,1).\\]\n\\[\\boxed{N(P)=\\operatorname{span}\\{(0,0,1)\\}}.\\]\n**3. Range**\n\\[P(x,y,z)=(x,y,0)=x(1,0,0)+y(0,1,0).\\]\n\\[\\boxed{R(P)=\\operatorname{span}\\{(1,0,0),(0,1,0)\\}}.\\]\n\\[\\dim N(P)+\\dim R(P)=1+2=3.\\]",
      "theory": "**Rudin Def. 9.31**\n선형연산자 \\(P:X\\to X\\)가 \\(P^2=P\\)이면 projection이다.\n**Rank–Nullity**\n\\[\\dim N(A)+\\dim R(A)=n,\\quad A:\\mathbb R^n\\to\\mathbb R^m.\\]",
      "proof": "**1. Projection은 공간을 두 부분으로 분해한다.**\n\\[x=Px+(x-Px).\\]\n\\[Px\\in R(P),\\quad P(x-Px)=Px-P^2x=0.\\]\n\\[x-Px\\in N(P).\\]\n\\(v\\in N(P)\\cap R(P)\\)이면 \\(v=Pw\\)이고\n\\[0=Pv=P^2w=Pw=v.\\]\n따라서\n\\[X=N(P)\\oplus R(P).\\]\n**2. 일반 선형변환으로 확장한다.**\n\\(Y=R(A)\\) 위에 오른쪽 역 \\(S:Y\\to\\mathbb R^n\\)을 잡는다.\n\\[AS=I_Y,\\quad P=SA.\\]\n\\[P^2=S(AS)A=SA=P.\\]\n\\[Ax=0\\Rightarrow Px=0,\\quad Px=0\\Rightarrow Ax=APx=0.\\]\n\\[N(P)=N(A),\\quad R(P)=S(Y).\\]\n\\(S\\)는 단사이므로 \\(\\dim R(P)=\\dim R(A)\\).\n\\[\\boxed{n=\\dim N(A)+\\dim R(A)}.\\]",
      "key": "사영은 직교일 필요가 없다. HW8의 S는 A의 치역 위에서 정의한다."
    },
    {
      "id": "foundation-drill-27",
      "title": "비직교 Projection과 벡터의 직합 분해",
      "stage": "E · Rank · 기초 Drill 27",
      "goal": "좌표 사영에서 일반적인 사영으로 넘어간다.",
      "exercise": "\\(P(x,y,z)=(x+y,0,z)\\). (1) \\(P^2=P\\), (2) \\(N(P),R(P)\\), (3) 임의의 벡터를 kernel과 range의 원소의 합으로 표현하라.",
      "solution": "**1. Projection 조건**\n\\[P^2(x,y,z)=P(x+y,0,z)=(x+y,0,z)=P(x,y,z).\\]\n**2. Kernel과 Range**\n\\[P(x,y,z)=0\\iff x+y=0,\\ z=0.\\]\n\\[(-y,y,0)=y(-1,1,0).\\]\n\\[\\boxed{N(P)=\\operatorname{span}\\{(-1,1,0)\\}}.\\]\n\\[P(x,y,z)=(x+y)(1,0,0)+z(0,0,1).\\]\n\\[\\boxed{R(P)=\\operatorname{span}\\{(1,0,0),(0,0,1)\\}}.\\]\n**3. 실제 벡터 분해**\n\\[\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}=\\underbrace{\\begin{pmatrix}-y\\\\y\\\\0\\end{pmatrix}}_{\\in N(P)}+\\underbrace{\\begin{pmatrix}x+y\\\\0\\\\z\\end{pmatrix}}_{\\in R(P)}.\\]",
      "theory": "선형 projection이면\n\\[X=N(P)\\oplus R(P).\\]\n직교성은 요구하지 않는다.",
      "proof": "**1. 전체 공간이 두 공간의 합이다.**\n\\[v=(v-Pv)+Pv.\\]\n\\[P(v-Pv)=Pv-P^2v=0.\\]\n\\[v-Pv\\in N(P),\\quad Pv\\in R(P).\\]\n**2. 교집합은 영벡터뿐이다.**\n\\[w\\in N(P)\\cap R(P)\\Rightarrow Pw=0,\\ w=Pu.\\]\n\\[w=Pu=P^2u=Pw=0.\\]\n\\[\\boxed{X=N(P)\\oplus R(P)}.\\]",
      "key": "HW8-2에서 쓰는 분해를 실제 비직교 사영으로 훈련한다."
    },
    {
      "id": "rank-theorem",
      "title": "Rank Theorem · 국소 좌표",
      "stage": "E · Rank",
      "goal": "일정한 rank가 어떤 국소 구조를 뜻하는지 확인한다.",
      "exercise": "\\(F(x,y)=(x+y,2x+2y)\\). 도함수 rank를 구하고 \\(G(x,y)=(x+y,y)\\)를 새 좌표로 쓰면 \\(F\\circ G^{-1}\\)이 무엇인지 구하라.",
      "solution": "**1. 도함수의 rank**\n\\[DF(x,y)=\\begin{pmatrix}1&1\\\\2&2\\end{pmatrix}.\\]\n\\[\\text{row}_2=2\\,\\text{row}_1,\\quad\\operatorname{rank}DF=1.\\]\n**2. 새 좌표의 역변환**\n\\[(u,v)=G(x,y)=(x+y,y).\\]\n\\[v=y,\\quad x=u-v.\\]\n\\[G^{-1}(u,v)=(u-v,v).\\]\n**3. 새 좌표에서 함수 표현**\n\\[\\begin{aligned}(F\\circ G^{-1})(u,v)&=F(u-v,v)\\\\&=((u-v)+v,2(u-v)+2v)\\\\&=\\boxed{(u,2u)}.\\end{aligned}\\]\n출력은 \\(v\\)에 의존하지 않는다.",
      "theory": "**Rudin Thm. 9.32 — Rank Theorem**\n\\(C^1\\) 함수의 rank가 근방에서 일정하게 \\(r\\)이고 적절한 \\(r\\times r\\) 소행렬이 가역이면 국소 입력 좌표를 바꿀 수 있다.\n\\[F(H(u,v))=(u,\\varphi(u)).\\]\n여기서 \\(u\\)는 \\(r\\)차원 좌표이다.",
      "proof": "",
      "key": "rank를 한 점에서만 확인하는 것과 근방 전체에서 일정하다고 가정하는 것은 다르다."
    },
    {
      "id": "determinant",
      "title": "Determinant · Multilinearity · Alternating",
      "stage": "F · 행렬식",
      "goal": "열별 선형성을 직접 사용한다.",
      "exercise": "\\(A\\)의 열이 \\(u=(1,2),v=(3,4)\\)이다. \\(\\det[u,v]\\), \\(\\det[u,u+v]\\), \\(\\det[v,u]\\)를 구하고 관계를 설명하라.",
      "solution": "**1. 원래 행렬식**\n\\[\\det[u,v]=\\begin{vmatrix}1&3\\\\2&4\\end{vmatrix}=4-6=\\boxed{-2}.\\]\n**2. 열별 선형성**\n\\[\\begin{aligned}\\det[u,u+v]&=\\det[u,u]+\\det[u,v]\\\\&=0-2=\\boxed{-2}.\\end{aligned}\\]\n**3. 열 교환**\n\\[\\det[v,u]=-\\det[u,v]=\\boxed2.\\]",
      "theory": "**Rudin 9.33–9.34**\nMultilinearity: 각 열에 대해 선형이다.\n\\[\\det[a+b,c]=\\det[a,c]+\\det[b,c].\\]\nAlternating: 반복 열을 가진 행렬식은 0이다.\n\\[\\det[a,a]=0,\\quad\\det[b,a]=-\\det[a,b].\\]\nNormalization: \\(\\det I=1\\).\n이 성질들이 determinant를 유일하게 결정한다.",
      "proof": "먼저 \\(2\\times2\\)에서 전개해 보자.\n\\[a=a_1e_1+a_2e_2,\\quad b=b_1e_1+b_2e_2.\\]\n\\[\\begin{aligned}\\det[a,b]={}&a_1b_1\\det[e_1,e_1]+a_1b_2\\det[e_1,e_2]\\\\&+a_2b_1\\det[e_2,e_1]+a_2b_2\\det[e_2,e_2]\\\\={}&0+a_1b_2-a_2b_1+0.\\end{aligned}\\]\n일반 \\(n\\)차원에서도\n\\[a_j=a_{1j}e_1+a_{2j}e_2+\\cdots+a_{nj}e_n.\\]\n모든 열을 전개하면 반복 기저를 포함한 항은 0이다.\n남는 항은 기저를 한 번씩 선택한 순열에 해당한다.\n각 항의 부호는 열 교환으로 결정되므로 determinant가 유일하게 결정된다.",
      "key": "행렬식은 행렬 전체에 대한 선형함수가 아니다."
    },
    {
      "id": "det-applications",
      "title": "Determinant의 변화율 · Rank-one",
      "stage": "F · 행렬식",
      "goal": "열별 전개로 1차항만 뽑는다.",
      "exercise": "(1) \\(A=I_2,B=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\)일 때 \\(\\lim_{h\\to0}(\\det(A+hB)-\\det A)/h\\)를 구하라. (2) \\(u=(1,2)^T,v=(3,4)^T\\)에 대해 \\(\\det(I+uv^T)\\)를 계산하라.",
      "solution": "**1. 행렬식의 변화율**\n\\[I+hB=\\begin{pmatrix}1+h&2h\\\\3h&1+4h\\end{pmatrix}.\\]\n\\[\\begin{aligned}\\det(I+hB)&=(1+h)(1+4h)-6h^2\\\\&=1+5h-2h^2.\\end{aligned}\\]\n\\[\\lim_{h\\to0}\\frac{\\det(I+hB)-1}{h}=\\lim_{h\\to0}(5-2h)=\\boxed5.\\]\n**2. Rank-one 행렬식**\n\\[uv^T=\\binom12(3,4)=\\begin{pmatrix}3&4\\\\6&8\\end{pmatrix}.\\]\n\\[I+uv^T=\\begin{pmatrix}4&4\\\\6&9\\end{pmatrix}.\\]\n\\[\\det(I+uv^T)=36-24=\\boxed{12}.\\]\n\\[1+v^Tu=1+3+8=12.\\]",
      "theory": "각 열을 \\(a_j+hb_j\\)로 전개하면 일차항은 정확히 한 열만 교체한 항들이다.\n**Matrix determinant lemma (특수형)**\n\\[\\det(I+uv^T)=1+v^Tu.\\]",
      "proof": "\\(I+uv^T\\)의 열은\n\\[e_1+v_1u,\\quad e_2+v_2u,\\quad\\ldots,\\quad e_n+v_nu.\\]\n**1. \\(u\\)를 선택하지 않은 항**\n\\[\\det[e_1,e_2,\\ldots,e_n]=1.\\]\n**2. \\(u\\)를 한 번 선택한 항**\n예를 들어 첫 번째 열을 교체하면\n\\[\\det[v_1u,e_2,\\ldots,e_n]=v_1u_1.\\]\n나머지 열도 같은 방식으로 \\(v_2u_2,\\ldots,v_nu_n\\).\n**3. 두 번 이상 선택한 항**\n두 열이 \\(u\\)의 배수이므로 0이다.\n\\[\\begin{aligned}\\det(I+uv^T)&=1+v_1u_1+v_2u_2+\\cdots+v_nu_n\\\\&=\\boxed{1+v^Tu}.\\end{aligned}\\]",
      "key": "HW8의 핵심은 큰 determinant를 직접 계산하는 것보다 열별 전개 구조를 이해하는 것이다."
    },
    {
      "id": "foundation-drill-29",
      "title": "Determinant의 변화율: 열별 전개 일반화",
      "stage": "F · 행렬식 · 기초 Drill 29",
      "goal": "구체적인 극한에서 일반 행렬의 방향 변화율 공식으로 연결한다.",
      "exercise": "(1) \\(A(h)=\\begin{pmatrix}1+2h&3h\\\\4h&1+5h\\end{pmatrix}\\)일 때 \\(\\lim_{h\\to0}(\\det A(h)-1)/h\\)를 구하라.\n(2) 일반적인 정사각행렬 \\(A,B\\)에 대해 열별 전개로 변화율 공식을 도출하라.",
      "solution": "**1. 구체적인 극한**\n\\[\\begin{aligned}\\det A(h)&=(1+2h)(1+5h)-12h^2\\\\&=1+7h-2h^2.\\end{aligned}\\]\n\\[\\lim_{h\\to0}\\frac{\\det A(h)-1}{h}=\\lim_{h\\to0}(7-2h)=\\boxed7.\\]\n**2. 일반화**\n\\[A=[a_1,a_2,\\ldots,a_n],\\quad B=[b_1,b_2,\\ldots,b_n].\\]\n\\[\\begin{aligned}\\det(A+hB)={}&\\det[a_1,\\ldots,a_n]\\\\&+h\\det[b_1,a_2,\\ldots,a_n]\\\\&+h\\det[a_1,b_2,\\ldots,a_n]\\\\&+\\cdots+h\\det[a_1,\\ldots,a_{n-1},b_n]\\\\&+O(h^2).\\end{aligned}\\]\n\\(A_j\\)를 \\(j\\)번째 열만 \\(b_j\\)로 교체한 행렬이라 하자.\n\\[\\det(A+hB)=\\det A+h(\\det A_1+\\det A_2+\\cdots+\\det A_n)+O(h^2).\\]\n\\[\\boxed{\\lim_{h\\to0}\\frac{\\det(A+hB)-\\det A}{h}=\\det A_1+\\det A_2+\\cdots+\\det A_n}.\\]",
      "theory": "\\[D(\\det)(A)B=\\det A_1+\\det A_2+\\cdots+\\det A_n.\\]\n\\(A\\)가 가역일 필요는 없다.",
      "proof": "2열의 경우를 직접 확인하면\n\\[\\begin{aligned}\\det[a_1+hb_1,a_2+hb_2]={}&\\det[a_1,a_2]\\\\&+h\\det[b_1,a_2]\\\\&+h\\det[a_1,b_2]\\\\&+h^2\\det[b_1,b_2].\\end{aligned}\\]\n상수항을 빼고 \\(h\\)로 나누면\n\\[\\det[b_1,a_2]+\\det[a_1,b_2]+h\\det[b_1,b_2].\\]\n\\(h\\to0\\)에서 마지막 항은 사라진다.\n일반 \\(n\\)열에서도 두 열 이상을 교체한 항은 \\(h^2\\) 이상의 차수이므로 동일한 원리가 성립한다.",
      "key": "HW8-4: 숫자 계산보다 일반적인 열 교체 공식을 이해한다."
    },
    {
      "id": "higher-derivatives",
      "title": "고계편미분 · Hessian",
      "stage": "G · 추가 강의 범위",
      "goal": "혼합편미분의 순서와 교환 조건을 확인한다.",
      "exercise": "\\(f(x,y)=x^2y+\\sin(xy)\\). \\(D_2D_1f,D_1D_2f\\)를 계산하라. 두 식은 같은가?",
      "solution": "**1. \\(x\\)를 먼저 미분**\n\\[D_1f=2xy+y\\cos(xy).\\]\n\\[\\begin{aligned}D_2D_1f&=2x+\\cos(xy)+y(-\\sin(xy))x\\\\&=2x+\\cos(xy)-xy\\sin(xy).\\end{aligned}\\]\n**2. \\(y\\)를 먼저 미분**\n\\[D_2f=x^2+x\\cos(xy).\\]\n\\[\\begin{aligned}D_1D_2f&=2x+\\cos(xy)+x(-\\sin(xy))y\\\\&=2x+\\cos(xy)-xy\\sin(xy).\\end{aligned}\\]\n\\[\\boxed{D_2D_1f=D_1D_2f}.\\]",
      "theory": "**Rudin 9.39–9.41**\n\\[D_{ij}f=D_i(D_jf).\\]\n\\[f\\in C^2(E)\\Rightarrow D_{ij}f=D_{ji}f.\\]\n혼합편미분이 존재한다는 조건만으로는 교환을 보장하지 않는다.",
      "proof": "",
      "key": "혼합편미분의 존재만으로 교환을 보장하지 않는다. C²는 충분조건이다."
    },
    {
      "id": "integral-differentiation",
      "title": "적분과 미분의 교환",
      "stage": "G · 추가 강의 범위",
      "goal": "매개변수 미분에서 균일한 조건을 확인한다.",
      "exercise": "\\(F(t)=\\int_0^1 x e^{tx}\\,dx\\). \\(F'(0)\\)을 적분 안에서 미분하여 구하라. 이 교환이 가능한 이유는?",
      "solution": "**1. 적분 안의 함수를 미분한다.**\n\\[\\varphi(x,t)=xe^{tx}.\\]\n\\[D_t\\varphi(x,t)=x^2e^{tx}.\\]\n이 함수는 \\([0,1]\\times[-1,1]\\) 위에서 연속이므로 균등연속이다.\n따라서 \\(t=0\\)에서 적분과 미분을 교환할 수 있다.\n**2. \\(t=0\\) 대입**\n\\[\\begin{aligned}F'(0)&=\\int_0^1 D_t\\varphi(x,0)\\,dx\\\\&=\\int_0^1 x^2\\,dx\\\\&=\\left[\\frac{x^3}{3}\\right]_0^1\\\\&=\\boxed{\\frac13}.\\end{aligned}\\]",
      "theory": "**Rudin Thm. 9.42**\n\\(\\varphi_t\\in R(\\alpha)\\)이고 \\(D_2\\varphi(x,t)\\)가 \\(t=s\\)에서 \\(x\\)에 대해 균일하게 연속적으로 접근하는 조건 아래\n\\[F(t)=\\int_a^b\\varphi(x,t)\\,d\\alpha(x)\\]\n에 대해\n\\[F'(s)=\\int_a^b D_2\\varphi(x,s)\\,d\\alpha(x).\\]\n\\(\\alpha\\)는 증가함수이고 \\(s\\)는 매개변수 구간의 내부점이다.",
      "proof": "**1. 차분몫을 적분 안으로 넣는다.**\n\\[\\frac{F(h)-F(0)}h=\\int_0^1\\frac{\\varphi(x,h)-\\varphi(x,0)}h\\,dx.\\]\n**2. MVT와 균등수렴**\n각 \\(x\\)에 대해 0과 \\(h\\) 사이의 \\(\\theta_x\\)가 존재한다.\n\\[\\frac{\\varphi(x,h)-\\varphi(x,0)}h=x^2e^{\\theta_x x}.\\]\n\\[\\begin{aligned}\\sup_{0\\le x\\le1}|x^2e^{\\theta_x x}-x^2|&\\le e^{|h|}-1\\\\&\\to0.\\end{aligned}\\]\n**3. 적분과 극한의 교환**\n\\[\\begin{aligned}F'(0)&=\\lim_{h\\to0}\\int_0^1\\frac{\\varphi(x,h)-\\varphi(x,0)}h\\,dx\\\\&=\\int_0^1x^2\\,dx=\\frac13.\\end{aligned}\\]",
      "key": "점별 편미분 존재만으로 교환할 수는 없다. 균일성 또는 충분한 연속성 조건을 확인한다."
    }
  ],
  "curriculumGroups": [
    {
      "id": "linear-algebra",
      "title": "A. 선형대수",
      "children": [
        {
          "id": "linear-representation",
          "title": "선형변환과 행렬",
          "lessonIds": [
            "span",
            "linear-map",
            "composition"
          ],
          "requires": [],
          "note": "선형결합 → 기저 → 행렬 → 합성"
        },
        {
          "id": "kernel-inverse",
          "title": "Kernel · Range · 가역성",
          "lessonIds": [
            "kernel-range",
            "invertibility"
          ],
          "requires": [
            "linear-representation"
          ],
          "note": "Kernel과 Range를 구한 뒤 단사·전사·가역성 판정"
        },
        {
          "id": "operator-norm",
          "title": "내적과 Operator norm",
          "lessonIds": [
            "norm"
          ],
          "requires": [],
          "note": "내적과 Cauchy–Schwarz를 알면 바로 시작"
        }
      ]
    },
    {
      "id": "analysis-prep",
      "title": "B. 미분 준비",
      "children": [
        {
          "id": "domain-geometry",
          "title": "열린집합 · 볼록성 · 연결성",
          "lessonIds": [
            "open-convex"
          ],
          "requires": [],
          "note": "선형대수와 독립적으로 복습 가능"
        },
        {
          "id": "invertible-operators",
          "title": "가역 연산자의 열린성",
          "lessonIds": [
            "operator-continuity"
          ],
          "requires": [
            "kernel-inverse",
            "operator-norm"
          ],
          "note": "가역성 및 operator norm 부등식 활용"
        }
      ]
    },
    {
      "id": "differentiation",
      "title": "C. 다변수 미분",
      "children": [
        {
          "id": "derivative-definition",
          "title": "편미분과 미분의 정의",
          "lessonIds": [
            "partial",
            "foundation-drill-06",
            "foundation-drill-07",
            "foundation-drill-08",
            "derivative"
          ],
          "requires": [
            "linear-representation"
          ],
          "note": "편미분 → 선형항 → 오차 추정 → 미분가능성"
        },
        {
          "id": "jacobian-criteria",
          "title": "Jacobian · Gradient · C¹",
          "lessonIds": [
            "jacobian",
            "foundation-drill-10",
            "c1"
          ],
          "requires": [
            "derivative-definition"
          ],
          "note": "도함수 행렬 → 방향미분 → 미분가능성 반례"
        },
        {
          "id": "chain-rule",
          "title": "Chain rule과 직선 제한",
          "lessonIds": [
            "chain"
          ],
          "requires": [
            "jacobian-criteria"
          ],
          "note": "합성의 도함수 계산"
        },
        {
          "id": "coordinate-mvt",
          "title": "좌표 경로와 MVT",
          "lessonIds": [
            "foundation-drill-15",
            "mvt",
            "foundation-drill-16"
          ],
          "requires": [],
          "note": "편미분과 일변수 평균값정리를 알면 바로 시작"
        },
        {
          "id": "zero-derivative",
          "title": "영도함수 · 극값 · 연결성",
          "lessonIds": [
            "foundation-drill-17",
            "extremum-constant"
          ],
          "requires": [
            "chain-rule",
            "domain-geometry"
          ],
          "note": "볼록한 경우 → 연결 열린집합으로 일반화"
        }
      ]
    },
    {
      "id": "local-theorems",
      "title": "D. 고정점과 국소 정리",
      "children": [
        {
          "id": "fixed-points",
          "title": "고정점과 Compactness",
          "lessonIds": [
            "fixed-point",
            "foundation-drill-19",
            "foundation-drill-20"
          ],
          "requires": [],
          "note": "고정점 → 거리 감소 반례 → 최소값 논증; 일변수 MVT·compactness 복습"
        },
        {
          "id": "inverse-theorem",
          "title": "역함수 정리 · 국소 단사성",
          "lessonIds": [
            "foundation-drill-21",
            "inverse",
            "foundation-drill-22",
            "local-global"
          ],
          "requires": [
            "kernel-inverse",
            "jacobian-criteria"
          ],
          "note": "가정 판정 → 역함수 미분 → 특이점 → 전역 반례"
        },
        {
          "id": "implicit-theorem",
          "title": "음함수 정리",
          "lessonIds": [
            "implicit",
            "foundation-drill-25"
          ],
          "requires": [
            "inverse-theorem",
            "chain-rule"
          ],
          "note": "한 입력 음함수 → 여러 입력에 대한 편미분"
        }
      ]
    },
    {
      "id": "rank",
      "title": "E. Rank와 Projection",
      "children": [
        {
          "id": "nonlinear-rank",
          "title": "Jacobian의 Rank와 함수의 Range",
          "lessonIds": [
            "foundation-drill-26"
          ],
          "requires": [
            "kernel-inverse",
            "jacobian-criteria"
          ],
          "note": "미분의 rank와 비선형 치역을 구분"
        },
        {
          "id": "projection-rank-nullity",
          "title": "Projection · Rank–Nullity",
          "lessonIds": [
            "projection",
            "foundation-drill-27"
          ],
          "requires": [
            "kernel-inverse"
          ],
          "note": "선형대수만으로 시작 가능: 사영 → 직합 분해"
        },
        {
          "id": "constant-rank",
          "title": "Rank Theorem과 국소 좌표",
          "lessonIds": [
            "rank-theorem"
          ],
          "requires": [
            "nonlinear-rank",
            "inverse-theorem"
          ],
          "note": "일정한 rank와 국소 좌표 표현"
        }
      ]
    },
    {
      "id": "determinants",
      "title": "F. Determinant",
      "children": [
        {
          "id": "det-expansion",
          "title": "행렬식의 열별 전개와 응용",
          "lessonIds": [
            "determinant",
            "det-applications",
            "foundation-drill-29"
          ],
          "requires": [
            "linear-representation"
          ],
          "note": "Multilinearity → 변화율·rank-one → 일반 공식; 기본 극한 필요"
        }
      ]
    },
    {
      "id": "additional-topics",
      "title": "G. 추가 강의 범위",
      "children": [
        {
          "id": "higher-partials",
          "title": "고계편미분",
          "lessonIds": [
            "higher-derivatives"
          ],
          "requires": [],
          "note": "기본 편미분과 일변수 미분법을 알면 바로 시작"
        },
        {
          "id": "differentiate-integral",
          "title": "적분과 미분의 교환",
          "lessonIds": [
            "integral-differentiation"
          ],
          "requires": [],
          "note": "일변수 적분·MVT·균등연속성/균등수렴 복습"
        }
      ]
    }
  ]
};
