window.STUDY_LAB = {
  "id": "analysis2-basic-concepts",
  "pageTitle": "기초 개념 Study Lab",
  "subjectLabel": "MAS242 · BASIC REVIEW",
  "sidebarTitle": "기초 개념 복습",
  "sidebarDescription": "선형대수부터 적분·미분 교환까지",
  "heroTitle": "기초 개념 Study Lab",
  "heroSubtitle": "Bottom-up · 25개 핵심 개념",
  "description": "기초 개념을 하나씩 빠르게 복습하는 25개 단원. 각 Exercise를 먼저 풀고, 풀이와 정리를 확인한 뒤 완료 체크. HW4–8과 Lecture 9–20을 참고하여 새로 작성한 복습 문제이며 강의노트 원문 문제 모음은 아닙니다.",
  "roadmap": [
    "01–06 선형대수",
    "07–08 미분 준비",
    "09–15 다변수 미분",
    "16–19 국소 정리",
    "20–21 Rank",
    "22–23 Determinant",
    "24–25 추가 강의"
  ],
  "insight": "이미 아는 개념은 짧게 확인하고 다음 단원으로. 순서는 기초 개념에서 응용으로 진행합니다.",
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
      "solution": "\\(v=2u\\)이므로 첫 집합의 span은 직선 \\(\\{(t,2t):t\\in\\mathbb R\\}\\), 기저는 \\(\\{u\\}\\), 차원은 1이다. \\(au+bw=(a,2a+b)\\)이므로 모든 \\((x,y)\\)는 \\(a=x,b=y-2x\\)로 표현된다. 두 벡터는 독립이므로 두 번째 기저는 \\(\\{u,w\\}\\), 차원은 2이다.",
      "theory": "Span은 모든 유한 선형결합의 집합이다. Basis는 선형독립인 spanning set이다. 차원은 기저 벡터의 개수이다.",
      "proof": "Span의 두 원소는 각각 유한 선형결합이다. 합이나 스칼라배 역시 유한 선형결합이며 영벡터도 포함하므로 부분공간이다.",
      "key": "Span은 집합 자체가 아니라 그 벡터들로 만들 수 있는 전체 공간이다."
    },
    {
      "id": "linear-map",
      "title": "선형변환과 표준행렬",
      "stage": "A · 선형대수",
      "goal": "열이 기저의 이미지라는 의미를 복습한다.",
      "exercise": "\\(T(e_1)=(1,2),T(e_2)=(-1,3)\\)인 선형변환의 행렬과 \\(T(2,-1)\\)을 구하라.",
      "solution": "\\[A=\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix},\\quad T(2,-1)=2T(e_1)-T(e_2)=(3,1).\\]",
      "theory": "선형변환은 \\(T(ax+by)=aT(x)+bT(y)\\)를 만족한다. 표준행렬의 \\(j\\)번째 열은 \\(T(e_j)\\)이다.",
      "proof": "\\(x=\\sum_j x_je_j\\)를 대입하면 \\(Tx=\\sum_jx_jT(e_j)=Ax\\)이다.",
      "key": "입력 방향 하나를 바꿀 때 출력이 어떻게 변하는가를 열에서 읽는다."
    },
    {
      "id": "composition",
      "title": "합성과 행렬곱",
      "stage": "A · 선형대수",
      "goal": "합성 순서와 행렬곱 순서를 연결한다.",
      "exercise": "\\(A(x,y)=(x+y,y)\\), \\(B(u,v)=(2u,v-u)\\)일 때 \\(B\\circ A\\)와 \\(A\\circ B\\)를 구하라.",
      "solution": "\\(B(A(x,y))=(2x+2y,-x)\\), \\(A(B(x,y))=(x+y,y-x)\\)이다. 각각의 행렬은 \\(\\begin{pmatrix}2&2\\\\-1&0\\end{pmatrix}\\), \\(\\begin{pmatrix}1&1\\\\-1&1\\end{pmatrix}\\)이다.",
      "theory": "합성 \\(B\\circ A\\)의 표준행렬은 \\(BA\\)이다. 합성은 일반적으로 교환되지 않는다.",
      "proof": "두 선형변환의 합성은 \\(B(A(ax+by))=aB(Ax)+bB(Ay)\\)이므로 선형이다.",
      "key": "오른쪽 행렬이 먼저 작용한다. Chain rule의 순서와 같다."
    },
    {
      "id": "kernel-range",
      "title": "Kernel · Range · Rank",
      "stage": "A · 선형대수",
      "goal": "선형변환의 잃어버린 방향과 출력 공간을 계산한다.",
      "exercise": "\\(A(x,y,z)=(x+y,2x+2y)\\). \\(N(A),R(A)\\), rank, nullity를 구하라.",
      "solution": "\\(x+y=0\\)이므로 \\(N(A)=\\operatorname{span}\\{(1,-1,0),(0,0,1)\\}\\). \\(R(A)=\\operatorname{span}\\{(1,2)\\}\\). rank는 1, nullity는 2이다.",
      "theory": "\\(N(A)=\\{x:Ax=0\\}\\), \\(R(A)=\\{Ax:x\\in\\mathbb R^n\\}\\), \\(\\operatorname{rank}A=\\dim R(A)\\).",
      "proof": "선형성으로 두 집합 모두 덧셈과 스칼라배에 대해 닫혀 있고 영벡터를 포함한다.",
      "key": "rank는 출력 공간 차원이고 nullity는 사라지는 입력 방향의 차원이다."
    },
    {
      "id": "invertibility",
      "title": "단사 · 전사 · 가역성",
      "stage": "A · 선형대수",
      "goal": "정사각 행렬의 가역성 조건을 구분한다.",
      "exercise": "\\(A_a=\\begin{pmatrix}1&a\\\\2&4\\end{pmatrix}\\). 단사, 전사, 가역인 \\(a\\)의 범위를 구하라. \\(a=2\\)일 때 kernel을 구하라.",
      "solution": "연립방정식에서 \\((4-2a)y=0\\). \\(a\\ne2\\)이면 \\(x=y=0\\)뿐이고 전단사이며 가역이다. \\(a=2\\)이면 \\(N(A)=\\operatorname{span}\\{(-2,1)\\}\\)이다.",
      "theory": "유한차원 공간의 선형 endomorphism에서 단사, 전사, 가역성은 동치이다. 정사각행렬은 \\(\\det A\\ne0\\)일 때 가역이다.",
      "proof": "\\(Ax=Ay\\iff A(x-y)=0\\). 따라서 단사와 자명한 kernel이 동치다. 정사각 행렬의 열이 독립이면 기저를 이루어 전사이다.",
      "key": "직사각형 행렬에서는 단사와 전사가 일반적으로 동치가 아니다."
    },
    {
      "id": "norm",
      "title": "내적 · Cauchy–Schwarz · Operator norm",
      "stage": "A · 선형대수",
      "goal": "오차 추정에 필요한 norm을 복습한다.",
      "exercise": "\\(T(x,y)=3x+4y\\). \\(\\|T\\|=\\sup_{|h|\\le1}|Th|\\)를 구하고 최댓값이 달성되는 벡터를 찾아라.",
      "solution": "Cauchy–Schwarz로 \\(|3x+4y|\\le5|(x,y)|\\). \\(h=(3/5,4/5)\\)에서 \\(|Th|=5\\). 따라서 \\(\\|T\\|=5\\).",
      "theory": "\\(|u\\cdot v|\\le |u||v|\\). 선형변환에 대해 \\(|Ah|\\le\\|A\\||h|\\), \\(\\|BA\\|\\le\\|B\\|\\|A\\|\\).",
      "proof": "\\(h\\ne0\\)이면 \\(h/|h|\\)를 norm 정의에 대입한다. 합성의 부등식은 \\(|BAh|\\le\\|B\\||Ah|\\le\\|B\\|\\|A\\||h|\\)에서 얻는다.",
      "key": "Operator norm은 단위 입력이 얼마나 늘어날 수 있는지 나타낸다."
    },
    {
      "id": "open-convex",
      "title": "열린집합 · 공 · 볼록성 · 연결성",
      "stage": "B · 미분 준비",
      "goal": "MVT와 국소 정리의 정의역 조건을 구분한다.",
      "exercise": "\\(E=\\mathbb R^2\\setminus\\{0\\}\\)는 열린집합인가? 볼록한가? 연결인가? \\(a=(1,0)\\) 주변에 \\(E\\)에 포함된 공을 하나 적어라.",
      "solution": "\\(B(a,1/2)\\subset E\\). 일반적인 \\(p\\ne0\\)에서는 \\(B(p,|p|/2)\\subset E\\)이므로 열린집합이다. \\((1,0),(-1,0)\\)의 중점이 원점이므로 볼록하지 않다. 두 점은 원점을 피하는 원호와 반지름 방향 경로로 연결할 수 있어 경로연결, 따라서 연결이다.",
      "theory": "Open: 모든 점이 내부점. Convex: 두 점을 잇는 선분 전체가 포함. Connected: 서로소인 두 공집합 아닌 상대적 열린집합으로 분리되지 않음.",
      "proof": "공은 삼각부등식으로 볼록하다. 볼록집합은 선분 경로를 통해 연결이다. 역은 성립하지 않는다.",
      "key": "연결집합에 전역 MVT를 곧바로 적용하면 안 된다. 작은 공에서 시작한다."
    },
    {
      "id": "operator-continuity",
      "title": "가역 연산자의 열린성",
      "stage": "B · 미분 준비",
      "goal": "작은 행렬 변화가 가역성을 유지하는 이유를 익힌다.",
      "exercise": "\\(A=I\\), \\(\\|H\\|<1\\). \\((I+H)x=0\\)이면 \\(x=0\\)임을 보여라.",
      "solution": "\\((I+H)x=0\\)이면 \\(x=-Hx\\)이므로 \\(|x|\\le\\|H\\||x|\\). \\(x\\ne0\\)이면 \\(1\\le\\|H\\|\\)라는 모순이다. 따라서 \\(I+H\\)는 단사이고 유한차원에서 가역이다.",
      "theory": "Rudin Thm. 9.8: 가역 선형연산자 집합은 열려 있으며 역변환 연산은 연속이다.",
      "proof": "가역 \\(A\\)에 대해 \\(A+H=A(I+A^{-1}H)\\). \\(\\|H\\|<1/\\|A^{-1}\\|\\)이면 같은 논증으로 가역이다. 또한 \\(\\|(I+K)^{-1}\\|\\le(1-\\|K\\|)^{-1}\\)이고 \\(B^{-1}-A^{-1}=B^{-1}(A-B)A^{-1}\\)이므로 \\(B\\to A\\)일 때 역도 수렴한다.",
      "key": "IFT에서는 도함수가 한 점에서 가역이면 근방에서도 가역인 성질이 사용된다."
    },
    {
      "id": "partial",
      "title": "편미분과 Gradient",
      "stage": "C · 다변수 미분",
      "goal": "좌표 방향을 고정한 일변수 미분을 계산한다.",
      "exercise": "\\(f(x,y)=x^2y+\\sin y\\). \\(D_1f,D_2f,\\nabla f(1,0)\\)을 계산하라.",
      "solution": "\\(D_1f=2xy,\\ D_2f=x^2+\\cos y\\). 따라서 \\(\\nabla f(1,0)=(0,2)\\).",
      "theory": "\\(D_jf(a)=\\lim_{t\\to0}[f(a+te_j)-f(a)]/t\\). 실수값 함수의 gradient는 편미분을 모은 벡터이다.",
      "proof": "",
      "key": "편미분은 한 좌표 방향만 조사한다. 모든 방향에 대한 일차근사와는 다르다."
    },
    {
      "id": "derivative",
      "title": "미분가능성 · 일차근사",
      "stage": "C · 다변수 미분",
      "goal": "미분의 정의에서 선형항과 오차항을 분리한다.",
      "exercise": "\\(f(x,y)=(x^2+xy,y^2)\\), \\(a=(1,2)\\), \\(h=(u,v)\\). \\(f(a+h)-f(a)\\)의 일차항을 구하고 미분가능함을 보여라.",
      "solution": "\\[f(a+h)-f(a)=\\begin{pmatrix}4&1\\\\0&4\\end{pmatrix}\\binom uv+\\binom{u^2+uv}{v^2}.\\]\\(|r(h)|\\le3|h|^2\\)이므로 \\(|r(h)|/|h|\\to0\\). 따라서 표시된 행렬이 도함수이다.",
      "theory": "Rudin Def. 9.11: 선형변환 \\(A\\)가 존재하여 \\(\\lim_{h\\to0}|f(a+h)-f(a)-Ah|/|h|=0\\)이면 \\(f'(a)=A\\)이다.",
      "proof": "두 후보 \\(A,B\\)가 있으면 \\(|(A-B)h|/|h|\\to0\\). \\(h=tv\\)를 넣으면 비율이 \\(|(A-B)v|/|v|\\)로 일정하므로 \\(A=B\\).",
      "key": "미분은 단순 편미분 목록이 아니라 모든 작은 입력에 대한 선형근사다."
    },
    {
      "id": "jacobian",
      "title": "Jacobian matrix · 방향미분",
      "stage": "C · 다변수 미분",
      "goal": "행렬의 크기와 각 성분의 의미를 확인한다.",
      "exercise": "\\(F(x,y,z)=(xy+z,x^2+\\sin z)\\). \\(F'(1,2,0)\\)과 \\(F'(1,2,0)(1,-1,2)^T\\)를 구하라.",
      "solution": "\\[F'(1,2,0)=\\begin{pmatrix}2&1&1\\\\2&0&1\\end{pmatrix},\\quad F'(1,2,0)\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}=\\binom34.\\]",
      "theory": "Rudin Thm. 9.17: 미분가능한 \\(F:\\mathbb R^n\\to\\mathbb R^m\\)의 도함수 행렬은 \\([D_jF_i(a)]\\)이다. \\(Df(a)h=\\nabla f(a)\\cdot h\\) (실수값).",
      "proof": "미분 정의에서 \\(h=te_j\\)를 넣으면 \\(F'(a)e_j=(D_jF_i(a))_i\\)이다. 이 벡터가 \\(j\\)번째 열이다.",
      "key": "입력 차원은 열 개수, 출력 차원은 행 개수."
    },
    {
      "id": "c1",
      "title": "편미분 존재와 C¹",
      "stage": "C · 다변수 미분",
      "goal": "연속·미분가능·C¹의 함의를 정확히 구분한다.",
      "exercise": "\\(f(x,y)=xy/\\sqrt{x^2+y^2}\\) (원점 밖), \\(f(0,0)=0\\). 원점에서 연속인가? 편미분이 존재하는가? 미분가능한가?",
      "solution": "축에서 함수값은 0이므로 두 편미분은 0이다. \\(|f(x,y)|\\le |(x,y)|/2\\)로 연속이다. 도함수가 있다면 영변환이어야 하지만 \\(|f(t,t)|/|(t,t)|=1/2\\)이므로 미분가능하지 않다.",
      "theory": "Rudin Thm. 9.21: 열린집합에서 모든 편도함수가 존재하고 연속이면 \\(C^1\\)이다. \\(C^1\\Rightarrow\\) 미분가능 \\(\\Rightarrow\\) 연속. 미분가능하면 편미분도 존재한다.",
      "proof": "",
      "key": "편미분 존재만으로 미분가능성이나 역함수 정리의 가정을 얻을 수 없다."
    },
    {
      "id": "chain",
      "title": "Chain rule · 직선 제한",
      "stage": "C · 다변수 미분",
      "goal": "합성 미분을 행렬곱으로 계산한다.",
      "exercise": "\\(f(x,y)=x^2+xy,\\ \\gamma(t)=(1+t,2-3t)\\). \\((f\\circ\\gamma)'(0)\\)을 직접 계산한 뒤 chain rule로 계산하라.",
      "solution": "직접 전개하면 \\(f(\\gamma(t))=3+t-2t^2\\)이므로 1이다. \\(\\nabla f(1,2)=(4,1)\\)이고 \\(\\gamma'(0)=(1,-3)\\)이므로 내적도 1이다.",
      "theory": "Rudin Thm. 9.15: \\((g\\circ f)'(a)=g'(f(a))f'(a)\\). 직선 제한은 \\(\\gamma(t)=a+tv\\)로 둔다.",
      "proof": "",
      "key": "입력과 출력 차원을 쓰고 합성 순서에 맞춰 도함수를 곱한다."
    },
    {
      "id": "mvt",
      "title": "평균값정리 · 좌표 경로",
      "stage": "C · 다변수 미분",
      "goal": "변화량을 도함수의 상계로 제어한다.",
      "exercise": "\\(f(x,y)=x^2+y^2\\)를 \\((-1,1)^2\\)에서 생각하자. \\(|D_jf|\\le2\\)를 이용해 \\(|f(a)-f(b)|\\)의 상계를 구하라.",
      "solution": "\\(a=(a_1,a_2),b=(b_1,b_2)\\). 중간점 \\((b_1,a_2)\\)을 지나 각 좌표에 MVT를 쓰면 \\(|f(a)-f(b)|\\le2|a_1-b_1|+2|a_2-b_2|\\le2\\sqrt2|a-b|\\).",
      "theory": "Rudin Thm. 9.19: 볼록한 열린집합에서 \\(\\|f'\\|\\le M\\)이면 \\(|f(b)-f(a)|\\le M|b-a|\\). 편미분 상계는 좌표 경로에 일변수 MVT를 적용한다.",
      "proof": "작은 좌표 상자를 정의역 안에 잡고 한 좌표씩 바꾼 차이를 합한다. 각 차이는 MVT로 해당 좌표 증분에 비례한다.",
      "key": "벡터값 MVT에서 하나의 중간점에 대한 등식을 일반적으로 주장하면 안 된다."
    },
    {
      "id": "extremum-constant",
      "title": "극값 · 영도함수 · 연결성",
      "stage": "C · 다변수 미분",
      "goal": "도함수 0의 두 가지 대표 활용을 구분한다.",
      "exercise": "(1) \\(f(x,y)=x^2+y^2\\)의 원점에서 도함수를 구하라. (2) 연결된 열린집합 \\(E\\)에서 \\(F'=0\\)이면 \\(F\\)가 상수임을 설명하라.",
      "solution": "(1) \\(Df(0,0)=0\\). (2) 작은 공에서 직선 제한과 MVT로 \\(F\\)가 상수임을 얻는다. 고정한 \\(a_0\\)의 값과 같은 점의 집합과 그 여집합이 모두 상대적으로 열리므로 연결성에서 전체가 같은 값을 가진다.",
      "theory": "내부점의 미분가능한 실수값 함수가 국소 극값을 가지면 도함수는 0이다. 연결된 열린집합 위 영도함수인 함수는 상수이다.",
      "proof": "극값에서는 임의의 방향 \\(v\\)에 대해 \\(t\\mapsto f(a+tv)\\)가 0에서 극값을 가지므로 Fermat 정리로 \\(Df(a)v=0\\).",
      "key": "극값이면 도함수 0이지만 역은 거짓이다. 국소 상수와 전역 상수는 연결성으로 이어진다."
    },
    {
      "id": "fixed-point",
      "title": "Compactness · 고정점 · Contraction",
      "stage": "D · 국소 정리 준비",
      "goal": "엄격한 거리 감소와 균일 수축을 구분한다.",
      "exercise": "\\(g(x)=(x+2)/3\\)을 \\([0,1]\\)에서 생각하자. 자기 자신으로 보내는지, 수축인지, 고정점이 무엇인지 확인하라.",
      "solution": "\\(g([0,1])=[2/3,1]\\subset[0,1]\\), \\(|g(x)-g(y)|=|x-y|/3\\). \\(g(x)=x\\)를 풀면 \\(x=1\\).",
      "theory": "Rudin Thm. 9.23: 공집합 아닌 완비 거리공간에서 균일 수축 \\(d(gx,gy)\\le c\\,d(x,y)\\), \\(0\\le c<1\\)은 유일한 고정점을 갖는다. Compact 집합의 엄격한 거리 감소 자기 사상도 고정점을 갖는다(HW5).",
      "proof": "엄격한 거리 감소이면 \\(\\rho(x)=d(x,gx)\\)가 연속이고 compact에서 최소값을 갖는다. 최소점 \\(p\\)에서 \\(gp\\ne p\\)라면 \\(\\rho(gp)<\\rho(p)\\)로 모순이다. 두 고정점의 존재도 거리 감소에 모순이다.",
      "key": "완비성과 균일 수축, compactness와 엄격한 거리 감소를 혼동하지 말자."
    },
    {
      "id": "inverse",
      "title": "Inverse Function Theorem",
      "stage": "D · 국소 정리",
      "goal": "국소 가역성의 충분조건을 판별한다.",
      "exercise": "\\(F(x,y)=(x+y,x-y^2)\\). 원점 근방에서 역함수가 존재하는지 판정하고 \\(D(F^{-1})(0,0)\\)을 구하라.",
      "solution": "\\(DF(0,0)=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\)이고 determinant는 \\(-1\\). 다항함수이므로 \\(C^1\\). IFT로 원점 근방에서 가역이며 역함수의 도함수는 \\(\\begin{pmatrix}0&1\\\\1&-1\\end{pmatrix}\\)이다.",
      "theory": "Rudin Thm. 9.24: \\(C^1\\) 함수 \\(F:E\\subset\\mathbb R^n\\to\\mathbb R^n\\)에서 \\(DF(a)\\)가 가역이면 \\(a\\) 근방에서 \\(C^1\\) 역함수가 존재한다. \\(D(F^{-1})(F(a))=DF(a)^{-1}\\).",
      "proof": "\\(F^{-1}\\circ F=I\\)에 chain rule을 적용하면 \\(D(F^{-1})(F(a))DF(a)=I\\)이다.",
      "key": "det=0이면 정리 적용 불가일 뿐, 국소 단사가 실패한다고 결론 내릴 수 없다."
    },
    {
      "id": "local-global",
      "title": "Local vs. Global · 특이점",
      "stage": "D · 국소 정리",
      "goal": "정리의 역과 전역 성질을 잘못 추론하지 않는다.",
      "exercise": "(1) \\(f(x)=x^3\\)는 0 근방에서 단사인가? \\(f'(0)\\)은? (2) \\(F(x,y)=(e^x\\cos y,e^x\\sin y)\\)는 국소 단사인가? 전역 단사인가?",
      "solution": "(1) 엄격 증가하므로 단사이지만 \\(f'(0)=0\\). (2) determinant는 \\(e^{2x}>0\\)이고 \\(C^1\\)이므로 모든 점에서 국소 단사이다. \\(F(x,y+2\\pi)=F(x,y)\\)이므로 전역 단사가 아니다.",
      "theory": "국소 단사는 각 점마다 어떤 근방에서의 단사를 말한다. 전역 단사는 정의역 전체에서 단사임을 뜻한다.",
      "proof": "",
      "key": "IFT의 충분조건과 실제 국소 단사 여부를 따로 판단한다."
    },
    {
      "id": "implicit",
      "title": "Implicit Function Theorem",
      "stage": "D · 국소 정리",
      "goal": "음함수 미분에서 풀 변수에 대한 블록을 찾는다.",
      "exercise": "\\(F(x,y)=x^2+y^2-5\\). \\((1,2)\\) 근방에서 \\(y=g(x)\\)로 나타낼 수 있는지 판정하고 \\(g'(1)\\)을 구하라.",
      "solution": "\\(F(1,2)=0,\\ F_y(1,2)=4\\ne0\\), \\(F\\)는 \\(C^1\\). 따라서 음함수 정리로 \\(g\\)가 존재한다. \\(2x+2g(x)g'(x)=0\\)이므로 \\(g'(1)=-1/2\\).",
      "theory": "Rudin Thm. 9.28: \\(F(x,y)=0\\)에서 풀어낼 변수의 편미분 블록이 가역이면 근방에 \\(C^1\\) 음함수가 존재한다. \\(y=g(x)\\) 표기에서는 \\(Dg=-F_y^{-1}F_x\\).",
      "proof": "\\(F(x,g(x))=0\\)에 chain rule을 적용하면 \\(F_x+F_yDg=0\\)이다.",
      "key": "강의에서 풀어내는 변수를 x로 쓰는 경우도 있다. 변수 이름이 아니라 가역 블록을 확인한다."
    },
    {
      "id": "projection",
      "title": "Projection · Rank–Nullity",
      "stage": "E · Rank",
      "goal": "사영의 제곱과 공간 분해를 확인한다.",
      "exercise": "\\(P(x,y,z)=(x,y,0)\\). \\(P^2=P\\)인지, \\(N(P),R(P)\\) 및 두 차원의 합을 구하라.",
      "solution": "\\(P^2(x,y,z)=P(x,y,z)\\). \\(N(P)=\\operatorname{span}\\{(0,0,1)\\}\\), \\(R(P)=\\operatorname{span}\\{(1,0,0),(0,1,0)\\}\\). 합은 3이다.",
      "theory": "Rudin Def. 9.31: projection은 \\(P^2=P\\)인 선형연산자이다. 일반 선형변환 \\(A:\\mathbb R^n\\to\\mathbb R^m\\)는 \\(\\dim N(A)+\\dim R(A)=n\\).",
      "proof": "\\(x=Px+(x-Px)\\), 첫 항은 range, 둘째 항은 kernel에 속한다. 교집합의 \\(v=Pw\\)에 대해 \\(Pv=v\\)인 동시에 \\(Pv=0\\)이므로 \\(v=0\\). 일반 \\(A\\)는 \\(R(A)\\) 위의 오른쪽 역 \\(S\\)를 잡으면 \\(SA\\)가 같은 kernel과 동차원 range를 갖는 projection이다.",
      "key": "사영은 직교일 필요가 없다. HW8의 S는 A의 치역 위에서 정의한다."
    },
    {
      "id": "rank-theorem",
      "title": "Rank Theorem · 국소 좌표",
      "stage": "E · Rank",
      "goal": "일정한 rank가 어떤 국소 구조를 뜻하는지 확인한다.",
      "exercise": "\\(F(x,y)=(x+y,2x+2y)\\). 도함수 rank를 구하고 \\(G(x,y)=(x+y,y)\\)를 새 좌표로 쓰면 \\(F\\circ G^{-1}\\)이 무엇인지 구하라.",
      "solution": "rank는 항상 1이다. \\(G^{-1}(u,v)=(u-v,v)\\)이므로 \\(F(G^{-1}(u,v))=(u,2u)\\). 출력은 \\(v\\)에 의존하지 않는다.",
      "theory": "Rudin Thm. 9.32 및 Lec17 좌표 버전: \\(C^1\\) 함수의 rank가 근방에서 일정하게 \\(r\\)이고 적절한 \\(r\\times r\\) 소행렬이 가역이면 국소 입력 좌표를 바꿔 \\(F(H(u,v))=(u,\\varphi(u))\\) 형태로 나타낼 수 있다.",
      "proof": "",
      "key": "rank를 한 점에서만 확인하는 것과 근방 전체에서 일정하다고 가정하는 것은 다르다."
    },
    {
      "id": "determinant",
      "title": "Determinant · Multilinearity · Alternating",
      "stage": "F · 행렬식",
      "goal": "열별 선형성을 직접 사용한다.",
      "exercise": "\\(A\\)의 열이 \\(u=(1,2),v=(3,4)\\)이다. \\(\\det[u,v]\\), \\(\\det[u,u+v]\\), \\(\\det[v,u]\\)를 구하고 관계를 설명하라.",
      "solution": "\\(\\det[u,v]=-2\\). 열별 선형성과 반복 열의 determinant 0으로 \\(\\det[u,u+v]=-2\\). 열 교환으로 \\(\\det[v,u]=2\\).",
      "theory": "Rudin 9.33–9.34: determinant는 각 열에 대해 선형이고 alternating이며 \\(\\det I=1\\). 이 성질들이 determinant를 유일하게 결정한다.",
      "proof": "각 열을 표준기저로 전개한다. 반복 기저가 있는 항은 0이고 순열에 해당하는 항만 부호와 함께 남는다. 따라서 순열 공식이 강제된다.",
      "key": "행렬식은 행렬 전체에 대한 선형함수가 아니다."
    },
    {
      "id": "det-applications",
      "title": "Determinant의 변화율 · Rank-one",
      "stage": "F · 행렬식",
      "goal": "열별 전개로 1차항만 뽑는다.",
      "exercise": "(1) \\(A=I_2,B=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\)일 때 \\(\\lim_{h\\to0}(\\det(A+hB)-\\det A)/h\\)를 구하라. (2) \\(u=(1,2)^T,v=(3,4)^T\\)에 대해 \\(\\det(I+uv^T)\\)를 계산하라.",
      "solution": "(1) \\(\\det(I+hB)=1+5h-2h^2\\)이므로 극한은 5. (2) \\(I+uv^T=\\begin{pmatrix}4&4\\\\6&9\\end{pmatrix}\\)이므로 12이며 \\(1+v^Tu=12\\)이다.",
      "theory": "열별 전개에서 1차항은 정확히 한 열만 \\(B\\)의 열로 바꾼 항의 합이다. \\(\\det(I+uv^T)=1+v^Tu\\).",
      "proof": "Rank-one 전개에서는 두 열 이상을 \\(u\\)의 배수로 고르면 determinant가 0이다. 한 열만 바꾼 항은 \\(v_j u_j\\)이며, 아무 열도 바꾸지 않은 항은 1이다.",
      "key": "HW8의 핵심은 큰 determinant를 직접 계산하는 것보다 열별 전개 구조를 이해하는 것이다."
    },
    {
      "id": "higher-derivatives",
      "title": "고계편미분 · Hessian",
      "stage": "G · 추가 강의 범위",
      "goal": "혼합편미분의 순서와 교환 조건을 확인한다.",
      "exercise": "\\(f(x,y)=x^2y+\\sin(xy)\\). \\(D_2D_1f,D_1D_2f\\)를 계산하라. 두 식은 같은가?",
      "solution": "\\(D_1f=2xy+y\\cos(xy)\\), \\(D_2D_1f=2x+\\cos(xy)-xy\\sin(xy)\\). \\(D_2f=x^2+x\\cos(xy)\\)를 \\(x\\)로 미분해도 같은 식이 나온다.",
      "theory": "Rudin 9.39–9.41: \\(D_{ij}f=D_i(D_jf)\\). 특히 \\(f\\in C^2(E)\\)이면 혼합편미분의 순서를 바꿀 수 있다.",
      "proof": "",
      "key": "혼합편미분의 존재만으로 교환을 보장하지 않는다. C²는 충분조건이다."
    },
    {
      "id": "integral-differentiation",
      "title": "적분과 미분의 교환",
      "stage": "G · 추가 강의 범위",
      "goal": "매개변수 미분에서 균일한 조건을 확인한다.",
      "exercise": "\\(F(t)=\\int_0^1 x e^{tx}\\,dx\\). \\(F'(0)\\)을 적분 안에서 미분하여 구하라. 이 교환이 가능한 이유는?",
      "solution": "\\(\\partial_t(xe^{tx})=x^2e^{tx}\\)는 임의의 유계 닫힌 \\(t\\) 구간과 \\([0,1]\\)의 곱 위에서 연속이다. 따라서 적분과 미분을 교환할 수 있다. \\(F'(0)=\\int_0^1x^2dx=1/3\\).",
      "theory": "Rudin Thm. 9.42: \\(\\varphi_t\\in R(\\alpha)\\)이고 \\(D_2\\varphi(x,t)\\)가 \\(t=s\\)에서 \\(x\\)에 대해 균일하게 연속적으로 접근하는 조건 아래 \\(f'(s)=\\int_a^b(D_2\\varphi)(x,s)\\,d\\alpha(x)\\). 여기서 \\(\\alpha\\)는 증가함수이고 \\(s\\)는 매개변수 구간 내부점이다.",
      "proof": "차분몫에 일변수 MVT를 적용하면 균일 조건에 의해 \\(x\\)에 대해 균등수렴한다. 균등수렴과 Riemann–Stieltjes 적분의 교환 정리로 결론을 얻는다.",
      "key": "점별 편미분 존재만으로 교환할 수는 없다. 균일성 또는 충분한 연속성 조건을 확인한다."
    }
  ]
};
