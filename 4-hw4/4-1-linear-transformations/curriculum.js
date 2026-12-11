// Stable course and lesson IDs.
window.STUDY_LAB = {
  id: "linear-functional-intuition",
  pageTitle: "HW4.1 Study Lab — 선형변환과 행렬",
  subjectLabel: "MAS242 · HW4.1",
  sidebarTitle: "HW4.1 선형변환과 행렬",
  sidebarDescription: "HW4 선행지식 · 2개 단원",
  heroTitle: "HW4.1 Study Lab",
  heroSubtitle: "선형변환과 행렬의 대응",
  description: "HW4의 선형변환이 왜 행렬로 표현되는지 이해하기 위한 선행지식. 두 예제를 풀고 HW4로 돌아가자.",
  roadmap: ["기저의 상 → 행렬","좌표별 선형성 → 행과 열","HW4로 복귀"],
  insight: "상위 Lab: HW4. 이 Lab은 막혔던 개념만 해결한다. 2단원을 이해했다면 바로 HW4 학습을 이어가자.",
  relatedSite: {"label":"상위 Lab · HW4로 돌아가기","url":"../"},
  lessons: [
    {
      id: "basis-matrix-discovery",
      title: "기저의 상에서 행렬 발견하기",
      stage: "선형변환의 표현",
      goal: "입력 차원과 출력 차원에 따라 행렬의 모양이 결정되는 이유를 발견한다.",
      exercise: String.raw`\(T\)는 선형이라고 하자. 기저에 대한 값만 이용하여 임의 입력의 출력과 행렬을 구하라.
1. \(\mathbb R\to\mathbb R:\ T(1)=3\). \(T(x)\)?
2. \(\mathbb R\to\mathbb R^2:\ T(1)=(2,3)\). \(T(x)\)?
3. \(\mathbb R^2\to\mathbb R:\ T(e_1)=2,T(e_2)=3\). \(T(x,y)\)?
4. \(\mathbb R^2\to\mathbb R^2:\ T(e_1)=(2,1),T(e_2)=(3,-1)\). \(T(x,y)\)?`,
      solution: String.raw`**1.** \(T(x)=xT(1)=3x\); 행렬 \((3)\).
**2.** \(T(x)=xT(1)=\begin{pmatrix}2\\3\end{pmatrix}x\).
**3.** \(T(x,y)=xT(e_1)+yT(e_2)=2x+3y\).
\[
T(x,y)=\begin{pmatrix}2&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.
\]
**4.**
\[
T(x,y)=x\begin{pmatrix}2\\1\end{pmatrix}+y\begin{pmatrix}3\\-1\end{pmatrix}=\begin{pmatrix}2&3\\1&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.
\]`,
      theory: String.raw`**Thm.** \(T:\mathbb R^n\to\mathbb R^m\)가 선형일 필요충분조건은 유일한 \(m\times n\) 행렬 \(M\)이 존재하여 \(T(x)=Mx\)인 것이다.
\[
M=\begin{pmatrix}T(e_1)&\cdots&T(e_n)\end{pmatrix}.
\]`,
      proof: String.raw`선형성이 있으면 \(T(x)=T(\sum_jx_je_j)=\sum_j x_j T(e_j)=Mx\). 열은 \(Me_j=T(e_j)\)로 결정되므로 유일하다. 반대로 \(T(x)=Mx\)이면 행렬곱의 분배법칙에서 선형이다. \(\square\)`,
      key: String.raw`열은 입력 기저의 상이다. 행의 수는 출력 차원, 열의 수는 입력 차원. 행렬은 선형변환을 유한 개의 숫자로 표현한다.`
    },
    {
      id: "coordinate-linearity",
      title: "좌표별 선형성 · 행렬의 행과 열",
      stage: "좌표별 선형성",
      goal: "좌표 함수의 선형성과 행렬 표현의 동치를 이용한다.",
      exercise: String.raw`1. \(T(x,y,z)=(2x-y+3z,x+4y)\)의 좌표 함수와 행렬을 구하라.
2. \(F(x,y)=(x^2,y)\)의 \(F(e_1),F(e_2)\)를 열로 놓은 행렬과 원래 함수를 비교하라.
3. 다음 함수의 선형성을 판별하라.
\(G(x,y)=(x+y,xy)\), \(H(x,y)=(x,y+1)\), \(K(x,y)=(x+1)^2-x^2-1\).`,
      solution: String.raw`**1.** \(T_1=2x-y+3z,\ T_2=x+4y\) 모두 고정된 계수의 선형결합이다.
\[
M=\begin{pmatrix}2&-1&3\\1&4&0\end{pmatrix}.
\]
**2.** \(F(e_1)=(1,0),F(e_2)=(0,1)\)이므로 후보는 \(I\). 그러나 \(F(2,0)=(4,0)\ne I(2,0)\). 비선형.
**3.** \(G(2,2)\ne2G(1,1)\); \(H(0,0)\ne0\)이므로 둘 다 비선형. \(K(x,y)=2x\)이므로 선형.`,
      theory: String.raw`**Def.** 실수값 선형변환 \(f:X\to\mathbb R\)를 Linear Functional이라 한다.
**Thm.** \(T=(T_1,\ldots,T_m)\)가 선형인 것과 모든 \(T_i\)가 Linear Functional인 것은 동치이다.
\[
T_i(x)=\sum_j a_{ij}x_j,\qquad a_{ij}=T_i(e_j).
\]`,
      proof: String.raw`\[
T(au+bv)=aT(u)+bT(v)
\]
는 모든 좌표에서 \(T_i(au+bv)=aT_i(u)+bT_i(v)\)인 것과 동치이다. 각 \(T_i\)에 기저 분해를 적용하면 위 계수 표현을 얻는다. 역은 각 고정 계수의 선형결합이 선형이라는 사실에서 성립한다. \(\square\)`,
      key: String.raw`**행:** 한 출력 좌표를 계산하는 Linear Functional. **열:** 한 입력 기저의 상. 기저 대입은 후보를 만드는 것일 뿐, 모든 입력에서 일치해야 선형이다.`
    }
  ]
};
