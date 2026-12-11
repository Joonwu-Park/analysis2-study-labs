const lesson = (id,title,stage,goal,exercise,solution,theory,proof,key) => ({id,title,stage,goal,exercise,solution,theory,proof,key});
window.STUDY_LAB = {
  id: "analysis2-final-roadmap",
  pageTitle: "Analysis II Final Roadmap",
  subjectLabel: "MAS242 · FINAL",
  sidebarTitle: "기말 학습 로드맵",
  sidebarDescription: "HW4–8 · 문제별 진도와 핵심 배경지식",
  heroTitle: "Analysis II Final Roadmap",
  heroSubtitle: "HW4–8 의존 관계와 학습 우선순위",
  description: "모든 숙제를 순서대로 끝낼 필요는 없다. 재사용되는 배경지식만 깊이 공부하고, 어려운 문제에서 막히면 보류한 뒤 쉬운 독립 문제로 넘어가자. 아래 25문제를 관리하고, 핵심 배경 연습문제로 필요한 개념을 진단할 수 있다.",
  roadmap: ["HW4 → HW5 → HW6 → HW7", "HW4 + HW5 → HW8-1", "HW4 → HW8-2·3–5"],
  insight: "HW4 → HW5 → HW6·7의 이론적 의존 관계는 있지만 모든 문제를 순차적으로 풀 필요는 없다. HW5-5, HW6-1, HW8-3~5는 독립적인 가지이다. 문제 해결에 필요한 정리의 사용법과 정리 자체의 증명을 구별하자.",
  labs: [
    {title:"HW4 실제 문제",url:"../4-hw4/4-0-problems//"},
    {title:"HW4 배경 Study Lab",url:"../4-hw4//"},
    {title:"HW5 배경 및 문제",url:"../5-hw5//"},
    {title:"HW5.1 좌표 경로·MVT",url:"../5-hw5/5-1-coordinate-mvt//"},
    {title:"HW5.2 미분·직선 제한",url:"../5-hw5/5-2-derivative//"},
    {title:"HW5.3 고정점·Compactness",url:"../5-hw5/5-3-fixed-point//"},
    {title:"선형대수 복습",url:"../1-linear-algebra//"},
    {title:"행렬곱 직관",url:"../1-linear-algebra/1-1-matrix-multiplication//"}
  ],
  groups: [
    {id:"hw4",title:"HW4 · 선형변환",desc:"기초를 이미 공부했다면 진단부터. 행렬과 가역성 연결만 확실하게.",problems:[
      ["hw4-1","Span이 벡터공간임을 증명","easy",1,"Vector space · Span","독립적으로 먼저 해결",[]],
      ["hw4-2","합성·역함수의 선형성","easy",1,"선형변환의 정의","HW4-5와 같은 아이디어",["linear-map"]],
      ["hw4-3","자명한 kernel ⇒ injective","easy",1,"선형성 · Kernel","가역성 및 IFT의 기초",["invertibility"]],
      ["hw4-4","Linear functional과 operator norm","medium",2,"내적 · Cauchy–Schwarz · Norm","미분의 오차 추정·IFT 증명에 재사용",["linear-map"]],
      ["hw4-5","전단사 선형함수의 역함수","easy",1,"HW4-2의 역함수 아이디어","HW4-2 이해 후 빠르게",["invertibility"]]
    ]},
    {id:"hw5",title:"HW5 · 다변수 미분",desc:"가장 중요한 투자 구간. 미분을 선형변환으로 이해하고 연쇄법칙·MVT를 연결한다.",problems:[
      ["hw5-1","Bounded partials ⇒ 연속","medium",3,"좌표 경로 · 일변수 MVT","Thm 9.21의 증명 방법",["partials","mvt"]],
      ["hw5-2","Local maximum ⇒ 도함수 0","easy",1,"직선 제한 · Fermat","Chain rule과 도함수의 의미",["derivative","chain"]],
      ["hw5-3","도함수 0 ⇒ 상수","medium",3,"MVT · 열린집합 · Connectedness","국소 상수에서 전역 상수로",["mvt"]],
      ["hw5-4","Gradient의 곱·역수 법칙","easy",1,"편미분 · Gradient","독립적인 빠른 계산 문제",["jacobian"]],
      ["hw5-5","엄격한 거리 감소와 고정점","medium",3,"연속성 · Compactness","(1)은 즉시, (2)(3)은 심화; IFT 증명과 연결되나 별개 정리",["fixed-point"]]
    ]},
    {id:"hw6",title:"HW6 · Inverse Function Theorem",desc:"Jacobian이 가역인지 확인하는 연습. 조건 불충족은 추가 논증이 필요하다.",problems:[
      ["hw6-1","역함수 직접 구하기","easy",1,"기본 대수","IFT 없이 독립 풀이",[]],
      ["hw6-2","국소 injective인 점들로 무한 집합 구성","medium",2,"일변수 도함수 · IFT","0 이외의 점에서 C¹ 및 도함수 확인",["local-theorems"]],
      ["hw6-3","Local injectivity와 global injectivity","easy",2,"Jacobian · IFT","정리 적용의 대표 문제",["jacobian","local-theorems"]],
      ["hw6-4","국소 injectivity가 성립하는 점","medium",2,"Jacobian · IFT · 반례","특이점 직접 조사",["invertibility","local-theorems"]],
      ["hw6-5","국소 injectivity가 성립하는 매개변수","medium",2,"HW6-4와 유사한 방법","특수 매개변수에서 직접 확인",["local-theorems"]]
    ]},
    {id:"hw7",title:"HW7 · Implicit Function Theorem",desc:"역함수 정리의 응용. HW6 전체 풀이 없이 statement와 적용법부터 학습 가능.",problems:[
      ["hw7-1","음함수 x₂=G(x₁)의 도함수","easy",2,"편미분 · Chain rule · 음함수 정리","공식 적용",["chain","local-theorems"]],
      ["hw7-2","음함수는 존재하나 미분 불가능","easy",2,"일변수 미분 · 정리의 가정","가정/결론의 구분",["local-theorems"]],
      ["hw7-3","Level set을 국소 그래프로 표현","hard",3,"음함수 정리 · 곡선의 국소 구조","편미분이 0인 점에서 실제 실패 여부 분석",["chain","local-theorems"]],
      ["hw7-4","Level set의 특이점 분석","hard",3,"HW7-3과 유사한 방법","국소 그래프 가능성 직접 검증",["local-theorems"]],
      ["hw7-5","여러 변수에 대한 음함수 도함수","medium",2,"Jacobian · Chain rule","각 입력 방향으로 미분",["jacobian","chain","local-theorems"]]
    ]},
    {id:"hw8",title:"HW8 · Rank / Determinant",desc:"Rank와 determinant 두 가지 독립 경로. HW5–7 전체 완료는 필요하지 않다.",problems:[
      ["hw8-1","도함수의 rank와 함수의 range","medium",2,"Jacobian · Rank · 삼각함수","치역은 Jacobian rank와 별도로 구하기",["jacobian","invertibility"]],
      ["hw8-2","Projection으로 Rank-Nullity 증명","hard",3,"Projection · Thm 9.32의 S 구성","Rank theorem 전체 증명은 불필요; 필요한 선형 구성만",["invertibility","projection"]],
      ["hw8-3","determinant의 유일성","hard",3,"Multilinearity · Alternating · 표준기저","전개 및 순열 부호",["determinant"]],
      ["hw8-4","det(A+hB)의 차분 극한","easy",2,"determinant의 multilinearity","열별 전개 후 1차항만 취하기",["determinant"]],
      ["hw8-5","Rank-one determinant lemma","medium",2,"Multilinearity · 열벡터 · Rank-one","(b)는 (a)에 의존",["determinant"]]
    ]}
  ],
  lessons: [
    lesson("linear-map","선형변환 ↔ 행렬 ↔ 좌표","HW4 · 진단 · 최우선",
      "HW4를 이미 복습했다면 이 문제만 빠르게 풀고 넘어간다. HW5의 도함수 행렬을 준비한다.",
      String.raw`선형변환 \(T:\mathbb R^2\to\mathbb R^3\)에 대해 \(T(e_1)=(1,2,0)\), \(T(e_2)=(-1,0,3)\)이다.
(1) 행렬 \(A\)와 \(T(2,-1)\)을 구하라.
(2) 첫 번째 성분은 어떤 내적 형태인가? 그것을 \(\ell:\mathbb R^2\to\mathbb R\)라 할 때 \(\|\ell\|\)은?
(3) 행렬의 행과 열이 각각 무엇을 뜻하는가?`,
      String.raw`(1) 각 표준기저의 이미지를 열에 배치한다.
\[A=\begin{pmatrix}1&-1\\2&0\\0&3\end{pmatrix},\qquad T(2,-1)=(3,4,-3).\]
(2) \(\ell(x,y)=x-y=(x,y)\cdot(1,-1)\). Cauchy–Schwarz에 의해 \(\|\ell\|\le\sqrt2\), 그리고 \((1,-1)/\sqrt2\)에서 등호이므로 \(\|\ell\|=\sqrt2\).
(3) 열은 입력의 한 좌표 방향을 보냈을 때 나오는 출력 벡터, 행은 출력의 한 성분을 계산하는 linear functional이다.`,
      String.raw`**Thm.** 선형변환 \(T:\mathbb R^n\to\mathbb R^m\)의 표준행렬은 \([T]=[T(e_1)\ \cdots\ T(e_n)]\)이다.
**Def.** \(\|T\|=\sup_{|x|\le1}|Tx|\). 실수값 선형함수 \(\ell(x)=x\cdot v\)에 대하여 \(\|\ell\|=|v|\).`,
      String.raw`\(x=\sum_j x_je_j\)이면 선형성에 의해 \(Tx=\sum_jx_jT(e_j)\). 이것이 바로 행렬곱이다.
내적 표현의 유일성은 \(\ell(e_j)=v_j\)에서 따른다. \(v\ne0\)이면 \(x=v/|v|\)를 대입하여 Cauchy–Schwarz 상계가 달성됨을 보이고, \(v=0\)이면 양변이 0이다.`,
      "막히면 HW4.1 선형변환과 행렬, HW4.4 내적과 최댓값만 복습. 이 연결을 알면 Jacobian의 각 행과 열을 해석할 수 있다."
    ),
    lesson("invertibility","Kernel · Rank · Invertibility","HW4 · 진단 · 최우선",
      "IFT에서 가역성 확인이 왜 determinant 계산으로 환원되는지 진단한다.",
      String.raw`\[A_a=\begin{pmatrix}1&a\\2&4\end{pmatrix}.\]
(1) \(a\)가 어떤 값일 때 kernel이 자명한가?
(2) 어떤 값일 때 \(A_a\)는 injective, onto, invertible인가?
(3) \(a=2\)일 때 rank와 nullity를 구하라.\(\det A_a\)도 확인하라.`,
      String.raw`\(x+ay=0\), \(2x+4y=0\)에서 \((4-2a)y=0\).
따라서 \(a\ne2\)이면 kernel은 \(\{0\}\)이고, 두 번째 열은 첫 번째 열과 독립이다. 이때 rank는 2, 전단사, 가역이다.
\(a=2\)이면 kernel은 \(\operatorname{span}\{(-2,1)\}\), range는 \(\operatorname{span}\{(1,2)\}\)이므로 rank와 nullity는 각각 1이다. \(\det A_a=4-2a\).`,
      String.raw`**Thm.** 정사각행렬 \(A\in\mathbb R^{n\times n}\)에 대해
\[\ker A=\{0\}\iff A\text{ injective}\iff\operatorname{rank}A=n\iff A\text{ invertible}\iff\det A\ne0.\]
직사각형 행렬에서는 injective와 onto가 동치가 아닐 수 있다.`,
      String.raw`\(Ax=Ay\iff A(x-y)=0\)이므로 injectivity와 자명한 kernel은 동치다. 이는 열의 선형독립성과 동치이고, 정사각행렬에서는 독립인 \(n\)개의 열이 전체 공간의 basis를 이룬다. 따라서 onto이자 가역이다. determinant 조건은 Rudin Thm 9.36의 가역성 판정이다.`,
      "핵심은 행렬식 자체보다 가역성의 의미. 이 연습이 막히면 선형대수 Study Lab으로, 풀리면 HW4를 더 깊게 파지 말고 HW5로."
    ),
    lesson("derivative","도함수는 최적의 일차 근사","HW5 · 깊게 · 최우선",
      "편미분을 암기하기 전에 다변수 미분의 정의와 선형변환이 되는 이유를 잡는다.",
      String.raw`\(f(x,y)=(x^2+xy,y^2)\), \(a=(1,2)\), \(h=(u,v)\)라 하자.
(1) \(f(a+h)-f(a)\)를 전개하고 선형항과 나머지항으로 분리하라.
(2) \(f'(a)\)의 행렬을 구하라.
(3) 나머지항을 \(|h|\)로 나눈 값이 0에 수렴하는지 확인하라.`,
      String.raw`\[
f(a+h)-f(a)=
\underbrace{\begin{pmatrix}4&1\\0&4\end{pmatrix}\binom uv}_{Ah}+
\underbrace{\binom{u^2+uv}{v^2}}_{r(h)}.
\]
\(|u|,|v|\le |h|\)이므로 \(|r(h)|\le 3|h|^2\). 따라서 \(|r(h)|/|h|\le 3|h|\to0\).
이것이 도함수가 \(A\)라고 말하는 정확한 이유이다.`,
      String.raw`**Def. (Rudin 9.12)** \(f:E\subset\mathbb R^n\to\mathbb R^m\)가 열린집합의 점 \(a\)에서 differentiable이라는 것은 어떤 선형변환 \(A\)에 대해
\[\lim_{h\to0}\frac{|f(a+h)-f(a)-Ah|}{|h|}=0\]
가 성립함을 뜻한다. 이때 \(f'(a)=A\).`,
      String.raw`유일성을 보이자. \(A,B\)가 모두 조건을 만족하면 삼각부등식으로 \(|(A-B)h|/|h|\to0\). 임의의 \(w\ne0\)에 대해 \(h=tw\), \(t\to0\)를 취하면 이 비가 \(|(A-B)w|/|w|\)로 일정하다. 따라서 \((A-B)w=0\), 즉 \(A=B\).
연속성도 \(f(a+h)-f(a)=Ah+r(h)\to0\)에서 바로 따른다.`,
      "이 개념은 HW5-2, HW6–8에서 계속 나온다. 선형항과 고차 오차를 구분하지 못하면 추가 배경 연습문제를 만드는 것이 좋다."
    ),
    lesson("jacobian","Jacobian 행렬과 Gradient","HW5 · 깊게 · 최우선",
      "입력·출력 차원, 각 편미분, 행렬곱의 의미를 함께 익힌다.",
      String.raw`\[F(x,y,z)=(xy+z,\ x^2+\sin z),\qquad a=(1,2,0).\]
(1) \(F'(a)\)의 크기와 성분을 계산하라.
(2) \(F'(a)(1,-1,2)^T\)를 계산하고 의미를 말하라.
(3) 첫 성분의 gradient와 도함수 행렬의 관계를 설명하라.`,
      String.raw`입력 3개, 출력 2개이므로 도함수 행렬은 \(2\times3\)이다.
\[F'(a)=\begin{pmatrix}2&1&1\\2&0&1\end{pmatrix},\quad F'(a)\begin{pmatrix}1\\-1\\2\end{pmatrix}=\binom34.\]
이 방향으로 조금 움직일 때 출력의 일차 변화율이다. 첫 성분의 gradient는 \((2,1,1)^T\)이고, 그 전치가 첫 번째 행이다. 모든 편도함수가 연속이므로 \(F\)는 \(C^1\)이다.`,
      String.raw`**Thm. (Rudin 9.16, 9.17)** 미분가능한 \(F=(F_1,\ldots,F_m)\)의 도함수는
\[DF(a)=\big[(D_jF_i)(a)\big]_{i=1,\ldots,m;\ j=1,\ldots,n}.\]
실수값 함수의 경우 \(Df(a)h=\nabla f(a)\cdot h\).`,
      String.raw`미분의 정의에서 \(h=te_j\)를 넣어 \(t\to0\)을 취하면 \(DF(a)e_j\)는 각 성분의 \(j\)번째 편도함수로 이루어진 벡터이다. 이 벡터가 행렬의 \(j\)번째 열이다. 따라서 성분의 편미분으로 행렬을 구성할 수 있다.`,
      "HW6의 가역성, HW7의 특정 편미분 블록, HW8의 rank가 모두 여기서 출발한다. Jacobian matrix와 determinant인 Jacobian을 구분하자."
    ),
    lesson("partials","편미분 존재 · 미분가능 · C¹","HW5 · 깊게 · 중요",
      "조건을 정확히 구분해 IFT나 음함수 정리를 잘못 적용하지 않도록 한다.",
      String.raw`\[
f(x,y)=\begin{cases}\dfrac{xy}{\sqrt{x^2+y^2}}&(x,y)\ne(0,0),\\0&(x,y)=(0,0).\end{cases}
\]
(1) 원점에서 두 편미분을 구하고 연속인지 확인하라.
(2) 원점에서 미분가능한지 판정하라.
(3) 편도함수가 존재한다는 조건만으로 IFT를 적용해도 되는가?`,
      String.raw`축에서는 항상 0이므로 두 편미분은 0이다. \(2|xy|\le x^2+y^2\)이므로 \(|f(x,y)|\le\frac12\sqrt{x^2+y^2}\), 따라서 원점에서 연속이다.
미분가능하다면 도함수는 편미분을 성분으로 가진 영변환이어야 한다. 그런데 \(t\ne0\)에서
\[\frac{|f(t,t)|}{|(t,t)|}=\frac12.\]
따라서 미분의 정의를 만족하지 않는다. 편미분의 존재는 IFT의 충분한 조건이 아니다.`,
      String.raw`**Thm. (Rudin 9.21)** 열린집합에서 모든 편도함수가 존재하고 연속이면 함수는 \(C^1\), 특히 미분가능하다.
\[C^1\Rightarrow\text{differentiable}\Rightarrow\text{continuous}\]
미분가능하면 편미분도 존재한다. 각각의 역방향은 일반적으로 성립하지 않는다.`,
      String.raw`편도함수의 연속성이 주어지면 \(a\)에서 \(a+h\)까지 좌표를 하나씩 바꾼다. 각 단계에서 일변수 MVT를 적용하면 변화량은 중간점의 편도함수와 해당 좌표 증분의 곱이다. 중간점이 \(a\)에 가까워질 때 모든 편도함수가 \(a\)에서의 값에 가까워지므로, 선형항을 뺀 오차는 \(o(|h|)\)가 된다. 이 방식은 다음 MVT 단원에서도 쓰인다.`,
      "HW5-1에서 bounded partials는 연속성을 보기에 충분하지만, C¹과 미분가능까지 함부로 추론할 수 없다."
    ),
    lesson("chain","Chain rule · 직선 제한 · 음함수","HW5 · 깊게 · 최우선",
      "HW5 극값 증명, HW6 inverse 미분, HW7 음함수 미분을 하나의 연쇄법칙으로 연결한다.",
      String.raw`(1) \(F(x,y)=x^2+xy\), \(\gamma(t)=(1+t,2-3t)\)일 때 \((F\circ\gamma)'(0)\)을 직접 전개하는 방법과 행렬곱으로 각각 구하라.
(2) \(F(x,g(x))=3\), \(g(1)=2\)인 미분가능한 \(g\)가 있다면 \(g'(1)\)은?
(3) 일반적으로 \(f\)가 열린집합 안의 점 \(a\)에서 local maximum을 갖고 미분가능하면 \(f'(a)=0\)인 이유는?`,
      String.raw`(1) 직접 전개하면 \(F(1+t,2-3t)=3+t-2t^2\)이므로 1이다. 행렬곱으로도
\[DF(1,2)\gamma'(0)=(4,1)\binom{1}{-3}=1.\]
(2) \(4+g'(1)=0\), 즉 \(g'(1)=-4\).
(3) 각 방향 \(v\)에 대해 \(t\mapsto f(a+tv)\)가 0에서 극대이다. Fermat 정리와 연쇄법칙에 의해 \(Df(a)v=0\). 임의의 방향에서 0이므로 영변환이다.`,
      String.raw`**Thm. (Rudin 9.15)** \(f,g\)가 합성에 필요한 점에서 미분가능하면
\[(g\circ f)'(a)=g'(f(a))f'(a).\]
특히 \(H(x,y)=0\)이 \(y=g(x)\)를 미분가능하게 정의하고 \(H_y\ne0\)이면
\[g'(x)=-\frac{H_x(x,g(x))}{H_y(x,g(x))}.\]`,
      String.raw`연쇄법칙의 핵심은 각각의 일차근사에서 나온다. \(f(a+h)-f(a)=Ah+o(|h|)\)이므로 이 증분은 \(O(|h|)\)이다. \(g\)의 일차근사에 대입하면 합성의 증분이 \(BAh+o(|h|)\)임을 얻는다.
음함수 공식은 \(H(x,g(x))=0\)을 미분해 \(H_x+H_yg'=0\)을 얻고 나누면 된다.`,
      "연쇄법칙의 합성 순서를 행렬 크기로 검산하자. 이 단원이 막히면 HW5.2 미분과 직선 제한을 먼저 학습."
    ),
    lesson("mvt","MVT · 좌표 경로 · Connectedness","HW5 · 깊게 · 중요",
      "HW5-1과 3의 증명 전략을 이해하고 IFT 증명의 거리 추정을 준비한다.",
      String.raw`(1) 열린집합 \(E\subset\mathbb R^2\)의 점 \(a\) 주변에서 \(|D_1f|\le2\), \(|D_2f|\le3\)이라 하자. 작은 \(h=(u,v)\)에 대해 \(|f(a+h)-f(a)|\le2|u|+3|v|\)을 보여라. 전미분 가능성은 가정하지 않는다.
(2) 미분가능한 \(F:E\to\mathbb R^m\)에서 \(DF=0\)일 때 충분히 작은 공 안에서 상수임을 보여라.
(3) \(E\)가 connected일 때 전체에서도 상수인 이유는?`,
      String.raw`(1) \(a=(a_1,a_2)\)에서 \((a_1+u,a_2)\)를 거쳐 \((a_1+u,a_2+v)\)에 도달한다. 각 좌표 구간에 MVT를 적용해 변화량을 2|u|, 3|v|로 각각 제한하고 삼각부등식을 쓴다.
(2) 작은 공은 convex이다. 두 점을 잇는 직선에 \(F\)를 제한하면 각 성분의 도함수가 0이므로 MVT에 의해 두 점의 함숫값이 같다.
(3) \(S=\{x\in E:F(x)=F(a)\}\)를 두면 국소 상수성으로 \(S\)와 \(E\setminus S\)가 모두 열린집합이다. \(S\)가 비어 있지 않고 \(E\)가 connected이므로 \(S=E\).`,
      String.raw`**Thm. (Rudin 9.19)** 선분을 포함하는 열린집합에서 \(F\)가 미분가능하고 선분 위에서 \(\|F'\|\le M\)이면
\[|F(b)-F(a)|\le M|b-a|.\]
연결된 열린집합에서 도함수가 영변환이면 함수는 상수이다.`,
      String.raw`\(F(b)=F(a)\)이면 자명하다. 아니면 \(v=(F(b)-F(a))/|F(b)-F(a)|\)를 두고 \(g(t)=v\cdot F(a+t(b-a))\)에 일변수 MVT를 적용한다.
\[g'(t)=v\cdot F'(a+t(b-a))(b-a).\]
Cauchy–Schwarz와 operator norm으로 \(|g'(t)|\le M|b-a|\)를 얻는다. \(g(1)-g(0)=|F(b)-F(a)|\)이므로 결론이다. 연결집합에 대한 결론은 국소 상수성 및 (3)의 argument를 사용한다.`,
      "다변수에서 두 점을 직접 연결하는 선분이 전체 정의역 안에 있다는 보장은 없다. 열린집합의 작은 공과 connectedness를 구분하자. HW5.1에서 더 연습."
    ),
    lesson("local-theorems","IFT / 음함수 정리의 가정과 결론","HW6–7 · 적용 연습 · 중요",
      "계산 가능한 경우와 정리로 결론을 내릴 수 없는 경우를 구별한다. 가정이 실패했을 때 반례를 직접 확인하는 습관.",
      String.raw`(1) \(F(x,y)=(x+y^2,y+x^2)\)가 원점 근처에서 국소 가역임을 보여라.
(2) \(g(t)=t^3\), \(h(t)=t^2\)는 0에서 도함수가 0이다. 둘은 0의 근방에서 injective인가?
(3) \(H(x,y)=x^2+y^3-1\)에서 \((0,1)\) 근처에 \(y=g(x)\)가 존재하는지 판정하고 \(g'(0)\)을 구하라.`,
      String.raw`(1) 다항함수라 \(C^1\), \(DF(0,0)=I_2\). IFT로 가역이다.
(2) \(g\)는 엄격히 증가하므로 injective이다. \(h(t)=h(-t)\)여서 어느 0의 근방에서도 injective가 아니다. 가정 실패는 결론 부정을 뜻하지 않는다.
(3) \(H(0,1)=0\), \(H_y(0,1)=3\ne0\)이므로 음함수 정리를 적용할 수 있고 \(g'(0)=-H_x/H_y=0\)이다.`,
      String.raw`**Thm. 9.24 (Inverse Function Theorem).** \(C^1\)인 \(F:E\subset\mathbb R^n\to\mathbb R^n\)의 \(DF(a)\)가 가역이면, \(a\) 근방에서 \(F\)의 \(C^1\) 역함수가 존재한다.
**Thm. 9.28 (Implicit Function Theorem).** \(C^1\)인 \(H:E\subset\mathbb R^{n+m}\to\mathbb R^n\)에서 \(H(x_0,y_0)=0\), \(D_xH(x_0,y_0)\)가 가역이면 \(x=G(y)\)의 국소 \(C^1\) 표현이 존재한다.
\[DG(y_0)=-[D_xH(x_0,y_0)]^{-1}D_yH(x_0,y_0).\]`,
      String.raw`음함수 정리의 증명 전략은 \(\Phi(x,y)=(H(x,y),y)\)에 IFT를 적용하는 것이다. 도함수는 블록 삼각행렬
\[D\Phi=\begin{pmatrix}D_xH&D_yH\\0&I_m\end{pmatrix}\]
로, \(D_xH\)가 가역이면 가역이다. 국소 역함수의 첫 성분을 \((0,y)\)에 제한하면 \(G(y)\)를 얻는다. 도함수 공식은 \(H(G(y),y)=0\)에 chain rule을 적용한 결과다. IFT의 전체 증명은 별도 공부 대상으로 둔다.`,
      "사용법을 먼저 익혀 HW6-3~5, HW7-1·2·5로 이동. 정리 증명에 들어갈 경우에만 contraction principle과 operator norm을 깊게 학습."
    ),
    lesson("projection","Projection과 Rank-Nullity","HW8-2 · 막힐 때만",
      "HW4 선대 기초에서 HW8-2의 Thm 9.32 구성으로 필요한 부분만 연결한다.",
      String.raw`\(A:\mathbb R^3\to\mathbb R^2\)를 \(A(x,y,z)=(x+y,z)\)라고 하자. \(S:\mathbb R^2\to\mathbb R^3\)를 \(S(u,v)=(u,0,v)\)로 둔다.
(1) \(AS=I\) 및 \(P=SA\)를 직접 계산하라.
(2) \(P^2=P\), \(\ker P=\ker A\), \(\operatorname{range}P=\operatorname{range}S\)를 보여라.`,
      String.raw`\(AS(u,v)=(u,v)\), \(P(x,y,z)=(x+y,0,z)\). 두 번 적용해도 같으므로 projection이다.
\[\ker P=\ker A=\operatorname{span}\{(1,-1,0)\}.\]
\[\operatorname{range}P=\operatorname{range}S=\operatorname{span}\{(1,0,0),(0,0,1)\}.\]
차원의 합은 1+2=3이다.`,
      String.raw`**Def.** Projection은 \(P^2=P\)인 선형변환이다.
**Thm.** \(X=\ker P\oplus\operatorname{range}P\). 일반적으로 S가 \(\operatorname{range}A\) 위에서 A의 오른쪽 역이면 \(SA\)는 projection이다.`,
      String.raw`임의의 \(x\)를 \(x=(x-Px)+Px\)로 분해한다. \(P(x-Px)=0\), \(Px\in\operatorname{range}P\). 또한 두 공간의 교집합 원소 \(y=Pz\)는 \(Py=0\)이면서 \(Py=P^2z=Pz=y\)이므로 0이다. 이에 따라 두 차원의 합은 전체 차원이다.
HW8-2에서 사용하는 Rudin Thm 9.32의 S는 A의 range 위에서 정의되는 오른쪽 역이다. range의 기저를 선택하고 각각의 원상을 선택하여 선형으로 확장한다. 따라서 AS는 그 range에서 항등변환이고, SA를 정의할 때 S의 정의역을 전체 공역으로 확장할 필요는 없다. 실제 문제에서는 (68)과 해당 S의 range를 함께 사용한다.`,
      "HW8-2가 막힐 때만 이 보충을 깊게 공부하자. Rank theorem의 비선형 좌표변환 증명 전체까지 먼저 파고들 필요는 없다."
    ),
    lesson("determinant","Determinant의 열별 Multilinearity","HW8 · 독립 가지 · 중요",
      "HW8-3,4,5를 한꺼번에 준비한다. 선형대수만으로 독립적인 연습이 가능하다.",
      String.raw`(1) \(a_1,a_2,b_1,b_2\in\mathbb R^2\)를 열벡터로 두고 \(\det(a_1+hb_1,a_2+hb_2)\)를 전개하라.
(2) \(u=(2,3)^T\), \(v=(1,4)^T\)일 때 \(I_2+uv^T\)의 determinant를 열별 전개로 계산하라.
(3) 같은 벡터를 두 열에 가진 항이 왜 사라지는지 설명하라.`,
      String.raw`(1)
\[\det(a_1,a_2)+h[\det(b_1,a_2)+\det(a_1,b_2)]+h^2\det(b_1,b_2).\]
(2) 열은 \(e_1+u,e_2+4u\).
\[\det(e_1,e_2)+\det(u,e_2)+4\det(e_1,u)+4\det(u,u)=1+2+12+0=15.\]
(3) 동일한 두 열을 교환해도 행렬은 같지만 determinant의 부호는 바뀌므로 값은 0이다.`,
      String.raw`**Thm. (Rudin 9.34)** determinant는 각 열에 대한 선형성 및 alternating 성질을 가지며 \(\det I_n=1\)이다.
\[\left.\frac{d}{dh}\det(A+hB)\right|_{h=0}=\sum_{j=1}^n\det(a_1,\ldots,b_j,\ldots,a_n).\]`,
      String.raw`각 열의 합에 multilinearity를 반복 적용한다. 전개된 항은 B에서 선택한 열 개수만큼 h를 인수로 가진다. 차분으로 상수항을 없애고 h로 나누어 극한을 취하면 한 열만 B에서 선택한 항들만 남는다.
Rank-one update에서는 두 개 이상의 대체열이 모두 u의 배수이므로 alternating 성질에 의해 사라진다. 한 열짜리 항은 \(v_ju_j\)이므로 전체 합은 \(1+v^Tu\)이다.`,
      "중요도 높음: HW8에서 3문제에 직접 사용된다. HW8-4부터 접근하고 그다음 HW8-5, 마지막으로 HW8-3의 유일성 증명."
    ),
    lesson("fixed-point","고정점 · Compactness · 균일 수축","HW5-5 · 독립 가지 / IFT 증명용",
      "고정점 문제를 다른 HW5 미분 문제와 분리해서 공부하되, IFT 증명을 공부할 때 다시 연결한다.",
      String.raw`(1) 거리를 엄격히 줄이는 함수 \(f:E\to E\)에 고정점이 두 개 있으면 모순임을 보여라.
(2) \(g(t)=t/2\)가 완비공간 \(\mathbb R\)에서 고정점을 갖는 이유를 말하고, 반복점 \(t_{k+1}=g(t_k)\)의 수렴을 구하라.
(3) \(E\)가 비어 있지 않은 compact set이라면 \(\rho(x)=|x-f(x)|\)가 최소값을 갖는 이유와 그 값이 0인 이유는?`,
      String.raw`(1) 서로 다른 두 고정점 \(p,q\)가 있으면 \(|p-q|=|f(p)-f(q)|<|p-q|\)라는 모순.
(2) \(t_k=2^{-k}t_0\to0\), 그리고 0은 고정점이다.
(3) 거리 감소 조건 때문에 f는 Lipschitz constant 1로 연속이다. 따라서 \(\rho\) 역시 연속이고 compactness에 의해 어떤 p에서 최솟값을 얻는다. \(p\ne f(p)\)라면 \(\rho(f(p))<\rho(p)\)이므로 모순이다.`,
      String.raw`**Thm. 9.23 (Contraction principle).** 완비 거리공간의 자기 사상 \(f\)에 대해 어떤 고정된 \(0\le c<1\)가 존재해
\[d(f(x),f(y))\le c\,d(x,y)\]
이면 유일한 고정점이 존재한다. 단순한 엄격한 거리 감소는 일반적으로 균일한 \(c<1\)을 보장하지 않는다.`,
      String.raw`반복 \(x_{k+1}=f(x_k)\)에서 \(d(x_{k+1},x_k)\le c^k d(x_1,x_0)\). 삼각부등식과 기하급수의 꼬리합에 의해 Cauchy이다. 완비성으로 극한 p가 존재하고 f의 연속성에 의해 \(f(p)=p\). 유일성은 (1)과 같다.
이것은 HW5-5의 compactness 논증과는 존재성을 보장하는 가정이 다르다.`,
      "HW5-5(1)은 즉시 해결. (2)(3)은 독립적으로 복습. IFT를 적용하는 데에는 contraction의 증명까지 필요하지 않으나 IFT 자체를 증명할 때에는 중요하다."
    )
  ]
};
