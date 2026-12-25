(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
const X=id=>window.EXAMS[id];
EM.chapter(15,{
intro:String.raw`<p>Chapter 15 adds up a quantity over a region: area, volume, mass, average value. A double integral chops a region into tiny pieces of area \(dA\); a triple integral chops a solid into tiny pieces of volume \(dV\). The calculus is just repeated one-variable integration. The real skill is describing the region with the right limits, and picking coordinates (rectangular, polar, cylindrical, spherical, or your own) that make those limits simple.</p>`,
sections:{
"15.1":{
idea:String.raw`<p>\(\iint_Rf\,dA\) is the volume under the surface \(z=f(x,y)\) above the region \(R\). On a rectangle you compute it by integrating in one variable, then the other, and the order doesn't matter.</p>`,
body:String.raw`
<p>Chop the rectangle \(R=[a,b]\times[c,d]\) into small boxes of area \(\Delta A\), pick a sample point in each, and add \(f\cdot\Delta A\). As the boxes shrink, the sum tends to the <b>double integral</b> \(\iint_Rf\,dA\).</p>
<p>You never compute it from sums. Instead, slice: at each fixed \(x\), the slice has area \(\int_c^df(x,y)\,dy\), and adding up the slices gives the volume.</p>
<div class="thm"><span class="lab">Fubini's theorem</span>
<p>If \(f\) is continuous on \(R=[a,b]\times[c,d]\), \[\begin{aligned}\iint_Rf\,dA&=\int_a^b\int_c^df(x,y)\,dy\,dx\\&=\int_c^d\int_a^bf(x,y)\,dx\,dy.\end{aligned}\]</p></div>
<p>Work from the inside out: the inner integral treats the outer variable as a constant.</p>
<h3>A shortcut for products</h3>
<p>If \(f(x,y)=g(x)h(y)\) on a rectangle, the integral splits into two separate one-variable integrals: \[\begin{aligned}&\iint_Rg(x)h(y)\,dA\\&=\left(\int_a^bg(x)\,dx\right)\left(\int_c^dh(y)\,dy\right).\end{aligned}\] This saves time on exams more often than you'd think (2024 Calc 3 Problem 6(a), 2026 Calc 3 A5).</p>
<h3>Average value</h3>
<p>The average of \(f\) over \(R\) is \(\frac{1}{\text{Area}(R)}\iint_Rf\,dA\), just like \(\frac{1}{b-a}\int_a^bf\,dx\) in one variable.</p>`,
formulas:[["Fubini","\\(\\iint_R f\\,dA=\\int_a^b\\int_c^d f\\,dy\\,dx\\)"],["Product split","\\(\\iint_R g(x)h(y)\\,dA=\\int g\\,dx\\cdot\\int h\\,dy\\)"],["Average value","\\(f_{\\text{ave}}=\\frac{1}{A(R)}\\iint_R f\\,dA\\)"]],
examples:[
E("Example 1","Both orders",String.raw`<p>Evaluate \(\iint_R(x-3y^2)\,dA\) on \(R=[0,2]\times[1,2]\).</p>`,
[String.raw`<p><b>Inner in \(y\).</b> \(\int_1^2(x-3y^2)\,dy=\left[xy-y^3\right]_1^2=(2x-8)-(x-1)=x-7\).</p>`,
String.raw`<p><b>Outer in \(x\).</b> \(\int_0^2(x-7)\,dx=2-14=-12\).</p>`,
String.raw`<p><b>Check the other order.</b> \(\int_0^2(x-3y^2)\,dx=2-6y^2\), then \(\int_1^2(2-6y^2)\,dy=2-14=-12\). Same.</p>`],String.raw`\(-12\)`),
E("Example 2","Pick the easy order",String.raw`<p>Evaluate \(\iint_Ry\sin(xy)\,dA\) on \(R=[1,2]\times[0,\pi]\).</p>`,
[String.raw`<p><b>Which order?</b> Integrating in \(x\) first is easy because \(y\) is a constant multiplier: \(\int_1^2y\sin(xy)\,dx=\left[-\cos(xy)\right]_1^2=\cos y-\cos2y\).</p>`,
String.raw`<p><b>Then \(y\).</b> \(\int_0^\pi(\cos y-\cos2y)\,dy=\left[\sin y-\tfrac12\sin2y\right]_0^\pi=0\).</p>`],String.raw`\(0\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\int_0^1\int_0^2 xe^{y}\,dy\,dx\).</p>`,
[String.raw`<p><b>Product split.</b> \(\int_0^1x\,dx\cdot\int_0^2e^y\,dy=\frac12(e^2-1)\).</p>`],String.raw`\(\frac{e^2-1}{2}\)`),
E("Problem 2","",String.raw`<p>Find the volume under \(z=6-x-2y\) above \([0,1]\times[0,2]\).</p>`,
[String.raw`<p><b>Volume is the integral of the height.</b> \(\int_0^1\int_0^2(6-x-2y)\,dy\,dx=\int_0^1(12-2x-4)\,dx=\int_0^1(8-2x)\,dx=7\).</p>`],String.raw`\(7\)`),
E("Problem 3","",String.raw`<p>Find the average value of \(f=x^2y\) on \([0,3]\times[0,2]\).</p>`,
[String.raw`<p><b>It splits into two one-variable integrals.</b> \(\iint=\int_0^3x^2dx\int_0^2y\,dy=9\cdot2=18\). Area 6.</p>`,String.raw`<p><b>Divide by the area.</b> Average \(3\).</p>`],String.raw`\(3\)`),
{ref:"Exercise 1",title:"Iterated integral",size:"Drill",q:String.raw`<p>Evaluate \(\displaystyle\int_0^2\int_0^3(x^2+y)\,dy\,dx\).</p>`,steps:[String.raw`<p><b>Inner, in \(y\).</b> \(\left[x^2y+\frac{y^2}2\right]_0^3=3x^2+\frac92\).</p>`,String.raw`<p><b>Outer.</b> \(\int_0^2\left(3x^2+\frac92\right)dx=8+9=17\).</p>`],ans:String.raw`\(17\)`},
{ref:"Exercise 2",title:"It splits",size:"Drill",q:String.raw`<p>Evaluate \(\iint_Rxy^2\,dA\), \(R=[0,2]\times[1,3]\).</p>`,steps:[String.raw`<p><b>Product of a function of \(x\) and one of \(y\) on a rectangle.</b> \(\int_0^2x\,dx\cdot\int_1^3y^2\,dy\).</p>`,String.raw`<p><b>Multiply.</b> \(2\cdot\frac{26}3=\frac{52}3\).</p>`],ans:String.raw`\(\frac{52}3\)`},
{ref:"Exercise 3",title:"Volume under a plane",size:"Applied",q:String.raw`<p>Find the volume under \(z=4-x-y\) above \([0,1]\times[0,2]\).</p>`,steps:[String.raw`<p><b>Volume is the integral of the height.</b> \(\int_0^1\int_0^2(4-x-y)\,dy\,dx\).</p>`,String.raw`<p><b>Inner.</b> \(\left[4y-xy-\frac{y^2}2\right]_0^2=6-2x\).</p>`,String.raw`<p><b>Outer.</b> \(\int_0^1(6-2x)\,dx=5\).</p>`],ans:String.raw`\(5\)`},
{ref:"Exercise 4",title:"Pick the easy order",size:"Challenge",q:String.raw`<p>Evaluate \(\iint_Rxe^{xy}\,dA\), \(R=[0,1]\times[0,1]\).</p>`,steps:[String.raw`<p><b>Why \(y\) first.</b> In \(y\), \(xe^{xy}\) is a perfect derivative; in \(x\) you would need parts.</p>`,String.raw`<p><b>Inner.</b> \(\int_0^1xe^{xy}\,dy=\left[e^{xy}\right]_0^1=e^x-1\).</p>`,String.raw`<p><b>Outer.</b> \(\int_0^1(e^x-1)\,dx=e-2\).</p>`],ans:String.raw`\(e-2\)`}],
mistakes:[String.raw`Treating the outer variable as a variable inside the inner integral. It is a constant there.`,String.raw`Splitting \(\iint g(x)h(y)\) into a product on a region that is not a rectangle. The split only works when all limits are constants.`],
check:[Q(String.raw`\(\int_0^1\int_0^1 xy\,dy\,dx\) equals`,["1/4","1/2","1","0"],0,String.raw`\(\int_0^1x\,dx\cdot\int_0^1y\,dy=\frac12\cdot\frac12\).`,[null,"That is only one of the two factors.","Each factor is 1/2, not 1.","The integrand is positive, so the answer is positive."]),
Q(String.raw`When can you swap the order of integration on a rectangle without changing the limits?`,["when f is continuous on the rectangle","only when f is a polynomial","never","only when f(x,y) = f(y,x)"],0,String.raw`Fubini's theorem: continuity is enough, and on a rectangle the limits are the same constants either way.`,[null,"Any continuous f works.","Fubini says you always can for continuous f.","Symmetry isn't needed."]),
Q(String.raw`The average value of \(f\) over \(R\) is`,["the integral divided by the area","the integral times the area","the value at the centre","the integral divided by 2"],0,String.raw`\(f_{\text{ave}}=\frac{1}{A(R)}\iint_Rf\,dA\).`,[null,"Multiplying makes it bigger, not an average.","Only true for special f, like linear functions on symmetric regions.","The divisor is the area, not 2."])]},
"15.2":{
idea:String.raw`<p>Most regions are not rectangles. Describe the region by its edges: for each \(x\), \(y\) runs from a bottom curve to a top curve (vertical strips), or for each \(y\), \(x\) runs from a left curve to a right curve (horizontal strips). Drawing the region is the first step every time.</p>`,
body:String.raw`
<figure class="figure"><svg viewBox="0 0 360 180" role="img" aria-label="Region between y = x squared and y = x with a vertical strip and a horizontal strip"><g transform="translate(30,160)"><line class="m" x1="0" y1="0" x2="140" y2="0"/><line class="m" x1="0" y1="0" x2="0" y2="-140"/><path class="z" d="M0 0 Q60 -60 120 -120 L0 0Z"/><path class="zl" d="M0 0 L120 -120 Q60 0 0 0Z"/><rect class="af" x="66" y="-66" width="6" height="34" opacity=".8"/><text x="60" y="14">x</text><text x="80" y="-90">y = x</text><text x="85" y="-30">y = x²</text></g><g transform="translate(200,160)"><line class="m" x1="0" y1="0" x2="140" y2="0"/><line class="m" x1="0" y1="0" x2="0" y2="-140"/><path class="zl" d="M0 0 L120 -120 Q60 0 0 0Z"/><rect class="af" x="60" y="-63" width="23" height="6" opacity=".8"/><text x="-12" y="-56">y</text><text x="20" y="-100">x = y</text><text x="92" y="-56">x = √y</text></g></svg><figcaption>Left: vertical strips, \(y\) from \(x^2\) to \(x\). Right: horizontal strips, \(x\) from \(y\) to \(\sqrt y\). Same region, same answer.</figcaption></figure>
<div class="def"><span class="lab">Type I and Type II regions</span>
<p>Type I (vertical strips): \(a\le x\le b\), \(g_1(x)\le y\le g_2(x)\), and \[\iint_Df\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx.\]</p>
<p>Type II (horizontal strips): \(c\le y\le d\), \(h_1(y)\le x\le h_2(y)\), and \[\iint_Df\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f\,dx\,dy.\]</p></div>
<p>The outer limits are always constants. The inner limits are the curves, written in terms of the outer variable.</p>
<h3>Reversing the order</h3>
<p>Exams love an integral that is impossible in the given order, like \(\int\sin(x^4)\,dx\) or \(\int e^{y^2}dy\). Reversing the order brings in a factor that makes it possible.</p>
<div class="note"><span class="lab">How to reverse the order</span><ol><li>Read the region from the given limits and sketch it.</li><li>Find the corners (where the curves meet).</li><li>Describe the same region with strips the other way.</li><li>The new inner integral is usually easy now.</li></ol></div>
<h3>Properties</h3>
<p>Integrals add over pieces: if \(D=D_1\cup D_2\) with no overlap, \(\iint_D=\iint_{D_1}+\iint_{D_2}\). And \(\iint_D1\,dA\) is the area of \(D\).</p>`,
formulas:[["Type I","\\(\\int_a^b\\int_{g_1(x)}^{g_2(x)} f\\,dy\\,dx\\)"],["Type II","\\(\\int_c^d\\int_{h_1(y)}^{h_2(y)} f\\,dx\\,dy\\)"],["Area","\\(A(D)=\\iint_D 1\\,dA\\)"]],
examples:[
E("Example 1","Between two curves",String.raw`<p>Evaluate \(\iint_D(x+2y)\,dA\), where \(D\) lies between \(y=2x^2\) and \(y=1+x^2\).</p>`,
[String.raw`<p><b>Where they meet.</b> \(2x^2=1+x^2\), so \(x=\pm1\). Between them \(1+x^2\) is on top.</p>`,
String.raw`<p><b>Inner in \(y\).</b> \(\int_{2x^2}^{1+x^2}(x+2y)\,dy=\left[xy+y^2\right]_{2x^2}^{1+x^2}=x(1-x^2)+(1+x^2)^2-4x^4\).</p>`,
String.raw`<p><b>Simplify.</b> \(=-3x^4-x^3+2x^2+x+1\).</p>`,
String.raw`<p><b>Outer.</b> \(\int_{-1}^1(-3x^4-x^3+2x^2+x+1)\,dx\). Odd powers vanish: \(-\frac65+\frac43+2=\frac{32}{15}\).</p>`],String.raw`\(\frac{32}{15}\)`),
E("Example 2","Reverse an impossible order",String.raw`<p>Evaluate \(\int_0^1\int_x^1\sin(y^2)\,dy\,dx\).</p>`,
[String.raw`<p><b>Why reverse.</b> \(\int\sin(y^2)\,dy\) has no elementary antiderivative.</p>`,
String.raw`<p><b>The region.</b> \(0\le x\le1\), \(x\le y\le1\): the triangle with corners \((0,0)\), \((0,1)\), \((1,1)\).</p>`,
String.raw`<p><b>Horizontal strips.</b> For each \(y\) in \([0,1]\), \(x\) runs from \(0\) to \(y\): \(\int_0^1\int_0^y\sin(y^2)\,dx\,dy=\int_0^1y\sin(y^2)\,dy\).</p>`,
String.raw`<p><b>Now it works.</b> \(\left[-\frac12\cos(y^2)\right]_0^1=\frac{1-\cos1}{2}\).</p>`],String.raw`\(\frac{1-\cos1}{2}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the area between \(y=x\) and \(y=x^2\) two ways.</p>`,
[String.raw`<p><b>Vertical.</b> \(\int_0^1\int_{x^2}^x dy\,dx=\int_0^1(x-x^2)\,dx=\frac16\).</p>`,String.raw`<p><b>Horizontal.</b> \(\int_0^1\int_y^{\sqrt y}dx\,dy=\int_0^1(\sqrt y-y)\,dy=\frac23-\frac12=\frac16\).</p>`],String.raw`\(\frac16\)`),
E("Problem 2","",String.raw`<p>Reverse and evaluate \(\int_0^4\int_{\sqrt x}^2\frac{1}{y^3+1}\,dy\,dx\).</p>`,
[String.raw`<p><b>Region.</b> \(\sqrt x\le y\le2\) means \(x\le y^2\). So \(0\le y\le2\), \(0\le x\le y^2\).</p>`,String.raw`<p><b>Now the inner integral is easy.</b> \(\int_0^2\frac{y^2}{y^3+1}\,dy=\frac13\ln(y^3+1)\Big|_0^2=\frac13\ln9\).</p>`],String.raw`\(\frac{\ln9}{3}=\frac{2\ln3}{3}\)`),
E("Problem 3","",String.raw`<p>Set up \(\iint_Df\,dA\) both ways for the triangle with corners \((0,0)\), \((2,0)\), \((0,4)\).</p>`,
[String.raw`<p><b>Hypotenuse.</b> \(y=4-2x\), or \(x=2-\frac y2\).</p>`,String.raw`<p><b>Same triangle, read the other way.</b> \(\int_0^2\int_0^{4-2x}f\,dy\,dx=\int_0^4\int_0^{2-y/2}f\,dx\,dy\).</p>`],String.raw`\(\int_0^2\int_0^{4-2x}f\,dy\,dx=\int_0^4\int_0^{2-y/2}f\,dx\,dy\)`),
{ref:"Exercise 1",title:"Between two curves",size:"Drill",q:String.raw`<p>Evaluate \(\iint_Dxy\,dA\), \(D\) between \(y=x^2\) and \(y=x\) for \(0\le x\le1\).</p>`,steps:[String.raw`<p><b>Type I: \(y\) from the lower curve to the upper.</b> On \([0,1]\), \(x^2\le x\).</p>`,String.raw`<p><b>Inner.</b> \(\int_{x^2}^xxy\,dy=\frac x2(x^2-x^4)\).</p>`,String.raw`<p><b>Outer.</b> \(\frac12\int_0^1(x^3-x^5)\,dx=\frac12\left(\frac14-\frac16\right)=\frac1{24}\).</p>`],ans:String.raw`\(\frac1{24}\)`},
{ref:"Exercise 2",title:"Reverse the order",size:"Drill",q:String.raw`<p>Reverse the order: \(\displaystyle\int_0^1\int_x^1f\,dy\,dx\).</p>`,steps:[String.raw`<p><b>Sketch.</b> \(x\le y\le1\), \(0\le x\le1\): the triangle above \(y=x\).</p>`,String.raw`<p><b>Read it sideways.</b> For each \(y\) in \([0,1]\), \(x\) runs from 0 to \(y\): \(\int_0^1\int_0^yf\,dx\,dy\).</p>`],ans:String.raw`\(\int_0^1\int_0^yf\,dx\,dy\)`},
{ref:"Exercise 3",title:"Volume over a triangle",size:"Applied",q:String.raw`<p>Find the volume under \(z=x^2+y^2\) over the triangle \(0\le y\le x\le1\).</p>`,steps:[String.raw`<p><b>Set up.</b> \(\int_0^1\int_0^x(x^2+y^2)\,dy\,dx\).</p>`,String.raw`<p><b>Inner.</b> \(x^3+\frac{x^3}3=\frac43x^3\).</p>`,String.raw`<p><b>Outer.</b> \(\frac43\cdot\frac14=\frac13\).</p>`],ans:String.raw`\(\frac13\)`},
{ref:"Exercise 4",title:"Impossible until reversed",size:"Challenge",q:String.raw`<p>Evaluate \(\displaystyle\int_0^1\int_{\sqrt y}^1e^{x^3}\,dx\,dy\).</p>`,steps:[String.raw`<p><b>Why reverse.</b> \(e^{x^3}\) has no elementary antiderivative in \(x\).</p>`,String.raw`<p><b>Region.</b> \(\sqrt y\le x\le1\) means \(0\le y\le x^2\), \(0\le x\le1\).</p>`,String.raw`<p><b>New order.</b> \(\int_0^1\int_0^{x^2}e^{x^3}\,dy\,dx=\int_0^1x^2e^{x^3}\,dx=\frac{e-1}3\).</p>`],ans:String.raw`\(\frac{e-1}3\)`}],
mistakes:[String.raw`Copying the old limits when you reverse the order. The region has to be redrawn and described again.`,String.raw`Putting a variable in the outer limits. The outermost limits must be numbers.`,String.raw`Forgetting to find where the boundary curves cross; those points are the limits.`],
check:[Q(String.raw`In \(\int_0^1\int_{x^2}^{x}f\,dy\,dx\), the region is`,["between y = x² and y = x, for 0 ≤ x ≤ 1","the unit square","below y = x²","the triangle under y = x"],0,String.raw`For each \(x\) in \([0,1]\), \(y\) runs from the parabola up to the line.`,[null,"The y-limits are curves, not 0 and 1.","y starts at x², it doesn't stop there.","The bottom edge is the parabola, not the x-axis."]),
Q(String.raw`Reversing \(\int_0^1\int_0^{x}f\,dy\,dx\) gives`,["\\(\\int_0^1\\int_y^1f\\,dx\\,dy\\)","\\(\\int_0^1\\int_0^yf\\,dx\\,dy\\)","\\(\\int_0^x\\int_0^1f\\,dx\\,dy\\)","\\(\\int_0^1\\int_0^1f\\,dx\\,dy\\)"],0,String.raw`The region is the triangle below \(y=x\). A horizontal strip at height \(y\) runs from the line \(x=y\) to \(x=1\).`,[null,"That is the triangle above the line y = x, the other half of the square.","Outer limits must be constants.","That is the whole square."]),
Q(String.raw`Why reverse the order in \(\int_0^1\int_y^1e^{x^2}dx\,dy\)?`,["e^{x²} has no elementary antiderivative in x","the region is a rectangle","the answer would be negative","Fubini requires it"],0,String.raw`Reversing gives \(\int_0^1\int_0^xe^{x^2}dy\,dx=\int_0^1xe^{x^2}dx\), which a substitution finishes.`,[null,"The region is a triangle, not a rectangle.","The sign has nothing to do with it.","Fubini allows either order; this is about which one you can actually do."])]},
"15.3":{
idea:String.raw`<p>Disks, rings, wedges and circles centred on an axis are awkward in \(x\) and \(y\) but simple in polar coordinates. The one thing to remember: a small polar box has area \(r\,dr\,d\theta\), not \(dr\,d\theta\). That extra \(r\) is in every polar integral.</p>`,
body:String.raw`
<p>Polar coordinates: \(x=r\cos\theta\), \(y=r\sin\theta\), \(x^2+y^2=r^2\). A circle \(x^2+y^2=a^2\) is \(r=a\); a ray through the origin is \(\theta=\text{const}\).</p>
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="Polar box with sides dr and r dtheta"><g transform="translate(40,150)"><line class="m" x1="0" y1="0" x2="300" y2="0"/><path class="m" d="M0 0 L240 -110"/><path class="m" d="M0 0 L250 -60"/><path class="zl" d="M160 -38 A165 165 0 0 0 150 -69 L196 -90 A215 215 0 0 1 209 -50Z"/><text x="215" y="-38">dr</text><text x="130" y="-82">r dθ</text><text x="40" y="-8">θ</text></g></svg><figcaption>A polar box is about \(dr\) by \(r\,d\theta\), so \(dA = r\,dr\,d\theta\).</figcaption></figure>
<p>A small box between radii \(r\) and \(r+dr\) and angles \(\theta\) and \(\theta+d\theta\) is nearly a rectangle with sides \(dr\) and \(r\,d\theta\) (arc length is radius times angle). So its area is \(r\,dr\,d\theta\).</p>
<div class="def"><span class="lab">Double integrals in polar coordinates</span>
<p>If \(D\) is \(\alpha\le\theta\le\beta\), \(h_1(\theta)\le r\le h_2(\theta)\), then \[\begin{aligned}&\iint_Df\,dA=\\&\int_\alpha^\beta\int_{h_1(\theta)}^{h_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta.\end{aligned}\]</p></div>
<h3>Circles not centred at the origin</h3>
<p>These come up constantly. Substitute and divide by \(r\):</p>
<ul><li>\(x^2+y^2=2ax\) is \(r=2a\cos\theta\) (a circle of radius \(a\) through the origin, centred on the \(x\)-axis), for \(-\frac\pi2\le\theta\le\frac\pi2\).</li><li>\(x^2+y^2=2ay\) is \(r=2a\sin\theta\), for \(0\le\theta\le\pi\).</li><li>A vertical line \(x=a\) is \(r=a\sec\theta\); a horizontal line \(y=b\) is \(r=b\csc\theta\).</li></ul>
<h3>Area enclosed by a polar curve</h3>
<p>With \(f=1\), the inner integral is \(\frac12h(\theta)^2\), giving the area formula \(A=\frac12\int_\alpha^\beta r^2\,d\theta\).</p>
<div class="key"><span class="lab">When the region has two outer edges</span>
<p>A ray leaves the region through the nearest boundary. If that changes part way round (as for the lens between two circles in 2026 Calc 3 A3), split the \(\theta\) range at the corner and write two integrals.</p></div>`,
formulas:[["Conversion","\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ dA=r\\,dr\\,d\\theta\\)"],["Polar area","\\(A=\\frac12\\int_\\alpha^\\beta r^2\\,d\\theta\\)"],["Off-centre circles","\\(r=2a\\cos\\theta,\\ r=2a\\sin\\theta\\)"],["Lines","\\(x=a:\\ r=a\\sec\\theta;\\ y=b:\\ r=b\\csc\\theta\\)"]],
examples:[
E("Example 1","A ring",String.raw`<p>Evaluate \(\iint_R(3x+4y^2)\,dA\), where \(R\) is the part of the ring \(1\le x^2+y^2\le4\) in the upper half-plane.</p>`,
[String.raw`<p><b>Region in polar.</b> \(1\le r\le2\), \(0\le\theta\le\pi\).</p>`,
String.raw`<p><b>Integrand times \(r\).</b> \((3r\cos\theta+4r^2\sin^2\theta)\,r\).</p>`,
String.raw`<p><b>Inner.</b> \(\int_1^2(3r^2\cos\theta+4r^3\sin^2\theta)\,dr=7\cos\theta+15\sin^2\theta\).</p>`,
String.raw`<p><b>Outer.</b> \(\int_0^\pi(7\cos\theta+15\sin^2\theta)\,d\theta=0+\frac{15\pi}{2}\).</p>`],String.raw`\(\frac{15\pi}{2}\)`),
E("Example 2","Volume under a paraboloid",String.raw`<p>Find the volume below \(z=1-x^2-y^2\) and above \(z=0\).</p>`,
[String.raw`<p><b>Shadow.</b> \(z=0\) when \(x^2+y^2=1\): the unit disk.</p>`,
String.raw`<p><b>Polar.</b> \(\int_0^{2\pi}\int_0^1(1-r^2)\,r\,dr\,d\theta=2\pi\left[\frac{r^2}{2}-\frac{r^4}{4}\right]_0^1=\frac\pi2\).</p>`],String.raw`\(\frac\pi2\)`),
E("Example 3","An off-centre circle",String.raw`<p>Find the volume under \(z=x^2+y^2\) over the disk \(x^2+y^2\le2x\).</p>`,
[String.raw`<p><b>The disk in polar.</b> \(r^2\le2r\cos\theta\), so \(r\le2\cos\theta\), with \(-\frac\pi2\le\theta\le\frac\pi2\).</p>`,
String.raw`<p><b>Set up.</b> \(\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r^2\cdot r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}4\cos^4\theta\,d\theta\).</p>`,
String.raw`<p><b>Evaluate.</b> \(\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta=\frac{3\pi}{8}\), so the volume is \(\frac{3\pi}{2}\).</p>`],String.raw`\(\frac{3\pi}{2}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\int_{-1}^1\int_0^{\sqrt{1-x^2}}e^{x^2+y^2}\,dy\,dx\) by converting to polar.</p>`,
[String.raw`<p><b>Region.</b> The upper half of the unit disk: \(0\le r\le1\), \(0\le\theta\le\pi\).</p>`,String.raw`<p><b>In polar the extra \(r\) makes it integrable.</b> \(\int_0^\pi\int_0^1e^{r^2}r\,dr\,d\theta=\pi\cdot\frac{e-1}{2}\).</p>`],String.raw`\(\frac{\pi(e-1)}{2}\)`),
E("Problem 2","",String.raw`<p>Find the area of one petal of \(r=\cos3\theta\).</p>`,
[String.raw`<p><b>One petal.</b> \(\cos3\theta\ge0\) for \(-\frac\pi6\le\theta\le\frac\pi6\).</p>`,String.raw`<p><b>Polar area of one petal.</b> \(\frac12\int_{-\pi/6}^{\pi/6}\cos^23\theta\,d\theta=\frac12\cdot\frac\pi6=\frac{\pi}{12}\).</p>`],String.raw`\(\frac{\pi}{12}\)`),
E("Problem 3","",String.raw`<p>Find the area inside \(r=1+\cos\theta\) and outside \(r=1\).</p>`,
[String.raw`<p><b>Where the cardioid is outside.</b> \(1+\cos\theta\ge1\) when \(\cos\theta\ge0\): \(-\frac\pi2\le\theta\le\frac\pi2\).</p>`,String.raw`<p><b>Outer radius squared minus inner.</b> \(\frac12\int_{-\pi/2}^{\pi/2}\left((1+\cos\theta)^2-1\right)d\theta=\frac12\int_{-\pi/2}^{\pi/2}(2\cos\theta+\cos^2\theta)\,d\theta=\frac12\left(4+\frac\pi2\right)=2+\frac\pi4\).</p>`],String.raw`\(2+\frac\pi4\)`),
{ref:"Exercise 1",title:"Over a disk",size:"Drill",q:String.raw`<p>Evaluate \(\iint_D(x^2+y^2)\,dA\), \(D\): \(x^2+y^2\le4\).</p>`,steps:[String.raw`<p><b>Polar.</b> \(x^2+y^2=r^2\), \(dA=r\,dr\,d\theta\).</p>`,String.raw`<p><b>Integrate.</b> \(\int_0^{2\pi}\int_0^2r^3\,dr\,d\theta=2\pi\cdot4=8\pi\).</p>`],ans:String.raw`\(8\pi\)`},
{ref:"Exercise 2",title:"Half disk",size:"Drill",q:String.raw`<p>Evaluate \(\iint_Dy\,dA\), \(D\) the upper half of \(x^2+y^2\le9\).</p>`,steps:[String.raw`<p><b>Polar limits.</b> \(0\le r\le3\), \(0\le\theta\le\pi\).</p>`,String.raw`<p><b>Integrate.</b> \(\int_0^\pi\sin\theta\,d\theta\int_0^3r^2\,dr=2\cdot9=18\).</p>`],ans:String.raw`\(18\)`},
{ref:"Exercise 3",title:"A dome",size:"Applied",q:String.raw`<p>Find the volume under \(z=4-x^2-y^2\) and above the \(xy\)-plane.</p>`,steps:[String.raw`<p><b>Shadow.</b> \(z\ge0\) where \(r\le2\).</p>`,String.raw`<p><b>Integrate the height.</b> \(\int_0^{2\pi}\int_0^2(4-r^2)r\,dr\,d\theta=2\pi(8-4)=8\pi\).</p>`],ans:String.raw`\(8\pi\)`},
{ref:"Exercise 4",title:"Over the whole plane",size:"Challenge",q:String.raw`<p>Evaluate \(\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dA\).</p>`,steps:[String.raw`<p><b>Polar over a disk of radius \(a\), then let \(a\to\infty\).</b> \(\int_0^{2\pi}\int_0^ae^{-r^2}r\,dr\,d\theta=\pi(1-e^{-a^2})\).</p>`,String.raw`<p><b>Limit.</b> \(\pi\). (Taking a square root gives \(\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi\).)</p>`],ans:String.raw`\(\pi\)`},
X('x26c3a3'),X('x26c3a4'),X('x24c3p5'),X('x25c3a4')],
mistakes:[String.raw`Leaving out the factor \(r\) in \(dA=r\,dr\,d\theta\).`,String.raw`Using \(0\le\theta\le2\pi\) for \(r=2\cos\theta\). That traces the circle twice; use \(-\frac\pi2\) to \(\frac\pi2\).`,String.raw`Not splitting the \(\theta\) range when the outer boundary changes from one curve to another.`],
check:[Q(String.raw`In polar coordinates, \(dA=\)`,["\\(r\\,dr\\,d\\theta\\)","\\(dr\\,d\\theta\\)","\\(r^2\\,dr\\,d\\theta\\)","\\(r\\sin\\theta\\,dr\\,d\\theta\\)"],0,String.raw`A polar box is \(dr\) by \(r\,d\theta\).`,[null,"Without the r the outer boxes would count the same as the inner ones, but they're bigger.","r² is part of dV in spherical, not dA in polar.","There is no sin θ in dA."]),
Q(String.raw`The circle \(x^2+y^2=4y\) in polar is`,["\\(r=4\\sin\\theta\\)","\\(r=4\\cos\\theta\\)","\\(r=2\\)","\\(r=4\\)"],0,String.raw`\(r^2=4r\sin\theta\), so \(r=4\sin\theta\): radius 2, centred at \((0,2)\).`,[null,"That is x² + y² = 4x, centred on the x-axis.","r = 2 is a circle centred at the origin.","r = 4 has radius 4."]),
Q(String.raw`\(\int_0^{2\pi}\int_0^3r\,dr\,d\theta\) is`,["the area of a disk of radius 3","the circumference of a circle of radius 3","the volume of a sphere","zero"],0,String.raw`\(2\pi\cdot\frac92=9\pi=\pi\cdot3^2\).`,[null,"The circumference is 6π; this is 9π.","There are only two integrals, so it is an area.","The integrand r is positive."])]},
"15.4":{
idea:String.raw`<p>Change the integrand and the same double integral measures something else. A density \(\rho(x,y)\) gives mass; \(x\rho\) and \(y\rho\) give moments, and dividing moments by mass gives the centre of mass, the balance point.</p>`,
body:String.raw`
<p>Think of a thin plate shaped like \(D\), with density \(\rho(x,y)\) (mass per unit area). A small piece of area \(dA\) has mass \(\rho\,dA\). Add them up.</p>
<div class="def"><span class="lab">Mass and centre of mass</span>
<p>\[\begin{aligned}m&=\iint_D\rho\,dA,\\M_y&=\iint_Dx\rho\,dA,\qquad M_x=\iint_Dy\rho\,dA,\end{aligned}\]
\[\bar x=\frac{M_y}{m},\qquad\bar y=\frac{M_x}{m}.\]</p>
<p>Careful with the names: \(M_y\) (moment about the \(y\)-axis) uses \(x\), because \(x\) is the distance from the \(y\)-axis.</p></div>
<p>Use symmetry first. If the region and the density are symmetric about a line, the centre of mass lies on that line, and you can skip that coordinate.</p>
<h3>Moments of inertia and probability</h3>
<p>The moment of inertia about the origin is \(I_0=\iint_D(x^2+y^2)\rho\,dA\) (distance squared times mass). A joint density \(f(x,y)\ge0\) with \(\iint f=1\) gives probabilities: \(P((X,Y)\in D)=\iint_Df\,dA\).</p>
<p>The same formulas, with a triple integral, give the centre of mass of a solid (15.6 to 15.8). 2026 Calc 3 B3 asked for one.</p>`,
formulas:[["Mass","\\(m=\\iint_D\\rho\\,dA\\)"],["Centre of mass","\\(\\bar x=\\frac1m\\iint x\\rho\\,dA,\\ \\bar y=\\frac1m\\iint y\\rho\\,dA\\)"],["Moment of inertia","\\(I_0=\\iint(x^2+y^2)\\rho\\,dA\\)"]],
examples:[
E("Example 1","A triangular plate",String.raw`<p>A plate fills the triangle with vertices \((0,0)\), \((1,0)\), \((0,2)\), with density \(\rho=1+3x+y\). Find its mass and centre of mass.</p>`,
[String.raw`<p><b>Region.</b> \(0\le x\le1\), \(0\le y\le2-2x\).</p>`,
String.raw`<p><b>Mass.</b> \(\int_0^1\int_0^{2-2x}(1+3x+y)\,dy\,dx=\int_0^1\left[(1+3x)(2-2x)+\frac{(2-2x)^2}{2}\right]dx=\frac83\).</p>`,
String.raw`<p><b>Moments.</b> \(M_y=\iint x\rho\,dA=1\) and \(M_x=\iint y\rho\,dA=\frac{11}{6}\) (same limits).</p>`,
String.raw`<p><b>Divide.</b> \(\bar x=\frac{1}{8/3}=\frac38\), \(\bar y=\frac{11/6}{8/3}=\frac{11}{16}\).</p>`],String.raw`\(m=\frac83\), centre \(\left(\frac38,\frac{11}{16}\right)\)`),
E("Example 2","Use symmetry",String.raw`<p>Find the centre of mass of the half disk \(x^2+y^2\le1\), \(y\ge0\), with constant density 1.</p>`,
[String.raw`<p><b>Symmetry.</b> The half disk is symmetric about the \(y\)-axis, so \(\bar x=0\).</p>`,
String.raw`<p><b>Mass.</b> Half the unit disk: \(\frac\pi2\).</p>`,
String.raw`<p><b>Moment.</b> \(\int_0^\pi\int_0^1r\sin\theta\cdot r\,dr\,d\theta=\frac13\cdot2=\frac23\).</p>`,
String.raw`<p><b>Divide.</b> \(\bar y=\frac{2/3}{\pi/2}=\frac{4}{3\pi}\approx0.42\).</p>`],String.raw`\(\left(0,\frac{4}{3\pi}\right)\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the mass of the square \([0,1]^2\) with density \(\rho=xy\).</p>`,
[String.raw`<p><b>Mass is the integral of density; it splits.</b> \(\int_0^1x\,dx\int_0^1y\,dy=\frac14\).</p>`],String.raw`\(\frac14\)`),
E("Problem 2","",String.raw`<p>Find \(I_0\) for the unit disk with density 1.</p>`,
[String.raw`<p><b>Moment of inertia about the centre, in polar.</b> \(\int_0^{2\pi}\int_0^1r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac14=\frac\pi2\).</p>`],String.raw`\(\frac\pi2\)`),
E("Problem 3","",String.raw`<p>\(f(x,y)=6e^{-2x-3y}\) for \(x,y\ge0\) is a joint density. Find \(P(X\le1,\ Y\le1)\).</p>`,
[String.raw`<p><b>Independent, so the probability splits.</b> It splits: \(\int_0^12e^{-2x}dx\cdot\int_0^13e^{-3y}dy=(1-e^{-2})(1-e^{-3})\).</p>`],String.raw`\((1-e^{-2})(1-e^{-3})\approx0.82\)`),
{ref:"Exercise 1",title:"Mass",size:"Drill",q:String.raw`<p>Find the mass of the lamina \([0,2]\times[0,1]\) with density \(\rho=1+x\).</p>`,steps:[String.raw`<p><b>Mass is the integral of density.</b> \(\int_0^2\int_0^1(1+x)\,dy\,dx=\int_0^2(1+x)\,dx=4\).</p>`],ans:String.raw`\(4\)`},
{ref:"Exercise 2",title:"Centroid of a triangle",size:"Drill",q:String.raw`<p>Find the centre of mass of the triangle with vertices \((0,0)\), \((2,0)\), \((0,2)\) and constant density.</p>`,steps:[String.raw`<p><b>Area.</b> 2.</p>`,String.raw`<p><b>Moment.</b> \(\int_0^2\int_0^{2-x}x\,dy\,dx=\int_0^2x(2-x)\,dx=\frac43\), so \(\bar x=\frac{4/3}2=\frac23\).</p>`,String.raw`<p><b>Symmetry.</b> \(\bar y=\frac23\) too.</p>`],ans:String.raw`\(\left(\frac23,\frac23\right)\)`},
{ref:"Exercise 3",title:"Heavier away from the centre",size:"Applied",q:String.raw`<p>A quarter disk \(x^2+y^2\le4\), \(x,y\ge0\), has density equal to the distance from the origin. Find its centre of mass.</p>`,steps:[String.raw`<p><b>Mass, in polar.</b> \(\int_0^{\pi/2}\int_0^2r\cdot r\,dr\,d\theta=\frac\pi2\cdot\frac83=\frac{4\pi}3\).</p>`,String.raw`<p><b>Moment about the \(y\)-axis.</b> \(\int_0^{\pi/2}\int_0^2(r\cos\theta)r\cdot r\,dr\,d\theta=1\cdot4=4\).</p>`,String.raw`<p><b>Divide, then use symmetry.</b> \(\bar x=\frac{4}{4\pi/3}=\frac3\pi\), and \(\bar y=\frac3\pi\).</p>`],ans:String.raw`\(\left(\frac3\pi,\frac3\pi\right)\)`},
{ref:"Exercise 4",title:"Moment of inertia",size:"Challenge",q:String.raw`<p>Find \(I_x\) for the rectangle \([0,a]\times[0,b]\) with constant density \(k\).</p>`,steps:[String.raw`<p><b>\(I_x\) weighs each piece by its squared distance to the \(x\)-axis.</b> \(\iint y^2k\,dA\).</p>`,String.raw`<p><b>Integrate.</b> \(k\int_0^a dx\int_0^by^2\,dy=\frac{kab^3}3\), which is \(\frac13mb^2\).</p>`],ans:String.raw`\(\frac{kab^3}3\)`}],
mistakes:[String.raw`Swapping \(M_x\) and \(M_y\). \(\bar x\) uses the integral with \(x\) in it.`,String.raw`Forgetting to divide by the mass.`,String.raw`Using symmetry when the density is not symmetric.`],
check:[Q(String.raw`\(\bar x\) for a plate is`,["\\(\\frac1m\\iint x\\rho\\,dA\\)","\\(\\frac1m\\iint y\\rho\\,dA\\)","\\(\\iint x\\,dA\\)","\\(\\frac1A\\iint\\rho\\,dA\\)"],0,String.raw`Weight each piece by its \(x\)-coordinate, then divide by the total mass.`,[null,"That is ȳ.","You must include ρ and divide by the mass.","That is the average density."]),
Q(String.raw`A plate is symmetric about the y-axis but its density is \(\rho=1+x\). Then`,["you cannot conclude x̄ = 0","x̄ = 0","ȳ = 0","the centre is the origin"],0,String.raw`The density is heavier on the right, so the balance point shifts right.`,[null,"Symmetry of the shape isn't enough; the density must be symmetric too.","Nothing here is about the x-axis.","There is no reason for either coordinate to be 0."]),
Q(String.raw`The mass of a plate with density 1 equals`,["its area","its perimeter","1","its moment of inertia"],0,String.raw`\(\iint_D1\,dA\) is the area.`,[null,"Perimeter is a length, not an integral over the region.","Only if the area happens to be 1.","That has an extra distance squared factor."])]},
"15.5":{
idea:String.raw`<p>The area of a curved surface \(z=f(x,y)\) is bigger than the area of its shadow \(D\), because the surface is tilted. Each small patch is stretched by a factor \(\sqrt{1+f_x^2+f_y^2}\), and the surface area is the integral of that factor over \(D\).</p>`,
body:String.raw`
<p>Above a small rectangle \(dx\) by \(dy\) of the shadow, the surface is close to a small parallelogram in the tangent plane, spanned by \(\langle dx,0,f_x\,dx\rangle\) and \(\langle0,dy,f_y\,dy\rangle\). Its area is the length of their cross product, \(\sqrt{f_x^2+f_y^2+1}\,dx\,dy\).</p>
<div class="def"><span class="lab">Surface area of a graph</span>
<p>\[A=\iint_D\sqrt{1+f_x^2+f_y^2}\,dA.\]</p></div>
<p>The square root is where the difficulty is. For paraboloids, cones and spheres it usually becomes simple in polar coordinates. In 16.6 you will see this as a special case of the parametric surface area formula \(\iint|\mathbf r_u\times\mathbf r_v|\,dA\).</p>
<div class="key"><span class="lab">A shortcut worth knowing</span>
<p>On a cone \(z=k\sqrt{x^2+y^2}\), \(f_x^2+f_y^2=k^2\) is constant, so the area is \(\sqrt{1+k^2}\) times the area of the shadow. 2025 Calc 4 A3 used exactly this with \(k=\sqrt3\), stretch factor \(2\).</p></div>`,
formulas:[["Surface area","\\(A=\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,dA\\)"],["Plane \\(z=ax+by+c\\)","\\(A=\\sqrt{1+a^2+b^2}\\cdot A(D)\\)"]],
examples:[
E("Example 1","A paraboloid cap",String.raw`<p>Find the area of the part of \(z=x^2+y^2\) below \(z=9\).</p>`,
[String.raw`<p><b>Shadow.</b> \(x^2+y^2\le9\), the disk of radius 3.</p>`,
String.raw`<p><b>Stretch factor.</b> \(f_x=2x\), \(f_y=2y\): \(\sqrt{1+4x^2+4y^2}=\sqrt{1+4r^2}\).</p>`,
String.raw`<p><b>Polar.</b> \(\int_0^{2\pi}\int_0^3\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\cdot\frac{1}{12}\left[(1+4r^2)^{3/2}\right]_0^3=\frac\pi6(37\sqrt{37}-1)\).</p>`],String.raw`\(\frac\pi6\left(37\sqrt{37}-1\right)\)`),
E("Example 2","A tilted plane",String.raw`<p>Find the area of the part of the plane \(z=2+3x+4y\) above the rectangle \([0,5]\times[1,4]\).</p>`,
[String.raw`<p><b>Constant factor.</b> \(\sqrt{1+9+16}=\sqrt{26}\).</p>`,String.raw`<p><b>Constant stretch factor times the shadow's area.</b> Times the rectangle's area 15: \(15\sqrt{26}\).</p>`],String.raw`\(15\sqrt{26}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the area of the part of the cone \(z=\sqrt{x^2+y^2}\) between \(z=1\) and \(z=2\).</p>`,
[String.raw`<p><b>Factor.</b> \(k=1\): \(\sqrt2\).</p>`,String.raw`<p><b>Shadow.</b> The ring \(1\le r\le2\), area \(3\pi\). Area \(3\sqrt2\,\pi\).</p>`],String.raw`\(3\sqrt2\,\pi\)`),
E("Problem 2","",String.raw`<p>Find the area of the part of the sphere \(x^2+y^2+z^2=4\) above \(z=1\).</p>`,
[String.raw`<p><b>Graph.</b> \(z=\sqrt{4-r^2}\), so \(1+f_x^2+f_y^2=1+\frac{r^2}{4-r^2}=\frac{4}{4-r^2}\).</p>`,String.raw`<p><b>Shadow.</b> \(z\ge1\) means \(r^2\le3\).</p>`,String.raw`<p><b>Integrate in polar.</b> \(\int_0^{2\pi}\int_0^{\sqrt3}\frac{2r}{\sqrt{4-r^2}}\,dr\,d\theta=2\pi\left[-2\sqrt{4-r^2}\right]_0^{\sqrt3}=2\pi(4-2)=4\pi\).</p>`],String.raw`\(4\pi\)`),
{ref:"Exercise 1",title:"A tilted plane",size:"Drill",q:String.raw`<p>Find the area of the part of \(z=6-2x-y\) above the unit square \([0,1]\times[0,1]\).</p>`,steps:[String.raw`<p><b>Stretch factor.</b> \(\sqrt{1+z_x^2+z_y^2}=\sqrt{1+4+1}=\sqrt6\), constant.</p>`,String.raw`<p><b>Times the shadow's area.</b> \(\sqrt6\).</p>`],ans:String.raw`\(\sqrt6\)`},
{ref:"Exercise 2",title:"A paraboloid",size:"Drill",q:String.raw`<p>Find the area of \(z=x^2+y^2\) below \(z=4\).</p>`,steps:[String.raw`<p><b>Stretch factor.</b> \(\sqrt{1+4x^2+4y^2}=\sqrt{1+4r^2}\), over \(r\le2\).</p>`,String.raw`<p><b>Polar.</b> \(\int_0^{2\pi}\int_0^2\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\cdot\frac1{12}\left[(1+4r^2)^{3/2}\right]_0^2=\frac\pi6(17\sqrt{17}-1)\).</p>`],ans:String.raw`\(\frac\pi6(17\sqrt{17}-1)\)`},
{ref:"Exercise 3",title:"A cap of a sphere",size:"Applied",q:String.raw`<p>Find the area of the part of \(x^2+y^2+z^2=4\) above \(z=\sqrt2\).</p>`,steps:[String.raw`<p><b>Shadow.</b> \(z=\sqrt{4-r^2}\ge\sqrt2\) means \(r\le\sqrt2\).</p>`,String.raw`<p><b>Stretch factor for the sphere.</b> \(\frac{2}{\sqrt{4-r^2}}\).</p>`,String.raw`<p><b>Integrate.</b> \(2\pi\int_0^{\sqrt2}\frac{2r}{\sqrt{4-r^2}}\,dr=2\pi\left[-2\sqrt{4-r^2}\right]_0^{\sqrt2}=4\pi(2-\sqrt2)\).</p>`],ans:String.raw`\(4\pi(2-\sqrt2)\)`},
{ref:"Exercise 4",title:"A saddle inside a cylinder",size:"Challenge",q:String.raw`<p>Find the area of \(z=xy\) inside \(x^2+y^2=1\).</p>`,steps:[String.raw`<p><b>Stretch factor.</b> \(\sqrt{1+y^2+x^2}=\sqrt{1+r^2}\).</p>`,String.raw`<p><b>Polar.</b> \(2\pi\int_0^1r\sqrt{1+r^2}\,dr=2\pi\cdot\frac13(2\sqrt2-1)\).</p>`],ans:String.raw`\(\frac{2\pi}3(2\sqrt2-1)\)`}],
mistakes:[String.raw`Forgetting the 1 under the square root.`,String.raw`Computing the area of the shadow instead of the surface.`],
check:[Q(String.raw`The surface area factor for \(z=f(x,y)\) is`,["\\(\\sqrt{1+f_x^2+f_y^2}\\)","\\(1+f_x^2+f_y^2\\)","\\(\\sqrt{f_x^2+f_y^2}\\)","\\(|f|\\)"],0,String.raw`It is the length of \(\langle-f_x,-f_y,1\rangle\), the normal from 14.4.`,[null,"You need the square root, the length of the normal.","Without the 1 a flat surface would have area 0.","The height of the surface doesn't matter, only its tilt."]),
Q(String.raw`A horizontal plane \(z=5\) over \(D\) has area`,["the area of D","5 times the area of D","0","√26 times the area of D"],0,String.raw`\(f_x=f_y=0\), so the factor is 1.`,[null,"Height doesn't stretch a flat horizontal surface.","It has the same area as its shadow.","That factor belongs to a tilted plane."]),
Q(String.raw`On the cone \(z=\sqrt3\sqrt{x^2+y^2}\), the stretch factor is`,["2","√3","1","4"],0,String.raw`\(\sqrt{1+k^2}=\sqrt{1+3}=2\), constant everywhere.`,[null,"That is k; the factor is √(1 + k²).","1 would mean a horizontal surface.","You need the square root of 4."])]},
"15.6":{
idea:String.raw`<p>A triple integral adds up \(f\,dV\) over a solid. It works exactly like a double integral with one more layer: describe \(z\) between a bottom and a top surface, then describe the shadow of the solid in the \(xy\)-plane as a 2D region.</p>`,
body:String.raw`
<p>Most solids you meet are "\(z\)-simple": everything lies between a bottom surface \(z=u_1(x,y)\) and a top surface \(z=u_2(x,y)\) over a region \(D\) in the \(xy\)-plane.</p>
<div class="def"><span class="lab">Triple integral over a z-simple solid</span>
<p>\[\iiint_Ef\,dV=\iint_D\left[\int_{u_1(x,y)}^{u_2(x,y)}f\,dz\right]dA.\]</p>
<p>Then do the outer double integral over \(D\) in any way that suits it (rectangular or polar).</p></div>
<div class="note"><span class="lab">How to set up the limits</span><ol><li>Find the bottom and top surfaces. These give the \(z\) limits.</li><li>Find the shadow \(D\): where do the bottom and top meet, or what walls bound the solid? Project that onto the \(xy\)-plane.</li><li>Describe \(D\) as in 15.2 or 15.3.</li></ol></div>
<p>You can also slice the other way: \(x\) between two surfaces over a shadow in the \(yz\)-plane, and so on. Choose whatever gives the simplest limits, or whatever lets you integrate a nasty function last (2024 Calc 3 Problem 6(a) is this).</p>
<h3>What a triple integral can measure</h3>
<p>\(\iiint_E1\,dV\) is the volume of \(E\). With a density \(\rho\), \(\iiint\rho\,dV\) is the mass, and the centre of mass is \(\bar z=\frac1m\iiint z\rho\,dV\), and similarly for \(\bar x\), \(\bar y\).</p>`,
formulas:[["z-simple solid","\\(\\iint_D\\int_{u_1}^{u_2} f\\,dz\\,dA\\)"],["Volume","\\(V=\\iiint_E 1\\,dV\\)"],["Centre of mass","\\(\\bar z=\\frac1m\\iiint z\\rho\\,dV\\)"]],
examples:[
E("Example 1","A tetrahedron",String.raw`<p>Evaluate \(\iiint_Ez\,dV\) for the tetrahedron bounded by \(x=0\), \(y=0\), \(z=0\) and \(x+y+z=1\).</p>`,
[String.raw`<p><b>\(z\) limits.</b> From \(0\) up to the slanted face \(z=1-x-y\).</p>`,
String.raw`<p><b>Shadow.</b> The face meets \(z=0\) on \(x+y=1\): the triangle \(0\le x\le1\), \(0\le y\le1-x\).</p>`,
String.raw`<p><b>Inner.</b> \(\int_0^{1-x-y}z\,dz=\frac12(1-x-y)^2\).</p>`,
String.raw`<p><b>Then \(y\), then \(x\).</b> \(\int_0^{1-x}\frac12(1-x-y)^2dy=\frac16(1-x)^3\), and \(\int_0^1\frac16(1-x)^3dx=\frac{1}{24}\).</p>`],String.raw`\(\frac{1}{24}\)`),
E("Example 2","Volume between two surfaces",String.raw`<p>Find the volume of the solid between \(z=x^2+3y^2\) and \(z=8-x^2-y^2\).</p>`,
[String.raw`<p><b>Where they meet.</b> \(x^2+3y^2=8-x^2-y^2\), so \(x^2+2y^2=4\): an ellipse. Inside it, the second surface is on top.</p>`,
String.raw`<p><b>Height.</b> \((8-x^2-y^2)-(x^2+3y^2)=8-2x^2-4y^2\).</p>`,
String.raw`<p><b>Integrate over the ellipse.</b> With \(x=2u\), \(y=\sqrt2v\) (area factor \(2\sqrt2\)) the ellipse becomes the unit disk and the height \(8(1-u^2-v^2)\): \(2\sqrt2\cdot8\cdot\frac\pi2=8\sqrt2\,\pi\).</p>`],String.raw`\(8\sqrt2\,\pi\)`)],
problems:[
E("Problem 1","",String.raw`<p>Evaluate \(\int_0^1\int_0^z\int_0^{x+z}6xz\,dy\,dx\,dz\).</p>`,
[String.raw`<p><b>Work from the inside out.</b> Inner: \(6xz(x+z)\). Then \(\int_0^z(6x^2z+6xz^2)\,dx=2z^4+3z^4=5z^4\). Then \(\int_0^15z^4dz=1\).</p>`],String.raw`\(1\)`),
E("Problem 2","",String.raw`<p>Set up \(\iiint_Ef\,dV\) for the solid under \(z=4-x^2-y^2\) and above \(z=0\), in the order \(dz\,dy\,dx\).</p>`,
[String.raw`<p><b>Find the shadow first.</b> Shadow: \(x^2+y^2\le4\).</p>`,String.raw`<p><b>Limits: z between surfaces, then the shadow.</b> \(\int_{-2}^2\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}\int_0^{4-x^2-y^2}f\,dz\,dy\,dx\). (In 15.7 you'll redo this in cylindrical coordinates.)</p>`],String.raw`\(\int_{-2}^2\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}\int_0^{4-x^2-y^2}f\,dz\,dy\,dx\)`),
E("Problem 3","",String.raw`<p>Find the centre of mass of the tetrahedron in Example 1 with density 1.</p>`,
[String.raw`<p><b>Centre of mass is moment over volume.</b> Volume \(\frac16\). \(\iiint z\,dV=\frac{1}{24}\), so \(\bar z=\frac{1/24}{1/6}=\frac14\). By symmetry in \(x,y,z\), \(\bar x=\bar y=\frac14\).</p>`],String.raw`\(\left(\frac14,\frac14,\frac14\right)\)`),
{ref:"Exercise 1",title:"A box",size:"Drill",q:String.raw`<p>Evaluate \(\displaystyle\int_0^1\int_0^2\int_0^3xyz\,dz\,dy\,dx\).</p>`,steps:[String.raw`<p><b>It splits into three one-variable integrals.</b> \(\frac12\cdot2\cdot\frac92=\frac92\).</p>`],ans:String.raw`\(\frac92\)`},
{ref:"Exercise 2",title:"Nested limits",size:"Drill",q:String.raw`<p>Evaluate \(\iiint_Ez\,dV\), \(E\): \(0\le z\le y\), \(0\le y\le x\), \(0\le x\le1\).</p>`,steps:[String.raw`<p><b>Inside out.</b> \(\int_0^yz\,dz=\frac{y^2}2\); \(\int_0^x\frac{y^2}2\,dy=\frac{x^3}6\); \(\int_0^1\frac{x^3}6\,dx=\frac1{24}\).</p>`],ans:String.raw`\(\frac1{24}\)`},
{ref:"Exercise 3",title:"A tetrahedron",size:"Applied",q:String.raw`<p>Find the volume of the tetrahedron cut from the first octant by \(x+y+2z=2\).</p>`,steps:[String.raw`<p><b>Limits.</b> \(0\le z\le\frac{2-x-y}2\) over the triangle \(x+y\le2\).</p>`,String.raw`<p><b>Integrate, or use the corner formula.</b> Intercepts 2, 2, 1: \(V=\frac16\cdot2\cdot2\cdot1=\frac23\).</p>`],ans:String.raw`\(\frac23\)`},
{ref:"Exercise 4",title:"Change the order",size:"Challenge",q:String.raw`<p>Rewrite \(\displaystyle\int_0^1\int_0^{1-x}\int_0^{1-x-y}f\,dz\,dy\,dx\) in the order \(dx\,dy\,dz\).</p>`,steps:[String.raw`<p><b>The solid.</b> The tetrahedron \(x,y,z\ge0\), \(x+y+z\le1\).</p>`,String.raw`<p><b>New order: \(x\) first, then \(y\), then \(z\).</b> \(\int_0^1\int_0^{1-z}\int_0^{1-y-z}f\,dx\,dy\,dz\).</p>`],ans:String.raw`\(\int_0^1\int_0^{1-z}\int_0^{1-y-z}f\,dx\,dy\,dz\)`},
X('x24c3p6a')],
mistakes:[String.raw`Using the solid's height limits again for the shadow. The shadow is a 2D region in the \(xy\)-plane, found where the surfaces meet.`,String.raw`Putting the top surface as the lower limit. Check which surface is on top inside the shadow.`],
check:[Q(String.raw`For the solid between \(z=x^2+y^2\) and \(z=4\), the shadow is`,["the disk x² + y² ≤ 4","the disk x² + y² ≤ 16","the square [−2, 2]²","the whole plane"],0,String.raw`The surfaces meet where \(x^2+y^2=4\).`,[null,"That would need z = 16.","The boundary is a circle, not a square.","Outside the disk the paraboloid is above z = 4, so there is no solid there."]),
Q(String.raw`\(\iiint_E1\,dV\) is`,["the volume of E","the surface area of E","the mass of E with any density","1"],0,String.raw`Adding up \(dV\) gives volume.`,[null,"Surface area is a surface integral.","Only with density 1.","Only if the volume is 1."]),
Q(String.raw`In \(\int_0^1\int_0^{1-x}\int_0^{1-x-y}f\,dz\,dy\,dx\), which limits are surfaces?`,["only the z limits","all of them","only the x limits","none"],0,String.raw`The innermost limits are functions of two variables (surfaces); the middle limits are curves in the shadow; the outer limits are numbers.`,[null,"The middle limits are curves in the plane, and the outer limits are numbers.","The x limits are constants.","The z limits depend on x and y, so they're surfaces."])]},
"15.7":{
idea:String.raw`<p>Cylindrical coordinates are polar coordinates in the \(xy\)-plane with \(z\) kept as it is. Use them whenever the solid has a circular shadow or is round about the \(z\)-axis: cylinders, paraboloids, cones. The volume element is \(dV=r\,dz\,dr\,d\theta\).</p>`,
body:String.raw`
<p>\(x=r\cos\theta\), \(y=r\sin\theta\), \(z=z\). Then \(x^2+y^2=r^2\), so surfaces round the \(z\)-axis become simple: the cylinder \(x^2+y^2=4\) is \(r=2\), the paraboloid \(z=x^2+y^2\) is \(z=r^2\), and the cone \(z=\sqrt{x^2+y^2}\) is \(z=r\).</p>
<div class="def"><span class="lab">Triple integrals in cylindrical coordinates</span>
<p>\[\begin{aligned}&\iiint_Ef\,dV=\int_\alpha^\beta\int_{h_1(\theta)}^{h_2(\theta)}\int_{u_1(r,\theta)}^{u_2(r,\theta)}\\&\quad f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta.\end{aligned}\]</p>
<p>It is the \(z\)-simple setup of 15.6, with the shadow done in polar.</p></div>
<p>The same recipe applies: \(z\) between two surfaces (now written in \(r\)), then the shadow in polar. Don't forget the \(r\).</p>
<h3>Which coordinates?</h3>
<ul><li>Shadow is a disk or ring, surfaces are \(z=g(r)\): cylindrical.</li><li>Solid is bounded by a sphere and a cone through the origin: spherical (15.8), though cylindrical also works.</li><li>Region is a slanted box, a parallelogram or bounded by curves like \(xy=1\): your own substitution (15.9).</li></ul>`,
formulas:[["Cylindrical","\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ z=z\\)"],["Volume element","\\(dV=r\\,dz\\,dr\\,d\\theta\\)"],["Common surfaces","cylinder \\(r=a\\); paraboloid \\(z=r^2\\); cone \\(z=r\\)"]],
examples:[
E("Example 1","Under a paraboloid",String.raw`<p>Evaluate \(\iiint_E\sqrt{x^2+y^2}\,dV\), where \(E\) lies inside the cylinder \(x^2+y^2=1\), above \(z=0\) and below \(z=4-x^2-y^2\).</p>`,
[String.raw`<p><b>Limits.</b> \(0\le z\le4-r^2\), \(0\le r\le1\), \(0\le\theta\le2\pi\). The integrand is \(r\).</p>`,
String.raw`<p><b>Set up.</b> \(\int_0^{2\pi}\int_0^1\int_0^{4-r^2}r\cdot r\,dz\,dr\,d\theta=2\pi\int_0^1r^2(4-r^2)\,dr\).</p>`,
String.raw`<p><b>Evaluate.</b> \(2\pi\left(\frac43-\frac15\right)=\frac{34\pi}{15}\).</p>`],String.raw`\(\frac{34\pi}{15}\)`),
E("Example 2","Convert an ugly integral",String.raw`<p>Evaluate \(\int_{-2}^2\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}\int_{\sqrt{x^2+y^2}}^2(x^2+y^2)\,dz\,dy\,dx\).</p>`,
[String.raw`<p><b>Read the solid.</b> Shadow: the disk \(r\le2\). \(z\) from the cone \(z=r\) up to the plane \(z=2\).</p>`,
String.raw`<p><b>Cylindrical.</b> \(\int_0^{2\pi}\int_0^2\int_r^2r^2\cdot r\,dz\,dr\,d\theta=2\pi\int_0^2r^3(2-r)\,dr\).</p>`,
String.raw`<p><b>Evaluate.</b> \(2\pi\left(8-\frac{32}{5}\right)=\frac{16\pi}{5}\).</p>`],String.raw`\(\frac{16\pi}{5}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the volume inside both the cylinder \(x^2+y^2=1\) and the sphere \(x^2+y^2+z^2=4\).</p>`,
[String.raw`<p><b>Limits in cylindrical.</b> \(z\) from \(-\sqrt{4-r^2}\) to \(\sqrt{4-r^2}\), \(0\le r\le1\).</p>`,String.raw`<p><b>Integrate.</b> \(2\pi\int_0^12r\sqrt{4-r^2}\,dr=2\pi\cdot\frac23\left[-(4-r^2)^{3/2}\right]_0^1=\frac{4\pi}{3}(8-3\sqrt3)\).</p>`],String.raw`\(\frac{4\pi}{3}(8-3\sqrt3)\)`),
E("Problem 2","",String.raw`<p>Find the mass of the solid between \(z=r^2\) and \(z=1\) with density \(\rho=z\).</p>`,
[String.raw`<p><b>Cylindrical: z from the bowl to the lid.</b> \(\int_0^{2\pi}\int_0^1\int_{r^2}^1z\,r\,dz\,dr\,d\theta=2\pi\int_0^1\frac{1-r^4}{2}r\,dr=\pi\left(\frac12-\frac16\right)=\frac\pi3\).</p>`],String.raw`\(\frac\pi3\)`),
E("Problem 3","",String.raw`<p>Write the cylinder \(x^2+(y-1)^2=1\) in cylindrical coordinates.</p>`,
[String.raw`<p><b>Convert the shadow to polar.</b> \(x^2+y^2=2y\), so \(r^2=2r\sin\theta\), \(r=2\sin\theta\) with \(0\le\theta\le\pi\).</p>`],String.raw`\(r=2\sin\theta\)`),
{ref:"Exercise 1",title:"Convert a point",size:"Drill",q:String.raw`<p>Write \((1,-1,2)\) in cylindrical coordinates.</p>`,steps:[String.raw`<p><b>\(r\) and \(\theta\) as in polar.</b> \(r=\sqrt2\); the point is in quadrant IV, so \(\theta=-\frac\pi4\) (or \(\frac{7\pi}4\)).</p>`,String.raw`<p><b>\(z\) stays.</b> \(z=2\).</p>`],ans:String.raw`\(\left(\sqrt2,-\frac\pi4,2\right)\)`},
{ref:"Exercise 2",title:"Over a cylinder",size:"Drill",q:String.raw`<p>Evaluate \(\iiint_E(x^2+y^2)\,dV\), \(E\): \(r\le2\), \(0\le z\le3\).</p>`,steps:[String.raw`<p><b>Cylindrical.</b> \(\int_0^{2\pi}\int_0^2\int_0^3r^2\cdot r\,dz\,dr\,d\theta=2\pi\cdot4\cdot3=24\pi\).</p>`],ans:String.raw`\(24\pi\)`},
{ref:"Exercise 3",title:"Under a slanted lid",size:"Applied",q:String.raw`<p>Find the volume inside \(x^2+y^2=4\), above \(z=0\) and below \(z=x+3\).</p>`,steps:[String.raw`<p><b>Height over the disk.</b> \(x+3\ge1\gt0\), so the lid is always above the floor.</p>`,String.raw`<p><b>Integrate the height.</b> \(\iint(r\cos\theta+3)\,r\,dr\,d\theta\). The \(\cos\theta\) part integrates to 0 over a full turn, leaving \(3\cdot4\pi=12\pi\).</p>`],ans:String.raw`\(12\pi\)`},
{ref:"Exercise 4",title:"Between two paraboloids",size:"Challenge",q:String.raw`<p>Find the volume between \(z=x^2+y^2\) and \(z=8-x^2-y^2\).</p>`,steps:[String.raw`<p><b>Where they meet.</b> \(r^2=8-r^2\), \(r=2\).</p>`,String.raw`<p><b>Integrate top minus bottom.</b> \(\int_0^{2\pi}\int_0^2(8-2r^2)r\,dr\,d\theta=2\pi(16-8)=16\pi\).</p>`],ans:String.raw`\(16\pi\)`}],
mistakes:[String.raw`Leaving out the \(r\) in \(dV\).`,String.raw`Writing the surfaces in \(x,y\) inside a cylindrical integral. Convert everything to \(r,\theta,z\).`],
check:[Q(String.raw`In cylindrical coordinates the cone \(z=\sqrt{x^2+y^2}\) is`,["z = r","z = r²","r = 1","θ = π/4"],0,String.raw`\(\sqrt{x^2+y^2}=r\).`,[null,"z = r² is a paraboloid.","r = 1 is a cylinder.","θ = π/4 is a vertical half-plane."]),
Q(String.raw`\(dV\) in cylindrical coordinates is`,["\\(r\\,dz\\,dr\\,d\\theta\\)","\\(dz\\,dr\\,d\\theta\\)","\\(r^2\\sin\\theta\\,dz\\,dr\\,d\\theta\\)","\\(z\\,dz\\,dr\\,d\\theta\\)"],0,String.raw`Polar \(dA=r\,dr\,d\theta\) times \(dz\).`,[null,"You still need the polar factor r.","That mixes in a spherical-style factor that doesn't belong.","z is not a stretch factor."]),
Q(String.raw`Which solid is easiest in cylindrical coordinates?`,["between z = r² and z = 4","a cube","a tetrahedron","a slanted box"],0,String.raw`Its shadow is a disk and its surfaces are simple in \(r\).`,[null,"A cube has flat faces; rectangular is simpler.","Flat faces again.","A linear substitution (15.9) suits it better."])]},
"15.8":{
idea:String.raw`<p>Spherical coordinates describe a point by its distance \(\rho\) from the origin, the angle \(\varphi\) down from the north pole, and the usual \(\theta\) around. Spheres become \(\rho=\text{const}\) and cones become \(\varphi=\text{const}\), so an ice cream cone becomes a box. The volume element is \(dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta\).</p>`,
body:String.raw`
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Spherical coordinates: rho from origin, phi from z axis, theta in the xy plane"><g transform="translate(150,150)"><line class="m" x1="0" y1="0" x2="0" y2="-140"/><line class="m" x1="0" y1="0" x2="150" y2="0"/><line class="m" x1="0" y1="0" x2="-90" y2="45"/><line class="a" x1="0" y1="0" x2="80" y2="-100"/><circle class="af" cx="80" cy="-100" r="5"/><line class="m" x1="80" y1="-100" x2="80" y2="20"/><line class="s" x1="0" y1="0" x2="80" y2="20"/><path class="wr" d="M0 -40 A40 40 0 0 1 25 -31"/><path class="wr" d="M-40 20 A45 45 0 0 0 44 11"/><text x="6" y="-145">z</text><text x="156" y="4">y</text><text x="-104" y="54">x</text><text x="45" y="-60">ρ</text><text x="8" y="-48">φ</text><text x="-6" y="40">θ</text><text x="88" y="-104">(ρ, θ, φ)</text></g></svg><figcaption>φ runs from 0 (north pole) to π (south pole). θ runs around, 0 to 2π.</figcaption></figure>
<p>\(z=\rho\cos\varphi\), and the distance from the \(z\)-axis is \(r=\rho\sin\varphi\), so</p>
<div class="def"><span class="lab">Spherical coordinates</span>
<p>\[\begin{aligned}x&=\rho\sin\varphi\cos\theta,\quad y=\rho\sin\varphi\sin\theta,\\z&=\rho\cos\varphi,\quad x^2+y^2+z^2=\rho^2,\end{aligned}\]
with \(\rho\ge0\), \(0\le\varphi\le\pi\), \(0\le\theta\le2\pi\).</p></div>
<p>A small spherical box has sides \(d\rho\), \(\rho\,d\varphi\) (an arc of radius \(\rho\)) and \(\rho\sin\varphi\,d\theta\) (an arc of radius \(r=\rho\sin\varphi\)). Multiply them:</p>
<div class="thm"><span class="lab">Volume element</span>
<p>\[dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.\]</p></div>
<h3>Surfaces you will meet</h3>
<ul><li>Sphere \(x^2+y^2+z^2=a^2\): \(\rho=a\).</li><li>Sphere through the origin \(x^2+y^2+z^2=2az\): \(\rho=2a\cos\varphi\), for \(0\le\varphi\le\frac\pi2\).</li><li>Cone \(z=\sqrt{x^2+y^2}\): \(\varphi=\frac\pi4\). Cone \(z=\sqrt3\sqrt{x^2+y^2}\): \(\varphi=\frac\pi6\).</li><li>Plane \(z=a\): \(\rho=a\sec\varphi\).</li></ul>
<div class="key"><span class="lab">The ice cream cone</span>
<p>Above the cone \(\varphi=\varphi_0\) and inside a sphere: \(0\le\theta\le2\pi\), \(0\le\varphi\le\varphi_0\), \(0\le\rho\le\) (the sphere). Every Calc 3 paper since 2024 had one, sometimes hidden behind rectangular limits.</p></div>`,
formulas:[["Spherical","\\(x=\\rho\\sin\\varphi\\cos\\theta,\\ y=\\rho\\sin\\varphi\\sin\\theta,\\ z=\\rho\\cos\\varphi\\)"],["Volume element","\\(dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\\)"],["Sphere on the origin","\\(x^2+y^2+z^2=2az\\iff\\rho=2a\\cos\\varphi\\)"],["Cone","\\(z=\\sqrt{x^2+y^2}\\iff\\varphi=\\pi/4\\)"]],
examples:[
E("Example 1","A ball",String.raw`<p>Evaluate \(\iiint_Be^{(x^2+y^2+z^2)^{3/2}}dV\) over the unit ball.</p>`,
[String.raw`<p><b>Spherical.</b> The integrand is \(e^{\rho^3}\) and the ball is \(0\le\rho\le1\) with all angles.</p>`,
String.raw`<p><b>Split.</b> \(\int_0^{2\pi}d\theta\int_0^\pi\sin\varphi\,d\varphi\int_0^1\rho^2e^{\rho^3}d\rho=2\pi\cdot2\cdot\frac{e-1}{3}\).</p>`],String.raw`\(\frac43\pi(e-1)\)`),
E("Example 2","Ice cream cone volume",String.raw`<p>Find the volume above \(z=\sqrt{x^2+y^2}\) and inside \(x^2+y^2+z^2=z\).</p>`,
[String.raw`<p><b>Sphere.</b> \(\rho^2=\rho\cos\varphi\), so \(\rho=\cos\varphi\). <b>Cone.</b> \(\varphi=\frac\pi4\).</p>`,
String.raw`<p><b>Set up.</b> \(\int_0^{2\pi}\int_0^{\pi/4}\int_0^{\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\int_0^{\pi/4}\frac{\cos^3\varphi}{3}\sin\varphi\,d\varphi\).</p>`,
String.raw`<p><b>Evaluate.</b> \(2\pi\cdot\frac13\cdot\frac{1-(1/\sqrt2)^4}{4}=2\pi\cdot\frac13\cdot\frac{3}{16}=\frac\pi8\).</p>`],String.raw`\(\frac\pi8\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the volume of the part of the ball \(\rho\le a\) between the cones \(\varphi=\frac\pi6\) and \(\varphi=\frac\pi3\).</p>`,
[String.raw`<p><b>Spherical, with fixed limits.</b> \(2\pi\int_{\pi/6}^{\pi/3}\sin\varphi\,d\varphi\cdot\frac{a^3}{3}=2\pi\cdot\frac{\sqrt3-1}{2}\cdot\frac{a^3}{3}\).</p>`],String.raw`\(\frac{\pi a^3(\sqrt3-1)}{3}\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\iiint_Ez\,dV\) over the upper half of the unit ball.</p>`,
[String.raw`<p><b>Upper half ball in spherical.</b> \(z=\rho\cos\varphi\): \(\int_0^{2\pi}\int_0^{\pi/2}\int_0^1\rho^3\cos\varphi\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\frac12\cdot\frac14=\frac\pi4\).</p>`],String.raw`\(\frac\pi4\)`),
E("Problem 3","",String.raw`<p>Write \(\int_0^3\int_0^{\sqrt{9-y^2}}\int_0^{\sqrt{9-x^2-y^2}}z\,dz\,dx\,dy\) in spherical coordinates and evaluate.</p>`,
[String.raw`<p><b>Read the region.</b> \(z\) from 0 to the sphere \(\rho=3\); shadow: the quarter disk with \(x,y\ge0\). So \(0\le\theta\le\frac\pi2\), \(0\le\varphi\le\frac\pi2\), \(0\le\rho\le3\).</p>`,String.raw`<p><b>Multiply the three separate integrals.</b> \(\frac\pi2\cdot\frac12\cdot\frac{81}{4}=\frac{81\pi}{16}\).</p>`],String.raw`\(\frac{81\pi}{16}\)`),
{ref:"Exercise 1",title:"Convert a point",size:"Drill",q:String.raw`<p>Write \((0,2\sqrt3,-2)\) in spherical coordinates.</p>`,steps:[String.raw`<p><b>\(\rho\).</b> \(\sqrt{0+12+4}=4\).</p>`,String.raw`<p><b>\(\varphi\) from \(z=\rho\cos\varphi\).</b> \(\cos\varphi=-\frac12\), \(\varphi=\frac{2\pi}3\).</p>`,String.raw`<p><b>\(\theta\).</b> On the positive \(y\)-axis side: \(\theta=\frac\pi2\).</p>`],ans:String.raw`\(\left(4,\frac\pi2,\frac{2\pi}3\right)\)`},
{ref:"Exercise 2",title:"Over a ball",size:"Drill",q:String.raw`<p>Evaluate \(\iiint_B(x^2+y^2+z^2)\,dV\), \(B\) the unit ball.</p>`,steps:[String.raw`<p><b>Spherical.</b> \(\int_0^{2\pi}\int_0^\pi\int_0^1\rho^2\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac15=\frac{4\pi}5\).</p>`],ans:String.raw`\(\frac{4\pi}5\)`},
{ref:"Exercise 3",title:"An ice cream cone",size:"Applied",q:String.raw`<p>Find the volume inside the sphere \(\rho=2\) and inside the cone \(\varphi=\frac\pi3\).</p>`,steps:[String.raw`<p><b>Limits.</b> \(0\le\rho\le2\), \(0\le\varphi\le\frac\pi3\), full turn in \(\theta\).</p>`,String.raw`<p><b>Integrate.</b> \(2\pi\left(1-\cos\frac\pi3\right)\frac83=\frac{8\pi}3\).</p>`],ans:String.raw`\(\frac{8\pi}3\)`},
{ref:"Exercise 4",title:"Only possible in spherical",size:"Challenge",q:String.raw`<p>Evaluate \(\iiint_Be^{(x^2+y^2+z^2)^{3/2}}\,dV\), \(B\) the unit ball.</p>`,steps:[String.raw`<p><b>In spherical the integrand is \(e^{\rho^3}\), and \(dV\) brings \(\rho^2\).</b> \(\int_0^{2\pi}\int_0^\pi\int_0^1e^{\rho^3}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta\).</p>`,String.raw`<p><b>Integrate.</b> \(4\pi\cdot\frac13(e-1)=\frac{4\pi}3(e-1)\).</p>`],ans:String.raw`\(\frac{4\pi}3(e-1)\)`},
X('x26c3b3'),X('x24c3p6b')],
mistakes:[String.raw`Writing \(dV=\rho^2\sin\theta\cdots\) with \(\theta\) instead of \(\varphi\).`,String.raw`Letting \(\varphi\) run to \(2\pi\). It runs from 0 to \(\pi\) at most.`,String.raw`Taking \(0\le\rho\le2\) for the sphere \(x^2+y^2+z^2=2z\). That sphere is \(\rho=2\cos\varphi\), not \(\rho=2\).`],
check:[Q(String.raw`The sphere \(x^2+y^2+z^2=6z\) in spherical coordinates is`,["\\(\\rho=6\\cos\\varphi\\)","\\(\\rho=6\\)","\\(\\rho=3\\)","\\(\\rho=6\\sin\\varphi\\)"],0,String.raw`\(\rho^2=6\rho\cos\varphi\).`,[null,"That is a sphere centred at the origin.","Radius 3, yes, but centred at (0,0,3), not the origin.","sin φ would come from something like x² + y² terms, not z."]),
Q(String.raw`In spherical coordinates, \(dV=\)`,["\\(\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\\)","\\(\\rho\\,d\\rho\\,d\\varphi\\,d\\theta\\)","\\(\\rho^2\\sin\\theta\\,d\\rho\\,d\\varphi\\,d\\theta\\)","\\(\\rho^2\\,d\\rho\\,d\\varphi\\,d\\theta\\)"],0,String.raw`The box has sides \(d\rho\), \(\rho\,d\varphi\), \(\rho\sin\varphi\,d\theta\).`,[null,"That is missing a ρ and the sin φ.","The sine is of φ, the angle from the z-axis.","Without sin φ the boxes near the poles would be too big."]),
Q(String.raw`The region above \(z=\sqrt{x^2+y^2}\) and inside \(\rho=1\) has \(\varphi\) from`,["0 to π/4","π/4 to π/2","0 to π/2","0 to π"],0,String.raw`Above the cone means closer to the \(z\)-axis, so smaller \(\varphi\).`,[null,"That is below the cone.","That is the whole upper half.","That is the whole ball."])]},
"15.9":{
idea:String.raw`<p>Polar, cylindrical and spherical are special cases of one idea: change variables so the region becomes a box. A small square in the new variables lands as a small parallelogram, and the <b>Jacobian</b> says how much its area is stretched. That factor goes into the integral.</p>`,
body:String.raw`
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="A square grid in the uv-plane maps to a tilted parallelogram grid in the xy-plane"><g transform="translate(20,20)"><rect class="zl" x="0" y="20" width="110" height="110"/><g class="m"><line x1="37" y1="20" x2="37" y2="130"/><line x1="73" y1="20" x2="73" y2="130"/><line x1="0" y1="57" x2="110" y2="57"/><line x1="0" y1="93" x2="110" y2="93"/></g><rect class="af" x="37" y="93" width="36" height="37" opacity=".55"/><text x="30" y="150">uv-plane</text><text x="40" y="116" style="font-size:12px">du dv</text></g><line class="a" x1="148" y1="85" x2="196" y2="85"/><path class="af" d="M196 79 L206 85 L196 91Z"/><text x="138" y="74" style="font-size:12px">x(u,v), y(u,v)</text><g transform="translate(220,20)"><path class="zl" d="M0 110 L70 140 L130 60 L60 30Z"/><path class="af" opacity=".55" d="M23 120 L47 130 L67 103 L43 93Z"/><text x="20" y="160">xy-plane</text><text x="50" y="24" style="font-size:12px">area |J| du dv</text></g></svg><figcaption>A small square of area \(du\,dv\) lands as a parallelogram of area \(|J|\,du\,dv\). That is all the Jacobian means.</figcaption></figure>
<p>A map \(x=x(u,v)\), \(y=y(u,v)\) sends a small square \(du\) by \(dv\) to a small parallelogram spanned by \(\langle x_u,y_u\rangle du\) and \(\langle x_v,y_v\rangle dv\). Its area is the absolute value of a determinant.</p>
<div class="def"><span class="lab">The Jacobian</span>
<p>\[\begin{aligned}\frac{\partial(x,y)}{\partial(u,v)}&=\det\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix},\\dA&=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv.\end{aligned}\]</p></div>
<div class="thm"><span class="lab">Change of variables</span>
<p>\[\begin{aligned}&\iint_Rf(x,y)\,dA=\\&\iint_Sf(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv,\end{aligned}\]
and in 3D the same with a \(3\times3\) determinant.</p></div>
<p>Check: for polar, \(\frac{\partial(x,y)}{\partial(r,\theta)}=r\cos^2\theta+r\sin^2\theta=r\). That is the \(r\) in \(r\,dr\,d\theta\).</p>
<h3>How to choose the substitution</h3>
<p>Look at the boundary. If the region is bounded by \(x+y=1\), \(x+y=4\), \(x-y=0\), \(x-y=2\), set \(u=x+y\), \(v=x-y\): the region becomes the rectangle \(1\le u\le4\), \(0\le v\le2\). Often the integrand hints at the same \(u\) and \(v\).</p>
<div class="key"><span class="lab">The shortcut for the Jacobian</span>
<p>Usually you have \(u,v\) in terms of \(x,y\), and solving for \(x,y\) is a pain. Use \[\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}.\] Compute the easy determinant and flip it. Every 2024 to 2026 Calc 3 paper used this.</p></div>`,
formulas:[["Jacobian","\\(\\frac{\\partial(x,y)}{\\partial(u,v)}=x_uy_v-x_vy_u\\)"],["Change of variables","\\(dA=\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv\\)"],["Flip","\\(\\frac{\\partial(x,y)}{\\partial(u,v)}=1\\big/\\frac{\\partial(u,v)}{\\partial(x,y)}\\)"]],
examples:[
E("Example 1","A tilted square",String.raw`<p>Evaluate \(\iint_R(x+y)e^{x^2-y^2}dA\), where \(R\) is bounded by \(x-y=0\), \(x-y=2\), \(x+y=0\), \(x+y=3\).</p>`,
[String.raw`<p><b>Read the substitution off the edges.</b> \(u=x+y\), \(v=x-y\): \(0\le u\le3\), \(0\le v\le2\). And \(x^2-y^2=uv\).</p>`,
String.raw`<p><b>Jacobian by the flip.</b> \(\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2\), so \(\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12\).</p>`,
String.raw`<p><b>Integrate in \(v\) first.</b> \(\frac12\int_0^3\int_0^2ue^{uv}\,dv\,du=\frac12\int_0^3(e^{2u}-1)\,du\).</p>`,
String.raw`<p><b>Finish.</b> \(\frac12\left[\frac{e^{2u}}{2}-u\right]_0^3=\frac12\left(\frac{e^6-1}{2}-3\right)=\frac{e^6-7}{4}\).</p>`],String.raw`\(\frac{e^6-7}{4}\)`),
E("Example 2","An ellipse",String.raw`<p>Find \(\iint_Ex^2\,dA\) over the ellipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1\).</p>`,
[String.raw`<p><b>Stretch the ellipse into a disk.</b> \(x=au\), \(y=bv\): the unit disk, Jacobian \(ab\).</p>`,
String.raw`<p><b>Integrate.</b> \(ab\iint_{\text{disk}}a^2u^2\,du\,dv=a^3b\cdot\frac\pi4\) (since \(\iint u^2=\frac12\iint(u^2+v^2)=\frac12\cdot\frac\pi2\)).</p>`],String.raw`\(\frac{\pi a^3b}{4}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the Jacobian of \(x=u^2-v^2\), \(y=2uv\).</p>`,
[String.raw`<p><b>Jacobian is the determinant of partials.</b> \(\det\begin{pmatrix}2u&-2v\\2v&2u\end{pmatrix}=4u^2+4v^2\).</p>`],String.raw`\(4(u^2+v^2)\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\iint_Rxy\,dA\), where \(R\) is in the first quadrant between \(xy=1\), \(xy=3\), \(y=x\), \(y=2x\).</p>`,
[String.raw`<p><b>Substitution.</b> \(u=xy\), \(v=\frac yx\): \(1\le u\le3\), \(1\le v\le2\).</p>`,String.raw`<p><b>Jacobian.</b> \(\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}y&x\\-y/x^2&1/x\end{pmatrix}=\frac{2y}{x}=2v\), so \(|J|=\frac{1}{2v}\).</p>`,String.raw`<p><b>Integrate over the new rectangle.</b> \(\int_1^2\int_1^3\frac{u}{2v}\,du\,dv=\frac{\ln2}{2}\cdot4=2\ln2\).</p>`],String.raw`\(2\ln2\)`),
E("Problem 3","",String.raw`<p>Find the volume of the ellipsoid \(\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\le1\).</p>`,
[String.raw`<p><b>Stretch to a ball.</b> \(x=au\), \(y=bv\), \(z=cw\): the unit ball, Jacobian \(abc\).</p>`,String.raw`<p><b>Ball volume times the Jacobian.</b> Volume \(abc\cdot\frac43\pi\).</p>`],String.raw`\(\frac43\pi abc\)`),
{ref:"Exercise 1",title:"A linear map",size:"Drill",q:String.raw`<p>Find the Jacobian of \(x=u+v\), \(y=u-v\).</p>`,steps:[String.raw`<p><b>Determinant of the partials.</b> \(\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2\).</p>`,String.raw`<p><b>Area factor.</b> \(|{-2}|=2\).</p>`],ans:String.raw`\(-2\) (area factor 2)`},
{ref:"Exercise 2",title:"Exponential polar",size:"Drill",q:String.raw`<p>Find the Jacobian of \(x=e^u\cos v\), \(y=e^u\sin v\).</p>`,steps:[String.raw`<p><b>Determinant.</b> \(e^u\cos v\cdot e^u\cos v-(-e^u\sin v)(e^u\sin v)=e^{2u}\).</p>`],ans:String.raw`\(e^{2u}\)`},
{ref:"Exercise 3",title:"A slanted square",size:"Applied",q:String.raw`<p>Evaluate \(\iint_R(x+y)\,dA\), where \(R\) is given by \(1\le x+y\le3\), \(0\le x-y\le2\).</p>`,steps:[String.raw`<p><b>Let the region choose the variables.</b> \(u=x+y\), \(v=x-y\): a rectangle \([1,3]\times[0,2]\).</p>`,String.raw`<p><b>Jacobian of the inverse.</b> \(x=\frac{u+v}2\), \(y=\frac{u-v}2\): \(\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12\).</p>`,String.raw`<p><b>Integrate.</b> \(\int_1^3\int_0^2u\cdot\frac12\,dv\,du=\int_1^3u\,du=4\).</p>`],ans:String.raw`\(4\)`},
{ref:"Exercise 4",title:"Area of an ellipse",size:"Challenge",q:String.raw`<p>Use \(x=au\), \(y=bv\) to find the area inside \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\).</p>`,steps:[String.raw`<p><b>The region becomes the unit disk.</b> \(u^2+v^2\le1\).</p>`,String.raw`<p><b>Jacobian.</b> \(ab\).</p>`,String.raw`<p><b>Area.</b> \(ab\cdot\pi\).</p>`],ans:String.raw`\(\pi ab\)`},
X('x26c3a5'),X('x26c3b4'),X('x25c3b3'),X('x24c3p7'),X('x25c3b4')],
mistakes:[String.raw`Forgetting the absolute value of the Jacobian.`,String.raw`Using \(\partial(u,v)/\partial(x,y)\) itself instead of its reciprocal.`,String.raw`Changing the integrand but forgetting to change the region (or the other way round).`],
check:[Q(String.raw`If \(\frac{\partial(u,v)}{\partial(x,y)}=5\), then \(dA=\)`,["\\(\\frac15\\,du\\,dv\\)","\\(5\\,du\\,dv\\)","\\(du\\,dv\\)","\\(25\\,du\\,dv\\)"],0,String.raw`The Jacobian you need is \(\frac{\partial(x,y)}{\partial(u,v)}=\frac15\).`,[null,"That is the reciprocal of what you need.","The map does stretch areas, by a factor of 5.","You don't square it."]),
Q(String.raw`The Jacobian for polar coordinates is`,["r","1","r²","θ"],0,String.raw`\(\det\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}=r\).`,[null,"Then polar boxes wouldn't grow with r.","r² sin φ is spherical's, without the sine it isn't anything standard.","θ doesn't appear in the determinant."]),
Q(String.raw`Region bounded by \(x+2y=0\), \(x+2y=4\), \(x-y=1\), \(x-y=3\). A good substitution is`,["u = x + 2y, v = x − y","u = x, v = y","polar","u = xy, v = y/x"],0,String.raw`Then the region is the rectangle \(0\le u\le4\), \(1\le v\le3\).`,[null,"The region is a slanted parallelogram, awkward in x and y.","There are no circles here.","Those suit regions bounded by hyperbolas and rays."])]}
}});
})();
