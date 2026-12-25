(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
const X=id=>window.EXAMS[id];
EM.chapter(14,{
intro:String.raw`<p>Chapter 14 is single variable calculus again, but with a function of two or three variables. A derivative now depends on which direction you move, so you get partial derivatives, the gradient and directional derivatives. Then you use them for tangent planes, the chain rule, and finding maxima and minima, with and without a constraint.</p>`,
sections:{
"14.1":{
idea:String.raw`<p>A function \(f(x,y)\) gives a height above each point of the plane, so its graph is a surface. You can't draw that easily on paper, so you draw a <b>contour map</b> instead: the curves where the height is constant, like a hiking map. Reading those maps is a skill the exam tests directly.</p>`,
body:String.raw`
<p>A <b>function of two variables</b> assigns a number \(f(x,y)\) to each point \((x,y)\) of its <b>domain</b>. The domain is all the points where the formula makes sense: no dividing by zero, no square roots of negatives, no logs of non-positive numbers.</p>
<p>The <b>graph</b> is the surface \(z=f(x,y)\). For three variables, \(w=f(x,y,z)\), there is no graph you can draw, but there are still level surfaces.</p>
<h3>Level curves</h3>
<p>Fix a height \(k\) and draw every point where \(f\) equals \(k\). Do this for evenly spaced \(k\) and you have a contour map.</p>
<div class="def"><span class="lab">Level curves and level surfaces</span>
<p>The level curves of \(f(x,y)\) are the curves \(f(x,y)=k\). The level surfaces of \(f(x,y,z)\) are the surfaces \(f(x,y,z)=k\).</p></div>
<p>How to read a contour map:</p>
<ul><li>Curves packed close together mean a steep slope. Curves far apart mean gentle.</li><li>Small closed loops shrinking around a point mean a peak or a pit (check whether the values go up or down toward it).</li><li>Curves crossing in an X mean a saddle: up in two directions, down in the other two.</li></ul>
<div class="w" data-w="grad" data-o='{"nodir":true,"f":2,"title":"Contour maps: tap anywhere to see the uphill arrow"}'></div>
<p>The map above is \(x^3-3x+y^2\). Find the bowl bottom at \((1,0)\) and the saddle at \((-1,0)\). The arrow you see when you tap is the gradient (14.6): it always crosses the level curve at a right angle and points uphill.</p>`,
formulas:[["Level curve","\\(f(x,y)=k\\)"],["Domain rules","no division by 0, \\(\\sqrt{u}\\) needs \\(u\\ge0\\), \\(\\ln u\\) needs \\(u\\gt0\\)"]],
examples:[
E("Example 1","A domain",String.raw`<p>Find and describe the domain of \(f(x,y)=\dfrac{\sqrt{x+y+1}}{x-1}\).</p>`,
[String.raw`<p><b>Square root.</b> Needs \(x+y+1\ge0\), that is \(y\ge-x-1\): on or above a line.</p>`,
String.raw`<p><b>Denominator.</b> Needs \(x\ne1\): remove a vertical line.</p>`,
String.raw`<p><b>Together.</b> The half-plane on or above \(y=-x-1\), with the line \(x=1\) taken out.</p>`],
String.raw`\(\{(x,y): y\ge-x-1,\ x\ne1\}\)`),
E("Example 2","Level curves of a paraboloid",String.raw`<p>Sketch the level curves of \(f(x,y)=4x^2+y^2\) for \(k=0,1,4,16\).</p>`,
[String.raw`<p><b>Set \(f=k\).</b> \(4x^2+y^2=k\).</p>`,
String.raw`<p><b>Read the shape.</b> For \(k\gt0\), divide by \(k\): \(\frac{x^2}{k/4}+\frac{y^2}{k}=1\), an ellipse twice as tall as it is wide. \(k=0\) is just the origin.</p>`,
String.raw`<p><b>Spacing.</b> The semi-axes grow like \(\sqrt k\): the ellipses for \(k=1,4,16\) reach \(y=1,2,4\). Doubling the distance quadruples the value, so the surface is a bowl that gets steeper as you move out.</p>`],
String.raw`Nested ellipses \(4x^2+y^2=k\), centred at the origin`)],
problems:[
E("Problem 1","",String.raw`<p>Find the domain of \(f(x,y)=\ln(9-x^2-9y^2)\).</p>`,
[String.raw`<p><b>Log needs a positive input.</b> \(9-x^2-9y^2\gt0\), so \(\frac{x^2}{9}+y^2\lt1\).</p>`,String.raw`<p>The inside of an ellipse with semi-axes 3 and 1, not including the edge.</p>`],String.raw`\(\frac{x^2}{9}+y^2\lt1\)`),
E("Problem 2","",String.raw`<p>Describe the level surfaces of \(f(x,y,z)=x^2+y^2-z\).</p>`,
[String.raw`<p><b>Set \(f=k\).</b> \(z=x^2+y^2-k\).</p>`,String.raw`<p><b>Read the levels.</b> Copies of the paraboloid \(z=x^2+y^2\), shifted down by \(k\).</p>`],String.raw`Paraboloids \(z=x^2+y^2-k\)`),
E("Problem 3","",String.raw`<p>On a contour map of \(f\), the level curves near \(A\) are packed tightly and near \(B\) they are far apart. Where is \(|\nabla f|\) larger?</p>`,
[String.raw`<p><b>Tight spacing means a big change in height over a small distance.</b> That is a steep slope.</p>`,String.raw`<p><b>Close curves mean steep.</b> So \(|\nabla f|\), the steepest slope, is larger at \(A\).</p>`],String.raw`At \(A\)`),
{ref:"Exercise 1",title:"Domain and range",size:"Drill",q:String.raw`<p>Find the domain and range of \(f(x,y)=\sqrt{y-x^2}\).</p>`,steps:[String.raw`<p><b>A square root needs a nonnegative inside.</b> \(y\ge x^2\): the parabola and everything above it.</p>`,String.raw`<p><b>Range.</b> The inside takes every value \(\ge0\), so \(f\) takes every value in \([0,\infty)\).</p>`],ans:String.raw`\(\{y\ge x^2\}\); \([0,\infty)\)`},
{ref:"Exercise 2",title:"Level curves",size:"Drill",q:String.raw`<p>Describe the level curves of \(f(x,y)=x^2-y\).</p>`,steps:[String.raw`<p><b>Set \(f=k\).</b> \(y=x^2-k\).</p>`,String.raw`<p><b>Read it.</b> Copies of the parabola \(y=x^2\), shifted down by \(k\), all equally spaced vertically.</p>`],ans:String.raw`Parabolas \(y=x^2-k\)`},
{ref:"Exercise 3",title:"Isotherms",size:"Applied",q:String.raw`<p>A metal plate has temperature \(T(x,y)=\dfrac{100}{1+x^2+2y^2}\). Find the isotherm (level curve) through \((1,1)\) and describe the isotherms.</p>`,steps:[String.raw`<p><b>Temperature at \((1,1)\).</b> \(T=\frac{100}{4}=25\).</p>`,String.raw`<p><b>Set \(T=25\).</b> \(1+x^2+2y^2=4\), so \(x^2+2y^2=3\).</p>`,String.raw`<p><b>All isotherms.</b> \(x^2+2y^2=\frac{100}{k}-1\): ellipses round the origin, the hottest point, smaller for hotter \(k\).</p>`],ans:String.raw`\(x^2+2y^2=3\); ellipses`},
{ref:"Exercise 4",title:"A ring-shaped domain",size:"Challenge",q:String.raw`<p>Find the domain of \(f(x,y)=\ln(4-x^2-y^2)+\sqrt{x^2+y^2-1}\).</p>`,steps:[String.raw`<p><b>The log needs a positive inside.</b> \(x^2+y^2\lt4\).</p>`,String.raw`<p><b>The root needs a nonnegative inside.</b> \(x^2+y^2\ge1\).</p>`,String.raw`<p><b>Both at once.</b> \(1\le x^2+y^2\lt4\): a ring, including the inner circle but not the outer one.</p>`],ans:String.raw`\(1\le x^2+y^2\lt4\)`}],
mistakes:[String.raw`Forgetting that \(\ln\) needs a strictly positive input, so the edge is excluded.`,String.raw`Reading contour spacing backwards: close curves are steep, not flat.`],
check:[Q(String.raw`The level curves of \(f(x,y)=x-y^2\) are`,["parabolas","circles","lines","hyperbolas"],0,String.raw`\(x-y^2=k\) means \(x=y^2+k\): parabolas opening right.`,[null,"Circles need x² + y² together.","Lines need both variables to the first power.","Hyperbolas need x² − y²."]),
Q(String.raw`On a contour map, small closed loops around a point with values decreasing toward it mean`,["a local minimum","a local maximum","a saddle point","nothing can be said"],0,String.raw`Values decrease as you go in from every direction, so the centre is lower than everything around it.`,[null,"For a maximum the values would increase toward the centre.","A saddle shows crossing curves, not nested loops.","Nested loops with decreasing values tell you exactly what is there."]),
Q(String.raw`The domain of \(f(x,y)=\sqrt{x}+\sqrt{y}\) is`,["the first quadrant including the axes","the whole plane","the first quadrant without the axes","the line y = x"],0,String.raw`\(\sqrt x\) needs \(x\ge0\) and \(\sqrt y\) needs \(y\ge0\). Zero is allowed.`,[null,"Negative x or y gives the square root of a negative number.","√0 = 0 is fine, so the axes are included.","Nothing forces x and y to be equal."])]},
"14.2":{
idea:String.raw`<p>In one variable you can approach a point from only two sides. In two variables you can come in along infinitely many paths: lines, parabolas, spirals. A limit exists only if <b>every</b> path gives the same value. So the work is either to find two paths that disagree (no limit) or to squeeze the function to show they all agree.</p>`,
body:String.raw`
<p>\(\lim_{(x,y)\to(a,b)}f(x,y)=L\) means \(f(x,y)\) gets as close as you like to \(L\) whenever \((x,y)\) is close enough to \((a,b)\), whatever the direction of approach.</p>
<h3>Showing a limit does not exist</h3>
<p>Find two paths with different limits. Start with the axes, then lines \(y=mx\), then curves chosen so that the terms in the denominator are the same size.</p>
<div class="key"><span class="lab">Choosing the path that balances</span>
<p>If the bottom is \(x^2+y^4\), the two terms are the same size when \(x=y^2\). If it is \(x^4+y^2\), use \(y=x^2\). If it is \(2x^2+y^4\), use \(x=y^2\). On that path both terms shrink at the same rate, which is where the function misbehaves.</p></div>
<h3>Showing a limit does exist: squeeze</h3>
<p>When the top has a higher total degree than the bottom, the function usually goes to 0. Prove it by splitting off a fraction that is at most 1.</p>
<div class="thm"><span class="lab">The squeeze pattern</span>
<p>\[\left|\frac{x^2y}{x^2+y^2}\right|=|y|\cdot\frac{x^2}{x^2+y^2}\le|y|\to0.\]</p>
<p>The fraction \(\frac{x^2}{x^2+y^2}\) is always between 0 and 1. So the whole thing is trapped between \(0\) and \(|y|\), which goes to 0.</p></div>
<p>Polar coordinates also work well at the origin: substitute \(x=r\cos\theta\), \(y=r\sin\theta\) and see whether the result goes to 0 as \(r\to0\) <b>for every</b> \(\theta\) at once.</p>
<h3>Continuity</h3>
<p>\(f\) is continuous at \((a,b)\) when \(\lim f=f(a,b)\). Polynomials, and rational functions away from where the bottom is 0, are continuous. The interesting cases are piecewise functions defined separately at the origin, and these come up on every Calc 3 exam (see the exam questions in 14.4 and 14.6).</p>`,
formulas:[["Two paths, two limits","limit does not exist"],["Squeeze","\\(|f|\\le g\\to0\\Rightarrow f\\to0\\)"],["Polar at the origin","\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r\\to0\\)"]],
examples:[
E("Example 1","A limit that does not exist",String.raw`<p>Show that \(\lim_{(x,y)\to(0,0)}\dfrac{xy}{x^2+y^2}\) does not exist.</p>`,
[String.raw`<p><b>Axes.</b> On \(y=0\): \(0\). On \(x=0\): \(0\). They agree, so try more.</p>`,
String.raw`<p><b>Lines \(y=mx\).</b> \(\frac{mx^2}{x^2+m^2x^2}=\frac{m}{1+m^2}\). This depends on \(m\): \(m=1\) gives \(\frac12\).</p>`,
String.raw`<p><b>Conclude.</b> Different paths, different limits (\(0\) and \(\frac12\)). The limit does not exist.</p>`],
String.raw`Does not exist`),
E("Example 2","A limit that exists",String.raw`<p>Find \(\lim_{(x,y)\to(0,0)}\dfrac{3x^2y}{x^2+y^2}\).</p>`,
[String.raw`<p><b>Guess.</b> The top has degree 3, the bottom degree 2. Expect \(0\).</p>`,
String.raw`<p><b>Squeeze.</b> \(\left|\frac{3x^2y}{x^2+y^2}\right|=3|y|\cdot\frac{x^2}{x^2+y^2}\le3|y|\).</p>`,
String.raw`<p><b>Conclude.</b> \(3|y|\to0\), so the limit is \(0\).</p>`],String.raw`\(0\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find \(\lim_{(x,y)\to(0,0)}\dfrac{x^2y^2}{x^2+y^2}\) or show it does not exist.</p>`,
[String.raw`<p><b>Degree 4 over degree 2.</b> Expect \(0\).</p>`,String.raw`<p><b>Squeeze it.</b> \(\frac{x^2y^2}{x^2+y^2}=y^2\cdot\frac{x^2}{x^2+y^2}\le y^2\to0\).</p>`],String.raw`\(0\)`),
E("Problem 2","",String.raw`<p>Show that \(\lim_{(x,y)\to(0,0)}\dfrac{xy^2}{x^2+y^4}\) does not exist.</p>`,
[String.raw`<p><b>Lines first.</b> On \(y=mx\): \(\frac{m^2x^3}{x^2+m^4x^4}=\frac{m^2x}{1+m^4x^2}\to0\). Every line gives 0, which proves nothing.</p>`,
String.raw`<p><b>Balance the bottom.</b> \(x^2\) and \(y^4\) match on \(x=y^2\): \(\frac{y^4}{2y^4}=\frac12\).</p>`,
String.raw`<p><b>Conclude.</b> \(0\ne\frac12\): no limit. This is why checking only lines is not enough.</p>`],String.raw`Does not exist`),
E("Problem 3","",String.raw`<p>Use polar coordinates to find \(\lim_{(x,y)\to(0,0)}(x^2+y^2)\ln(x^2+y^2)\).</p>`,
[String.raw`<p><b>Polar.</b> \(x^2+y^2=r^2\): the expression is \(r^2\ln r^2=2r^2\ln r\).</p>`,String.raw`<p><b>One variable limit.</b> \(r^2\ln r\to0\) as \(r\to0^+\) (powers beat logs; L'Hôpital on \(\frac{\ln r}{1/r^2}\) gives \(-\frac{r^2}{2}\to0\)).</p>`],String.raw`\(0\)`),
{ref:"Exercise 1",title:"Plug in",size:"Drill",q:String.raw`<p>Find \(\displaystyle\lim_{(x,y)\to(1,2)}\frac{x^2y+3y}{x+y}\).</p>`,steps:[String.raw`<p><b>Why you may substitute.</b> A rational function is continuous wherever the bottom isn't 0, and \(1+2\ne0\).</p>`,String.raw`<p><b>Substitute.</b> \(\frac{2+6}{3}=\frac83\).</p>`],ans:String.raw`\(\frac83\)`},
{ref:"Exercise 2",title:"Two paths",size:"Drill",q:String.raw`<p>Show that \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}\) does not exist.</p>`,steps:[String.raw`<p><b>Along the \(x\)-axis (\(y=0\)).</b> \(\frac{x^2}{x^2}=1\).</p>`,String.raw`<p><b>Along the \(y\)-axis (\(x=0\)).</b> \(\frac{-y^2}{y^2}=-1\).</p>`,String.raw`<p><b>Conclude.</b> Two paths give different values, so the limit does not exist.</p>`],ans:String.raw`Does not exist`},
{ref:"Exercise 3",title:"Squeeze",size:"Applied",q:String.raw`<p>Find \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x^2+y^2}}\).</p>`,steps:[String.raw`<p><b>Go to polar.</b> \(\frac{r^2\cos\theta\sin\theta}{r}=r\cos\theta\sin\theta\).</p>`,String.raw`<p><b>Bound it.</b> \(|r\cos\theta\sin\theta|\le r\to0\), whatever \(\theta\) does. So the limit is 0.</p>`],ans:String.raw`\(0\)`},
{ref:"Exercise 4",title:"Straight lines are not enough",size:"Challenge",q:String.raw`<p>Does \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}\) exist?</p>`,steps:[String.raw`<p><b>Lines \(y=mx\).</b> \(\frac{m^2x^3}{x^2+m^4x^4}=\frac{m^2x}{1+m^4x^2}\to0\). Every line gives 0.</p>`,String.raw`<p><b>Try the curve \(x=y^2\), which balances the powers.</b> \(\frac{y^4}{2y^4}=\frac12\).</p>`,String.raw`<p><b>Conclude.</b> Different values along different paths: the limit does not exist.</p>`],ans:String.raw`Does not exist`},
X('x24c3p1')],
mistakes:[String.raw`Checking only straight lines. Many exam functions agree on every line and still have no limit; try the balancing curve.`,String.raw`Using polar but letting the answer depend on \(\theta\), then calling it a limit. It must go to the same value for every \(\theta\) together.`,String.raw`Saying "the limit is 0/0". 0/0 is a signal to do more work, not an answer.`],
check:[Q(String.raw`Along every straight line through the origin \(f\to0\). Then`,["the limit might still not exist","the limit is 0","f is continuous at the origin","f is differentiable at the origin"],0,String.raw`Curves like \(x=y^2\) can still give a different value, as in Problem 2.`,[null,"Lines are only some of the paths. A parabola can disagree.","Continuity needs the full limit, which lines alone don't give.","Differentiability is even stronger than continuity."]),
Q(String.raw`For \(\dfrac{x^4}{x^4+y^2}\), which path is most likely to show the limit fails?`,["\\(y=x^2\\)","\\(y=x\\)","\\(y=0\\) only","\\(x=y^2\\)"],0,String.raw`\(x^4\) and \(y^2\) are the same size when \(y=x^2\). There the function is \(\frac12\), while on \(x=0\) it is 0.`,[null,"On y = x the function tends to 0, the same as the axes.","One path alone can never show a limit fails; you need two that disagree.","On x = y² the x⁴ term is y⁸, much smaller than y², so you just get 0."]),
Q(String.raw`\(\left|\frac{x^3}{x^2+y^2}\right|\le\) which bound proves the limit at the origin is 0?`,["\\(|x|\\)","\\(1\\)","\\(x^2\\)","\\(\\frac{1}{x^2+y^2}\\)"],0,String.raw`\(\frac{x^3}{x^2+y^2}=x\cdot\frac{x^2}{x^2+y^2}\) and the fraction is at most 1, so the size is at most \(|x|\to0\).`,[null,"A bound of 1 is true but doesn't go to 0, so it proves nothing.","The inequality |x³|/(x²+y²) ≤ x² is false near the x-axis (it would say |x| ≤ x²).","That bound blows up at the origin."])]},
"14.3":{
idea:String.raw`<p>To take a partial derivative, freeze every variable except one and differentiate as usual. \(f_x\) is the slope of the surface when you walk in the \(x\)-direction; \(f_y\) is the slope walking in the \(y\)-direction.</p>`,
body:String.raw`
<p>Slice the surface \(z=f(x,y)\) with the plane \(y=b\). You get an ordinary curve \(z=f(x,b)\), and its slope at \(x=a\) is \(f_x(a,b)\).</p>
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="A surface sliced by the plane y = b; the slope of the slice curve is f_x"><path class="z" d="M30 120 Q110 40 200 70 T340 60 L340 150 L30 150Z"/><path class="s" d="M30 120 Q110 40 200 70 T340 60"/><line class="a" x1="120" y1="92" x2="250" y2="38"/><circle class="af" cx="180" cy="67" r="5"/><text x="190" y="100">slice y = b: a 1D curve</text><text x="250" y="32">slope = f_x(a, b)</text><text x="30" y="166" style="font-size:12px">Hold y fixed, and f becomes an ordinary function of x.</text></svg></figure>
<div class="def"><span class="lab">Partial derivatives</span>
<p>\[\begin{aligned}f_x(a,b)&=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h},\\f_y(a,b)&=\lim_{h\to0}\frac{f(a,b+h)-f(a,b)}{h}.\end{aligned}\]</p>
<p>In practice: to find \(f_x\), treat \(y\) as a constant and differentiate in \(x\).</p></div>
<p>Use the limit definition when the function is defined in pieces at a point, like \(f(0,0)=0\) with a formula elsewhere. The formula for \(f_x\) does not apply at the special point, so go back to the definition. Exams ask this every year.</p>
<h3>Higher derivatives</h3>
<p>Differentiate again: \(f_{xx}\), \(f_{yy}\), and the mixed ones \(f_{xy}=(f_x)_y\) and \(f_{yx}\). For the functions you meet, the order doesn't matter.</p>
<div class="thm"><span class="lab">Clairaut's theorem</span>
<p>If \(f_{xy}\) and \(f_{yx}\) are continuous near \((a,b)\), then \(f_{xy}(a,b)=f_{yx}(a,b)\).</p></div>
<p>Clairaut is also how you check a field is conservative in 16.3: \(P_y=Q_x\) is just Clairaut for the potential.</p>
<h3>Implicit partial derivatives</h3>
<p>If \(F(x,y,z)=0\) defines \(z\) as a function of \(x\) and \(y\), differentiate both sides in \(x\), remembering \(z\) depends on \(x\). That gives \(F_x+F_z\frac{\partial z}{\partial x}=0\), so</p>
<p>\[\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad\frac{\partial z}{\partial y}=-\frac{F_y}{F_z}.\]</p>`,
formulas:[["Partial, by definition","\\(f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}\\)"],["Clairaut","\\(f_{xy}=f_{yx}\\) when both are continuous"],["Implicit","\\(\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\ \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}\\)"]],
examples:[
E("Example 1","Partials and a mixed partial",String.raw`<p>For \(f(x,y)=x^3y^2+e^{xy}\), find \(f_x\), \(f_y\) and check \(f_{xy}=f_{yx}\).</p>`,
[String.raw`<p><b>\(f_x\): freeze \(y\).</b> \(f_x=3x^2y^2+ye^{xy}\).</p>`,
String.raw`<p><b>\(f_y\): freeze \(x\).</b> \(f_y=2x^3y+xe^{xy}\).</p>`,
String.raw`<p><b>Mixed.</b> \(f_{xy}=\partial_y(3x^2y^2+ye^{xy})=6x^2y+e^{xy}+xye^{xy}\). \(f_{yx}=\partial_x(2x^3y+xe^{xy})=6x^2y+e^{xy}+xye^{xy}\). Equal, as Clairaut says.</p>`],
String.raw`\(f_x=3x^2y^2+ye^{xy}\), \(f_y=2x^3y+xe^{xy}\), \(f_{xy}=f_{yx}=6x^2y+(1+xy)e^{xy}\)`),
E("Example 2","A partial from the definition",String.raw`<p>\(f(x,y)=\dfrac{x^2y}{x^2+y^2}\) for \((x,y)\ne(0,0)\) and \(f(0,0)=0\). Find \(f_x(0,0)\) and \(f_y(0,0)\).</p>`,
[String.raw`<p><b>Why the definition.</b> The formula is not valid at the origin, so differentiating it tells you nothing there.</p>`,
String.raw`<p><b>\(f_x\).</b> \(f(h,0)=\frac{0}{h^2}=0\), so \(f_x(0,0)=\lim\frac{0-0}{h}=0\).</p>`,
String.raw`<p><b>\(f_y\).</b> \(f(0,h)=0\) too, so \(f_y(0,0)=0\).</p>`],String.raw`\(f_x(0,0)=f_y(0,0)=0\)`),
E("Example 3","Implicit differentiation",String.raw`<p>\(x^2+2y^2+3z^2=1\) defines \(z(x,y)\) near a point with \(z\gt0\). Find \(\partial z/\partial x\).</p>`,
[String.raw`<p><b>Write it as \(F=0\).</b> \(F=x^2+2y^2+3z^2-1\), so \(F_x=2x\), \(F_z=6z\).</p>`,
String.raw`<p><b>Formula.</b> \(\frac{\partial z}{\partial x}=-\frac{2x}{6z}=-\frac{x}{3z}\).</p>`],String.raw`\(-\frac{x}{3z}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find all first partials of \(w=\ln(x+2y+3z)\).</p>`,
[String.raw`<p><b>Chain rule, one variable at a time.</b> The inside has derivative 1, 2, 3 in \(x,y,z\).</p>`,String.raw`<p><b>Chain rule on the log.</b> \(w_x=\frac{1}{x+2y+3z}\), \(w_y=\frac{2}{x+2y+3z}\), \(w_z=\frac{3}{x+2y+3z}\).</p>`],String.raw`\(\frac{1}{u},\frac{2}{u},\frac{3}{u}\) with \(u=x+2y+3z\)`),
E("Problem 2","",String.raw`<p>Show that \(u=e^{-t}\sin x\) satisfies the heat equation \(u_t=u_{xx}\).</p>`,
[String.raw`<p><b>Time derivative.</b> \(u_t=-e^{-t}\sin x\).</p>`,String.raw`<p><b>Two space derivatives, then compare.</b> \(u_x=e^{-t}\cos x\), \(u_{xx}=-e^{-t}\sin x\). They match.</p>`],String.raw`Both sides equal \(-e^{-t}\sin x\).`),
E("Problem 3","",String.raw`<p>\(f(x,y)=\sqrt[3]{x^3+y^3}\). Find \(f_x(0,0)\).</p>`,
[String.raw`<p><b>Definition</b> (the formula for \(f_x\) has \(0/0\) at the origin): \(f(h,0)=\sqrt[3]{h^3}=h\).</p>`,String.raw`<p><b>Use the definition, since the formula breaks at the origin.</b> \(f_x(0,0)=\lim\frac{h-0}{h}=1\).</p>`],String.raw`\(1\)`),
E("Problem 4","",String.raw`<p>\(xyz=\cos(x+y+z)\). Find \(\partial z/\partial x\).</p>`,
[String.raw`<p><b>\(F=xyz-\cos(x+y+z)\).</b> \(F_x=yz+\sin(x+y+z)\), \(F_z=xy+\sin(x+y+z)\).</p>`,String.raw`<p><b>Implicit formula \(-F_x/F_z\).</b> \(\frac{\partial z}{\partial x}=-\frac{yz+\sin(x+y+z)}{xy+\sin(x+y+z)}\).</p>`],String.raw`\(-\dfrac{yz+\sin(x+y+z)}{xy+\sin(x+y+z)}\)`),
{ref:"Exercise 1",title:"Partials",size:"Drill",q:String.raw`<p>Find \(f_x\) and \(f_y\) for \(f(x,y)=x^3y^2-4xy+y^3\).</p>`,steps:[String.raw`<p><b>\(f_x\): treat \(y\) as a constant.</b> \(3x^2y^2-4y\).</p>`,String.raw`<p><b>\(f_y\): treat \(x\) as a constant.</b> \(2x^3y-4x+3y^2\).</p>`],ans:String.raw`\(f_x=3x^2y^2-4y\), \(f_y=2x^3y-4x+3y^2\)`},
{ref:"Exercise 2",title:"Product rule",size:"Drill",q:String.raw`<p>Find \(f_x\) and \(f_y\) for \(f(x,y)=e^{xy}\sin y\).</p>`,steps:[String.raw`<p><b>\(f_x\).</b> Only \(e^{xy}\) contains \(x\): \(ye^{xy}\sin y\).</p>`,String.raw`<p><b>\(f_y\): both factors contain \(y\), so use the product rule.</b> \(xe^{xy}\sin y+e^{xy}\cos y\).</p>`],ans:String.raw`\(f_x=ye^{xy}\sin y\), \(f_y=e^{xy}(x\sin y+\cos y)\)`},
{ref:"Exercise 3",title:"The gas law",size:"Applied",q:String.raw`<p>For an ideal gas \(PV=kT\) (\(k\) constant), show that \(\dfrac{\partial P}{\partial V}\dfrac{\partial V}{\partial T}\dfrac{\partial T}{\partial P}=-1\).</p>`,steps:[String.raw`<p><b>Solve for each variable and differentiate.</b> \(P=\frac{kT}V\): \(\frac{\partial P}{\partial V}=-\frac{kT}{V^2}\). \(V=\frac{kT}P\): \(\frac{\partial V}{\partial T}=\frac kP\). \(T=\frac{PV}k\): \(\frac{\partial T}{\partial P}=\frac Vk\).</p>`,String.raw`<p><b>Multiply.</b> \(-\frac{kT}{V^2}\cdot\frac kP\cdot\frac Vk=-\frac{kT}{PV}=-1\), using \(PV=kT\). The partial derivatives don't cancel like fractions.</p>`],ans:String.raw`\(-1\)`},
{ref:"Exercise 4",title:"Clairaut",size:"Challenge",q:String.raw`<p>Check that \(f_{xy}=f_{yx}\) for \(f(x,y)=x\sin(xy)\).</p>`,steps:[String.raw`<p><b>\(f_x\) then \(\partial_y\).</b> \(f_x=\sin(xy)+xy\cos(xy)\), so \(f_{xy}=2x\cos(xy)-x^2y\sin(xy)\).</p>`,String.raw`<p><b>\(f_y\) then \(\partial_x\).</b> \(f_y=x^2\cos(xy)\), so \(f_{yx}=2x\cos(xy)-x^2y\sin(xy)\).</p>`,String.raw`<p><b>Compare.</b> Equal, as Clairaut's theorem promises for continuous second partials.</p>`],ans:String.raw`Both are \(2x\cos(xy)-x^2y\sin(xy)\)`}],
mistakes:[String.raw`Differentiating the formula at a point where the function is defined separately. Use the limit definition there.`,String.raw`Forgetting the minus sign in \(-F_x/F_z\).`,String.raw`Treating the frozen variable as zero instead of as a constant: \(\partial_x(xy)=y\), not \(0\).`],
check:[Q(String.raw`\(\partial_x(x^2y^3)\) is`,["\\(2xy^3\\)","\\(3x^2y^2\\)","\\(2xy^3+3x^2y^2\\)","\\(2x\\)"],0,String.raw`Freeze \(y\), so \(y^3\) is a constant multiplier.`,[null,"That is the y-partial.","That adds both partials; a partial uses only one variable.","y³ is a constant, not 1; it stays as a factor."]),
Q(String.raw`When must you use the limit definition for \(f_x(0,0)\)?`,["when f is given by a separate value at the origin","always","never, the formula always works","only for three variables"],0,String.raw`A formula valid only away from the origin says nothing about the derivative at the origin.`,[null,"For an ordinary formula valid at the point, just differentiate.","The formula can fail at the special point, as in the exam questions.","The number of variables doesn't matter."]),
Q(String.raw`For \(f(x,y)=x\sin y\), \(f_{xy}\) is`,["\\(\\cos y\\)","\\(\\sin y\\)","\\(x\\cos y\\)","0"],0,String.raw`\(f_x=\sin y\), then \(\partial_y\sin y=\cos y\).`,[null,"That is f_x; you still need to differentiate in y.","That is f_y; then differentiate in x to get cos y.","f_x = sin y depends on y, so its y-derivative isn't 0."])]},
"14.4":{
idea:String.raw`<p>Zoom in on a smooth surface and it looks flat: a tangent plane. That plane is the best linear approximation of \(f\) near the point. A function is <b>differentiable</b> exactly when this approximation works well, and that is stronger than just having partial derivatives.</p>`,
body:String.raw`
<p>The tangent plane at \((a,b,f(a,b))\) contains the two slice tangent lines from 14.3, with slopes \(f_x\) and \(f_y\). That pins it down.</p>
<div class="def"><span class="lab">Tangent plane to \(z=f(x,y)\)</span>
<p>\[\begin{aligned}z=f(a,b)&+f_x(a,b)(x-a)\\&+f_y(a,b)(y-b).\end{aligned}\]</p>
<p>The right side is the <b>linearization</b> \(L(x,y)\), and \(f(x,y)\approx L(x,y)\) near \((a,b)\).</p></div>
<p>For a level surface \(F(x,y,z)=k\), the gradient \(\nabla F\) is normal (14.6), so the tangent plane is \(F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0\). The graph \(z=f(x,y)\) is the level surface \(f(x,y)-z=0\), whose normal is \(\langle f_x,f_y,-1\rangle\).</p>
<h3>Differentials</h3>
<p>The change in \(L\) is \(dz=f_x\,dx+f_y\,dy\). Use it to estimate \(\Delta z\) for small changes, or to estimate the error in a computed quantity from measurement errors.</p>
<h3>Differentiable, and why it matters</h3>
<p>\(f\) is differentiable at \((a,b)\) when the error \(f-L\) shrinks faster than the distance to \((a,b)\). Two facts carry almost every exam question:</p>
<div class="thm"><span class="lab">The two facts</span>
<ol><li>If \(f_x\) and \(f_y\) exist near \((a,b)\) and are continuous at \((a,b)\), then \(f\) is differentiable there.</li><li>If \(f\) is differentiable at \((a,b)\), then it is continuous there, every directional derivative exists, and \(D_{\mathbf u}f=\nabla f\cdot\mathbf u\).</li></ol></div>
<p>So to show a function is <b>not</b> differentiable at a point, show it is not continuous there, or show some directional derivative disagrees with \(\nabla f\cdot\mathbf u\). Having \(f_x\) and \(f_y\) exist is not enough: see the exam question at the end of this section.</p>`,
formulas:[["Tangent plane (graph)","\\(z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\)"],["Tangent plane (level surface)","\\(\\nabla F(P)\\cdot\\langle x-x_0,y-y_0,z-z_0\\rangle=0\\)"],["Differential","\\(dz=f_x\\,dx+f_y\\,dy\\)"]],
examples:[
E("Example 1","Tangent plane and an estimate",String.raw`<p>Find the tangent plane to \(z=x^2+3y^2\) at \((1,1,4)\) and use it to estimate \(f(1.1,0.95)\).</p>`,
[String.raw`<p><b>Partials at the point.</b> \(f_x=2x=2\), \(f_y=6y=6\).</p>`,
String.raw`<p><b>Plane.</b> \(z=4+2(x-1)+6(y-1)\).</p>`,
String.raw`<p><b>Estimate.</b> \(L(1.1,0.95)=4+2(0.1)+6(-0.05)=3.9\). (The true value is \(1.21+2.7075=3.9175\).)</p>`],
String.raw`\(z=2x+6y-4\); \(f(1.1,0.95)\approx3.9\)`),
E("Example 2","Error from differentials",String.raw`<p>A cylinder has \(r=5\) cm and \(h=10\) cm, each measured with error at most 0.1 cm. Estimate the largest error in \(V=\pi r^2h\).</p>`,
[String.raw`<p><b>Differential.</b> \(dV=V_r\,dr+V_h\,dh=2\pi rh\,dr+\pi r^2\,dh\).</p>`,
String.raw`<p><b>Worst case.</b> Take both errors at \(+0.1\): \(dV=2\pi(50)(0.1)+\pi(25)(0.1)=12.5\pi\approx39\) cm³.</p>`],String.raw`About \(12.5\pi\approx39\text{ cm}^3\)`),
E("Example 3","Partials exist but no differentiability",String.raw`<p>\(f(x,y)=\dfrac{xy}{x^2+y^2}\), \(f(0,0)=0\). Show \(f_x(0,0)\) and \(f_y(0,0)\) exist but \(f\) is not differentiable at the origin.</p>`,
[String.raw`<p><b>Partials.</b> \(f(h,0)=f(0,h)=0\), so both partials are \(0\).</p>`,
String.raw`<p><b>Continuity.</b> On \(y=x\), \(f=\frac12\), but \(f(0,0)=0\). Not continuous (14.2, Example 1).</p>`,
String.raw`<p><b>Conclude.</b> Differentiable functions are continuous, so \(f\) is not differentiable at the origin, even though both partials exist.</p>`],String.raw`Partials are 0; not differentiable since not continuous.`)],
problems:[
E("Problem 1","",String.raw`<p>Find the linearization of \(f(x,y)=\sqrt{x^2+y^2}\) at \((3,4)\) and estimate \(\sqrt{3.02^2+3.97^2}\).</p>`,
[String.raw`<p><b>Values at the nearby nice point \((3,4)\).</b> \(f=5\), \(f_x=\frac x5=\frac35\), \(f_y=\frac45\).</p>`,String.raw`<p><b>Linearize, then plug in.</b> \(L=5+\frac35(x-3)+\frac45(y-4)\). At \((3.02,3.97)\): \(5+0.012-0.024=4.988\).</p>`],String.raw`\(L=5+\frac35(x-3)+\frac45(y-4)\); \(\approx4.988\)`),
E("Problem 2","",String.raw`<p>Find the tangent plane to the surface \(xy+yz+zx=11\) at \((1,2,3)\).</p>`,
[String.raw`<p><b>Gradient.</b> \(\nabla F=\langle y+z,\ x+z,\ x+y\rangle=\langle5,4,3\rangle\).</p>`,String.raw`<p><b>Normal from the gradient, through the point.</b> \(5(x-1)+4(y-2)+3(z-3)=0\), so \(5x+4y+3z=22\).</p>`],String.raw`\(5x+4y+3z=22\)`),
E("Problem 3","",String.raw`<p>Explain why \(f(x,y)=x^2y+\sin y\) is differentiable everywhere.</p>`,
[String.raw`<p><b>Why differentiable: continuous partials.</b> \(f_x=2xy\) and \(f_y=x^2+\cos y\) exist everywhere and are continuous. By the first fact, \(f\) is differentiable everywhere.</p>`],String.raw`Its partials are continuous everywhere.`),
{ref:"Exercise 1",title:"Tangent plane",size:"Drill",q:String.raw`<p>Find the tangent plane to \(z=x^2+3y^2\) at \((1,1,4)\).</p>`,steps:[String.raw`<p><b>Slopes at the point.</b> \(z_x=2x=2\), \(z_y=6y=6\).</p>`,String.raw`<p><b>Plane.</b> \(z=4+2(x-1)+6(y-1)\), that is \(z=2x+6y-4\).</p>`],ans:String.raw`\(z=2x+6y-4\)`},
{ref:"Exercise 2",title:"Differential",size:"Drill",q:String.raw`<p>Find the differential of \(z=x^2y^3\).</p>`,steps:[String.raw`<p><b>\(dz=z_x\,dx+z_y\,dy\).</b> \(dz=2xy^3\,dx+3x^2y^2\,dy\).</p>`],ans:String.raw`\(2xy^3\,dx+3x^2y^2\,dy\)`},
{ref:"Exercise 3",title:"Measurement error",size:"Applied",q:String.raw`<p>A box measures 20 cm by 30 cm by 40 cm, each with error at most 0.2 cm. Estimate the largest error in its volume.</p>`,steps:[String.raw`<p><b>Differential of \(V=xyz\).</b> \(dV=yz\,dx+xz\,dy+xy\,dz\).</p>`,String.raw`<p><b>Worst case: every error adds.</b> \(dV=(1200+800+600)(0.2)=520\) cm³.</p>`],ans:String.raw`About 520 cm³`},
{ref:"Exercise 4",title:"Partials without a tangent plane",size:"Challenge",q:String.raw`<p>For \(f(x,y)=\sqrt{|xy|}\), show \(f_x(0,0)=f_y(0,0)=0\) but \(f\) is not differentiable at the origin.</p>`,steps:[String.raw`<p><b>Partials.</b> \(f(h,0)=0\) and \(f(0,h)=0\), so both partials are 0.</p>`,String.raw`<p><b>The candidate plane is \(z=0\).</b> Differentiable would need \(\frac{f(h,k)}{\sqrt{h^2+k^2}}\to0\).</p>`,String.raw`<p><b>Along \(h=k\).</b> \(\frac{|h|}{\sqrt2|h|}=\frac1{\sqrt2}\not\to0\). So not differentiable.</p>`],ans:String.raw`Not differentiable`},
X('x26c3b1')],
mistakes:[String.raw`Thinking "both partials exist" means differentiable. It doesn't; you need continuity of the partials, or a direct check.`,String.raw`Evaluating the partials as formulas instead of at the point when writing the plane.`,String.raw`Using \(\langle f_x,f_y,1\rangle\) as the normal to a graph. It is \(\langle f_x,f_y,-1\rangle\) (or its negative).`],
check:[Q(String.raw`If \(f_x(0,0)\) and \(f_y(0,0)\) both exist, then \(f\)`,["may still fail to be differentiable at (0,0)","is differentiable at (0,0)","is continuous at (0,0)","has a tangent plane at (0,0)"],0,String.raw`Example 3 has both partials and is not even continuous.`,[null,"You need the partials to be continuous near the point, not just to exist.","Example 3 has both partials and still isn't continuous.","A tangent plane needs differentiability."]),
Q(String.raw`A normal vector to the graph \(z=f(x,y)\) at a point is`,["\\(\\langle f_x,f_y,-1\\rangle\\)","\\(\\langle f_x,f_y,1\\rangle\\)","\\(\\langle f_x,f_y\\rangle\\)","\\(\\langle1,1,f\\rangle\\)"],0,String.raw`The graph is the level surface \(f(x,y)-z=0\), and the gradient of that is \(\langle f_x,f_y,-1\rangle\).`,[null,"The sign of the z component is wrong; the gradient of f − z has −1 there.","That is a 2D vector: it lives in the xy-plane, so it can't be normal to a surface in space.","This has no connection to the slopes of the surface."]),
Q(String.raw`If \(f\) is differentiable at \((a,b)\), which must be true?`,["f is continuous at (a,b)","f has a local extremum at (a,b)","f_x(a,b) = 0","f_xy = f_yx at (a,b)"],0,String.raw`Differentiable implies continuous, in any number of variables.`,[null,"Differentiability says nothing about maxima or minima.","Partials can be anything.","Clairaut needs continuous second partials, which differentiability doesn't give."])]},
"14.5":{
idea:String.raw`<p>If \(z\) depends on \(x\) and \(y\), and they both depend on \(t\), then a nudge in \(t\) reaches \(z\) along two roads: through \(x\) and through \(y\). Add the two contributions. Draw the tree of dependencies and every chain rule writes itself.</p>`,
body:String.raw`
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="Tree diagram: z at top, branches to x and y, each branches to s and t"><g class="s"><line x1="180" y1="30" x2="100" y2="80"/><line x1="180" y1="30" x2="260" y2="80"/><line x1="100" y1="95" x2="60" y2="140"/><line x1="100" y1="95" x2="140" y2="140"/><line x1="260" y1="95" x2="220" y2="140"/><line x1="260" y1="95" x2="300" y2="140"/></g><line class="a" x1="180" y1="30" x2="100" y2="80"/><line class="a" x1="100" y1="95" x2="60" y2="140"/><line class="a" x1="180" y1="30" x2="260" y2="80"/><line class="a" x1="260" y1="95" x2="220" y2="140"/><text x="174" y="24">z</text><text x="94" y="92">x</text><text x="255" y="92">y</text><text x="55" y="158">s</text><text x="135" y="158">t</text><text x="215" y="158">s</text><text x="295" y="158">t</text><text x="110" y="52" style="font-size:12px">∂z/∂x</text><text x="222" y="52" style="font-size:12px">∂z/∂y</text></svg><figcaption>∂z/∂s = (∂z/∂x)(∂x/∂s) + (∂z/∂y)(∂y/∂s): multiply along each blue path to s, add the paths.</figcaption></figure>
<p>Each road contributes (rate of \(z\) along that road) times (rate of the middle variable). Multiply down each branch that ends at the variable you want, then add the branches.</p>
<div class="def"><span class="lab">The chain rule</span>
<p>Case 1: \(z=f(x,y)\), \(x=x(t)\), \(y=y(t)\): \[\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}=\nabla f\cdot\langle x',y'\rangle.\]</p>
<p>Case 2: \(x=x(s,t)\), \(y=y(s,t)\): \[\frac{\partial z}{\partial s}=f_x\frac{\partial x}{\partial s}+f_y\frac{\partial y}{\partial s},\] and the same with \(t\).</p></div>
<p>Always evaluate \(f_x\) and \(f_y\) at the point \((x(t_0),y(t_0))\), not at \(t_0\). That is the most common slip.</p>
<h3>The second derivative along a curve</h3>
<p>Differentiate \(z'=f_xx'+f_yy'\) once more. \(f_x\) itself changes with \(t\) (by the chain rule again), and \(x'\) changes too (product rule):</p>
<p>\[\begin{aligned}z''&=f_{xx}(x')^2+2f_{xy}x'y'+f_{yy}(y')^2\\&\quad+f_xx''+f_yy''.\end{aligned}\]</p>
<p>2024 Calc 3 Problem 3 asked for exactly this (it is in 14.7, since its last part needs the second derivative test).</p>
<h3>Implicit differentiation, again</h3>
<p>If \(F(x,y)=0\) defines \(y(x)\), then by the chain rule \(F_x+F_y\frac{dy}{dx}=0\), so \(\frac{dy}{dx}=-\frac{F_x}{F_y}\). The same idea gives the formulas at the end of 14.3.</p>`,
formulas:[["Chain rule along a curve","\\(\\frac{dz}{dt}=f_xx'+f_yy'\\)"],["Two parameters","\\(z_s=f_xx_s+f_yy_s,\\ z_t=f_xx_t+f_yy_t\\)"],["Second derivative","\\(z''=f_{xx}x'^2+2f_{xy}x'y'+f_{yy}y'^2+f_xx''+f_yy''\\)"],["Implicit","\\(\\frac{dy}{dx}=-\\frac{F_x}{F_y}\\)"]],
examples:[
E("Example 1","Along a curve",String.raw`<p>\(z=x^2y\), \(x=\cos t\), \(y=e^t\). Find \(\frac{dz}{dt}\) at \(t=0\).</p>`,
[String.raw`<p><b>Where are we?</b> At \(t=0\): \(x=1\), \(y=1\), \(x'=-\sin0=0\), \(y'=e^0=1\).</p>`,
String.raw`<p><b>Partials at that point.</b> \(f_x=2xy=2\), \(f_y=x^2=1\).</p>`,
String.raw`<p><b>Add the roads.</b> \(\frac{dz}{dt}=2(0)+1(1)=1\).</p>`],String.raw`\(1\)`),
E("Example 2","Two parameters",String.raw`<p>\(z=x^2y^3\), \(x=s-t\), \(y=s+2t\). Find \(\frac{\partial z}{\partial t}\) at \((s,t)=(1,0)\).</p>`,
[String.raw`<p><b>The point.</b> \((s,t)=(1,0)\) gives \(x=1\), \(y=1\).</p>`,
String.raw`<p><b>Partials there.</b> \(f_x=2xy^3=2\), \(f_y=3x^2y^2=3\). \(\frac{\partial x}{\partial t}=-1\), \(\frac{\partial y}{\partial t}=2\).</p>`,
String.raw`<p><b>Chain rule.</b> \(2(-1)+3(2)=4\).</p>`],String.raw`\(4\)`),
E("Example 3","Polar coordinates",String.raw`<p>\(u=f(x,y)\) with \(x=r\cos\theta\), \(y=r\sin\theta\). Express \(u_r\) and \(u_\theta\) in terms of \(f_x,f_y\).</p>`,
[String.raw`<p><b>Tree.</b> \(u\) depends on \(x,y\), which depend on \(r,\theta\).</p>`,
String.raw`<p><b>Chain rule, one path per variable.</b> \(u_r=f_x\cos\theta+f_y\sin\theta\), and \(u_\theta=f_x(-r\sin\theta)+f_y(r\cos\theta)\).</p>`],String.raw`\(u_r=f_x\cos\theta+f_y\sin\theta\), \(u_\theta=-rf_x\sin\theta+rf_y\cos\theta\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(x^2y+y^3=2x+8\). Find \(dy/dx\).</p>`,
[String.raw`<p><b>\(F=x^2y+y^3-2x-8\).</b> \(F_x=2xy-2\), \(F_y=x^2+3y^2\).</p>`,String.raw`<p><b>Implicit formula \(-F_x/F_y\).</b> \(\frac{dy}{dx}=-\frac{2xy-2}{x^2+3y^2}\).</p>`],String.raw`\(-\dfrac{2xy-2}{x^2+3y^2}\)`),
E("Problem 2","",String.raw`<p>\(w=xy+yz\), \(x=t\), \(y=t^2\), \(z=t^3\). Find \(dw/dt\) two ways.</p>`,
[String.raw`<p><b>Chain rule.</b> \(w_x=y\), \(w_y=x+z\), \(w_z=y\): \(y(1)+(x+z)(2t)+y(3t^2)=t^2+2t^2+2t^4+3t^4=3t^2+5t^4\).</p>`,
String.raw`<p><b>Directly.</b> \(w=t^3+t^5\), so \(w'=3t^2+5t^4\). Same.</p>`],String.raw`\(3t^2+5t^4\)`),
E("Problem 3","",String.raw`<p>The radius of a cylinder grows at 2 cm/s and its height shrinks at 3 cm/s. How fast is the volume changing when \(r=4\), \(h=10\)?</p>`,
[String.raw`<p><b>Chain rule in time, then plug in.</b> \(V=\pi r^2h\): \(\frac{dV}{dt}=2\pi rh\,r'+\pi r^2h'=2\pi(40)(2)+\pi(16)(-3)=160\pi-48\pi\).</p>`],String.raw`\(112\pi\) cm³/s`),
{ref:"Exercise 1",title:"One parameter",size:"Drill",q:String.raw`<p>\(z=x^2+y^2\), \(x=t^2\), \(y=\sin t\). Find \(\frac{dz}{dt}\).</p>`,steps:[String.raw`<p><b>Chain rule: one term per path.</b> \(\frac{dz}{dt}=z_x\frac{dx}{dt}+z_y\frac{dy}{dt}=2x(2t)+2y\cos t\).</p>`,String.raw`<p><b>Back in \(t\).</b> \(4t^3+2\sin t\cos t\).</p>`],ans:String.raw`\(4t^3+\sin2t\)`},
{ref:"Exercise 2",title:"Two parameters",size:"Drill",q:String.raw`<p>\(z=e^x\sin y\), \(x=st^2\), \(y=s^2t\). Find \(\frac{\partial z}{\partial s}\).</p>`,steps:[String.raw`<p><b>Tree: \(z\) depends on \(x,y\); each depends on \(s\).</b> \(z_s=z_xx_s+z_yy_s\).</p>`,String.raw`<p><b>Compute.</b> \(e^x\sin y\cdot t^2+e^x\cos y\cdot2st\).</p>`],ans:String.raw`\(e^{st^2}(t^2\sin(s^2t)+2st\cos(s^2t))\)`},
{ref:"Exercise 3",title:"A changing cone",size:"Applied",q:String.raw`<p>A cone has radius 10 cm growing at 0.1 cm/s and height 25 cm shrinking at 0.2 cm/s. How fast is its volume changing?</p>`,steps:[String.raw`<p><b>Chain rule on \(V=\frac13\pi r^2h\).</b> \(\frac{dV}{dt}=\frac13\pi(2rh\,r'+r^2h')\).</p>`,String.raw`<p><b>Plug in.</b> \(\frac13\pi(2\cdot10\cdot25\cdot0.1+100(-0.2))=\frac13\pi(50-20)=10\pi\) cm³/s.</p>`],ans:String.raw`\(10\pi\approx31.4\) cm³/s, growing`},
{ref:"Exercise 4",title:"Implicit",size:"Challenge",q:String.raw`<p>\(x^2+y^2+z^2=3xyz\). Find \(\frac{\partial z}{\partial x}\).</p>`,steps:[String.raw`<p><b>Write it as \(F=0\).</b> \(F=x^2+y^2+z^2-3xyz\).</p>`,String.raw`<p><b>Formula \(z_x=-F_x/F_z\).</b> \(-\frac{2x-3yz}{2z-3xy}\).</p>`],ans:String.raw`\(\frac{3yz-2x}{2z-3xy}\)`},
X('x25c3a3')],
mistakes:[String.raw`Evaluating \(f_x\) at \(t_0\) instead of at the point \((x(t_0),y(t_0))\).`,String.raw`Leaving out the \(f_xx''+f_yy''\) terms in a second derivative.`,String.raw`Using the chain rule where \(f\) is not differentiable (it fails there, see the exam question in 14.4).`],
check:[Q(String.raw`\(z=f(x,y)\), \(x=t^2\), \(y=3t\). Then \(dz/dt=\)`,["\\(2tf_x+3f_y\\)","\\(f_x+f_y\\)","\\(2tf_y+3f_x\\)","\\(f_x\\cdot f_y\\)"],0,String.raw`Each branch is (partial) times (rate of the middle variable): \(f_x\cdot2t+f_y\cdot3\).`,[null,"You need the rates dx/dt and dy/dt as factors.","The factors are matched to the wrong partials.","The roads add; they don't multiply."]),
Q(String.raw`In \(z''\) along a curve, which term appears?`,["\\(2f_{xy}x'y'\\)","\\(f_{xy}x''\\)","\\((f_x)^2\\)","\\(f_{xx}x''\\)"],0,String.raw`The mixed partial appears twice (once from each first-order term), giving \(2f_{xy}x'y'\).`,[null,"Second partials pair with products of first derivatives, not with x''.","Partials are never squared in the chain rule.","x'' pairs with the first partial f_x, not f_xx."]),
Q(String.raw`At the point where you apply the chain rule, \(f_x\) should be evaluated at`,["the point (x(t₀), y(t₀))","t₀","the origin","any point"],0,String.raw`\(f_x\) is a function of \(x\) and \(y\), so it needs \(x\) and \(y\) values.`,[null,"f_x takes x and y, not t.","Only if the curve happens to be at the origin.","The value depends on where you are."])]},
"14.6":{
idea:String.raw`<p>\(f_x\) and \(f_y\) are slopes due east and due north. For any other direction the slope is a mix: \(D_{\mathbf u}f=\nabla f\cdot\mathbf u\). The <b>gradient</b> \(\nabla f=\langle f_x,f_y\rangle\) is the arrow pointing straight uphill. Its length is how steep that uphill is, and it is always perpendicular to the level curve through the point.</p>`,
body:String.raw`
<p>The <b>directional derivative</b> \(D_{\mathbf u}f(a,b)\) is the slope you feel walking from \((a,b)\) in the direction of the <b>unit</b> vector \(\mathbf u\): \[D_{\mathbf u}f(a,b)=\lim_{h\to0}\frac{f(a+hu_1,b+hu_2)-f(a,b)}{h}.\]</p>
<p>When \(f\) is differentiable, you never need the limit: the chain rule along the line gives a dot product.</p>
<div class="def"><span class="lab">Gradient and directional derivative</span>
<p>\[\begin{aligned}\nabla f&=\langle f_x,f_y\rangle\ \text{or}\ \langle f_x,f_y,f_z\rangle,\\D_{\mathbf u}f&=\nabla f\cdot\mathbf u.\end{aligned}\]</p></div>
<div class="w" data-w="grad" data-o='{"f":4}'></div>
<h3>What the gradient tells you</h3><p>Turn \(\mathbf u\) in the widget and watch \(D_{\mathbf u}f\). Because \(\nabla f\cdot\mathbf u=|\nabla f|\cos\theta\), with \(\theta\) the angle between \(\mathbf u\) and the gradient:</p>
<div class="thm"><span class="lab">What the gradient tells you</span>
<ol><li>The maximum of \(D_{\mathbf u}f\) is \(|\nabla f|\), in the direction of \(\nabla f\).</li><li>The minimum is \(-|\nabla f|\), in the direction of \(-\nabla f\).</li><li>\(D_{\mathbf u}f=0\) when \(\mathbf u\perp\nabla f\): along the level curve.</li><li>\(\nabla f\) is perpendicular to level curves, and \(\nabla F\) is perpendicular to level surfaces \(F(x,y,z)=k\). That is why it is the normal in tangent planes.</li></ol></div>
<h3>When the formula fails</h3>
<p>\(D_{\mathbf u}f=\nabla f\cdot\mathbf u\) needs \(f\) differentiable. For the piecewise functions on exams, compute \(D_{\mathbf u}f\) from the limit definition with \(\mathbf u=\langle\cos\theta,\sin\theta\rangle\), and compare with \(\nabla f\cdot\mathbf u\). If they disagree for some \(\theta\), \(f\) is not differentiable. 2025 Calc 3 B1 below is exactly this.</p>`,
formulas:[["Directional derivative","\\(D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u\\), \\(|\\mathbf u|=1\\)"],["Steepest ascent","max \\(D_{\\mathbf u}f=|\\nabla f|\\), in direction \\(\\nabla f/|\\nabla f|\\)"],["Tangent plane to \\(F=k\\)","normal \\(\\nabla F(P)\\)"]],
examples:[
E("Example 1","A directional derivative",String.raw`<p>Find the directional derivative of \(f(x,y)=x^2y^3-4y\) at \((2,-1)\) in the direction of \(\mathbf v=\langle2,5\rangle\).</p>`,
[String.raw`<p><b>Make \(\mathbf v\) a unit vector.</b> \(|\mathbf v|=\sqrt{29}\), \(\mathbf u=\frac{1}{\sqrt{29}}\langle2,5\rangle\).</p>`,
String.raw`<p><b>Gradient at the point.</b> \(\nabla f=\langle2xy^3,\ 3x^2y^2-4\rangle=\langle-4,8\rangle\).</p>`,
String.raw`<p><b>Dot.</b> \(\frac{-8+40}{\sqrt{29}}=\frac{32}{\sqrt{29}}\).</p>`],String.raw`\(\frac{32}{\sqrt{29}}\)`),
E("Example 2","Steepest ascent",String.raw`<p>The temperature is \(T=80/(1+x^2+2y^2+3z^2)\). In which direction does it increase fastest at \((1,1,-2)\), and how fast?</p>`,
[String.raw`<p><b>Gradient.</b> With \(D=1+x^2+2y^2+3z^2=16\) at the point, \(\nabla T=-\frac{80}{D^2}\langle2x,4y,6z\rangle=-\frac{80}{256}\langle2,4,-12\rangle=\frac{5}{8}\langle-1,-2,6\rangle\).</p>`,
String.raw`<p><b>Direction.</b> Along \(\langle-1,-2,6\rangle\).</p>`,
String.raw`<p><b>Rate.</b> \(|\nabla T|=\frac58\sqrt{41}\).</p>`],String.raw`Direction \(\langle-1,-2,6\rangle\); rate \(\frac58\sqrt{41}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the maximum rate of change of \(f(x,y)=xe^y\) at \((2,0)\) and its direction.</p>`,
[String.raw`<p><b>Gradient at the point.</b> \(\nabla f=\langle e^y,xe^y\rangle=\langle1,2\rangle\).</p>`,String.raw`<p><b>The gradient's length and direction.</b> Max rate \(\sqrt5\), direction \(\frac{1}{\sqrt5}\langle1,2\rangle\).</p>`],String.raw`\(\sqrt5\), along \(\langle1,2\rangle\)`),
E("Problem 2","",String.raw`<p>For \(f=x^2+y^2\) at \((3,4)\), in which directions is \(D_{\mathbf u}f=0\)?</p>`,
[String.raw`<p><b>Zero change means perpendicular to the gradient.</b> \(\nabla f=\langle6,8\rangle\). Need \(\mathbf u\perp\langle6,8\rangle\).</p>`,String.raw`<p><b>Unit vectors perpendicular to \(\langle6,8\rangle\).</b> \(\mathbf u=\pm\frac15\langle-4,3\rangle\), tangent to the circle through \((3,4)\).</p>`],String.raw`\(\pm\frac15\langle-4,3\rangle\)`),
E("Problem 3","",String.raw`<p>Find the tangent plane and normal line to \(x^2+2y^2+3z^2=6\) at \((1,1,1)\).</p>`,
[String.raw`<p><b>The gradient is normal to the level surface.</b> \(\nabla F=\langle2x,4y,6z\rangle=\langle2,4,6\rangle\).</p>`,String.raw`<p><b>Plane and normal line from that one vector.</b> Plane \(2(x-1)+4(y-1)+6(z-1)=0\), i.e. \(x+2y+3z=6\). Line \(\langle1,1,1\rangle+t\langle1,2,3\rangle\).</p>`],String.raw`\(x+2y+3z=6\); \(\mathbf r=\langle1+t,1+2t,1+3t\rangle\)`),
{ref:"Exercise 1",title:"Directional derivative",size:"Drill",q:String.raw`<p>Find \(D_{\mathbf u}f(2,1)\) for \(f=x^2y^3\) in the direction of \(\langle3,4\rangle\).</p>`,steps:[String.raw`<p><b>Gradient at the point.</b> \(\nabla f=\langle2xy^3,3x^2y^2\rangle=\langle4,12\rangle\).</p>`,String.raw`<p><b>Unit direction first.</b> \(\mathbf u=\frac15\langle3,4\rangle\).</p>`,String.raw`<p><b>Dot.</b> \(\frac{12+48}{5}=12\).</p>`],ans:String.raw`\(12\)`},
{ref:"Exercise 2",title:"A 3D gradient",size:"Drill",q:String.raw`<p>Find \(\nabla f(1,0,2)\) for \(f=xe^{yz}\).</p>`,steps:[String.raw`<p><b>All three partials.</b> \(\langle e^{yz},\ xze^{yz},\ xye^{yz}\rangle\).</p>`,String.raw`<p><b>At the point (\(yz=0\)).</b> \(\langle1,2,0\rangle\).</p>`],ans:String.raw`\(\langle1,2,0\rangle\)`},
{ref:"Exercise 3",title:"Escaping the heat",size:"Applied",q:String.raw`<p>The temperature is \(T=200e^{-x^2-3y^2}\). At \((1,1)\), which way should you move to cool down fastest, and at what rate does \(T\) drop?</p>`,steps:[String.raw`<p><b>Gradient.</b> \(\nabla T=\langle-400xe^{-x^2-3y^2},\ -1200ye^{-x^2-3y^2}\rangle=e^{-4}\langle-400,-1200\rangle\).</p>`,String.raw`<p><b>Fastest cooling is opposite the gradient.</b> Direction \(\frac1{\sqrt{10}}\langle1,3\rangle\).</p>`,String.raw`<p><b>Rate.</b> \(|\nabla T|=400\sqrt{10}\,e^{-4}\approx23\) degrees per unit distance.</p>`],ans:String.raw`Toward \(\langle1,3\rangle\), rate \(400\sqrt{10}e^{-4}\)`},
{ref:"Exercise 4",title:"Tangent plane to an ellipsoid",size:"Challenge",q:String.raw`<p>Find the tangent plane to \(\frac{x^2}4+y^2+\frac{z^2}9=3\) at \((-2,1,-3)\).</p>`,steps:[String.raw`<p><b>The gradient is normal to a level surface.</b> \(\nabla F=\langle\frac x2,2y,\frac{2z}9\rangle=\langle-1,2,-\frac23\rangle\).</p>`,String.raw`<p><b>Plane.</b> \(-(x+2)+2(y-1)-\frac23(z+3)=0\); times \(-3\): \(3x-6y+2z=-18\).</p>`],ans:String.raw`\(3x-6y+2z=-18\)`},
X('x26c3a1'),X('x25c3b1')],
mistakes:[String.raw`Forgetting to make \(\mathbf u\) a unit vector.`,String.raw`Using \(\nabla f\cdot\mathbf u\) for a function that is not differentiable at the point. Use the definition there.`,String.raw`Saying the maximum rate is \(\nabla f\). The rate is the number \(|\nabla f|\); the gradient is the direction.`],
check:[Q(String.raw`At a point, \(|\nabla f|=5\). Which value of \(D_{\mathbf u}f\) is impossible?`,["6","5","0","−5"],0,String.raw`\(D_{\mathbf u}f=|\nabla f|\cos\theta\) lies between \(-5\) and \(5\).`,[null,"5 happens when u points along the gradient.","0 happens along the level curve.","−5 happens when u points against the gradient."]),
Q(String.raw`The gradient at a point is`,["perpendicular to the level curve through that point","tangent to the level curve","always a unit vector","parallel to the x-axis"],0,String.raw`Moving along the level curve doesn't change \(f\), so \(D_{\mathbf u}f=\nabla f\cdot\mathbf u=0\) for the tangent direction.`,[null,"Along the level curve the slope is 0, so the gradient is perpendicular to it, not along it.","Its length is the steepest slope, which can be anything.","It points wherever uphill is."]),
Q(String.raw`\(D_{\mathbf u}f(0,0)\) exists for every \(\mathbf u\) but is not equal to \(\nabla f(0,0)\cdot\mathbf u\) for some \(\mathbf u\). Then`,["f is not differentiable at the origin","f is differentiable at the origin","f is not continuous at the origin, for sure","the gradient does not exist"],0,String.raw`Differentiable functions always satisfy \(D_{\mathbf u}f=\nabla f\cdot\mathbf u\). If it fails, \(f\) cannot be differentiable.`,[null,"Differentiable would force the formula to hold for every u.","Not necessarily; some such functions are continuous. It's differentiability that fails.","The gradient can exist: you can compute it from the two partials."])]},
"14.7":{
idea:String.raw`<p>At a smooth local max or min the tangent plane is flat, so both partials are zero. Those are the <b>critical points</b>. Then the second derivatives decide whether each one is a bowl (min), a dome (max), or a saddle. On a closed bounded region, also check the boundary.</p>`,
body:String.raw`
<p>\((a,b)\) is a <b>critical point</b> if \(f_x(a,b)=f_y(a,b)=0\) (or a partial does not exist). Every local max or min of a differentiable function is a critical point, but not every critical point is a max or min.</p>
<h3>The second derivatives test</h3>
<p>At a critical point, the second partials say how the surface curves. Combine them into one number \(D\).</p>
<div class="thm"><span class="lab">Second derivatives test</span>
<p>Let \(D=f_{xx}f_{yy}-(f_{xy})^2\) at the critical point.</p>
<ul><li>\(D\gt0\) and \(f_{xx}\gt0\): local minimum.</li><li>\(D\gt0\) and \(f_{xx}\lt0\): local maximum.</li><li>\(D\lt0\): saddle point.</li><li>\(D=0\): the test says nothing. Look at \(f\) itself near the point.</li></ul></div>
<p>When \(D=0\), study the sign of \(f-f(a,b)\) near the point, for example along lines or by factoring. 2025 Calc 3 A2 had exactly this case.</p>
<h3>Absolute extremes on a closed, bounded region</h3>
<p>A continuous function on a closed bounded set always has an absolute max and min. To find them:</p>
<div class="note"><span class="lab">The closed interval method in 2D</span><ol><li>Find the values of \(f\) at critical points inside the region.</li><li>Find the extreme values of \(f\) on the boundary (parametrize each edge, or use Lagrange from 14.8).</li><li>The largest of all these is the absolute max, the smallest is the absolute min.</li></ol></div>`,
formulas:[["Critical point","\\(f_x=f_y=0\\)"],["Discriminant","\\(D=f_{xx}f_{yy}-f_{xy}^2\\)"],["Classify","\\(D\\gt0\\): min if \\(f_{xx}\\gt0\\), max if \\(f_{xx}\\lt0\\); \\(D\\lt0\\): saddle"]],
examples:[
E("Example 1","Find and classify",String.raw`<p>Find and classify the critical points of \(f(x,y)=x^4+y^4-4xy+1\).</p>`,
[String.raw`<p><b>Critical points.</b> \(f_x=4x^3-4y=0\Rightarrow y=x^3\). \(f_y=4y^3-4x=0\Rightarrow x=y^3=x^9\). So \(x(x^8-1)=0\): \(x=0,\pm1\). Points \((0,0)\), \((1,1)\), \((-1,-1)\).</p>`,
String.raw`<p><b>Second partials.</b> \(f_{xx}=12x^2\), \(f_{yy}=12y^2\), \(f_{xy}=-4\), so \(D=144x^2y^2-16\).</p>`,
String.raw`<p><b>Classify.</b> \((0,0)\): \(D=-16\), saddle. \((\pm1,\pm1)\): \(D=128\gt0\), \(f_{xx}=12\gt0\), local minima with \(f=-1\).</p>`],
String.raw`Saddle at \((0,0)\); local minima \(-1\) at \((1,1)\) and \((-1,-1)\)`),
E("Example 2","Absolute extremes on a rectangle",String.raw`<p>Find the absolute max and min of \(f(x,y)=x^2-2xy+2y\) on the rectangle \(0\le x\le3\), \(0\le y\le2\).</p>`,
[String.raw`<p><b>Inside.</b> \(f_x=2x-2y=0\), \(f_y=-2x+2=0\): \((1,1)\), with \(f=1\).</p>`,
String.raw`<p><b>Edges.</b> \(y=0\): \(x^2\), from 0 to 9. \(x=3\): \(9-4y\), from 9 down to 1. \(y=2\): \(x^2-4x+4=(x-2)^2\), from 4 down to 0 (at \(x=2\)) up to 1. \(x=0\): \(2y\), from 0 to 4.</p>`,
String.raw`<p><b>Compare.</b> Largest value 9 at \((3,0)\); smallest 0 at \((0,0)\) and \((2,2)\).</p>`],String.raw`Max \(9\) at \((3,0)\); min \(0\) at \((0,0)\) and \((2,2)\)`)],
problems:[
E("Problem 1","",String.raw`<p>Classify the critical point of \(f=x^2+xy+y^2-3x\).</p>`,
[String.raw`<p><b>Set both partials to zero.</b> \(2x+y-3=0\), \(x+2y=0\): \(x=2\), \(y=-1\).</p>`,String.raw`<p><b>Second derivative test.</b> \(D=2\cdot2-1=3\gt0\), \(f_{xx}=2\gt0\): local min, \(f=4-2+1-6=-3\).</p>`],String.raw`Local min \(-3\) at \((2,-1)\)`),
E("Problem 2","",String.raw`<p>The test fails for \(f=x^4+y^4\) at the origin. Classify it anyway.</p>`,
[String.raw`<p><b>The test can't decide.</b> All second partials are 0 there, so \(D=0\).</p>`,String.raw`<p><b>Look at the function itself.</b> But \(f\ge0=f(0,0)\) everywhere: absolute (so local) minimum.</p>`],String.raw`Minimum`),
E("Problem 3","",String.raw`<p>Find the point on the plane \(x+y+z=4\) closest to the origin, by minimizing a function of two variables.</p>`,
[String.raw`<p><b>Minimize the squared distance.</b> \(z=4-x-y\), \(g=x^2+y^2+(4-x-y)^2\).</p>`,String.raw`<p><b>Critical point of the squared distance.</b> \(g_x=2x-2(4-x-y)=0\), \(g_y=2y-2(4-x-y)=0\): \(x=y\), \(3x=4\).</p>`,String.raw`<p><b>Read off the point and distance.</b> Point \((\frac43,\frac43,\frac43)\), distance \(\frac{4}{\sqrt3}\).</p>`],String.raw`\((\frac43,\frac43,\frac43)\)`),
{ref:"Exercise 1",title:"A bowl",size:"Drill",q:String.raw`<p>Find and classify the critical points of \(f=x^2+y^2+4x-6y\).</p>`,steps:[String.raw`<p><b>Set the partials to zero.</b> \(2x+4=0\), \(2y-6=0\): \((-2,3)\).</p>`,String.raw`<p><b>Second derivative test.</b> \(D=2\cdot2-0=4\gt0\), \(f_{xx}=2\gt0\): local minimum, \(f=-13\).</p>`],ans:String.raw`Local min \(-13\) at \((-2,3)\)`},
{ref:"Exercise 2",title:"A saddle",size:"Drill",q:String.raw`<p>Classify the critical point of \(f=xy-2x-y\).</p>`,steps:[String.raw`<p><b>Critical point.</b> \(f_x=y-2=0\), \(f_y=x-1=0\): \((1,2)\).</p>`,String.raw`<p><b>Test.</b> \(f_{xx}=f_{yy}=0\), \(f_{xy}=1\): \(D=-1\lt0\), a saddle.</p>`],ans:String.raw`Saddle at \((1,2)\)`},
{ref:"Exercise 3",title:"Cheapest open box",size:"Applied",q:String.raw`<p>An open-top box must hold 32 m³. Find the dimensions that use the least material.</p>`,steps:[String.raw`<p><b>Objective with one constraint used up.</b> Surface \(S=xy+2xz+2yz\) with \(z=\frac{32}{xy}\): \(S=xy+\frac{64}y+\frac{64}x\).</p>`,String.raw`<p><b>Critical point.</b> \(S_x=y-\frac{64}{x^2}=0\), \(S_y=x-\frac{64}{y^2}=0\). Then \(x^2y=xy^2\), so \(x=y=4\), \(z=2\).</p>`,String.raw`<p><b>Why it is the minimum.</b> \(S\to\infty\) at the edges of the domain, so the one critical point is the minimum: \(S=48\) m².</p>`],ans:String.raw`\(4\times4\times2\) m`},
{ref:"Exercise 4",title:"Absolute extremes on a triangle",size:"Challenge",q:String.raw`<p>Find the absolute max and min of \(f=x^2+y^2-2x\) on the closed triangle with vertices \((2,0)\), \((0,2)\), \((0,-2)\).</p>`,steps:[String.raw`<p><b>Inside.</b> \(f_x=2x-2\), \(f_y=2y\): \((1,0)\), inside, \(f=-1\).</p>`,String.raw`<p><b>Edge \(x=0\).</b> \(f=y^2\) on \([-2,2]\): from 0 to 4.</p>`,String.raw`<p><b>Edge \(y=2-x\).</b> \(f=2x^2-6x+4\), smallest at \(x=\frac32\): \(-\frac12\). The edge \(y=x-2\) is the mirror image.</p>`,String.raw`<p><b>Compare all candidates.</b> Max 4 at \((0,\pm2)\); min \(-1\) at \((1,0)\).</p>`],ans:String.raw`Max 4, min \(-1\)`},
X('x26c3a2'),X('x25c3a2'),X('x24c3p3'),X('x25c3a1')],
mistakes:[String.raw`Calling \(D=0\) a saddle. The test is silent; look at the function.`,String.raw`Forgetting \(f_{xx}\) when \(D\gt0\): it decides max versus min.`,String.raw`Missing critical points by dividing by a variable that can be 0. Factor instead.`],
check:[Q(String.raw`At a critical point \(f_{xx}=-3\), \(f_{yy}=-2\), \(f_{xy}=1\). It is`,["a local maximum","a local minimum","a saddle","unknown"],0,String.raw`\(D=6-1=5\gt0\) and \(f_{xx}\lt0\).`,[null,"With D > 0 the sign of f_xx decides, and f_xx < 0 means max.","A saddle needs D < 0.","D ≠ 0, so the test does decide."]),
Q(String.raw`\(D\lt0\) at a critical point means`,["a saddle point","a local max","a local min","the test fails"],0,String.raw`The surface curves up in one direction and down in another.`,[null,"A max needs D > 0.","A min needs D > 0.","The test fails only when D = 0."]),
Q(String.raw`At a critical point \(D=0\). What should you do?`,["look at the sign of f − f(a,b) nearby","call it a saddle","call it a minimum","nothing, it's not a critical point"],0,String.raw`The test gives no information; the function itself must decide, as in 2025 Calc 3 A2(d).`,[null,"Some D = 0 points are saddles, some are minima, some maxima.","x⁴ + y⁴ is a min with D = 0, but −x⁴ − y⁴ is a max.","It is still critical: both partials are 0."])]},
"14.8":{
idea:String.raw`<p>To maximize \(f\) while staying on a curve or surface \(g=k\), look for where a level curve of \(f\) just touches the constraint. At that point the two curves are tangent, so their normals line up: \(\nabla f=\lambda\nabla g\). That single equation is the method.</p>`,
body:String.raw`
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Constraint circle touching a level line of f at the optimum"><circle class="s" cx="150" cy="105" r="62"/><line class="m" x1="40" y1="200" x2="300" y2="0"/><line class="m" x1="0" y1="185" x2="260" y2="-15"/><line class="a" x1="90" y1="240" x2="330" y2="45"/><circle class="af" cx="194" cy="149" r="5"/><line class="wr" x1="194" y1="149" x2="226" y2="190"/><text x="40" y="40">g(x,y) = k</text><text x="236" y="120">level line of f touches</text><text x="232" y="192">∇f ∥ ∇g</text></svg><figcaption>Lines further right are higher values of f. The best point on the circle is where a level line just touches it.</figcaption></figure>
<p>Picture walking along the constraint curve while reading \(f\). Where \(f\) is biggest, you can't be crossing a level curve of \(f\) (you'd go higher on one side). So you are moving along a level curve: the constraint and the level curve are tangent, and their gradients are parallel.</p>
<div class="def"><span class="lab">Lagrange multipliers, one constraint</span>
<p>To find the max and min of \(f(x,y,z)\) subject to \(g(x,y,z)=k\), solve \[\nabla f=\lambda\nabla g,\qquad g=k.\]</p>
<p>That is four equations in \(x,y,z,\lambda\). Evaluate \(f\) at every solution; the largest is the max, the smallest the min (when the constraint set is closed and bounded).</p></div>
<h3>Solving the system</h3>
<p>The algebra is the hard part. Useful moves: divide two equations to get rid of \(\lambda\) (but first handle the cases where you'd divide by 0); subtract two equations and factor; multiply the equations by \(x\), \(y\), \(z\) and add.</p>
<h3>Two constraints</h3>
<p>With \(g=k\) and \(h=c\) the constraint is a curve, and \(\nabla f\) must lie in the plane of \(\nabla g\) and \(\nabla h\).</p>
<div class="def"><span class="lab">Lagrange multipliers, two constraints</span>
<p>\[\nabla f=\lambda\nabla g+\mu\nabla h,\qquad g=k,\quad h=c.\]</p></div>
<p>All three years of Calc 3 papers had a Lagrange question. Two of them used two constraints.</p>`,
formulas:[["One constraint","\\(\\nabla f=\\lambda\\nabla g,\\ g=k\\)"],["Two constraints","\\(\\nabla f=\\lambda\\nabla g+\\mu\\nabla h\\)"]],
examples:[
E("Example 1","Extremes on a circle",String.raw`<p>Find the max and min of \(f=x^2+2y^2\) on the circle \(x^2+y^2=1\).</p>`,
[String.raw`<p><b>Equations.</b> \(2x=2\lambda x\), \(4y=2\lambda y\), \(x^2+y^2=1\).</p>`,
String.raw`<p><b>Cases from the first.</b> \(x=0\) or \(\lambda=1\). If \(x=0\): \(y=\pm1\), \(f=2\). If \(\lambda=1\): the second gives \(4y=2y\), \(y=0\), so \(x=\pm1\), \(f=1\).</p>`,
String.raw`<p><b>Compare.</b> Max 2 at \((0,\pm1)\), min 1 at \((\pm1,0)\).</p>`],String.raw`Max \(2\), min \(1\)`),
E("Example 2","The biggest box in a sphere",String.raw`<p>Find the largest volume of a box with edges parallel to the axes inscribed in the sphere \(x^2+y^2+z^2=3\).</p>`,
[String.raw`<p><b>Set up.</b> A corner at \((x,y,z)\) with \(x,y,z\gt0\) gives \(V=8xyz\). Constraint \(x^2+y^2+z^2=3\).</p>`,
String.raw`<p><b>Equations.</b> \(8yz=2\lambda x\), \(8xz=2\lambda y\), \(8xy=2\lambda z\).</p>`,
String.raw`<p><b>Multiply by \(x,y,z\).</b> \(8xyz=2\lambda x^2=2\lambda y^2=2\lambda z^2\), so \(x^2=y^2=z^2\) (\(\lambda\ne0\) since \(V\gt0\)).</p>`,
String.raw`<p><b>Constraint.</b> \(3x^2=3\), \(x=y=z=1\), \(V=8\). A cube.</p>`],String.raw`\(8\), a cube of side 2`)],
problems:[
E("Problem 1","",String.raw`<p>Find the max of \(f=xy\) on \(x^2+4y^2=8\).</p>`,
[String.raw`<p><b>Solve the Lagrange equations.</b> \(y=2\lambda x\), \(x=8\lambda y\). Then \(y=16\lambda^2y\): \(y=0\) (gives \(f=0\)) or \(\lambda^2=\frac1{16}\), so \(x=\pm2y\).</p>`,String.raw`<p><b>Put it into the constraint.</b> \(x=2y\): \(8y^2=8\), \(y=\pm1\), \(f=2y^2=2\).</p>`],String.raw`\(2\), at \((2,1)\) and \((-2,-1)\)`),
E("Problem 2","",String.raw`<p>Find the extreme values of \(f=x+2y\) on the curve where \(x+y+z=1\) meets \(y^2+z^2=4\).</p>`,
[String.raw`<p><b>Two constraints.</b> \(\langle1,2,0\rangle=\lambda\langle1,1,1\rangle+\mu\langle0,2y,2z\rangle\).</p>`,
String.raw`<p><b>Solve component by component.</b> First component: \(\lambda=1\). Then \(2=1+2\mu y\) and \(0=1+2\mu z\): \(y=\frac{1}{2\mu}\), \(z=-\frac{1}{2\mu}\), so \(z=-y\).</p>`,
String.raw`<p><b>Use the constraints to finish.</b> \(2y^2=4\): \(y=\pm\sqrt2\), \(z=\mp\sqrt2\), \(x=1\). \(f=1\pm2\sqrt2\).</p>`],String.raw`Max \(1+2\sqrt2\), min \(1-2\sqrt2\)`),
{ref:"Exercise 1",title:"Line on a circle",size:"Drill",q:String.raw`<p>Find the max and min of \(f=x+2y\) on \(x^2+y^2=5\).</p>`,steps:[String.raw`<p><b>Lagrange: \(\nabla f=\lambda\nabla g\).</b> \(1=2\lambda x\), \(2=2\lambda y\), so \(y=2x\).</p>`,String.raw`<p><b>Constraint.</b> \(5x^2=5\), \(x=\pm1\): points \((1,2)\) and \((-1,-2)\).</p>`,String.raw`<p><b>Compare values.</b> Max 5, min \(-5\).</p>`],ans:String.raw`Max 5, min \(-5\)`},
{ref:"Exercise 2",title:"Product on a circle",size:"Drill",q:String.raw`<p>Find the max and min of \(f=xy\) on \(x^2+y^2=8\).</p>`,steps:[String.raw`<p><b>Lagrange.</b> \(y=2\lambda x\), \(x=2\lambda y\), so \(x^2=y^2\).</p>`,String.raw`<p><b>Constraint.</b> \(2x^2=8\), \(x=\pm2\), \(y=\pm2\).</p>`,String.raw`<p><b>Values.</b> Max 4 at \((2,2),(-2,-2)\); min \(-4\) at \((2,-2),(-2,2)\).</p>`],ans:String.raw`Max 4, min \(-4\)`},
{ref:"Exercise 3",title:"Closest point on a plane",size:"Applied",q:String.raw`<p>Find the point of the plane \(x+2y+z=6\) closest to the origin.</p>`,steps:[String.raw`<p><b>Minimize the squared distance.</b> \(f=x^2+y^2+z^2\): \(\langle2x,2y,2z\rangle=\lambda\langle1,2,1\rangle\), so the point is \((s,2s,s)\).</p>`,String.raw`<p><b>Constraint.</b> \(6s=6\), \(s=1\): \((1,2,1)\), distance \(\sqrt6\).</p>`],ans:String.raw`\((1,2,1)\), distance \(\sqrt6\)`},
{ref:"Exercise 4",title:"On a whole disk",size:"Challenge",q:String.raw`<p>Find the extreme values of \(f=x^2+2y^2\) on the disk \(x^2+y^2\le1\).</p>`,steps:[String.raw`<p><b>Inside: ordinary critical points.</b> \(\nabla f=\mathbf 0\) only at \((0,0)\), \(f=0\).</p>`,String.raw`<p><b>Edge: Lagrange (or substitute).</b> On \(x^2+y^2=1\), \(f=1+y^2\), from 1 to 2.</p>`,String.raw`<p><b>Compare.</b> Max 2 at \((0,\pm1)\); min 0 at the origin.</p>`],ans:String.raw`Max 2, min 0`},
X('x26c3b2'),X('x25c3b2'),X('x24c3p4'),X('x24c3p2')],
mistakes:[String.raw`Dividing two equations without first checking whether a variable could be 0. You lose solutions.`,String.raw`Forgetting the constraint equation itself; it is needed to finish.`,String.raw`Stopping at the solutions of the system. You must compare the values of \(f\) at all of them.`],
check:[Q(String.raw`At a constrained maximum of \(f\) on \(g=k\),`,["∇f is parallel to ∇g","∇f = 0","∇g = 0","∇f is perpendicular to ∇g"],0,String.raw`The level curve of \(f\) is tangent to the constraint, so their normals are parallel.`,[null,"∇f is usually not 0 at a constrained max; f could keep growing off the constraint.","∇g = 0 would make the constraint degenerate there.","Perpendicular gradients would mean the curves cross at right angles, so f changes along the constraint."]),
Q(String.raw`How many unknowns are in the Lagrange system for \(f(x,y,z)\) with two constraints?`,["5","4","3","6"],0,String.raw`\(x,y,z,\lambda,\mu\).`,[null,"That is the count for one constraint.","You also need the multipliers.","There are only two multipliers."]),
Q(String.raw`In a Lagrange problem you find three solution points with \(f=2,5,-1\). The constraint is a sphere. The maximum is`,["5","2","the value at the point with the largest x","unknown until you check λ"],0,String.raw`On a closed bounded constraint the max is the largest value of \(f\) among the solutions.`,[null,"2 is not the largest of the three.","The coordinates don't matter, only the f values.","λ isn't needed to compare f values."])]}
}});
})();
