window.STUDY_LAB = {
  "id": "analysis2-hw5-2-1-differentiability-practice",
  "pageTitle": "Differentiability Study Lab",
  "subjectLabel": "ANALYSIS II · HW5",
  "sidebarTitle": "미분과 선형근사",
  "sidebarDescription": "8개 연습문제 · 미적분학에서 해석학으로",
  "heroTitle": "Differentiability Study Lab",
  "heroSubtitle": "미분 가능성 · 선형근사 · 보정 행렬",
  "description": "채팅에서 학습한 미적분학 I/II와 해석학의 미분 정의, 보정 행렬의 존재성, 다양한 차원의 미분 계산을 원래 8개 연습문제 순서대로 복습한다.",
  "roadmap": [
    "Level 1 · 미분과 선형변환",
    "Level 2 · 선형근사와 오차항",
    "Level 3 · 다양한 차원",
    "Level 4 · 미분 가능성 판정"
  ],
  "insight": "편미분 공식을 먼저 쓰기보다 실제 변화량을 전개하여 1차항 Ah와 오차 E(h)를 분리하자. 특히 3, 4, 6번이 핵심이다.",
  "lessons": [
    {
      "id": "single-variable",
      "title": "일변수 함수",
      "stage": "Level 1 · 미분을 선형변환으로",
      "goal": "일변수 미분과 선형근사의 동치를 확인한다.",
      "exercise": "\\[\nf:\\mathbb R\\to\\mathbb R,\\quad f(x)=x^2,\\quad a=3.\n\\]\n\\(A=Df(a)\\), \\(Ah\\), \\(E(h)=f(a+h)-f(a)-Ah\\)를 구하여라.",
      "solution": "\\[\nf(3+h)-f(3)=6h+h^2.\n\\]\n\\[\nA=(6),\\quad Ah=6h,\\quad E(h)=h^2.\n\\]\n\\[\n\\frac{|E(h)|}{|h|}=|h|\\to0.\n\\]\n따라서 미분 가능하다.",
      "theory": "**Def. (Calculus I)**\n\\[\nf'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}h.\n\\]\n**Def. (Analysis)**\n\\(f:\\mathbb R^n\\to\\mathbb R^m\\)이 열린 정의역에서 \\(a\\)를 포함한다고 하자. 다음을 만족하는 선형변환 \\(A:\\mathbb R^n\\to\\mathbb R^m\\)가 존재하면 \\(f\\)는 \\(a\\)에서 미분 가능하다.\n\\[\n\\lim_{h\\to0}\\frac{\\|f(a+h)-f(a)-Ah\\|}{\\|h\\|}=0.\n\\]\n이때 \\(A=Df(a)\\)이다.",
      "proof": "일변수에서 \\(A=(c)\\)라 놓으면\n\\[\n\\frac{|f(a+h)-f(a)-ch|}{|h|}\n=\\left|\\frac{f(a+h)-f(a)}h-c\\right|.\n\\]\n따라서 양변이 0으로 수렴하는 조건은 동일하다. 즉 \\(c=f'(a)\\).",
      "key": "일변수 미분값은 1×1 선형변환이다."
    },
    {
      "id": "linear-function",
      "title": "선형함수",
      "stage": "Level 1 · 미분을 선형변환으로",
      "goal": "선형함수는 근사 없이 변화량을 정확히 계산한다.",
      "exercise": "\\[\nf:\\mathbb R^2\\to\\mathbb R,\\quad f(x,y)=3x+2y.\n\\]\n임의의 점 \\(a=(a_1,a_2)\\)에서 \\(A,Ah,E(h)\\)를 구하여라. 단, \\(h=(h_1,h_2)^T\\)이다.",
      "solution": "\\[\nf(a+h)-f(a)=3h_1+2h_2.\n\\]\n\\[\nA=\\begin{pmatrix}3&2\\end{pmatrix},\\quad\nAh=3h_1+2h_2,\\quad E(h)=0.\n\\]\n원래 함수가 선형변환이므로 근사 오차 자체가 없다.",
      "key": "선형함수의 미분은 모든 점에서 자기 자신이다."
    },
    {
      "id": "quadratic",
      "title": "이차함수",
      "stage": "Level 2 · 선형근사와 오차항",
      "goal": "미적분학 II의 접평면 근사와 해석학의 Ah를 연결한다.",
      "exercise": "\\[\nf(x,y)=x^2+y^2,\\quad a=(1,2).\n\\]\n\\(A,Ah,E(h)\\) 및 \\(E(h)=B(h)h\\), \\(B(h)\\to0\\)을 만족하는 보정 행렬 \\(B(h)\\)를 구하여라.",
      "solution": "\\[\n\\begin{aligned}\nf(a+h)-f(a)&=(1+h_1)^2+(2+h_2)^2-5\\\\\n&=2h_1+4h_2+h_1^2+h_2^2.\n\\end{aligned}\n\\]\n\\[\nA=\\begin{pmatrix}2&4\\end{pmatrix},\\quad Ah=2h_1+4h_2,\n\\quad E(h)=h_1^2+h_2^2.\n\\]\n\\[\nB(h)=\\begin{pmatrix}h_1&h_2\\end{pmatrix}\\to0.\n\\]\n따라서 \\(f(a+h)-f(a)=(A+B(h))h\\)이고 미분 가능하다.",
      "theory": "**Def. (Calculus II)** \\(h=(\\Delta x,\\Delta y)^T\\)라 하자.\n\\[\n\\begin{aligned}\n\\Delta z={}&f_x(a)\\Delta x+f_y(a)\\Delta y\\\\\n&+\\varepsilon_1(h)\\Delta x+\\varepsilon_2(h)\\Delta y.\n\\end{aligned}\n\\]\n\\(\\varepsilon_1(h),\\varepsilon_2(h)\\to0\\)인 표현이 존재하면 미분 가능하다.\n\\[\nA=\\begin{pmatrix}f_x(a)&f_y(a)\\end{pmatrix},\\quad\nB(h)=\\begin{pmatrix}\\varepsilon_1(h)&\\varepsilon_2(h)\\end{pmatrix}.\n\\]\n\\[\n\\Delta z=Ah+B(h)h=(A+B(h))h.\n\\]\n접평면은 \\(z=f(a)+Ah\\)로 주어지는 아핀 근사이며, 변화량 근사 \\(Ah\\) 자체는 선형이다. 이차 근사에서는 이차항까지 포함한다.",
      "key": "A는 고정된 선형변환, B(h)는 입력에 따라 달라지는 보정량이다. 실제 변화량을 작은 보정량으로 정확하게 표현할 수 있는지가 핵심이다."
    },
    {
      "id": "cross-term",
      "title": "교차항과 보정 행렬의 비유일성",
      "stage": "Level 2 · 선형근사와 오차항",
      "goal": "보정 계수의 존재성만 요구하는 이유와 두 정의의 동치를 이해한다.",
      "exercise": "\\[\nf(x,y)=xy,\\quad a=(2,3).\n\\]\n\\(A,Ah,E(h),B(h)\\)를 구하여라. 추가로 서로 다른 두 가지 \\(B(h)\\)를 구성하여라.",
      "solution": "\\[\nf(a+h)-f(a)=(2+h_1)(3+h_2)-6\n=3h_1+2h_2+h_1h_2.\n\\]\n\\[\nA=\\begin{pmatrix}3&2\\end{pmatrix},\\quad Ah=3h_1+2h_2,\\quad E(h)=h_1h_2.\n\\]\n\\[\nB_1(h)=\\begin{pmatrix}h_2&0\\end{pmatrix},\\quad B_2(h)=\\begin{pmatrix}0&h_1\\end{pmatrix}.\n\\]\n둘 다 \\(B_i(h)h=h_1h_2\\)이며 0으로 수렴한다.",
      "theory": "**존재성:** \\(E(h)=B(h)h\\)이고 \\(B(h)\\to0\\)인 함수 \\(B\\)가 하나 이상 존재하면 된다. 모든 표현에서 \\(B(h)\\to0\\)일 필요는 없다.\n\n예를 들어 \\(h=(1,1)^T\\), \\(E=0.02\\)일 때 \\((0.01,0.01)\\), \\((0.02,0)\\), \\((100,-99.98)\\) 모두 같은 오차를 만든다. 마지막처럼 큰 계수를 상쇄시키는 표현까지 작을 필요는 없다.\n\n**Thm. (동치)**\n\\[\nE(h)=B(h)h,\\quad B(h)\\to0\n\\quad\\Leftrightarrow\\quad\n\\frac{|E(h)|}{\\|h\\|}\\to0.\n\\]\n스칼라값 함수의 경우이며, 벡터값 함수에서도 행렬 노름으로 일반화된다.",
      "proof": "**Part 1. 보정 계수에서 상대적 오차로**\nCauchy–Schwarz 부등식에 의해\n\\[\n0\\le\\frac{|B(h)h|}{\\|h\\|}\n\\le\\|B(h)\\|\\to0.\n\\]\n**Part 2. 상대적 오차에서 보정 계수로**\n\\(h\\ne0\\)에서\n\\[\nB(h)=\\frac{E(h)h^T}{\\|h\\|^2}.\n\\]\n그러면 \\(B(h)h=E(h)\\)이고\n\\[\n\\|B(h)\\|=\\frac{|E(h)|}{\\|h\\|}\\to0.\n\\]\n성분별로는\n\\[\n\\varepsilon_i(h)=\\frac{E(h)h_i}{h_1^2+h_2^2},\\quad i=1,2.\n\\]\n\\(B(0)=0\\)으로 둘 수 있다. 따라서 두 조건은 동치이다.",
      "key": "작은 보정 행렬의 존재가 중요하다. B는 유일하지 않지만 미분 A는 유일하다."
    },
    {
      "id": "curve",
      "title": "곡선의 미분",
      "stage": "Level 3 · 다양한 차원의 미분",
      "goal": "입력이 스칼라이고 출력이 벡터인 미분을 계산한다.",
      "exercise": "\\[\nf:\\mathbb R\\to\\mathbb R^2,\\quad\nf(t)=\\begin{pmatrix}t^2\\\\t^3\\end{pmatrix}.\n\\]\n\\(a=2\\)에서 \\(A,Ah,E(h)\\)를 구하여라.",
      "solution": "\\[\nf(2+h)-f(2)=\n\\begin{pmatrix}4h+h^2\\\\12h+6h^2+h^3\\end{pmatrix}.\n\\]\n\\[\nA=\\begin{pmatrix}4\\\\12\\end{pmatrix},\\quad\nAh=\\begin{pmatrix}4h\\\\12h\\end{pmatrix}.\n\\]\n\\[\nE(h)=\\begin{pmatrix}h^2\\\\6h^2+h^3\\end{pmatrix},\\quad\nB(h)=\\begin{pmatrix}h\\\\6h+h^2\\end{pmatrix}\\to0.\n\\]",
      "key": "미분은 2×1 행렬로 표현된다."
    },
    {
      "id": "vector-function",
      "title": "벡터함수와 Jacobian",
      "stage": "Level 3 · 다양한 차원의 미분",
      "goal": "출력 성분별로 1차항을 분리하여 미분 행렬을 구성한다.",
      "exercise": "\\[\nf:\\mathbb R^2\\to\\mathbb R^2,\\quad\nf(x,y)=\\begin{pmatrix}x^2+y\\\\xy\\end{pmatrix}.\n\\]\n\\(a=(2,3)\\)에서 \\(A,Ah,E(h),B(h)\\)를 구하여라.",
      "solution": "\\[\nf(a+h)-f(a)=\n\\begin{pmatrix}4h_1+h_2+h_1^2\\\\3h_1+2h_2+h_1h_2\\end{pmatrix}.\n\\]\n\\[\nA=\\begin{pmatrix}4&1\\\\3&2\\end{pmatrix},\\quad\nAh=\\begin{pmatrix}4h_1+h_2\\\\3h_1+2h_2\\end{pmatrix}.\n\\]\n\\[\nE(h)=\\begin{pmatrix}h_1^2\\\\h_1h_2\\end{pmatrix},\\quad\nB(h)=\\begin{pmatrix}h_1&0\\\\h_2&0\\end{pmatrix}\\to0.\n\\]",
      "theory": "**Jacobian matrix.** 미분 가능한 \\(f:\\mathbb R^n\\to\\mathbb R^m\\)의 미분은 \\(m\\times n\\) 행렬로 나타난다.\n\\[\nDf(a)=\\begin{pmatrix}\n\\frac{\\partial f_1}{\\partial x_1}(a)&\\cdots&\\frac{\\partial f_1}{\\partial x_n}(a)\\\\\n\\vdots&\\ddots&\\vdots\\\\\n\\frac{\\partial f_m}{\\partial x_1}(a)&\\cdots&\\frac{\\partial f_m}{\\partial x_n}(a)\n\\end{pmatrix}.\n\\]\n차원별 정리: \\(\\mathbb R\\to\\mathbb R\\): \\(1\\times1\\), \\(\\mathbb R^2\\to\\mathbb R\\): \\(1\\times2\\), \\(\\mathbb R\\to\\mathbb R^2\\): \\(2\\times1\\), \\(\\mathbb R^2\\to\\mathbb R^2\\): \\(2\\times2\\). 편미분의 존재만으로 미분 가능성이 보장되지는 않는다.",
      "key": "행은 출력 성분, 열은 입력 좌표에 대응한다."
    },
    {
      "id": "zero-derivative",
      "title": "미분이 0인 함수",
      "stage": "Level 4 · 미분 가능성 판정",
      "goal": "1차 변화가 0이어도 함수값은 변할 수 있음을 이해한다.",
      "exercise": "\\[\nf(x,y)=x^2+y^2.\n\\]\n원점에서 \\(A,E(h)\\), 상대적 오차의 극한을 구하여라.",
      "solution": "\\[\nf(h)-f(0)=h_1^2+h_2^2.\n\\]\n\\[\nA=\\begin{pmatrix}0&0\\end{pmatrix},\\quad\nE(h)=h_1^2+h_2^2.\n\\]\n\\[\n\\frac{|E(h)|}{\\|h\\|}=\\sqrt{h_1^2+h_2^2}\\to0.\n\\]\n따라서 원점에서 미분 가능하다.",
      "key": "미분이 0이라는 것은 함수가 상수라는 뜻이 아니라, 해당 점에서 1차 변화가 없다는 뜻이다."
    },
    {
      "id": "not-differentiable",
      "title": "미분 불가능한 함수",
      "stage": "Level 4 · 미분 가능성 판정",
      "goal": "하나의 선형변환으로 모든 접근 경로를 근사할 수 없는 예를 확인한다.",
      "exercise": "\\[\nf(x,y)=\\sqrt{x^2+y^2}.\n\\]\n원점에서 미분 가능한지 판정하여라.",
      "solution": "미분 가능하다고 가정하고 \\(A=\\begin{pmatrix}a&b\\end{pmatrix}\\)라 하자.\n\\[\n\\lim_{h\\to0}\\frac{|\\|h\\|-Ah|}{\\|h\\|}=0.\n\\]\n\\(h=(t,0)^T,\\ t\\to0^+\\)이면\n\\[\n|1-a|=0\\Rightarrow a=1.\n\\]\n반면 \\(t\\to0^-\\)이면\n\\[\n|1+a|=0\\Rightarrow a=-1.\n\\]\n모순이다. 따라서 그러한 선형변환 \\(A\\)는 존재하지 않으며 미분 불가능하다.",
      "theory": "**Directional derivative.**\n\\[\nD_vf(a)=\\lim_{t\\to0}\\frac{f(a+tv)-f(a)}t.\n\\]\n미분 가능하면 \\(D_vf(a)=Df(a)v\\)이다. 스칼라값 함수에서는 \\(\\nabla f(a)\\cdot v\\)와 같다.\n역은 일반적으로 성립하지 않는다. 모든 고정된 직선 방향에서 방향미분이 존재해도, 모든 접근 경로에서 하나의 선형변환으로 근사할 수 있다는 뜻은 아니다.\n\n**핵심 정의 요약**\n\\[\nf(a+h)-f(a)=Ah+B(h)h,\\quad B(h)\\to0\n\\]\n\\[\n\\Leftrightarrow\\quad\n\\frac{\\|f(a+h)-f(a)-Ah\\|}{\\|h\\|}\\to0\n\\]\n\\[\n\\Leftrightarrow\\quad f(a+h)=f(a)+Ah+o(\\|h\\|).\n\\]",
      "key": "모든 방향뿐 아니라 곡선 경로를 포함한 모든 접근에서 상대적 오차가 0으로 가야 한다."
    }
  ],
  "relatedSite": {
    "label": "상위 Lab · 미분과 직선 제한",
    "url": "../"
  }
};
