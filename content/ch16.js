(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
const X=id=>window.EXAMS[id];
EM.chapter(16,{
intro:String.raw`<p>Chapter 16 integrates vector fields: along curves (work, circulation) and across surfaces (flux). The chapter builds to four theorems that all say the same thing: an integral over a boundary equals an integral of a derivative over what is inside. The fundamental theorem for line integrals, Green, Stokes and the divergence theorem. Most Calc 4 exam points come from choosing the right one.</p>`,
sections:{
"16.1":{
idea:String.raw`<p>A vector field attaches an arrow to every point: wind velocity, a force, a flow. Draw a few arrows and you can already see whether it spreads out, swirls, or comes from a potential. Gradient fields, \(\mathbf F=\nabla f\), are the special ones that the whole chapter keeps coming back to.</p>`,
body:String.raw`
<p>A <b>vector field</b> on a region of the plane is \(\mathbf F(x,y)=P(x,y)\mathbf i+Q(x,y)\mathbf j\); in space, \(\mathbf F=P\mathbf i+Q\mathbf j+R\mathbf k\). To sketch one, pick some points and draw the arrow \(\mathbf F\) at each.</p>
<div class="w" data-w="vfield" data-o='{"f":"rot","only":["source","rot","shear","saddle","sink","vortex"],"title":"Vector fields: tap to drop a paddle wheel"}'></div>
<p>The paddle wheel spins where the field has curl (16.5), and the arrows spread out where it has divergence. Keep these six fields in mind; they are the standard examples.</p>
<h3>Gradient fields</h3>
<p>If \(f\) is a function, \(\nabla f\) is a vector field. It points uphill and is perpendicular to the level curves of \(f\).</p>
<div class="def"><span class="lab">Conservative fields</span>
<p>\(\mathbf F\) is <b>conservative</b> if \(\mathbf F=\nabla f\) for some function \(f\), called a <b>potential</b>.</p></div>
<p>Two famous fields: the inverse square field \(\mathbf F=\frac{c\,\mathbf r}{|\mathbf r|^3}\) (gravity, electric fields) is conservative, with potential \(-\frac{c}{|\mathbf r|}\). The field \(\mathbf F_0=\frac{\langle-y,x\rangle}{x^2+y^2}\) circles the origin and is the most important counterexample of the chapter (16.3 and 16.4).</p>`,
formulas:[["Vector field","\\(\\mathbf F=P\\mathbf i+Q\\mathbf j+R\\mathbf k\\)"],["Conservative","\\(\\mathbf F=\\nabla f\\)"],["The field with a hole","\\(\\mathbf F_0=\\frac{-y\\mathbf i+x\\mathbf j}{x^2+y^2}\\)"]],
examples:[
E("Example 1","Sketch a field",String.raw`<p>Describe \(\mathbf F=-y\mathbf i+x\mathbf j\).</p>`,
[String.raw`<p><b>Some arrows.</b> At \((1,0)\): \(\langle0,1\rangle\). At \((0,1)\): \(\langle-1,0\rangle\). At \((-1,0)\): \(\langle0,-1\rangle\).</p>`,
String.raw`<p><b>Pattern.</b> \(\mathbf F\cdot\langle x,y\rangle=0\), so every arrow is perpendicular to the radius, and \(|\mathbf F|=\sqrt{x^2+y^2}\). The field turns counterclockwise round the origin, faster further out: a rigid rotation.</p>`],String.raw`Counterclockwise rotation, speed equal to the distance from the origin`),
E("Example 2","A gradient field",String.raw`<p>Find the gradient field of \(f=x^2y-y^3\).</p>`,
[String.raw`<p><b>A gradient field is the partials of f.</b> \(\nabla f=\langle2xy,\ x^2-3y^2\rangle\).</p>`],String.raw`\(\langle2xy,\ x^2-3y^2\rangle\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the gradient field of \(f=\ln(x+2y)\).</p>`,
[String.raw`<p><b>Partials, by the chain rule.</b> \(\nabla f=\left\langle\frac{1}{x+2y},\frac{2}{x+2y}\right\rangle\).</p>`],String.raw`\(\frac{1}{x+2y}\langle1,2\rangle\)`),
E("Problem 2","",String.raw`<p>Show that \(\mathbf F=\frac{\mathbf r}{|\mathbf r|^3}\) is \(\nabla\left(-\frac{1}{|\mathbf r|}\right)\).</p>`,
[String.raw`<p><b>Differentiate using \(\partial_x\rho=x/\rho\).</b> With \(\rho=\sqrt{x^2+y^2+z^2}\): \(\partial_x(-\rho^{-1})=\rho^{-2}\cdot\frac x\rho=\frac{x}{\rho^3}\), and the same for \(y,z\).</p>`],String.raw`Each component matches.`)],
mistakes:[String.raw`Drawing arrows at the wrong scale and misreading the pattern. The direction matters most; the length only shows relative strength.`],
check:[Q(String.raw`Which field points straight away from the origin everywhere?`,["⟨x, y⟩","⟨−y, x⟩","⟨y, 0⟩","⟨x, −y⟩"],0,String.raw`\(\langle x,y\rangle\) is the position vector itself.`,[null,"That one is perpendicular to the position vector: it rotates.","That one is horizontal everywhere.","That one points out along x but in along y."]),
Q(String.raw`\(\mathbf F\) is conservative means`,["F = ∇f for some f","F is constant","F has no zeros","F points away from the origin"],0,String.raw`That is the definition; \(f\) is a potential.`,[null,"Constant fields are conservative, but most conservative fields aren't constant.","Zeros have nothing to do with it.","That describes direction, not being a gradient."]),
Q(String.raw`Gradient field arrows are`,["perpendicular to the level curves of f","tangent to the level curves of f","always unit vectors","always pointing toward the origin"],0,String.raw`The gradient is perpendicular to level curves (14.6).`,[null,"Along a level curve f doesn't change, so the gradient has no component there.","Their length is the steepest slope.","They point uphill, wherever that is."])]},
"16.2":{
idea:String.raw`<p>A line integral adds something up along a curve. \(\int_Cf\,ds\) adds a function times arc length (mass of a wire). \(\int_C\mathbf F\cdot d\mathbf r\) adds the part of the field along the direction of travel: the work done by a force, or the circulation of a flow. In every case you parametrize the curve and turn it into an ordinary integral.</p>`,
body:String.raw`
<p>Parametrize \(C\) by \(\mathbf r(t)\), \(a\le t\le b\). Then \(ds=|\mathbf r'(t)|\,dt\) and \(d\mathbf r=\mathbf r'(t)\,dt\).</p>
<div class="def"><span class="lab">Line integrals</span>
<p>Of a function: \(\displaystyle\int_Cf\,ds=\int_a^bf(\mathbf r(t))\,|\mathbf r'(t)|\,dt\).</p>
<p>Of a vector field: \(\displaystyle\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_CP\,dx+Q\,dy+R\,dz\).</p></div>
<p>\(\int_Cf\,ds\) does not depend on direction. \(\int_C\mathbf F\cdot d\mathbf r\) does: going the other way flips the sign.</p>
<div class="note"><span class="lab">Standard parametrizations</span><ul><li>Segment from \(\mathbf a\) to \(\mathbf b\): \(\mathbf r=(1-t)\mathbf a+t\mathbf b\), \(0\le t\le1\).</li><li>Circle of radius \(a\), counterclockwise: \(\mathbf r=\langle a\cos t,a\sin t\rangle\), \(0\le t\le2\pi\).</li><li>Graph \(y=g(x)\): \(\mathbf r=\langle x,g(x)\rangle\) with \(x\) as the parameter.</li></ul></div>
<h3>What the sign means</h3>
<p>\(\mathbf F\cdot\mathbf r'\) is positive where the field pushes you along, negative where you move against it. On a closed curve, \(\oint_C\mathbf F\cdot d\mathbf r\) is called the <b>circulation</b>: how much the field flows round the loop.</p>`,
formulas:[["Scalar","\\(\\int_C f\\,ds=\\int_a^b f(\\mathbf r(t))|\\mathbf r'(t)|\\,dt\\)"],["Vector (work)","\\(\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt\\)"],["Reversed curve","\\(\\int_{-C}\\mathbf F\\cdot d\\mathbf r=-\\int_C\\mathbf F\\cdot d\\mathbf r\\)"]],
examples:[
E("Example 1","Mass of a wire",String.raw`<p>Find \(\int_C(2+x^2y)\,ds\), where \(C\) is the upper half of the unit circle.</p>`,
[String.raw`<p><b>Parametrize.</b> \(\mathbf r=\langle\cos t,\sin t\rangle\), \(0\le t\le\pi\), \(|\mathbf r'|=1\).</p>`,
String.raw`<p><b>Integrate.</b> \(\int_0^\pi(2+\cos^2t\sin t)\,dt=2\pi+\left[-\frac{\cos^3t}{3}\right]_0^\pi=2\pi+\frac23\).</p>`],String.raw`\(2\pi+\frac23\)`),
E("Example 2","Work along a curve",String.raw`<p>Find the work done by \(\mathbf F=\langle x^2,-xy\rangle\) along the quarter circle \(\mathbf r=\langle\cos t,\sin t\rangle\), \(0\le t\le\frac\pi2\).</p>`,
[String.raw`<p><b>Field on the curve.</b> \(\mathbf F=\langle\cos^2t,-\cos t\sin t\rangle\), \(\mathbf r'=\langle-\sin t,\cos t\rangle\).</p>`,
String.raw`<p><b>Dot.</b> \(-\cos^2t\sin t-\cos^2t\sin t=-2\cos^2t\sin t\).</p>`,
String.raw`<p><b>Integrate.</b> \(\int_0^{\pi/2}-2\cos^2t\sin t\,dt=\left[\frac23\cos^3t\right]_0^{\pi/2}=-\frac23\).</p>`],String.raw`\(-\frac23\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\int_Cy\,dx+x\,dy\), \(C\) the segment from \((0,0)\) to \((1,2)\).</p>`,
[String.raw`<p><b>Parametrize, then \(\mathbf F\cdot\mathbf r'\).</b> \(\mathbf r=\langle t,2t\rangle\): \(2t\cdot1+t\cdot2=4t\), \(\int_0^14t\,dt=2\).</p>`],String.raw`\(2\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\int_Cxyz\,ds\) along the helix \(\mathbf r=\langle\cos t,\sin t,t\rangle\), \(0\le t\le\frac\pi2\).</p>`,
[String.raw`<p><b>Scalar line integral uses \(|\mathbf r'|\).</b> \(|\mathbf r'|=\sqrt2\). \(\int_0^{\pi/2}t\cos t\sin t\sqrt2\,dt=\frac{\sqrt2}{2}\int_0^{\pi/2}t\sin2t\,dt=\frac{\sqrt2}{2}\cdot\frac\pi4\).</p>`],String.raw`\(\frac{\sqrt2\,\pi}{8}\)`),
E("Problem 3","",String.raw`<p>Find the circulation of \(\mathbf F=\langle-y,x\rangle\) round the circle of radius 3, counterclockwise.</p>`,
[String.raw`<p><b>Parametrize the circle, then \(\mathbf F\cdot\mathbf r'\).</b> \(\mathbf r=\langle3\cos t,3\sin t\rangle\): \(\mathbf F\cdot\mathbf r'=9\sin^2t+9\cos^2t=9\). Integral \(18\pi\).</p>`],String.raw`\(18\pi\)`)],
mistakes:[String.raw`Using \(ds\) in a vector line integral, or \(d\mathbf r\) in a scalar one.`,String.raw`Getting the direction wrong. Check the parametrization runs from the start to the end of \(C\).`],
check:[Q(String.raw`Reversing the direction of \(C\) changes \(\int_C\mathbf F\cdot d\mathbf r\) by`,["a factor of −1","nothing","a factor of 2","it depends on F"],0,String.raw`\(\mathbf r'\) flips sign, so the integral does.`,[null,"That is true for ∫ f ds, not for a vector line integral.","There is no reason to double.","It is always exactly −1."]),
Q(String.raw`\(\int_Cf\,ds\) uses`,["|r'(t)| dt","r'(t) dt","dt alone","F · r'"],0,String.raw`\(ds\) is arc length.`,[null,"That is dr, for vector fields.","dt alone is only right when the speed is 1.","There is no field in a scalar line integral."]),
Q(String.raw`A force always perpendicular to the path does work`,["0","equal to the path length","positive","negative"],0,String.raw`\(\mathbf F\cdot\mathbf r'=0\) all along.`,[null,"The work counts only the part of the force along the path, and that part is 0.","Perpendicular forces neither help nor hurt.","Perpendicular forces neither help nor hurt."])]},
"16.3":{
idea:String.raw`<p>For a gradient field, a line integral depends only on where you start and where you end, not on the path: \(\int_C\nabla f\cdot d\mathbf r=f(\text{end})-f(\text{start})\). So the key skills are: test whether a field is conservative, and if it is, find the potential \(f\).</p>`,
body:String.raw`
<div class="thm"><span class="lab">Fundamental theorem for line integrals</span>
<p>If \(C\) runs from \(A\) to \(B\) and \(f\) has continuous gradient, \[\int_C\nabla f\cdot d\mathbf r=f(B)-f(A).\]</p></div>
<p>So for conservative fields: line integrals are path independent, and every closed loop gives 0.</p>
<h3>Testing whether a field is conservative</h3>
<p>If \(\mathbf F=\langle P,Q\rangle=\nabla f\), then \(P=f_x\), \(Q=f_y\), and by Clairaut \(P_y=f_{xy}=f_{yx}=Q_x\). So \(P_y=Q_x\) is necessary. It is also sufficient on the right kind of domain.</p>
<div class="thm"><span class="lab">The test</span>
<p>On an open, <b>simply connected</b> region (no holes), \(\mathbf F=\langle P,Q\rangle\) is conservative if and only if \(P_y=Q_x\). In 3D, the test is \(\operatorname{curl}\mathbf F=\mathbf 0\) (16.5).</p></div>
<div class="key"><span class="lab">The field with a hole</span>
<p>\(\mathbf F_0=\frac{\langle-y,x\rangle}{x^2+y^2}\) has \(P_y=Q_x\) everywhere except the origin, but \(\oint\mathbf F_0\cdot d\mathbf r=2\pi\) round any circle centred at the origin. It is <b>not</b> conservative on the punctured plane. It is conservative on any half-plane, where it equals \(\nabla\theta\) for a suitable angle function. 2024 and 2025 Calc 4 both built a question round this.</p></div>
<h3>Finding a potential</h3>
<div class="note"><span class="lab">How to find f</span><ol><li>Integrate \(P\) in \(x\): \(f=\int P\,dx+g(y)\).</li><li>Differentiate in \(y\) and set it equal to \(Q\). Solve for \(g'(y)\).</li><li>Integrate \(g'\). In 3D, carry \(h(y,z)\) and repeat with \(z\).</li></ol></div>`,
formulas:[["Fundamental theorem","\\(\\int_C\\nabla f\\cdot d\\mathbf r=f(B)-f(A)\\)"],["Test (2D, no holes)","\\(P_y=Q_x\\)"],["Closed loops","\\(\\oint_C\\nabla f\\cdot d\\mathbf r=0\\)"]],
examples:[
E("Example 1","Test, then find the potential",String.raw`<p>Is \(\mathbf F=\langle3+2xy,\ x^2-3y^2\rangle\) conservative? If so find \(f\), and evaluate \(\int_C\mathbf F\cdot d\mathbf r\) along any curve from \((1,0)\) to \((-1,0)\).</p>`,
[String.raw`<p><b>Test.</b> \(P_y=2x\), \(Q_x=2x\). Equal on the whole plane (no holes): conservative.</p>`,
String.raw`<p><b>Integrate \(P\) in \(x\).</b> \(f=3x+x^2y+g(y)\).</p>`,
String.raw`<p><b>Match \(Q\).</b> \(f_y=x^2+g'(y)=x^2-3y^2\), so \(g=-y^3\). \(f=3x+x^2y-y^3\).</p>`,
String.raw`<p><b>Endpoints.</b> \(f(-1,0)-f(1,0)=-3-3=-6\).</p>`],String.raw`\(f=3x+x^2y-y^3\); integral \(-6\)`),
E("Example 2","A 3D potential",String.raw`<p>Find a potential for \(\mathbf F=\langle y^2,\ 2xy+e^{3z},\ 3ye^{3z}\rangle\).</p>`,
[String.raw`<p><b>From \(P\).</b> \(f=xy^2+g(y,z)\).</p>`,
String.raw`<p><b>From \(Q\).</b> \(f_y=2xy+g_y=2xy+e^{3z}\), so \(g=ye^{3z}+h(z)\).</p>`,
String.raw`<p><b>From \(R\).</b> \(f_z=3ye^{3z}+h'(z)=3ye^{3z}\), so \(h\) is constant.</p>`],String.raw`\(f=xy^2+ye^{3z}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Is \(\mathbf F=\langle x^2y,\ xy^2\rangle\) conservative?</p>`,
[String.raw`<p><b>Test \(P_y=Q_x\).</b> \(P_y=x^2\), \(Q_x=y^2\). Not equal: no.</p>`],String.raw`No`),
E("Problem 2","",String.raw`<p>Evaluate \(\int_C2xe^{y}\,dx+x^2e^y\,dy\) along any path from \((0,0)\) to \((2,\ln3)\).</p>`,
[String.raw`<p><b>Potential.</b> \(f=x^2e^y\) works: \(f_x=2xe^y\), \(f_y=x^2e^y\).</p>`,String.raw`<p><b>Fundamental theorem: end minus start.</b> \(f(2,\ln3)-f(0,0)=4\cdot3=12\).</p>`],String.raw`\(12\)`),
E("Problem 3","",String.raw`<p>Show that \(\oint\mathbf F_0\cdot d\mathbf r=2\pi\) round the unit circle, counterclockwise.</p>`,
[String.raw`<p><b>Compute directly on the circle.</b> \(\mathbf r=\langle\cos t,\sin t\rangle\): \(\mathbf F_0=\langle-\sin t,\cos t\rangle\), and \(\mathbf F_0\cdot\mathbf r'=\sin^2t+\cos^2t=1\). Integral \(2\pi\).</p>`],String.raw`\(2\pi\)`)],
mistakes:[String.raw`Concluding "conservative" from \(P_y=Q_x\) on a region with a hole. Check the domain.`,String.raw`Forgetting the function of integration \(g(y)\) and getting a wrong potential.`],
check:[Q(String.raw`\(P_y=Q_x\) on \(\mathbb R^2\setminus\{(0,0)\}\). Then \(\mathbf F\)`,["may or may not be conservative","is conservative","is not conservative","is zero"],0,String.raw`The punctured plane has a hole. \(\nabla\ln(x^2+y^2)\) passes the test and is conservative; \(\mathbf F_0\) passes it and is not.`,[null,"The test only proves it on a region without holes.","Some such fields are conservative, like ∇ ln(x² + y²).","No reason at all."]),
Q(String.raw`For a conservative field, \(\oint_C\mathbf F\cdot d\mathbf r\) round a closed curve is`,["0","2π","the area inside C","the length of C"],0,String.raw`Start and end are the same point, so \(f(B)-f(A)=0\).`,[null,"2π is what the non-conservative F₀ gives.","Area shows up in Green's theorem for non-conservative fields.","Length has nothing to do with it."]),
Q(String.raw`A potential for \(\langle2x,\ 3\rangle\) is`,["x² + 3y","2x + 3","x² + 3x","2xy"],0,String.raw`\(\partial_x(x^2+3y)=2x\) and \(\partial_y=3\).`,[null,"That's just adding the components; differentiate to check.","Its y-derivative is 0, not 3.","Its x-derivative is 2y, not 2x."])]},
"16.4":{
idea:String.raw`<p>Green's theorem turns a line integral round a closed curve into a double integral over the region inside: \(\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA\). The quantity \(Q_x-P_y\) measures local swirl, and adding up all the little swirls inside gives the circulation round the edge.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Green's theorem</span>
<p>If \(C\) is a positively oriented (counterclockwise) simple closed curve bounding \(D\), and \(P,Q\) have continuous partials on an open region containing \(D\), then \[\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA.\]</p></div>
<p>The conditions matter. The curve must go counterclockwise (region on your left); if it goes clockwise, add a minus sign. And \(P,Q\) must be smooth on all of \(D\), including any point inside.</p>
<figure class="figure"><svg viewBox="0 0 360 195" role="img" aria-label="Region with a counterclockwise outer boundary and a clockwise inner boundary around a hole"><path class="zl" d="M60 120 C30 70 90 20 170 30 C260 40 320 70 290 125 C260 160 100 165 60 120Z"/><circle cx="190" cy="95" r="20" fill="var(--bg)" class="s"/><path class="af" d="M296 100 L302 84 L308 100Z"/><path class="af" d="M180 23 L164 30 L180 37Z"/><path class="af" d="M166 145 L182 152 L166 159Z"/><path class="af" d="M41 82 L48 98 L55 82Z"/><path class="wrf" d="M182 68 L198 75 L182 82Z"/><text x="14" y="18">C, counterclockwise</text><text x="78" y="102" style="font-size:12px">D on your left</text><text x="60" y="188" style="font-size:12px">around a hole, the inner curve goes clockwise</text></svg><figcaption>Walk along \(C\) with the region always on your left. Around a hole that means the inner curve goes clockwise.</figcaption></figure>
<h3>Regions with holes</h3>
<p>Green still works on a region between two curves, if the boundary is oriented with the region on the left: outer curve counterclockwise, inner curve clockwise. This gives the key trick for fields with a singularity:</p>
<div class="key"><span class="lab">Shrinking the loop</span>
<p>If \(Q_x-P_y=0\) everywhere except at a point inside \(C\), then \(\oint_C=\oint_{\text{small circle}}\), both counterclockwise. Compute it on a tiny circle where the integral is easy. That is how you get \(2\pi\) for \(\mathbf F_0\) round any loop enclosing the origin.</p></div>
<h3>Area from a line integral</h3>
<p>Pick \(P,Q\) with \(Q_x-P_y=1\): \(A=\oint_Cx\,dy=-\oint_Cy\,dx=\frac12\oint_C(x\,dy-y\,dx)\).</p>`,
formulas:[["Green","\\(\\oint_C P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA\\)"],["Area","\\(A=\\frac12\\oint_C x\\,dy-y\\,dx\\)"],["Clockwise curve","add a minus sign"]],
examples:[
E("Example 1","A triangle",String.raw`<p>Evaluate \(\oint_Cx^4\,dx+xy\,dy\), where \(C\) is the triangle \((0,0)\to(1,0)\to(0,1)\to(0,0)\).</p>`,
[String.raw`<p><b>Orientation.</b> That order is counterclockwise. Good.</p>`,
String.raw`<p><b>Green.</b> \(Q_x-P_y=y-0=y\).</p>`,
String.raw`<p><b>Double integral.</b> \(\int_0^1\int_0^{1-x}y\,dy\,dx=\int_0^1\frac{(1-x)^2}{2}dx=\frac16\).</p>`],String.raw`\(\frac16\)`),
E("Example 2","Area of an ellipse",String.raw`<p>Find the area inside \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\) with a line integral.</p>`,
[String.raw`<p><b>Area by Green: \(\frac12\oint x\,dy-y\,dx\).</b> \(\mathbf r=\langle a\cos t,b\sin t\rangle\). \(\frac12\oint(x\,dy-y\,dx)=\frac12\int_0^{2\pi}(ab\cos^2t+ab\sin^2t)\,dt=\pi ab\).</p>`],String.raw`\(\pi ab\)`),
E("Example 3","A loop round the hole",String.raw`<p>Find \(\oint_C\mathbf F_0\cdot d\mathbf r\) round the square with corners \((\pm2,\pm2)\), counterclockwise.</p>`,
[String.raw`<p><b>Why not plain Green.</b> \(\mathbf F_0\) is undefined at the origin, which is inside the square.</p>`,
String.raw`<p><b>Shrink the loop.</b> \(Q_x-P_y=0\) away from the origin, so Green on the region between the square and a small circle gives \(\oint_{\text{square}}=\oint_{\text{circle}}\).</p>`,
String.raw`<p><b>On the circle.</b> \(2\pi\) (16.3, Problem 3).</p>`],String.raw`\(2\pi\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\oint_C(3y-e^{\sin x})\,dx+(7x+\sqrt{y^4+1})\,dy\) round the circle \(x^2+y^2=9\), counterclockwise.</p>`,
[String.raw`<p><b>Green.</b> \(Q_x-P_y=7-3=4\). The ugly parts drop out.</p>`,String.raw`<p><b>Constant times the area.</b> \(4\cdot9\pi=36\pi\).</p>`],String.raw`\(36\pi\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\oint_Cy^2\,dx+3xy\,dy\), \(C\) the boundary of the upper half of the ring \(1\le x^2+y^2\le4\), positively oriented.</p>`,
[String.raw`<p><b>Green's integrand.</b> \(Q_x-P_y=3y-2y=y\).</p>`,String.raw`<p><b>Half ring, so polar.</b> \(\int_0^\pi\int_1^2r\sin\theta\,r\,dr\,d\theta=2\cdot\frac73=\frac{14}{3}\).</p>`],String.raw`\(\frac{14}{3}\)`),
E("Problem 3","",String.raw`<p>A loop \(C\) runs clockwise round the unit disk. Find \(\oint_Cx\,dy\).</p>`,
[String.raw`<p><b>Orientation flips the sign.</b> Counterclockwise it would give the area \(\pi\). Clockwise: \(-\pi\).</p>`],String.raw`\(-\pi\)`),
X('x26c4a1'),X('x25c4b1'),X('x24c4p2')],
mistakes:[String.raw`Applying Green to a field with a singularity inside the curve.`,String.raw`Forgetting the minus sign for a clockwise curve.`,String.raw`Writing \(P_y-Q_x\) instead of \(Q_x-P_y\).`],
check:[Q(String.raw`Green's theorem needs \(C\) to be`,["counterclockwise, with the field smooth inside","any closed curve","clockwise","a circle"],0,String.raw`Positive orientation and no singularities inside.`,[null,"Orientation and smoothness inside both matter.","Clockwise gives the negative.","Any simple closed curve works."]),
Q(String.raw`\(\oint_C-y\,dx+x\,dy\) round a counterclockwise curve equals`,["twice the enclosed area","the enclosed area","0","the length of C"],0,String.raw`\(Q_x-P_y=1-(-1)=2\).`,[null,"You need half of this integral to get the area.","It is 0 only for conservative fields; this one isn't.","Green gives an area, not a length."]),
Q(String.raw`For \(\mathbf F_0\), round a loop that does not enclose the origin,`,["the integral is 0","the integral is 2π","Green's theorem cannot be used","the integral is −2π"],0,String.raw`The field is smooth inside such a loop and \(Q_x-P_y=0\), so Green gives 0.`,[null,"2π needs the origin inside.","It can: nothing bad happens inside the loop.","That would be a clockwise loop round the origin."])]},
"16.5":{
idea:String.raw`<p>Two derivatives of a vector field. The <b>curl</b> \(\nabla\times\mathbf F\) is a vector that measures spin: drop a paddle wheel in the flow and it turns round the curl direction. The <b>divergence</b> \(\nabla\cdot\mathbf F\) is a number that measures spreading out: positive where fluid is created (a source), negative where it disappears (a sink).</p>`,
body:String.raw`
<p>Write \(\nabla=\langle\partial_x,\partial_y,\partial_z\rangle\) and use the vector products.</p>
<div class="def"><span class="lab">Curl and divergence</span>
<p>For \(\mathbf F=\langle P,Q,R\rangle\): \[\begin{aligned}\operatorname{curl}\mathbf F&=\nabla\times\mathbf F\\&=\langle R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\rangle,\\\operatorname{div}\mathbf F&=\nabla\cdot\mathbf F=P_x+Q_y+R_z.\end{aligned}\]</p></div>
<div class="w" data-w="vfield" data-o='{"f":"shear","only":["source","rot","shear","saddle","sink","vortex"]}'></div>
<p>The \(\mathbf k\) component of the curl, \(Q_x-P_y\), is exactly the integrand in Green's theorem.</p>
<h3>The facts that get tested</h3>
<div class="thm"><span class="lab">Identities</span>
<ol><li>\(\operatorname{curl}(\nabla f)=\mathbf 0\) (gradient fields don't spin).</li><li>\(\operatorname{div}(\operatorname{curl}\mathbf F)=0\) (a curl field has no sources).</li><li>On all of \(\mathbb R^3\) (or any simply connected region), \(\operatorname{curl}\mathbf F=\mathbf 0\) implies \(\mathbf F\) is conservative.</li></ol></div>
<p>Use them as tests. A field with nonzero divergence cannot be the curl of anything. A field with nonzero curl cannot be a gradient. 2025 Calc 4 A4 was five true-or-false statements built on exactly these facts (it sits in 16.9, since two parts need flux).</p>
<h3>Vector forms of Green</h3>
<p>\(\oint_C\mathbf F\cdot d\mathbf r=\iint_D(\operatorname{curl}\mathbf F)\cdot\mathbf k\,dA\) (circulation), and \(\oint_C\mathbf F\cdot\mathbf n\,ds=\iint_D\operatorname{div}\mathbf F\,dA\) (flux across the curve). These grow into Stokes and the divergence theorem.</p>`,
formulas:[["Curl","\\(\\nabla\\times\\mathbf F=\\langle R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y\\rangle\\)"],["Divergence","\\(\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z\\)"],["Identities","\\(\\nabla\\times\\nabla f=\\mathbf 0,\\quad\\nabla\\cdot(\\nabla\\times\\mathbf F)=0\\)"]],
examples:[
E("Example 1","Compute both",String.raw`<p>For \(\mathbf F=\langle xz,\ xyz,\ -y^2\rangle\), find \(\operatorname{curl}\mathbf F\) and \(\operatorname{div}\mathbf F\).</p>`,
[String.raw`<p><b>Curl.</b> \(R_y-Q_z=-2y-xy\). \(P_z-R_x=x-0=x\). \(Q_x-P_y=yz-0=yz\).</p>`,
String.raw`<p><b>Divergence.</b> \(z+xz+0\).</p>`],String.raw`\(\operatorname{curl}\mathbf F=\langle-y(2+x),\ x,\ yz\rangle\), \(\operatorname{div}\mathbf F=z+xz\)`),
E("Example 2","Is it a curl?",String.raw`<p>Show that \(\mathbf F=\langle xz,\ xyz,\ -y^2\rangle\) is not the curl of any field.</p>`,
[String.raw`<p><b>Use the identity.</b> A curl has zero divergence. Here \(\operatorname{div}\mathbf F=z+xz\ne0\).</p>`],String.raw`Its divergence is not 0.`),
E("Example 3","Conservative in 3D",String.raw`<p>Show \(\mathbf F=\langle y^2z^3,\ 2xyz^3,\ 3xy^2z^2\rangle\) is conservative and find a potential.</p>`,
[String.raw`<p><b>Curl.</b> \(R_y-Q_z=6xyz^2-6xyz^2=0\), \(P_z-R_x=3y^2z^2-3y^2z^2=0\), \(Q_x-P_y=2yz^3-2yz^3=0\). Defined on all of \(\mathbb R^3\): conservative.</p>`,
String.raw`<p><b>Potential.</b> \(f=xy^2z^3\) (check each partial).</p>`],String.raw`\(f=xy^2z^3\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the curl and divergence of \(\mathbf F=\langle e^x\sin y,\ e^y\sin z,\ e^z\sin x\rangle\).</p>`,
[String.raw`<p><b>Curl by the determinant.</b> Curl: \(\langle0-e^y\cos z,\ 0-e^z\cos x,\ 0-e^x\cos y\rangle\).</p>`,String.raw`<p><b>Divergence: matching partials, added.</b> Div: \(e^x\sin y+e^y\sin z+e^z\sin x\).</p>`],String.raw`\(-\langle e^y\cos z,\ e^z\cos x,\ e^x\cos y\rangle\); \(e^x\sin y+e^y\sin z+e^z\sin x\)`),
E("Problem 2","",String.raw`<p>Is there a field \(\mathbf G\) with \(\operatorname{curl}\mathbf G=\langle x,\ y,\ -2z\rangle\)?</p>`,
[String.raw`<p><b>A curl must have zero divergence; check it.</b> Its divergence is \(1+1-2=0\), so the identity does not rule it out. (On \(\mathbb R^3\) a divergence-free field is always a curl, so yes.)</p>`],String.raw`It isn't ruled out; in fact yes`),
E("Problem 3","",String.raw`<p>Find div and curl of \(\mathbf r=\langle x,y,z\rangle\).</p>`,
[String.raw`<p><b>Compute both and read them.</b> Div \(3\), curl \(\mathbf 0\). It spreads out evenly and doesn't spin.</p>`],String.raw`\(3\) and \(\mathbf 0\)`)],
mistakes:[String.raw`Mixing up the order in the curl components. Write the determinant out every time.`,String.raw`Concluding a field is conservative from zero curl on a region with a hole (like the \(z\)-axis removed).`],
check:[Q(String.raw`\(\operatorname{div}(\operatorname{curl}\mathbf F)\) is always`,["0","1","the zero vector","undefined"],0,String.raw`Mixed partials cancel in pairs.`,[null,"No constant other than 0.","div gives a number, not a vector.","It is defined for any C² field."]),
Q(String.raw`A field with \(\operatorname{curl}\mathbf F\ne\mathbf 0\) somewhere is`,["not conservative","conservative","divergence-free","a gradient field"],0,String.raw`Gradients have zero curl everywhere.`,[null,"A conservative field is a gradient, and gradients have zero curl.","Curl and divergence are independent.","Gradients have zero curl."]),
Q(String.raw`Where the divergence is negative, the flow is`,["a sink, fluid disappears","a source","spinning","constant"],0,String.raw`More flows in than out.`,[null,"A source has positive divergence.","Spin is about curl.","Constant fields have zero divergence."])]},
"16.6":{
idea:String.raw`<p>A curve is described by one parameter; a surface by two. \(\mathbf r(u,v)\) sweeps out a surface as \((u,v)\) ranges over a region. The two partial derivatives \(\mathbf r_u\), \(\mathbf r_v\) are tangent to it, their cross product is normal, and its length is how much a small \(du\,dv\) rectangle is stretched. That gives surface area.</p>`,
body:String.raw`
<p>Standard parametrizations to know by heart:</p>
<ul><li>A graph \(z=g(x,y)\): \(\mathbf r=\langle x,y,g(x,y)\rangle\).</li><li>A sphere of radius \(a\): \(\mathbf r=\langle a\sin\varphi\cos\theta,\ a\sin\varphi\sin\theta,\ a\cos\varphi\rangle\).</li><li>A cylinder \(x^2+y^2=a^2\): \(\mathbf r=\langle a\cos\theta,\ a\sin\theta,\ z\rangle\).</li><li>A cone \(z=k\sqrt{x^2+y^2}\): \(\mathbf r=\langle r\cos\theta,\ r\sin\theta,\ kr\rangle\).</li><li>A plane piece over \(D\): the graph form.</li></ul>
<figure class="figure"><svg viewBox="0 0 360 160" role="img" aria-label="Surface patch with tangent vectors r_u and r_v and the normal r_u cross r_v"><path class="zl" d="M40 120 Q120 70 200 95 T330 80 L300 140 Q220 150 150 135 T20 150Z"/><circle class="af" cx="170" cy="112" r="4"/><line class="s" x1="170" y1="112" x2="240" y2="120"/><path d="M240 120 l-9 -6 l1 10Z" fill="var(--ink)"/><line class="s" x1="170" y1="112" x2="140" y2="138"/><path d="M140 138 l3 -10 l7 7Z" fill="var(--ink)"/><line class="a" x1="170" y1="112" x2="175" y2="30"/><path class="af" d="M175 30 l-6 11 l11 0Z"/><text x="244" y="124">r_u</text><text x="112" y="152">r_v</text><text x="184" y="40">r_u × r_v (normal)</text></svg><figcaption>\(\mathbf r_u\) and \(\mathbf r_v\) lie in the surface. Their cross product sticks straight out; its length is the area stretch.</figcaption></figure>
<div class="def"><span class="lab">Surface area</span>
<p>\[A(S)=\iint_D|\mathbf r_u\times\mathbf r_v|\,dA.\]</p>
<p>For a graph, \(\mathbf r_x\times\mathbf r_y=\langle-g_x,-g_y,1\rangle\) and this is the formula from 15.5.</p></div>
<p>Useful lengths: on a sphere of radius \(a\), \(|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sin\varphi\). On a cylinder, \(a\). On the cone \(z=kr\), \(r\sqrt{1+k^2}\).</p>`,
formulas:[["Surface area","\\(A=\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,dA\\)"],["Sphere","\\(|\\mathbf r_\\varphi\\times\\mathbf r_\\theta|=a^2\\sin\\varphi\\)"],["Graph","\\(\\mathbf r_x\\times\\mathbf r_y=\\langle-g_x,-g_y,1\\rangle\\)"]],
examples:[
E("Example 1","Area of a sphere",String.raw`<p>Find the surface area of a sphere of radius \(a\).</p>`,
[String.raw`<p><b>Parametrize.</b> Spherical angles with \(\rho=a\): \(|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sin\varphi\).</p>`,
String.raw`<p><b>Integrate.</b> \(\int_0^{2\pi}\int_0^\pi a^2\sin\varphi\,d\varphi\,d\theta=4\pi a^2\).</p>`],String.raw`\(4\pi a^2\)`),
E("Example 2","A helicoid",String.raw`<p>Find the area of the helicoid \(\mathbf r=\langle u\cos v,u\sin v,v\rangle\), \(0\le u\le1\), \(0\le v\le\pi\).</p>`,
[String.raw`<p><b>Tangents.</b> \(\mathbf r_u=\langle\cos v,\sin v,0\rangle\), \(\mathbf r_v=\langle-u\sin v,u\cos v,1\rangle\).</p>`,
String.raw`<p><b>Cross product.</b> \(\langle\sin v,-\cos v,u\rangle\), length \(\sqrt{1+u^2}\).</p>`,
String.raw`<p><b>Integrate.</b> \(\pi\int_0^1\sqrt{1+u^2}\,du=\frac\pi2\left(\sqrt2+\ln(1+\sqrt2)\right)\).</p>`],String.raw`\(\frac\pi2\left(\sqrt2+\ln(1+\sqrt2)\right)\)`)],
problems:[
E("Problem 1","",String.raw`<p>Parametrize the part of the plane \(x+y+z=1\) in the first octant and find its area.</p>`,
[String.raw`<p><b>Parametrize the plane as a graph.</b> \(\mathbf r=\langle x,y,1-x-y\rangle\) over the triangle \(x,y\ge0\), \(x+y\le1\).</p>`,String.raw`<p><b>Constant stretch factor times shadow area.</b> \(|\langle1,1,1\rangle|=\sqrt3\), shadow area \(\frac12\): area \(\frac{\sqrt3}{2}\).</p>`],String.raw`\(\frac{\sqrt3}{2}\)`),
E("Problem 2","",String.raw`<p>Find the area of the part of the cylinder \(x^2+y^2=4\) between \(z=0\) and \(z=3\).</p>`,
[String.raw`<p><b>Parametrize the cylinder.</b> \(\mathbf r=\langle2\cos\theta,2\sin\theta,z\rangle\): length factor 2.</p>`,String.raw`<p><b>Integrate the stretch factor.</b> \(\int_0^{2\pi}\int_0^32\,dz\,d\theta=12\pi\).</p>`],String.raw`\(12\pi\)`)],
mistakes:[String.raw`Forgetting the parameter ranges, or using ones that cover the surface twice.`,String.raw`Computing \(|\mathbf r_u|\,|\mathbf r_v|\) instead of \(|\mathbf r_u\times\mathbf r_v|\).`],
check:[Q(String.raw`\(\mathbf r_u\times\mathbf r_v\) is`,["normal to the surface","tangent to the surface","always a unit vector","zero"],0,String.raw`Both \(\mathbf r_u\) and \(\mathbf r_v\) are tangent, so their cross product is normal.`,[null,"Each factor is tangent; the cross product is perpendicular to both.","Its length is the area stretch factor, which varies.","Only at bad points of the parametrization."]),
Q(String.raw`On a sphere of radius \(a\), \(dS=\)`,["\\(a^2\\sin\\varphi\\,d\\varphi\\,d\\theta\\)","\\(a\\,d\\varphi\\,d\\theta\\)","\\(\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\\)","\\(d\\varphi\\,d\\theta\\)"],0,String.raw`It is the spherical volume element with \(d\rho\) removed and \(\rho=a\).`,[null,"That misses a factor a sin φ.","That is dV, a volume element.","The patches near the equator are bigger than near the poles."]),
Q(String.raw`The graph \(z=g(x,y)\) has \(\mathbf r_x\times\mathbf r_y=\)`,["⟨−g_x, −g_y, 1⟩","⟨g_x, g_y, 1⟩","⟨1, 1, g⟩","⟨g_x, g_y, 0⟩"],0,String.raw`\(\mathbf r_x=\langle1,0,g_x\rangle\), \(\mathbf r_y=\langle0,1,g_y\rangle\).`,[null,"Check the signs of the cross product.","g itself doesn't appear.","The z component is 1."])]},
"16.7":{
idea:String.raw`<p>A surface integral adds up over a surface. \(\iint_Sf\,dS\) adds a function times area. \(\iint_S\mathbf F\cdot d\mathbf S\), the <b>flux</b>, adds the part of the field passing straight through the surface: how much fluid crosses it per unit time. For flux you must choose which side counts as positive, the orientation.</p>`,
body:String.raw`
<p>The recipe is the same as for a line integral: parametrize the surface by \(\mathbf r(u,v)\), work on the flat parameter region \(D\) instead, and pay the stretching factor \(|\mathbf r_u\times\mathbf r_v|\) from 16.6.</p>
<div class="def"><span class="lab">Surface integrals</span>
<p>Of a function: \(\displaystyle\iint_Sf\,dS=\iint_Df(\mathbf r(u,v))\,|\mathbf r_u\times\mathbf r_v|\,dA\).</p>
<p>Flux of a field: \(\displaystyle\iint_S\mathbf F\cdot d\mathbf S=\iint_S\mathbf F\cdot\mathbf n\,dS=\iint_D\mathbf F(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,dA\), with \(\mathbf r_u\times\mathbf r_v\) pointing the chosen way.</p></div>
<p>Notice the flux formula has no length: \(\mathbf n\,dS=(\mathbf r_u\times\mathbf r_v)\,dA\) because the length in \(dS\) cancels the length in \(\mathbf n\).</p>
<h3>Orientation</h3>
<p>"Upward" means the normal has positive \(z\) component; for a closed surface "outward" is the standard. If your \(\mathbf r_u\times\mathbf r_v\) points the wrong way, swap the order or put in a minus sign.</p>
<div class="note"><span class="lab">Flux through a graph \(z=g(x,y)\), upward</span>
<p>\(\displaystyle\iint_S\mathbf F\cdot d\mathbf S=\iint_D(-Pg_x-Qg_y+R)\,dA\).</p></div>
<div class="key"><span class="lab">Spot a flux in disguise</span>
<p>An integral like \(\iint_S\frac{xyz}{\sqrt{4x^2+4y^2+1}}\,dS\) on \(z=4-x^2-y^2\) is really \(\iint\mathbf F\cdot\mathbf n\,dS\) for a simple \(\mathbf F\), because \(\mathbf n=\frac{\langle2x,2y,1\rangle}{\sqrt{4x^2+4y^2+1}}\). 2024 Calc 4 Problem 4 then used the divergence theorem (16.9).</p></div>`,
formulas:[["Scalar","\\(\\iint_S f\\,dS=\\iint_D f\\,|\\mathbf r_u\\times\\mathbf r_v|\\,dA\\)"],["Flux","\\(\\iint_S\\mathbf F\\cdot d\\mathbf S=\\iint_D\\mathbf F\\cdot(\\mathbf r_u\\times\\mathbf r_v)\\,dA\\)"],["Graph, upward","\\(\\iint_D(-Pg_x-Qg_y+R)\\,dA\\)"]],
examples:[
E("Example 1","A scalar surface integral",String.raw`<p>Evaluate \(\iint_Sz\,dS\) over the upper unit hemisphere.</p>`,
[String.raw`<p><b>Parametrize.</b> Spherical with \(\rho=1\): \(z=\cos\varphi\), \(dS=\sin\varphi\,d\varphi\,d\theta\).</p>`,
String.raw`<p><b>Integrate.</b> \(\int_0^{2\pi}\int_0^{\pi/2}\cos\varphi\sin\varphi\,d\varphi\,d\theta=2\pi\cdot\frac12=\pi\).</p>`],String.raw`\(\pi\)`),
E("Example 2","Flux through a sphere",String.raw`<p>Find the outward flux of \(\mathbf F=\langle z,y,x\rangle\) through the unit sphere.</p>`,
[String.raw`<p><b>Normal.</b> On the unit sphere \(\mathbf n=\langle x,y,z\rangle\).</p>`,
String.raw`<p><b>Dot.</b> \(\mathbf F\cdot\mathbf n=2xz+y^2\).</p>`,
String.raw`<p><b>Symmetry.</b> \(\iint xz\,dS=0\) (odd in \(x\)). \(\iint y^2\,dS=\frac13\iint(x^2+y^2+z^2)\,dS=\frac13\cdot4\pi\).</p>`],String.raw`\(\frac{4\pi}{3}\)`),
E("Example 3","Flux through a graph",String.raw`<p>Find the upward flux of \(\mathbf F=\langle x,y,z\rangle\) through \(z=1-x^2-y^2\), \(z\ge0\).</p>`,
[String.raw`<p><b>Formula.</b> \(g_x=-2x\), \(g_y=-2y\): \(-P g_x-Qg_y+R=2x^2+2y^2+1-x^2-y^2=1+x^2+y^2\).</p>`,
String.raw`<p><b>Polar.</b> \(\int_0^{2\pi}\int_0^1(1+r^2)r\,dr\,d\theta=2\pi\cdot\frac34=\frac{3\pi}{2}\).</p>`],String.raw`\(\frac{3\pi}{2}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\iint_Sx^2\,dS\) over the unit sphere.</p>`,
[String.raw`<p><b>Use symmetry, then \(x^2+y^2+z^2=1\) on the sphere.</b> By symmetry it is \(\frac13\iint(x^2+y^2+z^2)\,dS=\frac13\cdot4\pi\).</p>`],String.raw`\(\frac{4\pi}{3}\)`),
E("Problem 2","",String.raw`<p>Find the flux of \(\mathbf F=\langle0,0,z\rangle\) upward through the square \(0\le x,y\le1\) at height \(z=2\).</p>`,
[String.raw`<p><b>Flat surface, constant normal.</b> \(\mathbf n=\mathbf k\), \(\mathbf F\cdot\mathbf n=2\), area 1. Flux \(2\).</p>`],String.raw`\(2\)`),
X('x24c4p1')],
mistakes:[String.raw`Using \(|\mathbf r_u\times\mathbf r_v|\) in a flux integral. Flux uses the vector itself.`,String.raw`Getting the orientation backwards. Check the sign of the \(z\) component (upward) or test a point (outward).`],
check:[Q(String.raw`Flux through a surface measures`,["how much of F passes through it","the work done along its edge","its area","the average of F on it"],0,String.raw`Only the normal component \(\mathbf F\cdot\mathbf n\) carries fluid across.`,[null,"That is a line integral round the boundary.","Area is ∬ 1 dS.","An average needs dividing by the area."]),
Q(String.raw`On the unit sphere, the outward unit normal is`,["⟨x, y, z⟩","⟨−x, −y, −z⟩","k","⟨x, y, 0⟩"],0,String.raw`The radius vector points out and has length 1.`,[null,"That points inward.","That's only right at the north pole.","That has no z component, so it's wrong except on the equator."]),
Q(String.raw`A field tangent to the surface everywhere has flux`,["0","positive","equal to the area","negative"],0,String.raw`\(\mathbf F\cdot\mathbf n=0\).`,[null,"Nothing crosses the surface.","Nothing crosses the surface.","Nothing crosses the surface."])]},
"16.8":{
idea:String.raw`<p>Stokes' theorem is Green's theorem on a curved surface: the circulation of \(\mathbf F\) round the edge of a surface equals the flux of \(\operatorname{curl}\mathbf F\) through the surface. The surprise is that any surface with that edge gives the same answer, so you pick the easiest one, usually a flat disk.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Stokes' theorem</span>
<p>If \(S\) is an oriented surface whose boundary \(C\) is oriented compatibly, \[\oint_C\mathbf F\cdot d\mathbf r=\iint_S\operatorname{curl}\mathbf F\cdot d\mathbf S.\]</p></div>
<p><b>Compatible</b> means: walk along \(C\) with your head pointing along the normal, and the surface is on your left. Seen from above, an upward normal goes with a counterclockwise curve.</p>
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="A dome and a flat disk sharing the same boundary circle, normal pointing up, boundary counterclockwise"><path class="zl" d="M35 130 Q120 0 205 130"/><ellipse class="a" cx="120" cy="130" rx="85" ry="22"/><path class="af" d="M112 146 L127 152 L112 158Z"/><line class="a" x1="120" y1="68" x2="120" y2="22"/><path class="af" d="M120 18 l-6 11 l12 0Z"/><text x="128" y="30">n</text><text x="30" y="166">C counterclockwise from above</text><ellipse class="zl" cx="285" cy="110" rx="60" ry="17"/><path class="af" d="M278 121 L293 127 L278 133Z"/><line class="a" x1="285" y1="110" x2="285" y2="62"/><path class="af" d="M285 58 l-6 11 l12 0Z"/><text x="245" y="150">same C, flat disk</text></svg><figcaption>Both surfaces have the same edge \(C\), so both give the same \(\iint\operatorname{curl}\mathbf F\cdot d\mathbf S\). Pick the flat one.</figcaption></figure>
<h3>Three ways exams use it</h3>
<div class="note"><span class="lab">Patterns</span><ol><li><b>Loop to surface.</b> A hard line integral round a curve becomes an easy flux, often because the curl is simple or constant (2026 Calc 4 A2).</li><li><b>Surface to surface.</b> \(\iint\operatorname{curl}\mathbf F\cdot d\mathbf S\) over a dome equals the same over the flat disk with the same edge (2024 Calc 4 Problem 3).</li><li><b>Open curve: close it.</b> Add a segment to make a closed loop, use Stokes, then subtract the segment you added (2026 Calc 4 B1).</li></ol></div>
<p>When the curve lies on a plane, the flat piece of that plane inside the curve is almost always the surface to use: \(\mathbf n\) is constant there.</p>`,
formulas:[["Stokes","\\(\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S\\operatorname{curl}\\mathbf F\\cdot d\\mathbf S\\)"],["Orientation","upward normal \\(\\leftrightarrow\\) counterclockwise from above"]],
examples:[
E("Example 1","Loop to a flat surface",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf r\) for \(\mathbf F=\langle-y^2,x,z^2\rangle\), where \(C\) is where the plane \(y+z=2\) meets the cylinder \(x^2+y^2=1\), counterclockwise from above.</p>`,
[String.raw`<p><b>Curl.</b> \(\langle0-0,\ 0-0,\ 1+2y\rangle=\langle0,0,1+2y\rangle\).</p>`,
String.raw`<p><b>Surface.</b> The flat ellipse on \(z=2-y\) over the unit disk. Upward \(\mathbf r_x\times\mathbf r_y=\langle0,1,1\rangle\).</p>`,
String.raw`<p><b>Flux of the curl.</b> \(\iint_D(1+2y)\,dA=\pi+0=\pi\) (the \(2y\) part cancels by symmetry).</p>`],String.raw`\(\pi\)`),
E("Example 2","Dome to disk",String.raw`<p>Find \(\iint_S\operatorname{curl}\mathbf F\cdot d\mathbf S\) for \(\mathbf F=\langle xz,yz,xy\rangle\) over the part of the sphere \(x^2+y^2+z^2=4\) inside \(x^2+y^2=1\), above the \(xy\)-plane, oriented upward.</p>`,
[String.raw`<p><b>Edge.</b> \(x^2+y^2=1\) at \(z=\sqrt3\), counterclockwise.</p>`,
String.raw`<p><b>Compute the loop instead.</b> \(\mathbf r=\langle\cos t,\sin t,\sqrt3\rangle\): \(\mathbf F\cdot\mathbf r'=-\sqrt3\cos t\sin t+\sqrt3\sin t\cos t=0\).</p>`],String.raw`\(0\)`)],
problems:[
E("Problem 1","",String.raw`<p>Use Stokes to find \(\oint_C\mathbf F\cdot d\mathbf r\), \(\mathbf F=\langle y,-x,0\rangle\), \(C\) the circle \(x^2+y^2=4\) in \(z=3\), counterclockwise from above.</p>`,
[String.raw`<p><b>Stokes: swap for the flat disk.</b> Curl \(\langle0,0,-2\rangle\). Disk, \(\mathbf n=\mathbf k\): \(-2\cdot4\pi\).</p>`],String.raw`\(-8\pi\)`),
E("Problem 2","",String.raw`<p>Why do the dome and the flat disk in Example 2 give the same flux of the curl?</p>`,
[String.raw`<p><b>Stokes on each.</b> Both equal \(\oint_C\mathbf F\cdot d\mathbf r\) round the same edge with the same orientation.</p>`],String.raw`Stokes: both equal the same loop integral.`),
X('x26c4a2'),X('x26c4b1'),X('x24c4p3'),X('x25c4a3')],
mistakes:[String.raw`Mismatched orientation between the curve and the normal, giving the wrong sign.`,String.raw`Using Stokes on a curve that is not closed without closing it first.`,String.raw`Computing the flux of \(\mathbf F\) instead of the flux of \(\operatorname{curl}\mathbf F\).`],
check:[Q(String.raw`Stokes' theorem relates`,["circulation round C and the flux of curl F through S","flux of F through S and the volume inside","work along any curve and the potential","area and perimeter"],0,String.raw`\(\oint_C\mathbf F\cdot d\mathbf r=\iint_S\operatorname{curl}\mathbf F\cdot d\mathbf S\).`,[null,"That is the divergence theorem.","That is the fundamental theorem for line integrals.","No theorem says that."]),
Q(String.raw`Two surfaces with the same boundary curve and orientation give`,["the same flux of curl F","the same flux of F","the same area","nothing in common"],0,String.raw`Both equal the same line integral.`,[null,"Only for curl F (or divergence-free fields).","Areas can be completely different.","Stokes makes them equal."]),
Q(String.raw`For an upward normal, the boundary should run`,["counterclockwise seen from above","clockwise seen from above","in either direction","along the z-axis"],0,String.raw`Head along the normal, surface on your left.`,[null,"That goes with a downward normal.","The direction changes the sign of the answer.","The boundary is a closed curve on the edge of S."])]},
"16.9":{
idea:String.raw`<p>The divergence theorem says the total flux out of a closed surface equals the total divergence inside: everything that flows out through the skin was produced by the sources inside. It turns a hard flux into an often easy triple integral, and back.</p>`,
body:String.raw`
<div class="thm"><span class="lab">The divergence theorem</span>
<p>If \(E\) is a solid whose boundary surface \(S\) is oriented outward, and \(\mathbf F\) has continuous partials on a region containing \(E\), \[\iint_S\mathbf F\cdot d\mathbf S=\iiint_E\operatorname{div}\mathbf F\,dV.\]</p></div>
<p>Two conditions: the surface must be <b>closed</b>, and \(\mathbf F\) must be smooth <b>everywhere inside</b>.</p>
<h3>Surface not closed: add a lid</h3>
<p>For a flux through a hemisphere or paraboloid, add the flat disk that closes it. Then flux through the open surface = \(\iiint\operatorname{div}\mathbf F\,dV\) − flux through the lid (lid oriented outward, usually \(-\mathbf k\)). 2026 Calc 4 B2 and the mock paper both use this.</p>
<h3>A singularity inside: cut it out</h3>
<p>For the inverse square field \(\mathbf F=\frac{\mathbf r}{|\mathbf r|^3}\), \(\operatorname{div}\mathbf F=0\) away from the origin, but the flux through any sphere round the origin is \(4\pi\). So for a closed surface:</p>
<div class="key"><span class="lab">Flux of the inverse square field</span>
<p>\(0\) if the surface does not enclose the origin; \(4\pi\) if it does (cut out a small sphere and use the theorem on the region in between).</p></div>
<p>This is the 3D version of the field with a hole in 16.3.</p>`,
formulas:[["Divergence theorem","\\(\\iint_S\\mathbf F\\cdot d\\mathbf S=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV\\)"],["Open surface","flux \\(=\\iiint\\nabla\\cdot\\mathbf F\\,dV-\\) lid"],["Inverse square","flux \\(=4\\pi\\) or \\(0\\)"]],
examples:[
E("Example 1","Through a sphere",String.raw`<p>Find the outward flux of \(\mathbf F=\langle x^3,y^3,z^3\rangle\) through the unit sphere.</p>`,
[String.raw`<p><b>Divergence.</b> \(3x^2+3y^2+3z^2=3\rho^2\).</p>`,
String.raw`<p><b>Spherical.</b> \(\iiint3\rho^2\,dV=3\cdot4\pi\int_0^1\rho^4\,d\rho=\frac{12\pi}{5}\).</p>`],String.raw`\(\frac{12\pi}{5}\)`),
E("Example 2","Add a lid",String.raw`<p>Find the upward flux of \(\mathbf F=\langle x,y,1\rangle\) through the paraboloid \(z=1-x^2-y^2\), \(z\ge0\).</p>`,
[String.raw`<p><b>Close it.</b> Add the unit disk \(D\) at \(z=0\), outward normal \(-\mathbf k\).</p>`,
String.raw`<p><b>Volume part.</b> \(\operatorname{div}\mathbf F=2\). Volume under the paraboloid \(=\frac\pi2\) (15.3 Example 2). So \(\iiint2\,dV=\pi\).</p>`,
String.raw`<p><b>Lid.</b> \(\mathbf F\cdot(-\mathbf k)=-1\), flux \(-\pi\).</p>`,
String.raw`<p><b>Subtract.</b> \(\pi-(-\pi)=2\pi\).</p>`],String.raw`\(2\pi\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the outward flux of \(\mathbf F=\langle3x,xy,2xz\rangle\) through the cube \([0,1]^3\).</p>`,
[String.raw`<p><b>Divergence first.</b> \(\operatorname{div}\mathbf F=3+x+2x=3+3x\).</p>`,String.raw`<p><b>Integrate over the cube.</b> \(\int_0^1(3+3x)\,dx=\frac92\).</p>`],String.raw`\(\frac92\)`),
E("Problem 2","",String.raw`<p>Why can't you use the divergence theorem directly for \(\frac{\mathbf r}{|\mathbf r|^3}\) on the unit ball?</p>`,
[String.raw`<p><b>Check the theorem's conditions.</b> The field is undefined at the origin, inside the ball.</p>`],String.raw`It is not defined at the origin.`),
X('x26c4b2'),X('x25c4b2'),X('x24c4p4'),X('x25c4a4')],
mistakes:[String.raw`Using the theorem on a surface that isn't closed. Add the lid and subtract it.`,String.raw`Ignoring a singularity inside the solid.`,String.raw`Orienting the lid upward instead of outward (downward for a bottom lid).`],
check:[Q(String.raw`The divergence theorem needs the surface to be`,["closed, oriented outward","open","flat","a sphere"],0,String.raw`It is about flux out of a solid.`,[null,"For an open surface, close it first.","Any closed surface works.","Any closed surface works."]),
Q(String.raw`For a field with \(\operatorname{div}\mathbf F=0\) everywhere, the flux through any closed surface is`,["0","4π","the volume","undefined"],0,String.raw`The triple integral of 0 is 0.`,[null,"4π comes from the inverse square field, whose divergence fails to exist at the origin.","Only if div F = 1.","It is defined and equal to 0."]),
Q(String.raw`The lid at the bottom of a hemisphere, as part of the closed surface, is oriented`,["downward, −k","upward, k","either way","along the radius"],0,String.raw`Outward from the solid means down on the bottom face.`,[null,"That points into the solid.","Orientation changes the sign.","The lid is flat; its normal is vertical."])]}
}});
})();
