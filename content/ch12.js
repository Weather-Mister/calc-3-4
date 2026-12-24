(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
EM.chapter(12,{
intro:String.raw`<p>Calc 3 starts at Chapter 14, but almost every Calc 3 question leans on three things from Chapter 12: dot and cross products, the equation of a plane, and recognising a surface from its equation. This short refresher covers exactly those.</p>`,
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
[String.raw`<p><b>Set the dot product to 0.</b> \(c^2-c+2=0\).</p>`,String.raw`<p><b>Discriminant.</b> \(1-8\lt0\): no real \(c\). They are never perpendicular.</p>`],String.raw`No value of \(c\).`)],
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
String.raw`<p><b>Line.</b> \(\mathbf r=\langle0,0,1\rangle+t\langle1,1,-2\rangle\).</p>`],String.raw`\(\mathbf r(t)=\langle t,t,1-2t\rangle\)`)],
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
[String.raw`<p><b>Set \(z=k\).</b> \(y^2-x^2=k\).</p>`,String.raw`<p>For \(k\ne0\): hyperbolas (opening along \(y\) if \(k\gt0\), along \(x\) if \(k\lt0\)). For \(k=0\): the two lines \(y=\pm x\). A saddle.</p>`],String.raw`Hyperbolas, and the cross \(y=\pm x\) at \(k=0\)`)],
mistakes:[String.raw`Treating \(x^2+y^2+z^2=2z\) as centred at the origin. Complete the square first.`,String.raw`Reading \(z=\sqrt{x^2+y^2}\) as a paraboloid. With a square root it is a cone; \(z=x^2+y^2\) is the paraboloid.`],
check:[Q(String.raw`\(x^2-y^2-z^2=1\) is`,["a hyperboloid of two sheets","a hyperboloid of one sheet","a cone","an ellipsoid"],0,String.raw`All squared, equal to 1, with two minus signs: two sheets (here along the \(x\)-axis, since \(x^2\ge1\)).`,[null,"One sheet has exactly one minus sign.","A cone has 0 on the right-hand side.","An ellipsoid has no minus signs."]),
Q(String.raw`\(x^2+z^2=9\) in 3D space is`,["a cylinder along the y-axis","a circle","a sphere","a cone"],0,String.raw`\(y\) is missing, so the circle \(x^2+z^2=9\) is repeated for every \(y\).`,[null,"In 3D, one equation in three variables is a surface, not a curve.","A sphere needs all three squares.","A cone has squares on both sides with 0 constant."]),
Q(String.raw`In spherical coordinates the cone \(z=\sqrt{x^2+y^2}\) is`,["\\(\\varphi=\\pi/4\\)","\\(\\rho=1\\)","\\(\\theta=\\pi/4\\)","\\(\\rho=\\cos\\varphi\\)"],0,String.raw`\(z=\rho\cos\varphi\) and \(\sqrt{x^2+y^2}=\rho\sin\varphi\), so \(\cos\varphi=\sin\varphi\), \(\varphi=\frac\pi4\).`,[null,"ρ = 1 is the unit sphere.","θ = π/4 is a vertical half-plane, not a cone.","ρ = cos φ is a sphere of radius 1/2 sitting on the origin."])]}
}});
})();
