(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
EM.chapter(12,{
intro:String.raw`<p>Calc 3 starts at Chapter 14, but it leans on a few earlier topics. Section 12.6 (quadric surfaces) is on the official Calc 3 list and on Quiz 1. Space curves (13.1) are Worksheet 1 and polar curves (10.3) are Worksheet 2, both tested on the quizzes. Dot and cross products and planes (12.3, 12.5) are background used everywhere.</p>`,
sections:{
"12.3":{
idea:String.raw`<p>A vector is an arrow: a length and a direction. The <b>dot product</b> tells you how much two arrows point the same way (it gives a number). The <b>cross product</b> builds a new arrow perpendicular to both (it gives a vector). Those two facts are what Calc 3 uses them for.</p>`,
body:String.raw`
<p>Write vectors as \(\mathbf a=\langle a_1,a_2,a_3\rangle=a_1\mathbf i+a_2\mathbf j+a_3\mathbf k\). Their length is \(|\mathbf a|=\sqrt{a_1^2+a_2^2+a_3^2}\), and the <b>unit vector</b> in the same direction is \(\mathbf a/|\mathbf a|\). You will divide by the length constantly: a directional derivative needs a unit direction.</p>
<h3>The dot product</h3>
<p>Multiply matching components and add. The result is a number that is large when the arrows line up, zero when they are at right angles, and negative when they point apart.</p>
<div class="def"><span class="lab">Dot product</span>
<p>\[\mathbf a\cdot\mathbf b=a_1b_1+a_2b_2+a_3b_3=|\mathbf a||\mathbf b|\cos\theta.\]</p></div>
<p>So \(\mathbf a\perp\mathbf b\) exactly when \(\mathbf a\cdot\mathbf b=0\). The part of \(\mathbf b\) along \(\mathbf a\) (the scalar projection) is \(\mathbf a\cdot\mathbf b/|\mathbf a|\). In 14.6 the directional derivative is literally a dot product, \(D_{\mathbf u}f=\nabla f\cdot\mathbf u\).</p>
<h3>The cross product</h3>
<p>The cross product only exists in 3D. It gives a vector perpendicular to both inputs, which is exactly what you need for the normal of a plane or a surface.</p>
<div class="def"><span class="lab">Cross product</span>
<p>\[\begin{aligned}\mathbf a\times\mathbf b&=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}\\&=\langle a_2b_3-a_3b_2,\\&\qquad a_3b_1-a_1b_3,\ a_1b_2-a_2b_1\rangle.\end{aligned}\]</p>
<p>Its length is \(|\mathbf a||\mathbf b|\sin\theta\), the area of the parallelogram the two vectors span. Order matters: \(\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b\), and the direction follows the right-hand rule.</p></div>
<p>Where this returns: in 16.6 and 16.7 the normal to a surface \(\mathbf r(u,v)\) is \(\mathbf r_u\times\mathbf r_v\), and its length is the area stretching factor \(dS=|\mathbf r_u\times\mathbf r_v|\,du\,dv\).</p>`,
formulas:[["Length and unit vector","\\(|\\mathbf a|=\\sqrt{a_1^2+a_2^2+a_3^2},\\quad \\mathbf u=\\mathbf a/|\\mathbf a|\\)"],["Dot product","\\(\\mathbf a\\cdot\\mathbf b=a_1b_1+a_2b_2+a_3b_3=|\\mathbf a||\\mathbf b|\\cos\\theta\\)"],["Cross product","\\(\\mathbf a\\times\\mathbf b\\perp\\mathbf a,\\mathbf b,\\quad |\\mathbf a\\times\\mathbf b|=|\\mathbf a||\\mathbf b|\\sin\\theta\\)"]],
examples:[
E("Example 1","Angle and perpendicular test",String.raw`<p>Find the angle between \(\mathbf a=\langle1,2,2\rangle\) and \(\mathbf b=\langle2,-2,1\rangle\).</p>`,
[String.raw`<p><b>Dot product first.</b> \(\mathbf a\cdot\mathbf b=2-4+2=0\).</p>`,
String.raw`<p><b>Read it.</b> A zero dot product means \(\cos\theta=0\), so the vectors are perpendicular. No lengths needed.</p>`],
String.raw`\(\theta=\frac\pi2\)`),
E("Example 2","A vector perpendicular to two others",String.raw`<p>Find a unit vector perpendicular to both \(\mathbf a=\langle1,1,0\rangle\) and \(\mathbf b=\langle0,1,2\rangle\), and the area of the parallelogram they span.</p>`,
[String.raw`<p><b>Why the cross product.</b> It is built to be perpendicular to both inputs.</p>`,
String.raw`<p><b>Compute.</b> \(\mathbf a\times\mathbf b=\langle1\cdot2-0\cdot1,\ 0\cdot0-1\cdot2,\ 1\cdot1-1\cdot0\rangle=\langle2,-2,1\rangle\).</p>`,
String.raw`<p><b>Check.</b> \(\langle2,-2,1\rangle\cdot\mathbf a=2-2=0\) and \(\cdot\,\mathbf b=-2+2=0\). Good.</p>`,
String.raw`<p><b>Length gives both answers.</b> \(|\langle2,-2,1\rangle|=3\). The area is \(3\) and the unit vector is \(\frac13\langle2,-2,1\rangle\).</p>`],
String.raw`\(\pm\frac13\langle2,-2,1\rangle\); area \(3\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the scalar projection of \(\mathbf b=\langle3,4,0\rangle\) onto \(\mathbf a=\langle1,0,1\rangle\).</p>`,
[String.raw`<p><b>Formula.</b> The part of \(\mathbf b\) along \(\mathbf a\) is \(\frac{\mathbf a\cdot\mathbf b}{|\mathbf a|}\).</p>`,String.raw`<p>\(\mathbf a\cdot\mathbf b=3\), \(|\mathbf a|=\sqrt2\): projection \(\frac{3}{\sqrt2}\).</p>`],String.raw`\(\frac{3}{\sqrt2}\)`),
E("Problem 2","",String.raw`<p>Find the area of the triangle with vertices \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\).</p>`,
[String.raw`<p><b>Two edge vectors.</b> \(\overrightarrow{PQ}=\langle-1,2,0\rangle\), \(\overrightarrow{PR}=\langle-1,0,3\rangle\).</p>`,
String.raw`<p><b>Cross product.</b> \(\langle6-0,\ 0-(-3),\ 0-(-2)\rangle=\langle6,3,2\rangle\), length \(\sqrt{49}=7\).</p>`,
String.raw`<p><b>Triangle is half the parallelogram.</b> Area \(\frac72\).</p>`],String.raw`\(\frac72\)`),
E("Problem 3","",String.raw`<p>For which \(c\) are \(\langle c,1,2\rangle\) and \(\langle c,-c,1\rangle\) perpendicular?</p>`,
[String.raw`<p><b>Set the dot product to 0.</b> \(c^2-c+2=0\).</p>`,String.raw`<p><b>Discriminant.</b> \(1-8\lt0\): no real \(c\). They are never perpendicular.</p>`],String.raw`No value of \(c\).`),
{ref:"Exercise 1",title:"Dot, length, cross",size:"Drill",q:String.raw`<p>For \(\mathbf a=\langle2,-1,3\rangle\) and \(\mathbf b=\langle1,4,-2\rangle\), find \(\mathbf a\cdot\mathbf b\), \(|\mathbf a|\) and \(\mathbf a\times\mathbf b\).</p>`,steps:[String.raw`<p><b>Dot product: multiply matching parts and add.</b> \(2-4-6=-8\).</p>`,String.raw`<p><b>Length.</b> \(|\mathbf a|=\sqrt{4+1+9}=\sqrt{14}\).</p>`,String.raw`<p><b>Cross product by the determinant.</b> \(\langle(-1)(-2)-3\cdot4,\ 3\cdot1-2(-2),\ 2\cdot4-(-1)\cdot1\rangle=\langle-10,7,9\rangle\). Check: its dot product with \(\mathbf a\) is \(-20-7+27=0\).</p>`],ans:String.raw`\(-8\), \(\sqrt{14}\), \(\langle-10,7,9\rangle\)`},
{ref:"Exercise 2",title:"Projection",size:"Drill",q:String.raw`<p>Find the scalar and vector projections of \(\mathbf b=\langle3,0,4\rangle\) onto \(\mathbf a=\langle1,2,2\rangle\).</p>`,steps:[String.raw`<p><b>Scalar projection is the part of \(\mathbf b\) along \(\mathbf a\).</b> \(\frac{\mathbf a\cdot\mathbf b}{|\mathbf a|}=\frac{3+0+8}{3}=\frac{11}3\).</p>`,String.raw`<p><b>Vector projection: that length times the unit vector of \(\mathbf a\).</b> \(\frac{11}{3}\cdot\frac{\mathbf a}{3}=\frac{11}{9}\langle1,2,2\rangle\).</p>`],ans:String.raw`\(\frac{11}3\); \(\frac{11}9\langle1,2,2\rangle\)`},
{ref:"Exercise 3",title:"Area of a triangle",size:"Applied",q:String.raw`<p>Find the area of the triangle with vertices \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\).</p>`,steps:[String.raw`<p><b>Two edge vectors from one corner.</b> \(\overrightarrow{PQ}=\langle-1,2,0\rangle\), \(\overrightarrow{PR}=\langle-1,0,3\rangle\).</p>`,String.raw`<p><b>Cross product gives the parallelogram's area.</b> \(\overrightarrow{PQ}\times\overrightarrow{PR}=\langle6,3,2\rangle\), length \(\sqrt{49}=7\).</p>`,String.raw`<p><b>The triangle is half the parallelogram.</b> Area \(\frac72\).</p>`],ans:String.raw`\(\frac72\)`},
{ref:"Exercise 4",title:"An identity",size:"Challenge",q:String.raw`<p>Show that \(|\mathbf a\times\mathbf b|^2+(\mathbf a\cdot\mathbf b)^2=|\mathbf a|^2|\mathbf b|^2\).</p>`,steps:[String.raw`<p><b>Use the angle forms.</b> \(|\mathbf a\times\mathbf b|=|\mathbf a||\mathbf b|\sin\theta\) and \(\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta\).</p>`,String.raw`<p><b>Square and add.</b> \(|\mathbf a|^2|\mathbf b|^2(\sin^2\theta+\cos^2\theta)=|\mathbf a|^2|\mathbf b|^2\).</p>`],ans:String.raw`Follows from \(\sin^2\theta+\cos^2\theta=1\)`}],
mistakes:[String.raw`Using a vector that is not a unit vector where a direction is asked for (directional derivatives, unit normals). Divide by its length.`,String.raw`Swapping the order in a cross product. \(\mathbf b\times\mathbf a\) points the other way, which flips orientations in Stokes and flux problems.`,String.raw`Forgetting the minus sign on the middle component of the cross product determinant.`],
check:[Q(String.raw`\(\mathbf a\cdot\mathbf b\lt0\) means the angle between \(\mathbf a\) and \(\mathbf b\) is`,["more than 90°","less than 90°","exactly 90°","impossible to tell"],0,String.raw`\(\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta\), and the lengths are positive, so the sign is the sign of \(\cos\theta\). Negative cosine means \(\theta\gt90°\).`,[null,"That would make cos θ positive, so the dot product would be positive.","Then the dot product would be exactly zero.","The sign of the dot product is the sign of cos θ, so it does tell you."]),
Q(String.raw`What is \(\mathbf a\times\mathbf a\)?`,["the zero vector","\\(|\\mathbf a|^2\\)","a unit vector","\\(2\\mathbf a\\)"],0,String.raw`The angle between \(\mathbf a\) and itself is 0, so \(|\mathbf a\times\mathbf a|=|\mathbf a|^2\sin0=0\).`,[null,"That is \\(\\mathbf a\\cdot\\mathbf a\\), the dot product. The cross product gives a vector.","Its length is \\(|\\mathbf a|^2\\sin 0=0\\), not 1.","Parallel vectors span no area, so the cross product has length 0."]),
Q(String.raw`You need a normal vector to the plane through three points \(P,Q,R\). Which works?`,["\\(\\overrightarrow{PQ}\\times\\overrightarrow{PR}\\)","\\(\\overrightarrow{PQ}\\cdot\\overrightarrow{PR}\\)","\\(\\overrightarrow{PQ}+\\overrightarrow{PR}\\)","\\(P\\times Q\\)"],0,String.raw`Both edge vectors lie in the plane, and their cross product is perpendicular to both, so it is normal to the plane.`,[null,"A dot product is a number, not a vector.","The sum still lies in the plane, so it is parallel to it, not normal.","Cross products of position vectors depend on where the origin is; use edge vectors."])]},
"12.5":{
idea:String.raw`<p>A line needs a point and a direction. A plane needs a point and a <b>normal</b>, an arrow sticking straight out of it. In Calc 3 the normal almost always comes from a gradient, so the plane equation is the one thing to have automatic.</p>`,
body:String.raw`
<p>The line through \(P_0=(x_0,y_0,z_0)\) in direction \(\mathbf v=\langle a,b,c\rangle\) is \(\mathbf r(t)=\langle x_0,y_0,z_0\rangle+t\langle a,b,c\rangle\). Each value of \(t\) is one point on the line.</p>
<h3>The plane</h3>
<p>A point \(P\) is on the plane exactly when the arrow from \(P_0\) to \(P\) is perpendicular to the normal \(\mathbf n=\langle a,b,c\rangle\). Writing that dot product out gives the equation.</p>
<div class="def"><span class="lab">Plane through \(P_0\) with normal \(\langle a,b,c\rangle\)</span>
<p>\[\begin{aligned}&a(x-x_0)+b(y-y_0)+c(z-z_0)=0,\\&\text{or }\ ax+by+cz=d.\end{aligned}\]</p>
<p>The coefficients of \(x,y,z\) are a normal vector. Read it straight off: \(2x-y+3z=7\) has normal \(\langle2,-1,3\rangle\).</p></div>
<h3>How Calc 3 uses it</h3>
<p>In 14.4 and 14.6 you will get the normal from the gradient: the tangent plane to \(F(x,y,z)=k\) at a point has normal \(\nabla F\) there. Then the plane is one line of work. In 16.7 and 16.8 the same normal decides the orientation, \(\mathbf n=\langle a,b,c\rangle/\sqrt{a^2+b^2+c^2}\), pointing up when \(c\gt0\).</p>`,
formulas:[["Line","\\(\\mathbf r(t)=\\mathbf r_0+t\\mathbf v\\)"],["Plane","\\(a(x-x_0)+b(y-y_0)+c(z-z_0)=0\\), normal \\(\\langle a,b,c\\rangle\\)"],["Distance from a point to a plane","\\(\\dfrac{|ax_1+by_1+cz_1-d|}{\\sqrt{a^2+b^2+c^2}}\\)"]],
examples:[
E("Example 1","Plane through three points",String.raw`<p>Find the plane through \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\).</p>`,
[String.raw`<p><b>Normal from a cross product.</b> From 12.3 Problem 2, \(\overrightarrow{PQ}\times\overrightarrow{PR}=\langle6,3,2\rangle\).</p>`,
String.raw`<p><b>Point and normal.</b> \(6(x-1)+3y+2z=0\), so \(6x+3y+2z=6\). Check \(Q\): \(6=6\). Check \(R\): \(6=6\).</p>`],
String.raw`\(6x+3y+2z=6\), the same as \(\frac x1+\frac y2+\frac z3=1\)`),
E("Example 2","Where a line meets a plane",String.raw`<p>Where does the line \(\mathbf r=\langle1,1,0\rangle+t\langle1,-1,2\rangle\) meet the plane \(x+y+z=4\)?</p>`,
[String.raw`<p><b>Substitute the line into the plane.</b> \((1+t)+(1-t)+2t=4\), so \(2+2t=4\), \(t=1\).</p>`,
String.raw`<p><b>Read off the point.</b> \(t=1\) gives \((2,0,2)\).</p>`],String.raw`\((2,0,2)\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the plane through \((1,-1,2)\) parallel to \(3x-y+z=0\).</p>`,
[String.raw`<p><b>Parallel planes share a normal.</b> Use \(\langle3,-1,1\rangle\).</p>`,String.raw`<p>\(3(x-1)-(y+1)+(z-2)=0\), so \(3x-y+z=6\).</p>`],String.raw`\(3x-y+z=6\)`),
E("Problem 2","",String.raw`<p>Find the distance from \((1,2,3)\) to the plane \(2x+y-2z=1\).</p>`,
[String.raw`<p><b>Formula.</b> \(\frac{|2+2-6-1|}{\sqrt{4+1+4}}=\frac{3}{3}=1\).</p>`],String.raw`\(1\)`),
E("Problem 3","",String.raw`<p>Find the line of intersection of \(x+y+z=1\) and \(x-y=0\).</p>`,
[String.raw`<p><b>Direction.</b> The line lies in both planes, so it is perpendicular to both normals: \(\langle1,1,1\rangle\times\langle1,-1,0\rangle=\langle1,1,-2\rangle\).</p>`,
String.raw`<p><b>A point.</b> Put \(x=y=0\) in both: then \(z=1\). Point \((0,0,1)\).</p>`,
String.raw`<p><b>Line.</b> \(\mathbf r=\langle0,0,1\rangle+t\langle1,1,-2\rangle\).</p>`],String.raw`\(\mathbf r(t)=\langle t,t,1-2t\rangle\)`),
{ref:"Exercise 1",title:"A line",size:"Drill",q:String.raw`<p>Find parametric and symmetric equations of the line through \((1,-2,4)\) parallel to \(\langle3,1,-1\rangle\).</p>`,steps:[String.raw`<p><b>Point plus \(t\) times direction.</b> \(x=1+3t\), \(y=-2+t\), \(z=4-t\).</p>`,String.raw`<p><b>Solve each for \(t\) and set them equal.</b> \(\frac{x-1}{3}=\frac{y+2}{1}=\frac{z-4}{-1}\).</p>`],ans:String.raw`\(\frac{x-1}{3}=y+2=\frac{z-4}{-1}\)`},
{ref:"Exercise 2",title:"A plane from a point and a normal",size:"Drill",q:String.raw`<p>Find the plane through \((2,1,-1)\) with normal vector \(\langle1,-3,2\rangle\).</p>`,steps:[String.raw`<p><b>Normal dotted with the displacement is zero.</b> \(1(x-2)-3(y-1)+2(z+1)=0\).</p>`,String.raw`<p><b>Tidy up.</b> \(x-3y+2z=-3\). Check the point: \(2-3-2=-3\).</p>`],ans:String.raw`\(x-3y+2z=-3\)`},
{ref:"Exercise 3",title:"A plane through three points",size:"Applied",q:String.raw`<p>Find the plane through \(P(1,0,1)\), \(Q(2,1,0)\), \(R(0,1,3)\).</p>`,steps:[String.raw`<p><b>Two vectors in the plane.</b> \(\overrightarrow{PQ}=\langle1,1,-1\rangle\), \(\overrightarrow{PR}=\langle-1,1,2\rangle\).</p>`,String.raw`<p><b>Their cross product is a normal.</b> \(\langle3,-1,2\rangle\).</p>`,String.raw`<p><b>Through \(P\).</b> \(3(x-1)-y+2(z-1)=0\), so \(3x-y+2z=5\). \(Q\) and \(R\) both satisfy it.</p>`],ans:String.raw`\(3x-y+2z=5\)`},
{ref:"Exercise 4",title:"Distance to a plane",size:"Challenge",q:String.raw`<p>Find the distance from \((1,2,3)\) to the plane \(2x-y+2z=10\).</p>`,steps:[String.raw`<p><b>Why the formula.</b> The shortest path runs along the normal \(\langle2,-1,2\rangle\), so the distance is \(\frac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}\).</p>`,String.raw`<p><b>Plug in.</b> \(\frac{|2-2+6-10|}{\sqrt{4+1+4}}=\frac43\).</p>`],ans:String.raw`\(\frac43\)`}],
mistakes:[String.raw`Using a point on the plane as its normal. The normal is the coefficient vector \(\langle a,b,c\rangle\).`,String.raw`Forgetting that a tangent plane needs the gradient evaluated at the point, not the gradient formula.`],
check:[Q(String.raw`A normal vector to \(x-2y+5z=3\) is`,["\\(\\langle1,-2,5\\rangle\\)","\\(\\langle3,0,0\\rangle\\)","\\(\\langle1,2,5\\rangle\\)","\\(\\langle1,-2,5\\rangle/3\\) only"],0,String.raw`The coefficients of \(x,y,z\) form a normal vector.`,[null,"The 3 is the constant on the right. It only shifts the plane and has nothing to do with its normal.","The sign of the y coefficient matters.","Any nonzero multiple of (1, −2, 5) is a normal; dividing by 3 is allowed but not required."]),
Q(String.raw`Two planes are perpendicular exactly when`,["their normals have dot product 0","their normals are parallel","their equations have the same constant","they meet at the origin"],0,String.raw`The angle between planes is the angle between their normals.`,[null,"Parallel normals mean parallel planes.","The constant only shifts a plane; it says nothing about angle.","Meeting at the origin is about position, not angle."]),
Q(String.raw`The line \(\langle t,2t,3t\rangle\) and the plane \(x+y-z=5\):`,["never meet","meet once","the line lies in the plane","meet twice"],0,String.raw`Substituting: \(t+2t-3t=0=5\) is impossible, so they never meet. The direction \(\langle1,2,3\rangle\) is perpendicular to the normal \(\langle1,1,-1\rangle\), so the line is parallel to the plane.`,[null,"Substituting gives 0 = 5, which has no solution.","It would lie in the plane if the substitution gave 0 = 0, but it gives 0 = 5.","A line and a plane meet once, never, or everywhere, never twice."])]},
"12.6":{
idea:String.raw`<p>Triple integrals (15.6 to 15.8) and surface integrals (16.6 to 16.9) start with the same question: what does this surface look like? Quadric surfaces are the shapes you get from second degree equations, and you can recognise each one from its signs. Slice it with planes \(z=k\) (the traces) and you see the shape.</p>`,
body:String.raw`
<p>A <b>cylinder</b> is what you get when a variable is missing. \(x^2+z^2=1\) has no \(y\), so the circle \(x^2+z^2=1\) is repeated for every \(y\): a tube along the \(y\)-axis.</p>
<div class="w" data-w="quadric" data-o='{}'></div>
<h3>The six quadrics, by their signs</h3>
<p>Put the squared terms on one side. Count the minus signs and look for a variable that appears only to the first power.</p>
<div class="tablewrap"><table class="t"><tr><th>Equation</th><th>Surface</th><th>Seen in</th></tr>
<tr><td>\(\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\)</td><td>ellipsoid</td><td>2025 Calc 3 B3</td></tr>
<tr><td>\(z=\frac{x^2}{a^2}+\frac{y^2}{b^2}\)</td><td>elliptic paraboloid (a bowl)</td><td>2024 Calc 4 P4</td></tr>
<tr><td>\(z=\frac{x^2}{a^2}-\frac{y^2}{b^2}\)</td><td>hyperbolic paraboloid (saddle)</td><td>14.7</td></tr>
<tr><td>\(z^2=x^2+y^2\)</td><td>cone</td><td>ice cream cones, 15.8</td></tr>
<tr><td>\(x^2+y^2-z^2=1\)</td><td>hyperboloid of one sheet</td><td></td></tr>
<tr><td>\(-x^2-y^2+z^2=1\)</td><td>hyperboloid of two sheets</td><td></td></tr></table></div>
<h3>Spheres that are not centred at the origin</h3>
<p>Exams love \(x^2+y^2+z^2=2z\). Complete the square: \(x^2+y^2+(z-1)^2=1\), a sphere of radius 1 sitting on the origin. In spherical coordinates it becomes \(\rho=2\cos\varphi\), and that is the ice cream cone top in 2026 Calc 3 B3.</p>
<div class="note"><span class="lab">How to identify a surface</span><ol><li>Missing variable? It is a cylinder over the curve in the other two.</li><li>One variable only to the first power? A paraboloid (same signs: bowl, opposite signs: saddle).</li><li>All squared, equal to 1: count minus signs. None: ellipsoid. One: one sheet. Two: two sheets.</li><li>All squared, equal to 0: a cone.</li></ol></div>`,
formulas:[["Sphere","\\((x-a)^2+(y-b)^2+(z-c)^2=R^2\\)"],["Cone","\\(z=\\sqrt{x^2+y^2}\\) is \\(z=r\\) and \\(\\varphi=\\pi/4\\)"],["Paraboloid","\\(z=x^2+y^2\\) is \\(z=r^2\\)"]],
examples:[
E("Example 1","Name the surface",String.raw`<p>Identify \(4x^2+y^2-z^2+8x=0\).</p>`,
[String.raw`<p><b>Complete the square in \(x\).</b> \(4(x^2+2x+1)-4+y^2-z^2=0\), so \(4(x+1)^2+y^2-z^2=4\).</p>`,
String.raw`<p><b>Divide by 4.</b> \((x+1)^2+\frac{y^2}{4}-\frac{z^2}{4}=1\). All squared, equal to 1, one minus sign.</p>`,
String.raw`<p><b>Name it.</b> A hyperboloid of one sheet, centred at \((-1,0,0)\), with its axis along \(z\).</p>`],
String.raw`Hyperboloid of one sheet, centre \((-1,0,0)\)`),
E("Example 2","Where a cone meets a sphere",String.raw`<p>Find the curve where the cone \(z=\sqrt{x^2+y^2}\) meets the sphere \(x^2+y^2+z^2=2\).</p>`,
[String.raw`<p><b>Substitute.</b> On the cone \(x^2+y^2=z^2\), so the sphere gives \(2z^2=2\), \(z=1\) (the cone has \(z\ge0\)).</p>`,
String.raw`<p><b>The curve.</b> At \(z=1\), \(x^2+y^2=1\): the unit circle at height 1. This is the edge of an ice cream cone, and its shadow is the unit disk.</p>`],
String.raw`The circle \(x^2+y^2=1\), \(z=1\)`)],
problems:[
E("Problem 1","",String.raw`<p>Identify \(x^2+y^2+z^2=4z\) and write it in spherical coordinates.</p>`,
[String.raw`<p><b>Complete the square.</b> \(x^2+y^2+(z-2)^2=4\): sphere, centre \((0,0,2)\), radius 2.</p>`,String.raw`<p><b>Spherical.</b> \(\rho^2=4\rho\cos\varphi\), so \(\rho=4\cos\varphi\).</p>`],String.raw`Sphere radius 2 on the origin; \(\rho=4\cos\varphi\)`),
E("Problem 2","",String.raw`<p>Identify \(y=x^2+z^2\).</p>`,
[String.raw`<p><b>Which variable is to the first power?</b> \(y\). The other two are added with the same sign.</p>`,String.raw`<p>A paraboloid (bowl) opening along the positive \(y\)-axis.</p>`],String.raw`Elliptic (here circular) paraboloid, axis the \(y\)-axis`),
E("Problem 3","",String.raw`<p>What are the traces of \(z=y^2-x^2\) in the planes \(z=k\)?</p>`,
[String.raw`<p><b>Set \(z=k\).</b> \(y^2-x^2=k\).</p>`,String.raw`<p>For \(k\ne0\): hyperbolas (opening along \(y\) if \(k\gt0\), along \(x\) if \(k\lt0\)). For \(k=0\): the two lines \(y=\pm x\). A saddle.</p>`],String.raw`Hyperbolas, and the cross \(y=\pm x\) at \(k=0\)`),
{ref:"Exercise 1",title:"Name it",size:"Drill",q:String.raw`<p>Identify \(x^2+4y^2+9z^2=36\).</p>`,steps:[String.raw`<p><b>Divide by 36.</b> \(\frac{x^2}{36}+\frac{y^2}{9}+\frac{z^2}{4}=1\).</p>`,String.raw`<p><b>All squared, all plus, equal to 1.</b> An ellipsoid with semi-axes 6, 3 and 2.</p>`],ans:String.raw`Ellipsoid, semi-axes 6, 3, 2`},
{ref:"Exercise 2",title:"Name it",size:"Drill",q:String.raw`<p>Identify \(z^2=4x^2+y^2\).</p>`,steps:[String.raw`<p><b>All squared, constant 0.</b> That is a cone.</p>`,String.raw`<p><b>Traces.</b> \(z=k\) gives ellipses \(4x^2+y^2=k^2\), so it is an elliptic cone along the \(z\)-axis.</p>`],ans:String.raw`Elliptic cone, axis the \(z\)-axis`},
{ref:"Exercise 3",title:"Complete the square",size:"Applied",q:String.raw`<p>Identify \(x^2+y^2-2x-6y-z+10=0\).</p>`,steps:[String.raw`<p><b>Complete the squares in \(x\) and \(y\).</b> \((x-1)^2+(y-3)^2-1-9-z+10=0\).</p>`,String.raw`<p><b>Solve for \(z\).</b> \(z=(x-1)^2+(y-3)^2\): a bowl (circular paraboloid) with lowest point \((1,3,0)\).</p>`],ans:String.raw`Paraboloid, vertex \((1,3,0)\), opening up`},
{ref:"Exercise 4",title:"Where two surfaces meet",size:"Challenge",q:String.raw`<p>Describe the curve where \(z=x^2+y^2\) meets the plane \(z=2x\), and its shadow in the \(xy\)-plane.</p>`,steps:[String.raw`<p><b>Set the heights equal.</b> \(x^2+y^2=2x\), so \((x-1)^2+y^2=1\).</p>`,String.raw`<p><b>Read it.</b> The shadow is the circle of radius 1 centred at \((1,0)\). The curve itself is that circle lifted onto the plane \(z=2x\), an ellipse. Its inside is the region you would integrate over in 15.3.</p>`],ans:String.raw`Shadow: \((x-1)^2+y^2=1\)`}],
mistakes:[String.raw`Treating \(x^2+y^2+z^2=2z\) as centred at the origin. Complete the square first.`,String.raw`Reading \(z=\sqrt{x^2+y^2}\) as a paraboloid. With a square root it is a cone; \(z=x^2+y^2\) is the paraboloid.`],
check:[Q(String.raw`\(x^2-y^2-z^2=1\) is`,["a hyperboloid of two sheets","a hyperboloid of one sheet","a cone","an ellipsoid"],0,String.raw`All squared, equal to 1, with two minus signs: two sheets (here along the \(x\)-axis, since \(x^2\ge1\)).`,[null,"One sheet has exactly one minus sign.","A cone has 0 on the right-hand side.","An ellipsoid has no minus signs."]),
Q(String.raw`\(x^2+z^2=9\) in 3D space is`,["a cylinder along the y-axis","a circle","a sphere","a cone"],0,String.raw`\(y\) is missing, so the circle \(x^2+z^2=9\) is repeated for every \(y\).`,[null,"In 3D, one equation in three variables is a surface, not a curve.","A sphere needs all three squares.","A cone has squares on both sides with 0 constant."]),
Q(String.raw`In spherical coordinates the cone \(z=\sqrt{x^2+y^2}\) is`,["\\(\\varphi=\\pi/4\\)","\\(\\rho=1\\)","\\(\\theta=\\pi/4\\)","\\(\\rho=\\cos\\varphi\\)"],0,String.raw`\(z=\rho\cos\varphi\) and \(\sqrt{x^2+y^2}=\rho\sin\varphi\), so \(\cos\varphi=\sin\varphi\), \(\varphi=\frac\pi4\).`,[null,"ρ = 1 is the unit sphere.","θ = π/4 is a vertical half-plane, not a cone.","ρ = cos φ is a sphere of radius 1/2 sitting on the origin."])]},
"13.1":{
idea:String.raw`<p>A <b>space curve</b> is the path of a moving point, written \(\mathbf r(t)=\langle x(t),y(t),z(t)\rangle\). Its derivative \(\mathbf r'(t)\) is the velocity, and it points along the curve, so it is the <b>tangent vector</b>. Calc 3 Worksheet 1 and Quiz 1 test this, and every line integral in 16.2 starts with it.</p>`,
body:String.raw`
<p>Think of \(t\) as time. At each moment \(\mathbf r(t)\) is a point, and as \(t\) runs the point traces a curve. The classic example is the <b>helix</b> \(\mathbf r(t)=\langle\cos t,\sin t,t\rangle\): the first two components go round the unit circle while \(z=t\) climbs steadily, so the point spirals up a cylinder.</p>
<p>To find a curve that is given as the meeting of two surfaces, write one surface in a parameter and substitute into the other. The cylinder \(x^2+y^2=1\) meets the plane \(y+z=2\) along \(x=\cos t\), \(y=\sin t\), \(z=2-\sin t\).</p>
<h3>The tangent vector and the tangent line</h3>
<p>Differentiate each component separately. The result points the way the curve is heading at that moment, and its length is the speed.</p>
<div class="def"><span class="lab">Tangent vector and tangent line</span>
<p>\[\begin{aligned}\mathbf r'(t)&=\langle x'(t),y'(t),z'(t)\rangle,\\\mathbf T(t)&=\frac{\mathbf r'(t)}{|\mathbf r'(t)|}.\end{aligned}\]</p>
<p>The tangent line at \(t=t_0\) passes through the point \(\mathbf r(t_0)\) in the direction \(\mathbf r'(t_0)\): \[\mathbf L(s)=\mathbf r(t_0)+s\,\mathbf r'(t_0).\]</p></div>
<p>The product rules carry over: \((\mathbf u\cdot\mathbf v)'=\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'\) and \((\mathbf u\times\mathbf v)'=\mathbf u'\times\mathbf v+\mathbf u\times\mathbf v'\), keeping the order in the cross product.</p>
<h3>Arc length</h3>
<p>Distance travelled is speed times time, added up. That is the same \(ds\) you will use in 16.2.</p>
<div class="def"><span class="lab">Arc length</span>
<p>\[\begin{aligned}L&=\int_a^b|\mathbf r'(t)|\,dt\\&=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt.\end{aligned}\]</p></div>
<p>Exam-friendly arc lengths are set up so the square root simplifies, often into a perfect square. If it doesn't, look for one before you give up.</p>
<h3>Tangent line to a curve where two surfaces meet</h3>
<p>Sometimes the curve is only given as \(F(x,y,z)=0\) and \(G(x,y,z)=0\). The tangent to the curve lies in both tangent planes, so it is perpendicular to both normals. That makes the cross product of the two gradients a tangent direction.</p>
<div class="note"><span class="lab">Direction of the curve of intersection</span><p>\(\mathbf v=\nabla F\times\nabla G\), with both gradients evaluated at the point. This links 12.3 and 14.6.</p></div>`,
formulas:[["Tangent vector","\\(\\mathbf r'(t)=\\langle x',y',z'\\rangle,\\quad \\mathbf T=\\mathbf r'/|\\mathbf r'|\\)"],["Tangent line","\\(\\mathbf L(s)=\\mathbf r(t_0)+s\\,\\mathbf r'(t_0)\\)"],["Arc length","\\(L=\\int_a^b|\\mathbf r'(t)|\\,dt\\)"],["Curve of intersection","direction \\(\\nabla F\\times\\nabla G\\)"]],
examples:[
E("Example 1","The helix",String.raw`<p>For the helix \(\mathbf r(t)=\langle\cos t,\sin t,t\rangle\), find the tangent line at \(t=\frac\pi2\) and the length of one full turn, \(0\le t\le2\pi\).</p>`,
[String.raw`<p><b>The point.</b> \(\mathbf r(\frac\pi2)=\langle0,1,\frac\pi2\rangle\).</p>`,
String.raw`<p><b>The direction.</b> \(\mathbf r'(t)=\langle-\sin t,\cos t,1\rangle\), so \(\mathbf r'(\frac\pi2)=\langle-1,0,1\rangle\).</p>`,
String.raw`<p><b>The tangent line.</b> Point plus \(s\) times direction: \(\mathbf L(s)=\langle-s,\ 1,\ \frac\pi2+s\rangle\).</p>`,
String.raw`<p><b>The speed.</b> \(|\mathbf r'(t)|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2\), the same at every moment.</p>`,
String.raw`<p><b>The length.</b> Constant speed times time: \(L=\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\,\pi\).</p>`],
String.raw`\(\mathbf L(s)=\langle-s,1,\frac\pi2+s\rangle\), \(L=2\sqrt2\,\pi\)`),
E("Example 2","Where a cylinder meets a plane",String.raw`<p>Find the tangent line to the curve where \(x^2+y^2=1\) meets \(y+z=2\), at the point \((1,0,2)\). Do it two ways.</p>`,
[String.raw`<p><b>Way 1: parametrize.</b> \(\mathbf r(t)=\langle\cos t,\sin t,2-\sin t\rangle\). The point \((1,0,2)\) is \(t=0\).</p>`,
String.raw`<p><b>Differentiate.</b> \(\mathbf r'(t)=\langle-\sin t,\cos t,-\cos t\rangle\), so \(\mathbf r'(0)=\langle0,1,-1\rangle\).</p>`,
String.raw`<p><b>Way 2: gradients.</b> With \(F=x^2+y^2\) and \(G=y+z\): \(\nabla F(1,0,2)=\langle2,0,0\rangle\) and \(\nabla G=\langle0,1,1\rangle\).</p>`,
String.raw`<p><b>Cross them.</b> \(\langle2,0,0\rangle\times\langle0,1,1\rangle=\langle0,-2,2\rangle\), which is \(-2\langle0,1,-1\rangle\). Same direction, as it must be.</p>`,
String.raw`<p><b>The line.</b> \(\mathbf L(s)=\langle1,\ s,\ 2-s\rangle\).</p>`],
String.raw`\(\mathbf L(s)=\langle1,s,2-s\rangle\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the tangent line to the twisted cubic \(\mathbf r(t)=\langle t,t^2,t^3\rangle\) at the point \((1,1,1)\).</p>`,
[String.raw`<p><b>Which \(t\)?</b> \(t=1\).</p>`,String.raw`<p><b>Direction.</b> \(\mathbf r'(t)=\langle1,2t,3t^2\rangle\), so \(\mathbf r'(1)=\langle1,2,3\rangle\).</p>`,String.raw`<p><b>Line.</b> \(\mathbf L(s)=\langle1+s,\ 1+2s,\ 1+3s\rangle\).</p>`],String.raw`\(\langle1+s,1+2s,1+3s\rangle\)`),
E("Problem 2","",String.raw`<p>Find the length of \(\mathbf r(t)=\langle2t,\ t^2,\ \ln t\rangle\) for \(1\le t\le e\).</p>`,
[String.raw`<p><b>Speed.</b> \(\mathbf r'(t)=\langle2,2t,\frac1t\rangle\), so \(|\mathbf r'|^2=4+4t^2+\frac1{t^2}\).</p>`,String.raw`<p><b>Spot the perfect square.</b> \(\left(2t+\frac1t\right)^2=4t^2+4+\frac1{t^2}\). So \(|\mathbf r'(t)|=2t+\frac1t\).</p>`,String.raw`<p><b>Integrate.</b> \(\int_1^e\left(2t+\frac1t\right)dt=\left[t^2+\ln t\right]_1^e=(e^2+1)-1=e^2\).</p>`],String.raw`\(e^2\)`),
E("Problem 3","",String.raw`<p>Show that if \(|\mathbf r(t)|=1\) for every \(t\), then \(\mathbf r'(t)\) is perpendicular to \(\mathbf r(t)\).</p>`,
[String.raw`<p><b>Turn the length into a dot product.</b> \(\mathbf r\cdot\mathbf r=|\mathbf r|^2=1\) for all \(t\).</p>`,String.raw`<p><b>Differentiate with the product rule.</b> \(\mathbf r'\cdot\mathbf r+\mathbf r\cdot\mathbf r'=0\), so \(2\,\mathbf r\cdot\mathbf r'=0\).</p>`,String.raw`<p><b>Read it.</b> A zero dot product means perpendicular. A point moving on a sphere always moves along the sphere, never straight out.</p>`],String.raw`\(\mathbf r\cdot\mathbf r'=0\)`),
E("Problem 4","",String.raw`<p>Find the unit tangent vector of \(\mathbf r(t)=\langle e^t\cos t,\ e^t\sin t,\ e^t\rangle\) at \(t=0\).</p>`,
[String.raw`<p><b>Differentiate with the product rule.</b> \(\mathbf r'(t)=\langle e^t(\cos t-\sin t),\ e^t(\sin t+\cos t),\ e^t\rangle\).</p>`,String.raw`<p><b>At \(t=0\).</b> \(\mathbf r'(0)=\langle1,1,1\rangle\), with length \(\sqrt3\).</p>`,String.raw`<p><b>Divide by the length.</b> \(\mathbf T(0)=\frac1{\sqrt3}\langle1,1,1\rangle\).</p>`],String.raw`\(\frac1{\sqrt3}\langle1,1,1\rangle\)`),
{ref:"Exercise 1",title:"Differentiate",size:"Drill",q:String.raw`<p>For \(\mathbf r(t)=\langle t^3,\ e^{2t},\ \cos t\rangle\), find \(\mathbf r'(t)\) and \(\mathbf r'(0)\).</p>`,steps:[String.raw`<p><b>Component by component.</b> \(\mathbf r'(t)=\langle3t^2,\ 2e^{2t},\ -\sin t\rangle\).</p>`,String.raw`<p><b>At \(t=0\).</b> \(\langle0,2,0\rangle\).</p>`],ans:String.raw`\(\langle3t^2,2e^{2t},-\sin t\rangle\); \(\langle0,2,0\rangle\)`},
{ref:"Exercise 2",title:"Tangent line",size:"Drill",q:String.raw`<p>Find the tangent line to \(\mathbf r(t)=\langle2\cos t,\ 2\sin t,\ 3t\rangle\) at \(t=\frac\pi3\).</p>`,steps:[String.raw`<p><b>Point.</b> \(\mathbf r(\frac\pi3)=\langle1,\sqrt3,\pi\rangle\).</p>`,String.raw`<p><b>Direction.</b> \(\mathbf r'(t)=\langle-2\sin t,2\cos t,3\rangle\), so \(\mathbf r'(\frac\pi3)=\langle-\sqrt3,1,3\rangle\).</p>`,String.raw`<p><b>Line.</b> \(\mathbf L(s)=\langle1-\sqrt3\,s,\ \sqrt3+s,\ \pi+3s\rangle\).</p>`],ans:String.raw`\(\langle1-\sqrt3s,\sqrt3+s,\pi+3s\rangle\)`},
{ref:"Exercise 3",title:"Arc length",size:"Applied",q:String.raw`<p>Find the length of \(\mathbf r(t)=\langle3\cos t,\ 3\sin t,\ 4t\rangle\) for \(0\le t\le2\pi\).</p>`,steps:[String.raw`<p><b>Speed.</b> \(|\mathbf r'|=\sqrt{9\sin^2t+9\cos^2t+16}=5\).</p>`,String.raw`<p><b>Constant speed times time.</b> \(5\cdot2\pi=10\pi\).</p>`],ans:String.raw`\(10\pi\)`},
{ref:"Exercise 4",title:"Tangent parallel to a plane",size:"Challenge",q:String.raw`<p>At which points of \(\mathbf r(t)=\langle t,t^2,t^3\rangle\) is the tangent line parallel to the plane \(x+2y+z=0\)?</p>`,steps:[String.raw`<p><b>Parallel to a plane means perpendicular to its normal.</b> Need \(\mathbf r'(t)\cdot\langle1,2,1\rangle=0\).</p>`,String.raw`<p><b>Solve.</b> \(\langle1,2t,3t^2\rangle\cdot\langle1,2,1\rangle=1+4t+3t^2=(3t+1)(t+1)=0\), so \(t=-1\) or \(t=-\frac13\).</p>`,String.raw`<p><b>Points.</b> \((-1,1,-1)\) and \(\left(-\frac13,\frac19,-\frac1{27}\right)\).</p>`],ans:String.raw`\((-1,1,-1)\), \((-\frac13,\frac19,-\frac1{27})\)`}],
mistakes:[String.raw`Using the point \(\mathbf r(t_0)\) as the direction of the tangent line. The direction is \(\mathbf r'(t_0)\).`,String.raw`Forgetting the square root in arc length, or integrating \(\mathbf r'(t)\) itself, which gives a vector, not a length.`,String.raw`Evaluating \(\mathbf r'\) at the point's coordinates instead of at the parameter value \(t_0\) that gives that point.`],
check:[Q(String.raw`For \(\mathbf r(t)=\langle t^2,\ 3t,\ t^3\rangle\), the tangent vector at \(t=1\) is`,["\\(\\langle2,3,3\\rangle\\)","\\(\\langle1,3,1\\rangle\\)","\\(\\langle2,0,6\\rangle\\)","\\(\\langle2t,3,3t^2\\rangle\\)"],0,String.raw`\(\mathbf r'(t)=\langle2t,3,3t^2\rangle\), and at \(t=1\) that is \(\langle2,3,3\rangle\).`,[null,"That is the point r(1), not the direction.","That is r''(1), the second derivative.","That is the formula; you still need to put t = 1 in."]),
Q(String.raw`The arc length of a curve from \(t=a\) to \(t=b\) is`,["\\(\\int_a^b|\\mathbf r'(t)|\\,dt\\)","\\(\\int_a^b\\mathbf r'(t)\\,dt\\)","\\(|\\mathbf r(b)-\\mathbf r(a)|\\)","\\(\\int_a^b|\\mathbf r(t)|\\,dt\\)"],0,String.raw`Length is speed added up over time, and the speed is \(|\mathbf r'(t)|\).`,[null,"That integral is a vector: the displacement r(b) − r(a).","That is the straight-line distance between the ends, which is shorter unless the curve is straight.","|r(t)| is the distance from the origin, not the speed."]),
Q(String.raw`A curve is the meeting of \(F=0\) and \(G=0\). A tangent direction at a point on it is`,["\\(\\nabla F\\times\\nabla G\\)","\\(\\nabla F+\\nabla G\\)","\\(\\nabla F\\cdot\\nabla G\\)","\\(\\nabla F\\)"],0,String.raw`The tangent is perpendicular to both normals, and the cross product is perpendicular to both.`,[null,"The sum is generally not perpendicular to either normal.","The dot product is a number, not a direction.","∇F is perpendicular to the first surface, so it is normal to the curve, not along it."])]},
"10.3":{
idea:String.raw`<p>Polar coordinates describe a point by how far it is from the origin, \(r\), and which way it is, \(\theta\). Circles about the origin, wedges, petals and heart shapes are messy in \(x\) and \(y\) and short in polar. Calc 3 Worksheet 2 and Quiz 2 test polar curves, and 15.3 needs them for every polar integral.</p>`,
body:String.raw`
<p>The link between the two systems comes straight from a right triangle with hypotenuse \(r\) and angle \(\theta\).</p>
<div class="def"><span class="lab">Converting</span>
<p>\[\begin{aligned}x&=r\cos\theta,\quad y=r\sin\theta,\\r^2&=x^2+y^2,\quad \tan\theta=\frac yx.\end{aligned}\]</p></div>
<p>The last one needs care: \(\arctan(y/x)\) only gives angles between \(-\frac\pi2\) and \(\frac\pi2\). For a point on the left of the \(y\)-axis, add \(\pi\). A negative \(r\) means "face the direction \(\theta\), then walk backwards", so \((-r,\theta)\) is the same point as \((r,\theta+\pi)\).</p>
<h3>Curves you should know on sight</h3>
<p>To turn a polar equation into \(x\) and \(y\), multiply by \(r\) if that creates \(r^2\), \(r\cos\theta\) or \(r\sin\theta\), then replace them.</p>
<div class="tablewrap"><table class="t"><tr><th>Polar</th><th>Curve</th></tr>
<tr><td>\(r=a\)</td><td>circle, radius \(a\), centre the origin</td></tr>
<tr><td>\(\theta=\alpha\)</td><td>line through the origin</td></tr>
<tr><td>\(r=2a\cos\theta\)</td><td>circle, radius \(a\), centre \((a,0)\)</td></tr>
<tr><td>\(r=2a\sin\theta\)</td><td>circle, radius \(a\), centre \((0,a)\)</td></tr>
<tr><td>\(r=a(1\pm\cos\theta)\)</td><td>cardioid (heart shape through the origin)</td></tr>
<tr><td>\(r=a\cos n\theta\) or \(a\sin n\theta\)</td><td>rose: \(n\) petals if \(n\) is odd, \(2n\) if even</td></tr></table></div>
<h3>How to sketch a polar curve</h3>
<p>Treat it like a graph of \(r\) against \(\theta\), then wrap it round the origin.</p>
<div class="note"><span class="lab">Sketching steps</span><ol><li>Make a short table: \(\theta=0,\frac\pi6,\frac\pi4,\frac\pi2,\dots\) and the value of \(r\).</li><li>Find where \(r=0\). The curve passes through the origin there, heading along the ray at that angle.</li><li>Find where \(|r|\) is largest: the tips of petals, the far side of a circle.</li><li>Find how much \(\theta\) traces the curve once. \(r=2\cos\theta\) is traced once by \(-\frac\pi2\le\theta\le\frac\pi2\); going further retraces it.</li></ol></div>
<p>That last step matters for areas: integrating over too much \(\theta\) counts the region twice.</p>
<h3>Area inside a polar curve</h3>
<p>A thin wedge of angle \(d\theta\) and radius \(r\) is nearly a triangle with area \(\frac12r^2\,d\theta\). Adding the wedges gives the area. It is the same as \(\iint r\,dr\,d\theta\) from 15.3 with the inner integral already done.</p>
<div class="def"><span class="lab">Polar area</span>
<p>\[\begin{aligned}A&=\frac12\int_\alpha^\beta r^2\,d\theta,\\A_{\text{between}}&=\frac12\int_\alpha^\beta\left(r_{\text{out}}^2-r_{\text{in}}^2\right)d\theta.\end{aligned}\]</p></div>
<p>To find where two polar curves cross, set the \(r\)'s equal and solve for \(\theta\). Then check the origin separately: two curves can both pass through it at different angles, and setting them equal misses that.</p>`,
formulas:[["Convert","\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)"],["Off-centre circles","\\(r=2a\\cos\\theta\\): centre \\((a,0)\\); \\(r=2a\\sin\\theta\\): centre \\((0,a)\\)"],["Area","\\(A=\\frac12\\int_\\alpha^\\beta r^2\\,d\\theta\\)"],["Roses","\\(r=a\\cos n\\theta\\): \\(n\\) petals if \\(n\\) odd, \\(2n\\) if even"]],
examples:[
E("Example 1","Converting both ways",String.raw`<p>(a) Write the point \((x,y)=(-1,\sqrt3)\) in polar coordinates. (b) Write \(r=6\sin\theta\) in \(x\) and \(y\) and name the curve.</p>`,
[String.raw`<p><b>(a) The distance.</b> \(r=\sqrt{1+3}=2\).</p>`,
String.raw`<p><b>(a) The angle.</b> \(\tan\theta=-\sqrt3\). The calculator gives \(-\frac\pi3\), but the point is in the second quadrant, so add \(\pi\): \(\theta=\frac{2\pi}3\).</p>`,
String.raw`<p><b>(b) Multiply by \(r\).</b> \(r^2=6r\sin\theta\), so \(x^2+y^2=6y\).</p>`,
String.raw`<p><b>(b) Complete the square.</b> \(x^2+(y-3)^2=9\): a circle of radius 3, centre \((0,3)\), touching the origin.</p>`],
String.raw`(a) \((2,\frac{2\pi}3)\); (b) \(x^2+(y-3)^2=9\)`),
E("Example 2","Area between two polar curves",String.raw`<p>Find the area inside the circle \(r=3\cos\theta\) and outside the cardioid \(r=1+\cos\theta\).</p>`,
[String.raw`<p><b>Where they cross.</b> \(3\cos\theta=1+\cos\theta\) gives \(\cos\theta=\frac12\), so \(\theta=\pm\frac\pi3\). Between these angles the circle is the outer curve.</p>`,
String.raw`<p><b>Set up.</b> \(A=\frac12\int_{-\pi/3}^{\pi/3}\left(9\cos^2\theta-(1+\cos\theta)^2\right)d\theta=\frac12\int_{-\pi/3}^{\pi/3}\left(8\cos^2\theta-2\cos\theta-1\right)d\theta\).</p>`,
String.raw`<p><b>Use \(\cos^2\theta=\frac{1+\cos2\theta}2\).</b> The integrand becomes \(3+4\cos2\theta-2\cos\theta\).</p>`,
String.raw`<p><b>Integrate.</b> \(\frac12\left[3\theta+2\sin2\theta-2\sin\theta\right]_{-\pi/3}^{\pi/3}=\frac12\left(2\pi+2\sqrt3-2\sqrt3\right)=\pi\).</p>`],
String.raw`\(\pi\)`)],
problems:[
E("Problem 1","",String.raw`<p>Write the circle \(x^2+y^2=4x\) in polar form, and give a \(\theta\) interval that traces it exactly once.</p>`,
[String.raw`<p><b>Replace.</b> \(r^2=4r\cos\theta\), so \(r=4\cos\theta\).</p>`,String.raw`<p><b>Trace once.</b> \(r\ge0\) needs \(\cos\theta\ge0\): \(-\frac\pi2\le\theta\le\frac\pi2\). The circle has radius 2 and centre \((2,0)\).</p>`],String.raw`\(r=4\cos\theta\), \(-\frac\pi2\le\theta\le\frac\pi2\)`),
E("Problem 2","",String.raw`<p>Find the area enclosed by the cardioid \(r=1+\cos\theta\).</p>`,
[String.raw`<p><b>Trace once.</b> The cardioid is traced once as \(\theta\) goes from \(0\) to \(2\pi\).</p>`,String.raw`<p><b>Set up.</b> \(A=\frac12\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,d\theta\).</p>`,String.raw`<p><b>Integrate.</b> Over a full turn \(\int\cos\theta=0\) and \(\int\cos^2\theta=\pi\), so \(A=\frac12(2\pi+0+\pi)=\frac{3\pi}2\).</p>`],String.raw`\(\frac{3\pi}2\)`),
E("Problem 3","",String.raw`<p>Sketch \(r=2\sin2\theta\) and find the area of one petal.</p>`,
[String.raw`<p><b>How many petals.</b> \(n=2\) is even, so there are 4 petals, each reaching \(r=2\).</p>`,String.raw`<p><b>One petal.</b> \(r=0\) at \(\theta=0\) and \(\theta=\frac\pi2\), and \(r\gt0\) between, so one petal is \(0\le\theta\le\frac\pi2\), pointing along \(\theta=\frac\pi4\).</p>`,String.raw`<p><b>Area.</b> \(\frac12\int_0^{\pi/2}4\sin^22\theta\,d\theta=\int_0^{\pi/2}(1-\cos4\theta)\,d\theta=\frac\pi2\).</p>`],String.raw`4 petals; one petal has area \(\frac\pi2\)`),
{ref:"Exercise 1",title:"Polar to Cartesian",size:"Drill",q:String.raw`<p>Write the polar point \(\left(4,\frac{5\pi}6\right)\) in \(x\) and \(y\).</p>`,steps:[String.raw`<p><b>Use \(x=r\cos\theta\), \(y=r\sin\theta\).</b> \(x=4\cos\frac{5\pi}6=-2\sqrt3\), \(y=4\sin\frac{5\pi}6=2\).</p>`],ans:String.raw`\((-2\sqrt3,2)\)`},
{ref:"Exercise 2",title:"Recognise a line",size:"Drill",q:String.raw`<p>Write \(r=\dfrac{2}{\cos\theta+\sin\theta}\) in \(x\) and \(y\).</p>`,steps:[String.raw`<p><b>Clear the fraction.</b> \(r\cos\theta+r\sin\theta=2\).</p>`,String.raw`<p><b>Replace.</b> \(x+y=2\): a straight line.</p>`],ans:String.raw`\(x+y=2\)`},
{ref:"Exercise 3",title:"One petal",size:"Applied",q:String.raw`<p>Find the area of one petal of \(r=3\cos3\theta\).</p>`,steps:[String.raw`<p><b>Where the petal starts and ends.</b> \(r=0\) at \(3\theta=\pm\frac\pi2\), so one petal is \(-\frac\pi6\le\theta\le\frac\pi6\).</p>`,String.raw`<p><b>Polar area.</b> \(\frac12\int_{-\pi/6}^{\pi/6}9\cos^23\theta\,d\theta=\frac92\cdot\frac\pi6=\frac{3\pi}4\), using \(\cos^2=\frac{1+\cos6\theta}2\).</p>`],ans:String.raw`\(\frac{3\pi}4\)`},
{ref:"Exercise 4",title:"Inside both curves",size:"Challenge",q:String.raw`<p>Find the area inside both \(r=1\) and \(r=1+\cos\theta\).</p>`,steps:[String.raw`<p><b>Which curve is inside where.</b> The cardioid is inside the circle when \(\cos\theta\le0\), that is \(\frac\pi2\le\theta\le\frac{3\pi}2\). Elsewhere the circle is inside.</p>`,String.raw`<p><b>Circle part.</b> \(\frac12\int_{-\pi/2}^{\pi/2}1\,d\theta=\frac\pi2\).</p>`,String.raw`<p><b>Cardioid part.</b> \(\frac12\int_{\pi/2}^{3\pi/2}(1+\cos\theta)^2\,d\theta=\frac12\left(\pi-4+\frac\pi2\right)=\frac{3\pi}4-2\).</p>`,String.raw`<p><b>Add.</b> \(\frac{5\pi}4-2\).</p>`],ans:String.raw`\(\frac{5\pi}4-2\)`}],
mistakes:[String.raw`Taking \(\theta=\arctan(y/x)\) without checking the quadrant.`,String.raw`Integrating over too large a \(\theta\) range, so the region is counted twice. Find the interval that traces the curve once.`,String.raw`Using \(\frac12\int(r_{\text{out}}-r_{\text{in}})^2d\theta\) for the area between curves. Square each radius separately.`],
check:[Q(String.raw`The polar curve \(r=4\sin\theta\) is`,["a circle of radius 2, centre (0, 2)","a circle of radius 4, centre the origin","a cardioid","a rose with 4 petals"],0,String.raw`\(r^2=4r\sin\theta\) gives \(x^2+(y-2)^2=4\).`,[null,"That would be r = 4.","A cardioid has the form a(1 ± sin θ).","A 4-petal rose would be r = a sin 2θ."]),
Q(String.raw`How many petals does \(r=\cos3\theta\) have?`,["3","6","2","9"],0,String.raw`\(n=3\) is odd, so 3 petals. For odd \(n\) the second half of the turn retraces the first.`,[null,"Doubling only happens for even n.","2 doesn't fit either rule.","There is no rule that gives n squared."]),
Q(String.raw`The area inside the circle \(r=2\) is \(\frac12\int r^2\,d\theta\) over`,["\\(0\\le\\theta\\le2\\pi\\)","\\(0\\le\\theta\\le\\pi\\)","\\(0\\le\\theta\\le4\\pi\\)","\\(-\\frac\\pi2\\le\\theta\\le\\frac\\pi2\\)"],0,String.raw`\(r=2\) is traced once by a full turn: \(\frac12\cdot4\cdot2\pi=4\pi\).`,[null,"Half a turn only gives the upper half of the disk.","Two full turns count the disk twice.","Half a turn gives only the right half; that range is for r = 2a cos θ circles."])]}

}});
})();
