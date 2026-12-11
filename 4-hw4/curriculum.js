// Stable course and lesson IDs.
window.STUDY_LAB = {
  id: "analysis2-hw4-linear-transformations",
  pageTitle: "HW4 Study Lab — Linear Transformations",
  subjectLabel: "MAS242 · HW4",
  sidebarTitle: "HW4 선형변환",
  sidebarDescription: "필수 14 · 선택 복습 3",
  heroTitle: "HW4 Study Lab",
  heroSubtitle: "선형변환과 Operator Norm",
  description: "HW4의 다섯 문제에 필요한 연습문제와 정리만 빠르게 공부한다. Problem별 배경지식을 푼 뒤 실제 HW를 풀어 보자.",
  roadmap: ["1–2 · Span / P1","3–5 · 합성·역변환 / P2","6–7 · Kernel / P3","8–12 · Functional·Norm / P4","13–14 · 가역성 / P5","15–17 · 선택 복습"],
  insight: "1–14단원은 필수, 15–17단원은 선택 복습. 막힌 단원의 하위 Lab만 먼저 공부한 뒤 HW4로 돌아오자. 이해되는 하위 Lab은 건너뛰어도 된다.",
  relatedSites: [{"label":"HW4.1 · 선형변환과 행렬","url":"4-1-linear-transformations/"},{"label":"HW4.2 · 부분공간 판정","url":"4-2-subspaces/"},{"label":"HW4.3 · 단사·전사·역함수","url":"4-3-inverse/"},{"label":"HW4.4 · 내적과 최댓값","url":"4-4-inner-product/"}],
  lessons: [
    {
      id: "span-vector-space",
      title: "Span과 벡터공간",
      stage: "필수 · Problem 1",
      goal: "Span이 벡터공간이 되는 이유와 가장 작은 부분공간이라는 의미를 이해한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.2 · 부분공간 판정","url":"4-2-subspaces/"},
      exercise: String.raw`\(S=\{(1,2,0),(0,1,1)\}\subset\mathbb R^3\).
1. \(S\)는 덧셈에 대해 닫혀 있는가?
2. \(\operatorname{span}(S)\)를 매개변수로 나타내라.
3. Span은 덧셈·스칼라곱에 대해 닫혀 있는가? 영벡터 확인은 따로 필요한가?`,
      solution: String.raw`1. \((1,2,0)+(0,1,1)=(1,3,1)\notin S\).
2. \(V=\operatorname{span}(S)=\{(a,2a+b,b):a,b\in\mathbb R\}\).
3. 두 원소의 합은 \((a+c,2(a+c)+(b+d),b+d)\), 스칼라배는 \((\lambda a,2\lambda a+\lambda b,\lambda b)\)이다. 둘 다 \(V\)에 속한다. \(V\ne\varnothing\)이고 \(0v=0\)이므로 영벡터도 포함한다.`,
      theory: String.raw`**Span:** \(S\)의 모든 유한 선형결합의 집합.
\[
\operatorname{span}(S)=\left\{\sum_{i=1}^k a_is_i:k\in\mathbb N,\ a_i\in\mathbb R,\ s_i\in S\right\}.
\]
**Subspace Criterion:** \(W\ne\varnothing,\ W\subseteq X\)이면
\[
W\le X\Longleftrightarrow au+bv\in W\quad(\forall u,v\in W,\ \forall a,b\in\mathbb R).
\]`,
      proof: String.raw`부분공간의 연산은 \(X\)에서 물려받으므로 결합법칙·교환법칙·분배법칙 등은 자동이다. Nonempty와 닫힘에서 \(0w=0\in W,\ -w=(-1)w\in W\)이며 나머지 공리도 유지된다. 역은 정의상 성립한다.
Span에서 \(u=\sum_i a_i s_i,\ v=\sum_j b_jt_j\)라면
\[
cu+dv=\sum_i ca_i s_i+\sum_j db_jt_j\in\operatorname{span}(S).
\]
따라서 부분공간이다. \(S\)를 포함하는 모든 부분공간은 그 선형결합도 포함하므로 Span이 가장 작다. \(\square\)`,
      key: String.raw`비어 있지 않은 부분집합에서는 닫힘만 확인하면 충분하다. Span은 \(S\)를 포함하는 최소 부분공간이다.`
    },
    {
      id: "hw4-problem-1",
      title: "HW4 Problem 1 · Span은 벡터공간",
      stage: "실제 HW4 · Rudin Exercise 9.1",
      goal: "Span이 벡터공간임을 정의에서 직접 증명한다.",
      exercise: String.raw`**Problem 1 (Exercise 9.1)**
If \(S\) is a nonempty subset of a vector space \(X\), prove (as asserted in Sec. 9.1) that the span of \(S\) is a vector space.
**문제:** 벡터공간 \(X\)의 공집합이 아닌 부분집합 \(S\)에 대해 \(\operatorname{span}(S)\)가 벡터공간임을 증명하라.
관련 배경지식: 1단원.`,
      solution: String.raw`\(V=\operatorname{span}(S)\)라 하자. \(S\ne\varnothing\)이므로 \(s\in S\)를 골라 \(0=0s\in V\).
임의의 \(u,v\in V\)와 \(c,d\in\mathbb R\)에 대해
\[
u=\sum_{i=1}^m a_is_i,\quad v=\sum_{j=1}^n b_jt_j.
\]
\[
cu+dv=\sum_{i=1}^m ca_is_i+\sum_{j=1}^n db_jt_j\in V.
\]
우변도 \(S\)의 유한 선형결합이다. 부분공간 판정법으로 \(V\le X\). \(\square\)`,
      theory: String.raw`**Subspace Criterion:** nonempty 및 모든 \(cu+dv\)에 대한 닫힘.`,
      proof: String.raw`위 증명에서 \(c=d=1\)이면 덧셈 닫힘, \(d=0\)이면 스칼라곱 닫힘이다. 별개로 확인해도 된다.`,
      key: String.raw`벡터 몇 개(또는 임의의 집합)로부터 공간을 생성하는 원리가 보장된다.`
    },
    {
      id: "composition-linearity",
      title: "선형변환의 합성",
      stage: "필수 · Problem 2",
      goal: "선형변환의 합성이 선형임을 보이고 행렬곱과의 관계를 이해한다.",
      prerequisite: {"label":"선형변환과 행렬이 헷갈리면 → HW4.1 먼저 학습","url":"4-1-linear-transformations/"},
      exercise: String.raw`\(A(x,y)=(x+y,y,x)\), \(B(u,v,w)=(u-v,v+w)\).
1. \((B\circ A)(x,y)\)를 구하라.
2. \(C=B\circ A\)의 선형성을 확인하라.
3. \([B][A]\)를 계산해 비교하라.`,
      solution: String.raw`1. \(B(x+y,y,x)=(x,x+y)\).
2. \(C(x,y)=(x,x+y)\)는 고정 계수의 선형결합이다.
3.
\[
[B][A]=
\begin{pmatrix}1&-1&0\\0&1&1\end{pmatrix}
\begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix}
=\begin{pmatrix}1&0\\1&1\end{pmatrix}=[C].
\]`,
      theory: String.raw`\(T:X\to Y\)가 선형인 것은 모든 \(u,v,a,b\)에 대해 \(T(au+bv)=aTu+bTv\)인 것과 동치.
\(A:X\to Y,\ B:Y\to Z\)가 선형이면 \(BA\)도 선형이다.`,
      proof: String.raw`\[
(BA)(au+bv)=B(aAu+bAv)=aBAu+bBAv.
\]
\(\square\)`,
      key: String.raw`합성을 행렬로 표현한 것이 행렬곱이다. \([BA]=[B][A]\).`
    },
    {
      id: "inverse-linearity",
      title: "역변환의 선형성",
      stage: "필수 · Problem 2, 5",
      goal: "역함수의 입력을 원래 함수의 출력으로 바꾸어 선형성을 증명한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.3 · 단사·전사·역함수","url":"4-3-inverse/"},
      exercise: String.raw`\(A(x,y)=(x+y,x-y)\).
1. 두 출력 \(u=x+y,v=x-y\)에서 \(x,y\)를 복원하라.
2. \(A^{-1}\)도 선형인가?`,
      solution: String.raw`\[
A^{-1}(u,v)=\left(\frac{u+v}2,\frac{u-v}2\right).
\]
각 성분이 고정 계수의 선형결합이므로 선형이다.`,
      theory: String.raw`Bijective인 선형변환 \(A:X\to Y\)의 역함수 \(A^{-1}:Y\to X\)는 선형이고 bijective이다.`,
      proof: String.raw`\(x=A^{-1}u,\ y=A^{-1}v\)로 놓는다.
\[
A(ax+by)=aAx+bAy=au+bv.
\]
양변에 역함수를 적용하면 \(A^{-1}(au+bv)=aA^{-1}u+bA^{-1}v\). 역함수의 역함수는 \(A\)이다. \(\square\)`,
      key: String.raw`정보를 손실 없이 선형적으로 변환했다면, 복원도 선형적이다.`
    },
    {
      id: "hw4-problem-2",
      title: "HW4 Problem 2 · 합성과 역변환의 선형성",
      stage: "실제 HW4 · Rudin Exercise 9.2",
      goal: "두 선형변환의 합성과 가역 선형변환의 역함수도 선형임을 보인다.",
      exercise: String.raw`**Problem 2 (Exercise 9.2)**
Prove (as asserted in Sec. 9.6) that \(BA\) is linear if \(A\) and \(B\) are linear transformations. Prove also that \(A^{-1}\) is linear and invertible.
**문제:** \(A\in L(X,Y)\), \(B\in L(Y,Z)\)라 하자. \(BA=B\circ A\)가 선형변환임을 증명하라. 또한 \(A\)가 가역일 때 \(A^{-1}\)도 선형이고 가역임을 증명하라.
원문의 “an invertible”은 “and invertible”의 오기로 해석했다. 역함수가 존재한다는 가정이 필요하다.
관련 배경지식: 3–4단원.`,
      solution: String.raw`**(a) 합성.** \(A\in L(X,Y), B\in L(Y,Z)\).
\[
(BA)(ax+by)=B(aAx+bAy)=aBAx+bBAy.
\]
**(b) 역변환.** \(A\)가 가역이라 가정한다. \(x=A^{-1}u,y=A^{-1}v\)라 놓으면
\[
A(ax+by)=au+bv.
\]
따라서
\[
A^{-1}(au+bv)=aA^{-1}u+bA^{-1}v.
\]
\(A^{-1}A=I_X,\ AA^{-1}=I_Y\)이므로 \(A^{-1}\) 역시 가역이다. \(\square\)`,
      theory: String.raw`합성: \(BAx=B(Ax)\). 역변환: \(A^{-1}A=I_X,\ AA^{-1}=I_Y\).`,
      proof: String.raw`역변환은 \(A(aA^{-1}u+bA^{-1}v)=au+bv\)를 먼저 보인 후 \(A\)의 injectivity를 사용해도 된다.`,
      key: String.raw`합성과 역연산은 선형성을 보존한다. Chain Rule·역행렬의 기초다.`
    },
    {
      id: "kernel-injectivity",
      title: "Kernel과 Injectivity",
      stage: "필수 · Problem 3",
      goal: "일반 함수와 달리 선형변환에서는 Kernel만 확인해 Injectivity를 판정할 수 있음을 이해한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.3 · 단사·전사·역함수","url":"4-3-inverse/"},
      exercise: String.raw`\(A(x,y)=(x+y,2x+2y)\), \(B(x,y)=(x,y,x+y)\).
1. \(A\)에서 서로 다른 두 입력의 출력이 같아지는 예를 찾아라.
2. \(\ker A,\ker B\)를 각각 구하라.
3. 어느 변환이 injective인가?`,
      solution: String.raw`1. \(A(1,0)=A(0,1)=(1,2)\).
2. \(\ker A=\{(t,-t):t\in\mathbb R\}\), \(\ker B=\{0\}\).
3. \(A\)는 비단사, \(B\)는 단사이다. \(Bp=Bq\)라면 \(B(p-q)=0\), 따라서 \(p=q\).`,
      theory: String.raw`\[
\ker T=\{x:Tx=0\},\qquad
T\text{ is injective}\Longleftrightarrow\ker T=\{0\}.
\]`,
      proof: String.raw`선형성으로 \(Tx=Ty\Longleftrightarrow T(x-y)=0\).
Kernel이 자명하면 \(x=y\); 반대로 단사이면 \(Tx=T0=0\Rightarrow x=0\). \(\square\)`,
      key: String.raw`Kernel은 잃어버리는 정보의 방향이다. 일반 함수 \(x^2\)에서는 영점이 하나여도 단사가 아니다.`
    },
    {
      id: "hw4-problem-3",
      title: "HW4 Problem 3 · Kernel과 Injectivity",
      stage: "실제 HW4 · Rudin Exercise 9.3",
      goal: "선형변환의 Kernel이 자명하다는 가정으로 단사성을 증명한다.",
      exercise: String.raw`**Problem 3 (Exercise 9.3)**
Assume \(A\in L(X,Y)\) and \(Ax=0\) only when \(x=0\). Prove that \(A\) is then 1-1.
**문제:** \(A:X\to Y\)가 선형변환이고 \(Ax=0\Rightarrow x=0\)이라고 하자. \(A\)가 injective임을 증명하라.
관련 배경지식: 6단원.`,
      solution: String.raw`\(Ax=Ay\)라 하자. 선형성에 의해
\[
A(x-y)=Ax-Ay=0.
\]
가정에서 \(x-y=0\), 즉 \(x=y\). 따라서 \(A\)는 injective이다. \(\square\)`,
      theory: String.raw`**Injectivity:** \(Ax=Ay\Rightarrow x=y\). **가정:** \(Ax=0\Rightarrow x=0\).`,
      proof: String.raw`대우: 서로 다른 \(x,y\)가 같은 출력으로 가면 \(x-y\ne0,\ A(x-y)=0\).`,
      key: String.raw`모든 입력 쌍의 충돌을 확인하는 대신 kernel만 확인한다.`
    },
    {
      id: "linear-functional",
      title: "Linear Functional과 내적 표현",
      stage: "필수 · Problem 4",
      goal: "스칼라값 선형변환을 유일한 벡터와의 내적으로 표현한다.",
      prerequisite: {"label":"선형변환과 행렬이 헷갈리면 → HW4.1 먼저 학습","url":"4-1-linear-transformations/"},
      exercise: String.raw`선형변환 \(A:\mathbb R^3\to\mathbb R\)에 대해 \(Ae_1=2,Ae_2=-3,Ae_3=1\).
1. \(A(4,2,1)\)과 \(Ax\)를 구하라.
2. 모든 \(x\)에서 \(Ax=x\cdot y\)인 \(y\)를 구하라. 유일한가?`,
      solution: String.raw`1. \(A(4,2,1)=8-6+1=3\).
\[
Ax=A(x_1e_1+x_2e_2+x_3e_3)=2x_1-3x_2+x_3.
\]
2. \(y=(2,-3,1)\). 다른 표현 벡터 \(z\)에 대해 \(e_i\cdot(y-z)=0\)이므로 \(y_i=z_i\).`,
      theory: String.raw`**Linear Functional:** 실수값 선형변환 \(A:X\to\mathbb R\).
모든 \(A\in L(\mathbb R^n,\mathbb R)\)에 대해 유일한 \(y\in\mathbb R^n\)가 존재하여 \(Ax=x\cdot y\).`,
      proof: String.raw`\(y=(Ae_1,\ldots,Ae_n)\)로 놓으면
\[
Ax=\sum_{i=1}^n x_iAe_i=x\cdot y.
\]
다른 \(z\)가 존재한다면 모든 \(x\)에서 \(x\cdot(y-z)=0\). \(x=y-z\)를 대입하면 \(y=z\). \(\square\)`,
      key: String.raw`입력의 방향 성분을 하나의 숫자로 측정한다. 행렬에서는 하나의 행이다.`
    },
    {
      id: "cauchy-schwarz",
      title: "Cauchy–Schwarz 부등식",
      stage: "필수 · Problem 4",
      goal: "내적의 크기를 제어하고 등호가 성립하는 방향을 찾는다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.4 · 내적과 최댓값","url":"4-4-inner-product/"},
      exercise: String.raw`\(x=(1,2),y=(3,4)\).
1. \(|x\cdot y|\)와 \(|x||y|\)를 비교하라.
2. \(|u|=1\)일 때 \(|u\cdot y|\)의 최대값을 구하라.`,
      solution: String.raw`1. \(11<5\sqrt5\).
2. 모든 단위벡터에 대해 \(|u\cdot y|\le5\). \(u=\pm(3/5,4/5)\)에서 5를 달성한다.`,
      theory: String.raw`\[
|x\cdot y|\le |x||y|.
\]
등호는 \(x,y\)가 선형종속일 때와 동치이다.`,
      proof: String.raw`\(y=0\)은 자명하다. \(y\ne0\)이면
\[
0\le\left|x-\frac{x\cdot y}{|y|^2}y\right|^2
=|x|^2-\frac{(x\cdot y)^2}{|y|^2}.
\]
정리하면 부등식을 얻는다. 등호는 \(x\)가 \(y\)의 배수일 때 성립한다. \(\square\)`,
      key: String.raw`고정된 \(y\)에 대해 \(\max_{|u|=1}|u\cdot y|=|y|\).`
    },
    {
      id: "operator-norm",
      title: "Operator Norm",
      stage: "필수 · Problem 4 · Def. 9.6",
      goal: "Operator Norm을 최대 확대 비율로 이해하고 기본 부등식을 증명한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.4 · 내적과 최댓값","url":"4-4-inner-product/"},
      exercise: String.raw`\(A(x,y)=(3x,2y)\).
1. \(Ae_1,Ae_2\)의 길이를 구하라.
2. \(|v|=1\)인 모든 \(v\)에서 \(|Av|\le3\)임을 보이고 등호를 찾으라.`,
      solution: String.raw`\(|Ae_1|=3,\ |Ae_2|=2\).
\(v=(a,b),a^2+b^2=1\)이면
\[
|Av|^2=9a^2+4b^2\le9.
\]
\(v=e_1\)에서 등호. 최대 확대율은 3이다.`,
      theory: String.raw`**Operator Norm**
\[
\|A\|=\sup_{|x|\le1}|Ax|=\sup_{x\ne0}\frac{|Ax|}{|x|}.
\]
\[
|Ax|\le\|A\||x|.
\]
\(\|A\|\)는 모든 \(x\)에 대한 위 부등식을 만족하는 최소의 음이 아닌 상수이다.`,
      proof: String.raw`\(x\ne0\)이면 \(u=x/|x|\)가 단위벡터이므로 \(|Ax|/|x|=|Au|\le\|A\|\). \(x=0\)도 성립한다.
모든 \(x\)에서 \(|Ax|\le C|x|\)이면 단위공에서 \(|Ax|\le C\), 따라서 \(\|A\|\le C\). \(\square\)`,
      key: String.raw`Operator Norm은 최대 확대율이다. 성분 제곱합의 제곱근인 Frobenius Norm과 다르다.`
    },
    {
      id: "functional-operator-norm",
      title: "Linear Functional의 Operator Norm",
      stage: "필수 · Problem 4",
      goal: "Cauchy–Schwarz와 등호를 달성하는 입력을 이용해 Operator Norm을 정확히 구한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.4 · 내적과 최댓값","url":"4-4-inner-product/"},
      exercise: String.raw`\(A(x_1,x_2)=3x_1+4x_2\).
1. \(A\)를 \(x\cdot y\)로 나타내라.
2. \(|x|\le1\)에서 \(|Ax|\)의 상한을 구하라.
3. 그 상한을 달성하는 \(x\)를 찾아 \(\|A\|\)를 구하라.`,
      solution: String.raw`1. \(y=(3,4)\).
2. \(|Ax|\le|x||y|\le5\).
3. \(x_0=(3/5,4/5)\)에서 \(|Ax_0|=5\). 따라서 \(\|A\|=5\).`,
      theory: String.raw`\(Ax=x\cdot y\)이면 \(\boxed{\|A\|=|y|}\).`,
      proof: String.raw`Cauchy–Schwarz로 \(\|A\|\le|y|\).
\(y=0\)이면 양쪽이 0이고, \(y\ne0\)이면 \(x=y/|y|\)에서 \(|Ax|=|y|\). 따라서 \(\|A\|\ge|y|\). \(\square\)`,
      key: String.raw`Supremum 계산: 상한을 먼저 제시하고 실제로 달성하는 입력을 찾는다.`
    },
    {
      id: "hw4-problem-4",
      title: "HW4 Problem 4 · Linear Functional과 Norm",
      stage: "실제 HW4 · Rudin Exercise 9.5",
      goal: "Linear Functional의 내적 표현의 존재성·유일성과 Operator Norm을 모두 증명한다.",
      exercise: String.raw`**Problem 4 (Exercise 9.5)**
Prove that to every \(A\in L(\mathbb R^n,\mathbb R^1)\) corresponds a unique \(y\in\mathbb R^n\) such that \(Ax=x\cdot y\). Prove also that \(\|A\|=|y|\). (Hint: Under certain conditions, equality holds in the Schwartz inequality.)
**문제:** 임의의 Linear Functional \(A:\mathbb R^n\to\mathbb R\)에 대해
\[
Ax=x\cdot y\qquad(\forall x\in\mathbb R^n)
\]
를 만족하는 유일한 \(y\in\mathbb R^n\)이 존재함을 보여라. 또한 \(\|A\|=|y|\)임을 보여라.
관련 배경지식: 8–11단원.`,
      solution: String.raw`**1. 존재성:** \(y=(Ae_1,\ldots,Ae_n)\)로 정의한다.
\[
Ax=A\left(\sum_{i=1}^n x_ie_i\right)=\sum_{i=1}^n x_iAe_i=x\cdot y.
\]
**2. 유일성:** 다른 표현 벡터 \(z\)에 대해 모든 \(x\)에서 \(x\cdot(y-z)=0\). \(x=y-z\)를 대입하면 \(|y-z|^2=0\), 즉 \(y=z\).
**3. Norm 상한:** \(|x|\le1\)이면
\[
|Ax|=|x\cdot y|\le|x||y|\le|y|,
\]
따라서 \(\|A\|\le|y|\).
**4. Norm 하한:** \(y=0\)이면 \(A=0\)이므로 자명. \(y\ne0\)이면 \(x_0=y/|y|\)가 단위벡터이고
\[
|Ax_0|=\frac{|y|^2}{|y|}=|y|.
\]
따라서 \(\|A\|\ge|y|\). 결합하면 \(\boxed{\|A\|=|y|}\). \(\square\)`,
      theory: String.raw`표준기저 분해 \(x=\sum_i x_ie_i\), Cauchy–Schwarz \(|x\cdot y|\le |x||y|\), \(\|A\|=\sup_{|x|\le1}|Ax|\).`,
      proof: String.raw`유일성은 \(x=e_i\)를 대입하여 \(y_i=z_i\)임을 확인해도 된다. Norm 증명에서는 \(y=0\)인 경우를 별도로 처리하자.`,
      key: String.raw`함수와 벡터를 일대일 대응시킬 수 있고 크기까지 보존된다.`
    },
    {
      id: "injectivity-surjectivity",
      title: "Injectivity와 Surjectivity의 동치",
      stage: "필수 · Problem 5 · Thm 9.5",
      goal: "같은 유한차원에서 단사성, 전사성, 가역성이 동치임을 Rank–Nullity로 설명한다.",
      prerequisite: {"label":"막히면 먼저 학습 · HW4.3 · 단사·전사·역함수","url":"4-3-inverse/"},
      exercise: String.raw`\(A:\mathbb R^3\to\mathbb R^3,\ A(x,y,z)=(x+y,y+z,z)\).
1. Kernel을 구하라.
2. Rank–Nullity로 전사성을 보여라.`,
      solution: String.raw`\(Ax=0\)이면 \(z=0,y+z=0,x+y=0\)에서 \(x=y=z=0\).
\[
\dim\operatorname{Range}(A)=3-\dim\ker A=3.
\]
따라서 Range는 \(\mathbb R^3\) 전체이므로 전사이다.`,
      theory: String.raw`\(\dim X=\dim Y<\infty\)인 선형변환 \(A:X\to Y\)에서
\[
A\text{ is injective}\Longleftrightarrow A\text{ is surjective}.
\]`,
      proof: String.raw`\(\dim\ker A+\dim\operatorname{Range}(A)=n\).
단사면 nullity 0, rank \(n\), 따라서 전사. 전사면 rank \(n\), nullity 0, 따라서 단사. \(\square\)`,
      key: String.raw`같은 유한차원에서는 kernel만 보고 가역성을 알 수 있다. Problem 5는 이미 전단사를 가정한다.`
    },
    {
      id: "hw4-problem-5",
      title: "HW4 Problem 5 · 역함수의 선형성과 전단사",
      stage: "실제 HW4 · Problem 5",
      goal: "전단사인 선형함수의 역함수가 선형이며 단사·전사임을 각각 보인다.",
      exercise: String.raw`**Problem 5**
Let \(f=(f_1,f_2,\ldots,f_n)\) be a linear function mapping \(\mathbb R^n\) 1-1 onto \(\mathbb R^n\). Prove that \(g=f^{-1}\) is also a linear function mapping \(\mathbb R^n\) 1-1 onto \(\mathbb R^n\).
**문제:** \(f:\mathbb R^n\to\mathbb R^n\)가 bijective인 선형함수일 때, 역함수 \(g=f^{-1}\)도 선형이며 \(\mathbb R^n\)에서 \(\mathbb R^n\)으로의 bijection임을 증명하라.
관련 배경지식: 13단원 및 앞서 배운 4단원(역변환의 선형성).`,
      solution: String.raw`\(f\)가 전단사이므로 역함수 \(g\)가 존재하고 \(gf=fg=I\).
**선형성:** 임의의 \(u,v,a,b\)에서
\[
f(ag(u)+bg(v))=au+bv.
\]
양변에 \(g\)를 적용하면 \(g(au+bv)=ag(u)+bg(v)\).
**단사:** \(g(u)=g(v)\Rightarrow f(g(u))=f(g(v))\Rightarrow u=v\).
**전사:** 임의의 \(x\)에 대해 \(u=f(x)\)라 놓으면 \(g(u)=x\).
따라서 \(g\)는 전단사인 선형함수이다. \(\square\)`,
      theory: String.raw`\(f\)가 bijective이면 \(g=f^{-1}\)가 존재하고 \(g\circ f=f\circ g=I\).`,
      proof: String.raw`대안: \(f(x)=Mx\)이고 \(M\)이 가역이므로 \(g(x)=M^{-1}x\)도 선형이고 가역이다.`,
      key: String.raw`Problem 2의 역변환 정리를 좌표함수 관점에서 다시 확인한다.`
    },
    {
      id: "operator-norm-properties",
      title: "Operator Norm의 성질과 연속성",
      stage: "선택 복습 · Rudin Thm 9.7",
      goal: "선형변환의 유계성과 Uniform Continuity, 노름의 삼각부등식 및 합성 부등식을 이해한다.",
      exercise: String.raw`다음 두 선형변환을 생각하자.
\[
A=\begin{pmatrix}2&0\\0&1\end{pmatrix},\quad
B=\begin{pmatrix}1&0\\0&3\end{pmatrix}.
\]
1. \(\|A\|,\|B\|\)를 각각 구하라.
2. \(\|A+B\|\)와 \(\|A\|+\|B\|\)를 비교하라.
3. \(\|BA\|\)와 \(\|B\|\|A\|\)를 비교하라.
4. \(A\)가 uniformly continuous임을 보여라.`,
      solution: String.raw`1. \(\|A\|=2,\ \|B\|=3\).
2. \(A+B=\operatorname{diag}(3,4)\), 따라서 \(\|A+B\|=4<5\).
3. \(BA=\operatorname{diag}(2,3)\), 따라서 \(\|BA\|=3<6\).
4. \(|Ax-Ay|=|A(x-y)|\le2|x-y|\)이므로 \(\delta=\varepsilon/2\).`,
      theory: String.raw`**Rudin 9.7**
\[
\|A\|<\infty,\quad |Ax-Ay|\le\|A\||x-y|.
\]
\[
\|A+B\|\le\|A\|+\|B\|,\quad \|cA\|=|c|\|A\|,\quad
\|BA\|\le\|B\|\|A\|.
\]
\(\|A\|=0\Longleftrightarrow A=0\).`,
      proof: String.raw`단위공에서 \(x=\sum_i x_ie_i,\ |x_i|\le1\)이므로
\[
|Ax|\le\sum_i|Ae_i|<\infty.
\]
Supremum을 취하면 유계성. \(\delta=\varepsilon/(\|A\|+1)\)로 균등연속이다.
단위공에서 \(|(A+B)x|\le|Ax|+|Bx|\), \(|cAx|=|c||Ax|\)를 사용해 Norm 성질을 얻는다. \(\|A\|=0\)이면 모든 \(x\)에서 \(|Ax|\le 0\). 역은 자명하다.
\[
|BAx|\le\|B\||Ax|\le\|B\|\|A\||x|.
\]
따라서 합성 부등식이 성립한다. \(\square\)`,
      key: String.raw`\(d(A,B)=\|A-B\|\)로 변환 사이의 거리를 정의할 수 있다.`
    },
    {
      id: "invertibility-openness",
      title: "가역 선형변환 집합의 Openness",
      stage: "선택 복습 · Rudin Thm 9.8(a)",
      goal: "가역 선형변환의 최소 확대 비율로 작은 변형에서도 가역성이 유지됨을 증명한다.",
      exercise: String.raw`가역행렬 \(A\)에 작은 변화를 주어 \(B\)를 만들었다.
\[
A=\begin{pmatrix}2&0\\0&1\end{pmatrix},\qquad B=A+\begin{pmatrix}0&1/2\\0&0\end{pmatrix}.
\]
1. \(\|B-A\|\)를 구하라.
2. \(\|A^{-1}\|\)를 구하라.
3. 행렬식이나 RREF 없이 \(B\)가 invertible임을 보여라.`,
      solution: String.raw`1. \((B-A)(a,b)=(b/2,0)\). 최대 확대율은 \(1/2\).
2. \(A^{-1}=\operatorname{diag}(1/2,1)\), Norm은 1.
3. \(|Ax|\ge|x|\)이고
\[
|Bx|\ge |Ax|-|(B-A)x|\ge\tfrac12|x|.
\]
따라서 \(\ker B=\{0\}\)이고 동일 차원에서 가역이다.`,
      theory: String.raw`**Rudin 9.8(a):** \(A\)가 가역이고 \(\|B-A\|\|A^{-1}\|<1\)이면 \(B\)도 가역이다. 가역 선형변환들의 집합은 열린집합이다.`,
      proof: String.raw`\(|x|=|A^{-1}Ax|\le\|A^{-1}\||Ax|\)이므로
\[
|Bx|\ge\left(\frac1{\|A^{-1}\|}-\|B-A\|\right)|x|.
\]
괄호가 양수이므로 \(Bx=0\Rightarrow x=0\). 동일 유한차원에서 \(B\)는 가역.
가역인 모든 \(A\)에 대해 중심 \(A\), 반지름 \(1/\|A^{-1}\|\)의 열린공이 가역변환으로만 구성된다. \(\square\)`,
      key: String.raw`최소 확대율보다 변화량이 작으면 정보 손실이 생기지 않는다.`
    },
    {
      id: "inverse-continuity",
      title: "역변환 연산의 연속성",
      stage: "선택 복습 · Rudin Thm 9.8(b)",
      goal: "역행렬의 차이 항등식과 역행렬 노름의 유계성을 이용해 Inversion의 연속성을 보인다.",
      exercise: String.raw`다음 행렬을 생각하자.
\[
A=\begin{pmatrix}2&0\\0&1\end{pmatrix},\qquad B_t=\begin{pmatrix}2+t&0\\0&1\end{pmatrix}.
\]
1. \(t\to0\)이면 \(B_t\to A\)임을 보여라.
2. \(B_t^{-1},A^{-1}\)을 구하라.
3. \(B_t^{-1}\to A^{-1}\)임을 Operator Norm을 이용하여 보여라.`,
      solution: String.raw`1. \(\|B_t-A\|=|t|\to0\).
2. \(B_t^{-1}=\operatorname{diag}(1/(2+t),1)\), \(A^{-1}=\operatorname{diag}(1/2,1)\).
3. 충분히 작은 \(t\)에서
\[
\|B_t^{-1}-A^{-1}\|=\frac{|t|}{2|2+t|}\to0.
\]`,
      theory: String.raw`**Rudin 9.8(b):** 가역변환 집합에서 \(A\mapsto A^{-1}\)은 연속이다.
\[
B^{-1}-A^{-1}=B^{-1}(A-B)A^{-1}.
\]`,
      proof: String.raw`우변을 전개하면 항등식이 성립한다. 따라서
\[
\|B^{-1}-A^{-1}\|\le\|B^{-1}\|\|B-A\|\|A^{-1}\|.
\]
\(\alpha=1/\|A^{-1}\|,\ \beta=\|B-A\|\)라 두자.
\(\beta<\alpha\)이면 앞 정리에서 \(|Bx|\ge(\alpha-\beta)|x|\). \(x=B^{-1}y\)를 넣으면 \(\|B^{-1}\|\le1/(\alpha-\beta)\). 따라서
\[
\|B^{-1}-A^{-1}\|\le\frac{\beta}{\alpha(\alpha-\beta)}\to0
\]
as \(\beta\to0\). \(\square\)`,
      key: String.raw`역변환이 발산하지 않도록 상한을 제어한다. IFT와 도함수 연속성에 연결된다.`
    }
  ]
};
