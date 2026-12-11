// HW4 actual problems; keep stable IDs when adding selected background lessons.
window.STUDY_LAB = {
  "id": "analysis2-hw4-problems",
  "pageTitle": "HW4 Problem Study Lab",
  "subjectLabel": "MAS242 · HW4",
  "sidebarTitle": "HW4 문제 풀이",
  "sidebarDescription": "실제 과제 5문제 · 문제 중심 학습",
  "heroTitle": "HW4 Study Lab",
  "heroSubtitle": "Problem 1–5 · Linear Transformations",
  "description": "MAS242 Analysis II의 HW4 실제 과제 원문과 풀이를 한 문제씩 공부합니다. 필요한 배경지식만 학습 후 추가하는 문제 중심 학습 노트입니다.",
  "roadmap": [
    "Problem 1",
    "Problem 2",
    "Problem 3",
    "Problem 4",
    "Problem 5"
  ],
  "insight": "먼저 문제를 읽고 직접 풀이를 시도하세요. 막히는 부분은 채팅에서 질문하고, 필요하다고 판단한 배경지식은 나중에 이 사이트의 해당 문제 주변에 추가합니다. 출처: MAS242 HW4, Lecture 8 pp. 1–6, Rudin §9.1 및 Ch. 9 Exercises 1, 2, 3, 5.",
  "lessons": [
    {
      "id": "hw4-problem-1",
      "title": "Problem 1 · Span은 벡터공간",
      "stage": "HW4 Problem 1 · Rudin Exercise 9.1",
      "goal": "Span의 정의에서 벡터공간의 닫힘을 직접 증명한다.",
      "exercise": "Let \\(S\\) be a nonempty subset of a vector space \\(X\\). Prove that the span of \\(S\\) is a vector space.\n\n벡터공간 \\(X\\)의 공집합이 아닌 부분집합 \\(S\\)에 대해 \\(\\operatorname{span}(S)\\)가 벡터공간임을 증명하라.",
      "solution": "**목표**\n\\(W=\\operatorname{span}(S)\\)라 두자. \\(W\\)는 \\(X\\)의 부분집합이므로, 부분공간 판정법에 따라 영벡터를 포함하고 덧셈과 스칼라곱에 대해 닫혀 있음을 보이면 충분하다.\n\n**1. 영벡터**\n\\(S\\ne\\varnothing\\)이므로 \\(s\\in S\\)를 하나 택한다. \\(0s=0\\in W\\).\n\n**2. 덧셈에 대한 닫힘**\n임의의 \\(u,v\\in W\\)를 택하면 정의에 의해 적당한 유한 선형결합으로\n\n\\[u=\\sum_{i=1}^m a_i s_i,\\qquad v=\\sum_{j=1}^k b_j t_j\\]\n라 쓸 수 있다. 여기서 \\(s_i,t_j\\in S\\)이다. 그러므로\n\n\\[u+v=\\sum_{i=1}^m a_i s_i+\\sum_{j=1}^k b_j t_j\\in W.\\]\n우변도 \\(S\\)의 원소들의 유한 선형결합이다.\n\n**3. 스칼라곱에 대한 닫힘**\n임의의 \\(c\\in\\mathbb R\\)에 대해\n\n\\[cu=\\sum_{i=1}^m (ca_i)s_i\\in W.\\]\n따라서 \\(W\\)는 \\(X\\)의 부분공간이므로 벡터공간이다. \\(\\square\\)",
      "theory": "Rudin Def. 9.1 (a), (b) 및 Lecture 8, p. 1.\nSpan은 \\(S\\)의 원소들의 모든 **유한** 선형결합으로 이루어진 집합이다.\n\n\\[W=\\left\\{\\sum_{i=1}^k c_i s_i:k\\ge 1,\\ s_i\\in S,\\ c_i\\in\\mathbb R\\right\\}.\\]\n벡터공간의 부분집합 \\(W\\)가 영벡터를 포함하고 덧셈·스칼라곱에 대해 닫혀 있으면, 나머지 벡터공간 공리는 \\(X\\)로부터 상속된다.",
      "proof": "\\(0\\in W\\), \\(u+v\\in W\\), \\(cu\\in W\\)를 모두 보였는지 확인한다. 연산은 이미 벡터공간 \\(X\\)의 연산이므로 다른 공리를 다시 증명할 필요가 없다.",
      "key": "**Span 원소를 유한 선형결합으로 펼치면** 닫힘을 직접 확인할 수 있다. \\(S\\) 자체가 덧셈이나 스칼라곱에 대해 닫혀 있다는 가정은 필요 없다."
    },
    {
      "id": "hw4-problem-2",
      "title": "Problem 2 · 합성과 역변환의 선형성",
      "stage": "HW4 Problem 2 · Rudin Exercise 9.2",
      "goal": "가역 선형변환의 역변환과 선형변환의 합성이 선형임을 보인다.",
      "exercise": "선형변환 \\(A:X\\to Y\\), \\(B:Y\\to Z\\)에 대하여 \\(BA=B\\circ A\\)가 선형임을 증명하라. 또한 \\(A:X\\to X\\)가 가역 선형변환이면 \\(A^{-1}\\)도 선형이며 가역임을 증명하라.\n원문 HW의 “linear an invertible”은 Rudin의 Exercise 9.2에 따라 “linear and invertible”로 읽고, 역변환의 존재를 위해 A가 가역이라는 전제를 명시했다.",
      "solution": "**목표**\n(a) \\(BA(\\alpha x+\\beta y)=\\alpha BAx+\\beta BAy\\).\n(b) \\(A^{-1}(\\alpha u+\\beta v)=\\alpha A^{-1}u+\\beta A^{-1}v\\). 또한 \\(A^{-1}\\)의 역변환은 \\(A\\)이다.\n\n**(a) 합성의 선형성**\n임의의 \\(x,y\\in X\\), \\(\\alpha,\\beta\\in\\mathbb R\\)에 대하여\n\n\\[\\begin{aligned}(BA)(\\alpha x+\\beta y)&=B(A(\\alpha x+\\beta y))\\\\&=B(\\alpha Ax+\\beta Ay)\\\\&=\\alpha B(Ax)+\\beta B(Ay)\\\\&=\\alpha(BA)x+\\beta(BA)y.\\end{aligned}\\]\n두 번째 등호는 \\(A\\)의 선형성, 세 번째는 \\(B\\)의 선형성이다. 따라서 \\(BA\\)는 선형이다.\n\n**(b) 역변환의 선형성**\n임의의 \\(u,v\\in X\\)와 스칼라 \\(\\alpha,\\beta\\)에 대해 \\(x=A^{-1}u,\\ y=A^{-1}v\\)라 두면 \\(Ax=u,\\ Ay=v\\).\n\n\\[A(\\alpha x+\\beta y)=\\alpha u+\\beta v.\\]\n양변에 \\(A^{-1}\\)을 적용하면\n\n\\[\\begin{aligned}A^{-1}(\\alpha u+\\beta v)&=\\alpha x+\\beta y\\\\&=\\alpha A^{-1}u+\\beta A^{-1}v.\\end{aligned}\\]\n따라서 \\(A^{-1}\\)은 선형이다. 또한 \\(A^{-1}A=AA^{-1}=I_X\\)이므로 \\(A\\)가 \\(A^{-1}\\)의 양쪽 역변환이다. 따라서 \\(A^{-1}\\)은 가역이다. \\(\\square\\)",
      "theory": "Rudin Def. 9.4, 9.6(b) 및 Lecture 8, pp. 4, 6.\n선형변환 \\(T\\)는 임의의 벡터와 스칼라에 대해 다음을 만족한다.\n\n\\[T(\\alpha x+\\beta y)=\\alpha Tx+\\beta Ty.\\]\n가역인 \\(A\\)는 \\(A^{-1}A=AA^{-1}=I_X\\)를 만족한다.",
      "proof": "합성에서는 안쪽의 \\(A\\), 바깥쪽의 \\(B\\) 순서로 선형성을 사용한다. 역변환에서는 \\(A\\)가 보낸 결과에 \\(A^{-1}\\)을 적용한다. 역변환 자체의 선형성을 증명 전에 가정하지 않는다.",
      "key": "역변환의 선형성을 아직 모르므로 처음부터 선형결합을 분배하면 안 된다. **먼저 A의 선형성을 사용한 뒤 역변환을 적용**한다."
    },
    {
      "id": "hw4-problem-3",
      "title": "Problem 3 · Trivial kernel이면 단사",
      "stage": "HW4 Problem 3 · Rudin Exercise 9.3",
      "goal": "영벡터의 원상에 관한 가정으로 모든 입력의 단사성을 증명한다.",
      "exercise": "Assume \\(A\\in L(X,Y)\\) and \\(Ax=0\\) only when \\(x=0\\). Prove that \\(A\\) is one-to-one.\n선형변환 \\(A:X\\to Y\\)에 대해 \\(Ax=0\\Rightarrow x=0\\)이라고 가정하자. \\(A\\)가 단사임을 증명하라.",
      "solution": "**목표**\n\\[\\forall x,y\\in X,\\quad Ax=Ay\\Rightarrow x=y.\\]가정은 영벡터의 preimage에 관한 것이다. 그러므로 두 입력의 차이를 이용해 출력을 0으로 바꾼다.\n\n임의의 \\(x,y\\in X\\)에 대해 \\(Ax=Ay\\)라 가정한다. 선형성에 의해\n\n\\[A(x-y)=Ax-Ay=0.\\]\n가정 \\(Az=0\\Rightarrow z=0\\)을 \\(z=x-y\\)에 적용하면\n\n\\[x-y=0\\quad\\Rightarrow\\quad x=y.\\]\n단사의 정의에 의해 \\(A\\)는 단사이다. \\(\\square\\)",
      "theory": "Rudin Def. 9.4, Thm. 9.5의 증명 및 Lecture 8, pp. 4–5.\n\\(\\ker A=\\{x\\in X:Ax=0\\}\\). 선형변환은 \\(A0=0\\)을 만족하므로 주어진 가정은 \\(\\ker A=\\{0\\}\\)와 같다.",
      "proof": "증명의 핵심 체인: \\[Ax=Ay\\Rightarrow A(x-y)=0\\Rightarrow x-y=0\\Rightarrow x=y.\\]",
      "key": "선형변환에서 **두 입력의 충돌** \\(Ax=Ay\\)는 차이 \\(x-y\\)가 kernel에 속한다는 조건과 같다. 따라서 영벡터만 0으로 가면 충돌이 없다. 유한차원이나 \\(\\dim X=\\dim Y\\)는 필요하지 않다."
    },
    {
      "id": "hw4-problem-4",
      "title": "Problem 4 · 선형범함수와 Operator Norm",
      "stage": "HW4 Problem 4 · Rudin Exercise 9.5",
      "goal": "표준기저로 계수벡터를 구하고 노름 등식을 증명한다.",
      "exercise": "\\(A\\in L(\\mathbb R^n,\\mathbb R)\\)에 대해 모든 \\(x\\in\\mathbb R^n\\)에서 \\(Ax=x\\cdot y\\)를 만족하는 유일한 \\(y\\in\\mathbb R^n\\)가 존재함을 증명하라. 또한 \\(\\|A\\|=|y|\\)임을 증명하라.\nHint: Cauchy–Schwarz 부등식의 등호 조건.",
      "solution": "**세 가지 목표**\n\n• 존재성: 표준기저에 대한 \\(A\\)의 값으로 \\(y\\)를 구성한다.\n\n• 유일성: 다른 벡터가 같은 내적을 만들면 표준기저를 대입한다.\n\n• 노름: Cauchy–Schwarz로 상계를 잡고 그 상계를 달성하는 단위벡터를 찾는다.\n\n**1. 존재성**\n표준기저를 \\(e_1,\\ldots,e_n\\)이라 하고\n\n\\[y=(Ae_1,\\ldots,Ae_n)\\in\\mathbb R^n\\]\n으로 정의한다. \\(x=\\sum_{i=1}^n x_i e_i\\)에 선형성을 적용하면\n\n\\[Ax=\\sum_{i=1}^n x_i Ae_i=\\sum_{i=1}^n x_i y_i=x\\cdot y.\\]\n\n**2. 유일성**\n\\(Ax=x\\cdot z\\)도 모든 \\(x\\)에서 성립한다고 하자. 각 표준기저 \\(e_i\\)를 대입하면\n\n\\[y_i=Ae_i=e_i\\cdot z=z_i.\\]\n모든 성분이 같으므로 \\(y=z\\).\n\n**3. Operator norm**\n\\(|x|\\le 1\\)에 대해 Cauchy–Schwarz에 의해\n\n\\[|Ax|=|x\\cdot y|\\le |x|\\,|y|\\le |y|.\\]\n상한을 취하면 \\(\\|A\\|\\le |y|\\). 반대로 \\(y\\ne0\\)일 때 \\(x_0=y/|y|\\)를 택하면 \\(|x_0|=1\\)이고\n\n\\[|Ax_0|=\\left|\\frac{y\\cdot y}{|y|}\\right|=|y|.\\]\n정의에 의해 \\(\\|A\\|\\ge |Ax_0|=|y|\\). 따라서 \\(\\|A\\|=|y|\\).\n\n\\(y=0\\)이면 \\(Ax=0\\)이므로 \\(\\|A\\|=0=|y|\\). 따라서 모든 경우에 성립한다. \\(\\square\\)",
      "theory": "Rudin Def. 9.4, 9.6(c) 및 Lecture 8, pp. 4, 6.\n\n\\[x=\\sum_{i=1}^n x_i e_i,\\qquad x\\cdot y=\\sum_{i=1}^n x_i y_i.\\]\n\\[\\|A\\|=\\sup_{|x|\\le1}|Ax|,\\qquad |x\\cdot y|\\le |x|\\,|y|.\\]\n여기서 \\(|x|\\)는 유클리드 노름이며, \\(|Ax|\\)는 실수의 절댓값이다.",
      "proof": "존재성은 \\(y_i=Ae_i\\)로 구성하며 유일성은 각 좌표를 비교한다. 노름 등식은 \\(\\|A\\|\\le |y|\\)와 \\(\\|A\\|\\ge |y|\\)를 별도로 증명해야 한다. \\(y=0\\)일 때 분모가 0이 되지 않도록 따로 처리한다.",
      "key": "선형범함수는 한 벡터와의 내적이다. 계수벡터는 각 표준기저의 출력이고, 단위공 안에서 가장 큰 출력의 절댓값은 그 벡터의 길이이며, 그 방향에서 달성된다."
    },
    {
      "id": "hw4-problem-5",
      "title": "Problem 5 · 역함수도 선형 전단사",
      "stage": "HW4 Problem 5",
      "goal": "역함수의 선형성, 단사성, 전사성을 각각 증명한다.",
      "exercise": "Let \\(f=(f_1,\\ldots,f_n)\\) be a linear function mapping \\(\\mathbb R^n\\) one-to-one onto \\(\\mathbb R^n\\). Prove that \\(g=f^{-1}\\) is also a linear function mapping \\(\\mathbb R^n\\) one-to-one onto \\(\\mathbb R^n\\).\n선형 전단사 함수 \\(f:\\mathbb R^n\\to\\mathbb R^n\\)의 역함수 \\(g\\) 역시 선형 전단사임을 증명하라.",
      "solution": "**세 가지 목표**\n\n• \\(g\\)의 선형성\n\n• \\(g\\)의 단사성\n\n• \\(g\\)의 전사성\n\nProblem 2의 역변환 논증과 동일한 아이디어를 사용하되, 단사와 전사도 명시적으로 보인다.\n\n**1. 선형성**\n임의의 \\(u,v\\in\\mathbb R^n\\), \\(a,b\\in\\mathbb R\\)를 택한다. \\(f\\)의 선형성으로\n\n\\[f(ag(u)+bg(v))=au+bv.\\]\n양변에 \\(g\\)를 적용하면\n\n\\[ag(u)+bg(v)=g(au+bv).\\]\n따라서 \\(g\\)는 선형이다.\n\n**2. 단사성**\n\\(g(u)=g(v)\\)라 하면 양변에 \\(f\\)를 적용하여\n\n\\[u=f(g(u))=f(g(v))=v.\\]\n따라서 \\(g\\)는 단사이다.\n\n**3. 전사성**\n임의의 \\(x\\in\\mathbb R^n\\)에 대해 \\(u=f(x)\\)로 놓으면\n\n\\[g(u)=g(f(x))=x.\\]\n따라서 모든 \\(x\\)는 \\(g\\)의 상으로 표현되므로 \\(g\\)는 전사이다. 결론적으로 \\(g\\)는 선형 전단사이다. \\(\\square\\)",
      "theory": "Rudin Def. 9.4 및 Lecture 8, p. 4.\n\\(f\\)가 전단사이므로 모든 \\(x,u\\in\\mathbb R^n\\)에 대해\n\n\\[g(f(x))=x,\\qquad f(g(u))=u.\\]",
      "proof": "Problem 2의 (b)를 적용하면 선형성과 가역성이 바로 나온다. 여기서는 \\(f\\circ g=I\\)로 단사를, \\(g\\circ f=I\\)로 전사를 직접 확인한 것이 추가 포인트이다.",
      "key": "역함수의 두 항등식이 핵심이다. \\(f\\circ g=I\\)는 \\(g\\)의 단사성을, \\(g\\circ f=I\\)는 \\(g\\)의 전사성을 증명할 때 사용한다."
    }
  ]
};
