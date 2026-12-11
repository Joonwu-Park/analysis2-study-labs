// Stable IDs are permanent. Add lessons here; do not rename an existing id.
// All lesson content is independent of UI and saved user data.
// Inline math: \(...\), display math: \[...\].
window.CURRICULUM = [
  {
    id: "dot-product-layout", title: "내적을 세로·가로로 나열하기", english: "Dot products & layout", stage: "기초", goal: "행렬 곱셈에서 내적의 결과가 어느 방향으로 배열되는지 구분한다.",
    exercise: String.raw`다음을 각각 계산하시오. \(x,y\)는 스칼라이다.
\[
\begin{pmatrix}1&2\\3&4\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix},
\qquad
\begin{pmatrix}x&y\end{pmatrix}
\begin{pmatrix}1&2\\3&4\end{pmatrix}
\]
각 결과가 왜 세로 또는 가로로 배치되는지도 설명하시오.`,
    solution: String.raw`첫 번째는 왼쪽 행렬의 각 행과 오른쪽 열벡터의 내적이다.
\[
\begin{pmatrix}1&2\\3&4\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix}
=\begin{pmatrix}1x+2y\\3x+4y\end{pmatrix}.
\]
두 번째는 왼쪽 행벡터와 오른쪽 행렬의 각 열의 내적이다.
\[
\begin{pmatrix}x&y\end{pmatrix}
\begin{pmatrix}1&2\\3&4\end{pmatrix}
=\begin{pmatrix}1x+3y&2x+4y\end{pmatrix}.
\]
내적의 결과는 스칼라 하나다. 첫 번째는 행마다 결과 하나, 두 번째는 열마다 결과 하나를 얻는다.`,
    theory: String.raw`**Def. (Dot product)** 실수 벡터의 내적은 대응하는 성분을 곱하여 더한 스칼라이다.
\[
\langle u,v\rangle=\sum_{k=1}^n u_kv_k
\]
**Def. (Matrix multiplication)** \(A\in\mathbb{R}^{m\times n}\), \(B\in\mathbb{R}^{n\times p}\)에 대해 \(AB\in\mathbb{R}^{m\times p}\)이고
\[
(AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}.
\]`,
    proof: String.raw`행렬 곱셈의 정의에서 오른쪽 행렬의 열이 하나라면 \(p=1\)이므로 결과는 \(m\times1\)이다. 왼쪽 행렬의 행이 하나라면 \(m=1\)이므로 결과는 \(1\times p\)이다. 따라서 같은 내적 계산이라도 배치 방향이 달라진다.`,
    key: String.raw`행렬 곱셈이라는 큰 공식을 먼저 떠올릴 필요가 없다. 내적을 하나씩 구해 세로 또는 가로로 나열한다는 감각에서 출발하자. 다음 두 단원에서는 이 계산 구조의 \(x,y\)를 벡터로 확장한다.`
  },
  {
    id: "row-compression", title: "오른쪽 행렬을 행벡터로 압축하기", english: "Row-wise multiplication", stage: "직관", goal: "스칼라 자리에 행벡터를 넣어 왼쪽 행렬이 행을 섞는 원리를 이해한다.",
    exercise: String.raw`이번에는 \(x,y\)를 스칼라가 아닌 행벡터로 바꾼다.
\[
x=(2,1),\qquad y=(1,3)
\]
다음 식을 벡터의 선형결합으로 계산한 후, 하나의 행렬로 나타내시오.
\[
\begin{pmatrix}1x+2y\\3x+4y\end{pmatrix}
\]`,
    solution: String.raw`앞 단원의 세로 나열 계산 구조를 그대로 사용한다.
\[
\begin{pmatrix}1(2,1)+2(1,3)\\3(2,1)+4(1,3)\end{pmatrix}
=\begin{pmatrix}(4,7)\\(10,15)\end{pmatrix}
=\begin{pmatrix}4&7\\10&15\end{pmatrix}.
\]
이 계산을 행렬 곱셈으로 되돌리면 다음과 같다.
\[
\begin{pmatrix}1&2\\3&4\end{pmatrix}
\begin{pmatrix}2&1\\1&3\end{pmatrix}
=\begin{pmatrix}1&2\\3&4\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix}.
\]
왼쪽 첫째 행 \((1,2)\)는 오른쪽 행렬의 두 행을 1:2로, 둘째 행 \((3,4)\)는 3:4로 선형결합하라는 지시다.`,
    theory: String.raw`**Thm. (Row-wise view)** \(A=(a_{ik})\), \(B\)의 행벡터를 \(R_1,\ldots,R_n\)이라 하면
\[
\operatorname{Row}_i(AB)=\sum_{k=1}^n a_{ik}R_k.
\]
결과의 각 행은 오른쪽 행렬의 행벡터들의 선형결합이다.`,
    proof: String.raw`오른쪽 선형결합의 \(j\)번째 성분을 구하면
\[
\left(\sum_{k=1}^n a_{ik}R_k\right)_j
=\sum_{k=1}^n a_{ik}b_{kj}=(AB)_{ij}.
\]
모든 성분이 같으므로 두 행벡터가 같다.`,
    key: String.raw`오른쪽 행렬의 행 전체를 하나의 객체로 묶는다. 왼쪽 행렬은 그 객체들을 어떤 계수로 더할지 정한다. 벡터끼리의 내적이 아니라 스칼라 곱과 벡터 덧셈이다.`
  },
  {
    id: "column-compression", title: "왼쪽 행렬을 열벡터로 압축하기", english: "Column-wise multiplication", stage: "직관", goal: "스칼라 자리에 열벡터를 넣어 오른쪽 행렬이 열을 섞는 원리를 이해한다.",
    exercise: String.raw`이번에는 \(x,y\)를 열벡터로 바꾼다.
\[
x=\begin{pmatrix}2\\1\end{pmatrix},\qquad
y=\begin{pmatrix}1\\3\end{pmatrix}
\]
다음 식을 벡터의 선형결합으로 계산한 후, 하나의 행렬로 나타내시오.
\[
\begin{pmatrix}1x+3y&2x+4y\end{pmatrix}
\]`,
    solution: String.raw`첫째 열은 \(x+3y\), 둘째 열은 \(2x+4y\)이다.
\[
x+3y=\begin{pmatrix}5\\10\end{pmatrix},\qquad
2x+4y=\begin{pmatrix}8\\14\end{pmatrix}.
\]
두 결과를 가로로 이어 붙이면
\[
\begin{pmatrix}2&1\\1&3\end{pmatrix}
\begin{pmatrix}1&2\\3&4\end{pmatrix}
=\begin{pmatrix}5&8\\10&14\end{pmatrix}.
\]
오른쪽 첫째 열 \((1,3)^T\)는 왼쪽 열들을 1:3으로, 둘째 열 \((2,4)^T\)는 2:4로 결합하라는 지시다.`,
    theory: String.raw`**Thm. (Column-wise view)** \(A\)의 열벡터를 \(C_1,\ldots,C_n\), \(B=(b_{kj})\)라 하면
\[
\operatorname{Col}_j(AB)=\sum_{k=1}^n b_{kj}C_k.
\]
결과의 각 열은 왼쪽 행렬의 열벡터들의 선형결합이다.`,
    proof: String.raw`오른쪽 선형결합의 \(i\)번째 성분은
\[
\left(\sum_{k=1}^n b_{kj}C_k\right)_i
=\sum_{k=1}^n a_{ik}b_{kj}=(AB)_{ij}.
\]
모든 성분이 같으므로 두 열벡터가 같다.`,
    key: String.raw`왼쪽 행렬의 열 전체를 하나의 객체로 묶는다. 오른쪽 행렬은 그 객체들을 어떤 계수로 더할지 정한다. 특히 \(Ax\)는 \(A\)의 열벡터들을 \(x\)의 각 성분으로 선형결합한 것이다.`
  },
  {
    id: "three-views", title: "같은 곱셈을 세 가지 관점으로 보기", english: "Entry, row & column perspectives", stage: "통합", goal: "동일한 AB에서 세 가지 계산법이 같은 결과를 준다는 것을 확인한다.",
    exercise: String.raw`다음 곱 \(AB\)를 (1) 원소별 내적, (2) 오른쪽 행렬의 행 압축, (3) 왼쪽 행렬의 열 압축으로 각각 계산하시오.
\[
A=\begin{pmatrix}1&2\\3&4\end{pmatrix},\qquad
B=\begin{pmatrix}2&1\\1&3\end{pmatrix}.
\]`,
    solution: String.raw`**(1) Entry-wise.** 각 칸을 행과 열의 내적으로 채운다.
\[
AB=\begin{pmatrix}1\cdot2+2\cdot1&1\cdot1+2\cdot3\\3\cdot2+4\cdot1&3\cdot1+4\cdot3\end{pmatrix}
=\begin{pmatrix}4&7\\10&15\end{pmatrix}.
\]
**(2) Row-wise.** \(R_1=(2,1),\ R_2=(1,3)\)이면
\[
AB=\begin{pmatrix}R_1+2R_2\\3R_1+4R_2\end{pmatrix}
=\begin{pmatrix}4&7\\10&15\end{pmatrix}.
\]
**(3) Column-wise.** \(C_1=(1,3)^T,\ C_2=(2,4)^T\)이면
\[
AB=\begin{pmatrix}2C_1+C_2&C_1+3C_2\end{pmatrix}
=\begin{pmatrix}4&7\\10&15\end{pmatrix}.
\]`,
    theory: String.raw`**Thm. (Three equivalent views)**
\[
(AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}
\]
\[
\operatorname{Row}_i(AB)=\sum_{k=1}^n a_{ik}\operatorname{Row}_k(B)
\]
\[
\operatorname{Col}_j(AB)=\sum_{k=1}^n b_{kj}\operatorname{Col}_k(A).
\]
첫 번째는 한 원소, 두 번째는 한 행, 세 번째는 한 열을 한 번에 계산한다. 정사각행렬일 필요는 없다.`,
    proof: String.raw`2·3단원의 성분별 증명에서 두 벡터 선형결합 모두 \((AB)_{ij}\)를 준다는 것을 확인했다. 따라서 원소별 계산을 행 또는 열 단위로 묶어도 같은 행렬을 얻는다. 이것은 새로운 곱셈 정의가 아니라 기존 정의의 재구성이다.`,
    key: String.raw`같은 곱에서 무엇을 하나의 계산 단위로 보느냐만 달라진다. 행을 섞는 법을 볼 때는 오른쪽을, 열을 섞는 법을 볼 때는 왼쪽을 압축한다. 일종의 블록 행렬 곱셈 관점이다.`
  },
  {
    id: "elementary-operations", title: "Elementary row & column operation", english: "Left vs. right multiplication", stage: "적용", goal: "같은 elementary matrix를 왼쪽과 오른쪽에 곱했을 때 연산이 어떻게 달라지는지 예측한다.",
    exercise: String.raw`원소별 계산 없이 먼저 발생하는 행·열 연산을 예측하고, 각각의 결과를 구하시오.
\[
A=\begin{pmatrix}3&2\\4&1\end{pmatrix},\quad
E=\begin{pmatrix}1&2\\0&1\end{pmatrix}
\]
1. \(EA\)
2. \(AE\)
추가로 항등행렬을 양쪽에 곱하면 왜 \(IA=AI=A\)인지 설명하시오.`,
    solution: String.raw`**왼쪽 곱.** \(A\)의 행을 \(R_1,R_2\)라고 하면
\[
EA=\begin{pmatrix}R_1+2R_2\\R_2\end{pmatrix}
=\begin{pmatrix}11&4\\4&1\end{pmatrix}.
\]
따라서 첫째 행에 둘째 행의 두 배를 더한다.
\[
R_1\leftarrow R_1+2R_2.
\]
**오른쪽 곱.** \(A\)의 열을 \(C_1,C_2\)라고 하면
\[
AE=\begin{pmatrix}C_1&2C_1+C_2\end{pmatrix}
=\begin{pmatrix}3&8\\4&9\end{pmatrix}.
\]
따라서 둘째 열에 첫째 열의 두 배를 더한다.
\[
C_2\leftarrow C_2+2C_1.
\]
**항등행렬.** 왼쪽에서 곱하면 각 행을 자기 자신으로 선택하고, 오른쪽에서 곱하면 각 열을 자기 자신으로 선택한다. 그래서 \(IA=AI=A\)이다.`,
    theory: String.raw`**Def. (Elementary matrix)** 항등행렬에 한 번의 기본 행 연산을 적용하여 얻은 행렬이다.

**Thm.** \(i\ne j\)이고 \(e_i,e_j\)가 표준기저벡터일 때
\[
E=I+\lambda e_i e_j^T
\]
는 왼쪽 곱에서 \(R_i\leftarrow R_i+\lambda R_j\)를, 오른쪽 곱에서 \(C_j\leftarrow C_j+\lambda C_i\)를 수행한다. 행·열 교환과 0이 아닌 스칼라 배율 연산도 각각 해당 방향의 곱으로 표현할 수 있다.`,
    proof: String.raw`\(E\)의 \((i,j)\)번째 성분에 추가된 \(\lambda\)만 보자. 왼쪽 곱에서는 \(E\)의 \(i\)번째 행이 \(A\)의 \(i\)번째 행에 \(j\)번째 행의 \(\lambda\)배를 더하도록 지정한다. 오른쪽 곱에서는 \(E\)의 \(j\)번째 열이 \(A\)의 \(j\)번째 열에 \(i\)번째 열의 \(\lambda\)배를 더하도록 지정한다. 나머지 행 또는 열은 항등행렬과 같으므로 그대로 유지된다.`,
    key: String.raw`왼쪽에서 곱하면 행을 섞고 오른쪽에서 곱하면 열을 섞는다. 특히 같은 \(E\)라도 어떤 행 또는 열을 바꾸는지 반대 방향의 인덱스에 주의한다.`
  },
  {
    id: "row-space-bridge", title: "Row space 보존으로 연결하기", english: "From row operations to row space", stage: "확장", goal: "행의 선형결합 관점이 row space 보존의 증명으로 어떻게 이어지는지 이해한다.",
    exercise: String.raw`앞 단원의 \(A,E\)에 대해 \(EA\)의 두 행을 \(A\)의 행으로 표현하고, 반대로 \(A\)의 두 행을 \(EA\)의 행으로 표현하시오. 두 행렬의 row space는 같은가?`,
    solution: String.raw`원래 행을 \(R_1,R_2\), 새 행을 \(S_1,S_2\)라 하면
\[
S_1=R_1+2R_2,\qquad S_2=R_2.
\]
반대로
\[
R_1=S_1-2S_2,\qquad R_2=S_2.
\]
따라서 두 행렬의 모든 행은 상대 행렬의 행들의 선형결합이다.
\[
\operatorname{Row}(EA)=\operatorname{Row}(A).
\]`,
    theory: String.raw`**Def. (Row space)** 행렬의 모든 행벡터가 생성하는 부분공간이다.
\[
\operatorname{Row}(A)=\operatorname{span}\{R_1,\ldots,R_m\}.
\]
**Thm.** \(P\in\mathbb{R}^{m\times m}\)가 가역이고 \(A\in\mathbb{R}^{m\times n}\)이면
\[
\operatorname{Row}(PA)=\operatorname{Row}(A).
\]`,
    proof: String.raw`행 관점에서 \(PA\)의 모든 행은 \(A\)의 행들의 선형결합이므로
\[
\operatorname{Row}(PA)\subseteq\operatorname{Row}(A).
\]
\(P\)가 가역이므로 \(A=P^{-1}(PA)\)이다. 같은 논리를 적용하면
\[
\operatorname{Row}(A)\subseteq\operatorname{Row}(PA).
\]
두 포함관계를 합치면 두 공간은 같다. 모든 elementary row operation은 되돌릴 수 있으므로 이 정리를 적용할 수 있다.`,
    key: String.raw`단순히 행을 섞으면 새 row space가 원래 공간에 포함된다. 역연산으로 다시 돌아갈 수 있을 때 비로소 두 공간이 같아진다. 이 단원은 이번 채팅에서 언급한 다음 연결 개념을 보충한 것이다.`
  }
];
