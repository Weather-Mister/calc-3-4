(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
const X=id=>window.EXAMS[id];
EM.chapter(11,{
intro:String.raw`<p>Chapter 11 asks when an infinite sum adds up to a finite number, and then uses the answer to write functions as infinite polynomials (power series and Taylor series). The first half is a toolkit of tests; the exam skill is choosing the right one fast and checking every condition it needs. The second half is where most Calc 4 series points are: radius of convergence, building series from known ones, limits, high derivatives and error bounds.</p>`,
sections:{
"11.1":{
idea:String.raw`<p>A sequence is an infinite list \(a_1,a_2,a_3,\dots\). The only question is what happens far out: do the terms settle down to one number (converge) or not (diverge)? Most of the time you treat \(a_n\) as a function \(f(n)\) and use the limits you already know.</p>`,
body:String.raw`
<p>\(\lim_{n\to\infty}a_n=L\) means the terms get and stay as close to \(L\) as you like. If \(a_n=f(n)\) and \(\lim_{x\to\infty}f(x)=L\), then \(a_n\to L\) too, so L'Hôpital's rule is allowed on \(f(x)\).</p>
<div class="def"><span class="lab">Limits to know</span>
<ul><li>\(r^n\to0\) if \(|r|\lt1\); \(r^n\to\infty\) if \(r\gt1\); diverges if \(r\le-1\).</li><li>\(\left(1+\frac xn\right)^n\to e^x\).</li><li>Growth order: \(\ln n\ll n^p\ll b^n\ll n!\ll n^n\) (for \(p\gt0\), \(b\gt1\)).</li></ul></div>
<h3>Tools</h3>
<p><b>Squeeze:</b> if \(b_n\le a_n\le c_n\) and both outer ones tend to \(L\), so does \(a_n\). Use it for \((-1)^n\) or \(\sin n\) factors: if \(|a_n|\to0\), then \(a_n\to0\).</p>
<p><b>Monotone sequences:</b> a sequence that is increasing and bounded above converges. This is how recursive sequences are handled.</p>`,
formulas:[["Geometric","\\(r^n\\to0\\) for \\(|r|\\lt1\\)"],["e","\\((1+x/n)^n\\to e^x\\)"],["Growth","\\(\\ln n\\ll n^p\\ll b^n\\ll n!\\ll n^n\\)"]],
examples:[
E("Example 1","Use L'Hôpital",String.raw`<p>Find \(\lim_{n\to\infty}\frac{\ln n}{n}\).</p>`,
[String.raw`<p><b>Why a function helps.</b> L'Hôpital works on functions of a real variable, not on lists. So look at \(f(x)=\frac{\ln x}{x}\) instead; if \(f(x)\to L\), then \(a_n=f(n)\to L\) too.</p>`,
String.raw`<p><b>Check the form.</b> Top and bottom both go to \(\infty\): the form \(\frac\infty\infty\), so L'Hôpital applies.</p>`,
String.raw`<p><b>Differentiate top and bottom.</b> \(\frac{1/x}{1}=\frac1x\to0\).</p>`],String.raw`\(0\)`),
E("Example 2","A limit of the form 1^∞",String.raw`<p>Find \(\lim\left(1-\frac2n\right)^{3n}\).</p>`,
[String.raw`<p><b>Spot the shape.</b> The base goes to 1 and the power to \(\infty\). "\(1^\infty\)" is not automatically 1: it is the shape of \(\left(1+\frac xn\right)^n\to e^x\).</p>`,
String.raw`<p><b>Split the power.</b> \(\left(1-\frac2n\right)^{3n}=\left[\left(1-\frac2n\right)^n\right]^3\).</p>`,
String.raw`<p><b>Use the known limit.</b> The inside tends to \(e^{-2}\) (that is \(x=-2\)), so the whole thing tends to \((e^{-2})^3\).</p>`],String.raw`\(e^{-6}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(a_n=\frac{(-1)^nn}{n^2+1}\) converge?</p>`,
[String.raw`<p><b>Why look at \(|a_n|\).</b> The sign flips, so \(a_n\) has no single formula to take a limit of. But if the size \(|a_n|\) goes to 0, the terms are squeezed to 0 whatever the sign.</p>`,
String.raw`<p><b>The size.</b> \(|a_n|=\frac{n}{n^2+1}\): degree 1 over degree 2, so it tends to 0.</p>`,
String.raw`<p><b>Squeeze.</b> \(-|a_n|\le a_n\le|a_n|\), and both outer sequences go to 0, so \(a_n\to0\).</p>`],String.raw`Yes, to \(0\)`),
E("Problem 2","",String.raw`<p>Find \(\lim\frac{n!}{n^n}\).</p>`,
[String.raw`<p><b>Write both out as products.</b> \(\frac{n!}{n^n}=\frac{1\cdot2\cdot3\cdots n}{n\cdot n\cdot n\cdots n}=\frac1n\cdot\frac2n\cdots\frac nn\).</p>`,
String.raw`<p><b>Bound it.</b> Every factor after the first is at most 1, so the product is at most its first factor, \(\frac1n\).</p>`,
String.raw`<p><b>Squeeze.</b> \(0\lt\frac{n!}{n^n}\le\frac1n\to0\).</p>`],String.raw`\(0\)`),
E("Problem 3","",String.raw`<p>Find \(\lim\sqrt[n]{n}\).</p>`,
[String.raw`<p><b>Why take a log.</b> A variable in the power is easiest after a logarithm: \(\ln\sqrt[n]n=\frac{\ln n}{n}\).</p>`,
String.raw`<p><b>That limit is Example 1.</b> \(\frac{\ln n}{n}\to0\).</p>`,
String.raw`<p><b>Undo the log.</b> \(\sqrt[n]n=e^{\ln n/n}\to e^0=1\). You will need this fact in the root test.</p>`],String.raw`\(1\)`),
{ref:"Exercise 1",title:"Rational sequence",size:"Drill",q:String.raw`<p>Find \(\lim\dfrac{3n^2-n}{5n^2+2}\).</p>`,steps:[String.raw`<p><b>Divide top and bottom by the top power, \(n^2\).</b> \(\frac{3-1/n}{5+2/n^2}\to\frac35\).</p>`],ans:String.raw`\(\frac35\)`},
{ref:"Exercise 2",title:"Shrinking with a sign",size:"Drill",q:String.raw`<p>Does \(a_n=\dfrac{(-1)^n}{\sqrt n}\) converge?</p>`,steps:[String.raw`<p><b>Size.</b> \(|a_n|=\frac1{\sqrt n}\to0\).</p>`,String.raw`<p><b>Squeeze.</b> So \(a_n\to0\).</p>`],ans:String.raw`Yes, to 0`},
{ref:"Exercise 3",title:"Limit of a sequence",size:"Drill",q:String.raw`<p>Find \(\lim_{n\to\infty}\frac{2 n^{3} + n}{n^{3} - 4}\).</p>`,steps:[String.raw`<p><b>Method.</b> Divide by the top power of \(n\).</p>`,String.raw`<p><b>Limit.</b> \(2\).</p>`],ans:String.raw`\(2\)`},
{ref:"Exercise 4",title:"Limit of a sequence",size:"Drill",q:String.raw`<p>Find \(\lim_{n\to\infty}\frac{n}{\sqrt{n^{2} + 1}}\).</p>`,steps:[String.raw`<p><b>Method.</b> Divide by \(n\): \(\frac{1}{\sqrt{1+1/n^2}}\).</p>`,String.raw`<p><b>Limit.</b> \(1\).</p>`],ans:String.raw`\(1\)`},
{ref:"Exercise 5",title:"Limit of a sequence",size:"Drill",q:String.raw`<p>Find \(\lim_{n\to\infty}n \sin{\left(\frac{1}{n} \right)}\).</p>`,steps:[String.raw`<p><b>Method.</b> Write it as \(\frac{\sin(1/n)}{1/n}\) and use \(\frac{\sin u}u\to1\) as \(u\to0\).</p>`,String.raw`<p><b>Limit.</b> \(1\).</p>`],ans:String.raw`\(1\)`},
{ref:"Exercise 6",title:"Oscillating",size:"Applied",q:String.raw`<p>Does \(a_n=\cos(n\pi)\) converge?</p>`,steps:[String.raw`<p><b>Write out terms.</b> \(-1,1,-1,1,\dots\), that is \((-1)^n\).</p>`,String.raw`<p><b>Conclude.</b> It never settles: divergent.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 7",title:"Limit of a sequence",size:"Applied",q:String.raw`<p>Find \(\lim_{n\to\infty}\left(1 + \frac{3}{n}\right)^{n}\).</p>`,steps:[String.raw`<p><b>Method.</b> The \(1^\infty\) shape: \(\left(1+\frac xn\right)^n\to e^x\) with \(x=3\).</p>`,String.raw`<p><b>Limit.</b> \(e^{3}\).</p>`],ans:String.raw`\(e^{3}\)`},
{ref:"Exercise 8",title:"Limit of a sequence",size:"Applied",q:String.raw`<p>Find \(\lim_{n\to\infty}\frac{\ln{\left(n \right)}}{\sqrt{n}}\).</p>`,steps:[String.raw`<p><b>Method.</b> Treat it as \(\frac{\ln x}{\sqrt x}\); L'Hôpital: \(\frac{1/x}{1/(2\sqrt x)}=\frac{2}{\sqrt x}\to0\).</p>`,String.raw`<p><b>Limit.</b> \(0\).</p>`],ans:String.raw`\(0\)`},
{ref:"Exercise 9",title:"A recursive sequence",size:"Challenge",q:String.raw`<p>\(a_1=1\), \(a_{n+1}=\sqrt{2+a_n}\). Show it converges and find the limit.</p>`,steps:[String.raw`<p><b>Bounded by 2 (induction).</b> \(a_1\lt2\); if \(a_n\lt2\) then \(a_{n+1}\lt\sqrt4=2\).</p>`,String.raw`<p><b>Increasing (induction).</b> \(a_2=\sqrt3\gt a_1\); if \(a_{n+1}\gt a_n\) then \(\sqrt{2+a_{n+1}}\gt\sqrt{2+a_n}\).</p>`,String.raw`<p><b>Monotone and bounded, so it converges, say to \(L\).</b> Take limits in the rule: \(L=\sqrt{2+L}\), \(L^2-L-2=0\), \(L=2\) (not \(-1\), since \(a_n\gt0\)).</p>`],ans:String.raw`\(2\)`},
{ref:"Exercise 10",title:"Bounded and monotone",size:"Challenge",q:String.raw`<p>Show \(a_n=\frac{n}{n+1}\) is increasing and bounded, and find its limit.</p>`,steps:[String.raw`<p><b>Increasing.</b> \(a_{n+1}-a_n=\frac{n+1}{n+2}-\frac n{n+1}=\frac1{(n+1)(n+2)}\gt0\).</p>`,String.raw`<p><b>Bounded.</b> \(a_n\lt1\) always.</p>`,String.raw`<p><b>Limit.</b> Divide by \(n\): \(\frac1{1+1/n}\to1\).</p>`],ans:String.raw`\(1\)`},
{ref:"Exercise 11",title:"Decreasing and bounded below",size:"Applied",q:String.raw`<p>\(a_1=2\), \(a_{n+1}=\dfrac{a_n}{a_n+3}\). Show it converges and find the limit.</p>`,steps:[String.raw`<p><b>Bounded below.</b> If \(a_n\gt0\) then \(a_{n+1}\gt0\). By induction every term is positive.</p>`,String.raw`<p><b>Decreasing.</b> \(\frac{a_{n+1}}{a_n}=\frac1{a_n+3}\lt1\) because \(a_n\gt0\).</p>`,String.raw`<p><b>Monotone sequence theorem.</b> Decreasing and bounded below, so it converges to some \(L\ge0\).</p>`,String.raw`<p><b>Find \(L\).</b> Let \(n\to\infty\) in the recursion: \(L=\frac{L}{L+3}\), so \(L(L+2)=0\). \(L=-2\) is impossible since \(L\ge0\). So \(L=0\).</p>`],ans:String.raw`Converges to \(0\)`}],
mistakes:[String.raw`Confusing the sequence \(a_n\) with the series \(\sum a_n\). A sequence can converge while its series diverges (\(\frac1n\)).`,String.raw`Treating \(1^\infty\) as 1. \(\left(1+\frac1n\right)^n\to e\), not 1: rewrite it with the \(e^x\) limit or take logs.`,String.raw`Saying \((-1)^n\) converges because it stays bounded. Bounded is not enough: it keeps jumping between \(-1\) and \(1\), so it diverges.`],
check:[Q(String.raw`\(\lim\frac{2^n}{n!}\) is`,["0","∞","1","2"],0,String.raw`Factorials beat exponentials.`,[null,"n! grows much faster than 2ⁿ.","The ratio shrinks to 0.","The ratio shrinks to 0."]),
Q(String.raw`\((-0.9)^n\) as \(n\to\infty\)`,["converges to 0","diverges","converges to −0.9","oscillates forever"],0,String.raw`\(|r|\lt1\).`,[null,"|−0.9| < 1, so it shrinks.","It shrinks, it doesn't stay at −0.9.","The swings shrink to 0."]),
Q(String.raw`\(\lim\left(1+\frac1n\right)^{n}\) is`,["e","1","∞","0"],0,String.raw`The definition of \(e\).`,[null,"1^∞ is not automatically 1.","It stays bounded.","It is bigger than 1."])]},
"11.2":{
idea:String.raw`<p>A series \(\sum a_n\) is an infinite sum. You can't add infinitely many numbers, so you add the first \(N\) (the partial sum \(s_N\)) and see whether \(s_N\) settles down. Two series you can sum exactly, geometric and telescoping, and one test that only ever proves divergence.</p>`,
body:String.raw`
<p>\(\sum_{n=1}^\infty a_n=\lim_{N\to\infty}s_N\), with \(s_N=a_1+\dots+a_N\), if the limit exists.</p>
<div class="w" data-w="psum" data-o='{}'></div>
<div class="thm"><span class="lab">Geometric series</span>
<p>\(\displaystyle\sum_{n=0}^\infty ar^n=\frac{a}{1-r}\) if \(|r|\lt1\), and diverges if \(|r|\ge1\). Here \(a\) is the first term.</p></div>
<p><b>Telescoping:</b> write \(a_n\) as a difference so the partial sum collapses, e.g. \(\frac{1}{n(n+1)}=\frac1n-\frac1{n+1}\), \(s_N=1-\frac{1}{N+1}\to1\).</p>
<div class="thm"><span class="lab">Test for divergence</span>
<p>If \(a_n\not\to0\), then \(\sum a_n\) diverges. If \(a_n\to0\), the test says nothing: \(\sum\frac1n\) diverges anyway (try it in the widget).</p></div>`,
formulas:[["Geometric","\\(\\sum_{n\\ge0}ar^n=\\frac{a}{1-r},\\ |r|\\lt1\\)"],["Divergence test","\\(a_n\\not\\to0\\Rightarrow\\) diverges"],["Harmonic","\\(\\sum\\frac1n\\) diverges"]],
examples:[
E("Example 1","Geometric",String.raw`<p>Sum \(\sum_{n=1}^\infty\frac{2^{n+1}}{5^n}\).</p>`,
[String.raw`<p><b>Is it geometric?</b> Each term is the previous one times the same number: \(\frac{2^{n+2}}{5^{n+1}}\div\frac{2^{n+1}}{5^n}=\frac25\). So yes, with \(r=\frac25\).</p>`,
String.raw`<p><b>Does it converge?</b> \(|r|=\frac25\lt1\), so it does.</p>`,
String.raw`<p><b>First term.</b> The sum starts at \(n=1\), so the first term is \(\frac{2^2}{5}=\frac45\).</p>`,
String.raw`<p><b>Sum.</b> First term over \(1-r\): \(\frac{4/5}{1-2/5}=\frac{4/5}{3/5}=\frac43\).</p>`],String.raw`\(\frac43\)`),
E("Example 2","Telescoping",String.raw`<p>Sum \(\sum_{n=2}^\infty\frac{2}{n^2-1}\).</p>`,
[String.raw`<p><b>Why partial fractions.</b> Writing a term as a difference makes neighbouring terms cancel. \(\frac{2}{(n-1)(n+1)}=\frac{1}{n-1}-\frac{1}{n+1}\).</p>`,
String.raw`<p><b>Write out the partial sum.</b> \(\left(1-\frac13\right)+\left(\frac12-\frac14\right)+\left(\frac13-\frac15\right)+\dots+\left(\frac1{N-1}-\frac1{N+1}\right)\). Each negative part cancels a positive part two terms later.</p>`,
String.raw`<p><b>What survives.</b> \(s_N=1+\frac12-\frac1N-\frac1{N+1}\).</p>`,
String.raw`<p><b>Let \(N\to\infty\).</b> \(s_N\to\frac32\).</p>`],String.raw`\(\frac32\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{n}{2n+1}\) converge?</p>`,
[String.raw`<p><b>First check: do the terms go to 0?</b> \(\frac{n}{2n+1}\to\frac12\).</p>`,
String.raw`<p><b>Divergence test.</b> The terms tend to \(\frac12\ne0\), so you keep adding about \(\frac12\) forever. The series diverges.</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Write \(0.\overline{27}\) as a fraction.</p>`,
[String.raw`<p><b>Split into a sum.</b> \(0.272727\ldots=\frac{27}{100}+\frac{27}{100^2}+\frac{27}{100^3}+\cdots\)</p>`,
String.raw`<p><b>Geometric.</b> First term \(\frac{27}{100}\), ratio \(\frac1{100}\).</p>`,
String.raw`<p><b>Sum.</b> \(\frac{27/100}{1-1/100}=\frac{27}{99}=\frac3{11}\).</p>`],String.raw`\(\frac3{11}\)`),
E("Problem 3","",String.raw`<p>For which \(x\) does \(\sum_{n=0}^\infty(x-2)^n\) converge, and to what?</p>`,
[String.raw`<p><b>Geometric with ratio \(r=x-2\).</b> It converges exactly when \(|x-2|\lt1\), that is \(1\lt x\lt3\).</p>`,
String.raw`<p><b>Sum.</b> The first term is 1, so the sum is \(\frac{1}{1-(x-2)}=\frac{1}{3-x}\).</p>`],String.raw`\(1\lt x\lt3\), sum \(\frac{1}{3-x}\)`),
{ref:"Exercise 1",title:"Geometric",size:"Drill",q:String.raw`<p>Sum \(\displaystyle\sum_{n=0}^\infty3\left(-\frac12\right)^n\).</p>`,steps:[String.raw`<p><b>First term 3, ratio \(-\frac12\), \(|r|\lt1\).</b> \(\frac{3}{1+1/2}=2\).</p>`],ans:String.raw`\(2\)`},
{ref:"Exercise 2",title:"Telescoping",size:"Drill",q:String.raw`<p>Sum \(\displaystyle\sum_{n=1}^\infty\frac1{n(n+2)}\).</p>`,steps:[String.raw`<p><b>Partial fractions.</b> \(\frac12\left(\frac1n-\frac1{n+2}\right)\).</p>`,String.raw`<p><b>What survives.</b> \(\frac12\left(1+\frac12-\frac1{N+1}-\frac1{N+2}\right)\to\frac34\).</p>`],ans:String.raw`\(\frac34\)`},
{ref:"Exercise 3",title:"Geometric sum",size:"Drill",q:String.raw`<p>Sum \(\displaystyle\sum_{n=0}^\infty 5\left(\frac{2}{3}\right)^{n}\).</p>`,steps:[String.raw`<p><b>First term and ratio.</b> First term \(5\), ratio \(\frac{2}{3}\), and \(|r|\lt1\).</p>`,String.raw`<p><b>Sum.</b> \(\frac{a}{1-r}=15\).</p>`],ans:String.raw`\(15\)`},
{ref:"Exercise 4",title:"Geometric sum",size:"Drill",q:String.raw`<p>Sum \(\displaystyle\sum_{n=0}^\infty 1\left(- \frac{3}{4}\right)^{n}\).</p>`,steps:[String.raw`<p><b>First term and ratio.</b> First term \(1\), ratio \(- \frac{3}{4}\), and \(|r|\lt1\).</p>`,String.raw`<p><b>Sum.</b> \(\frac{a}{1-r}=\frac{4}{7}\).</p>`],ans:String.raw`\(\frac{4}{7}\)`},
{ref:"Exercise 5",title:"Divergence test",size:"Drill",q:String.raw`<p>Does \(\sum\frac{n^2}{3n^2+1}\) converge?</p>`,steps:[String.raw`<p><b>Terms first.</b> \(\frac{n^2}{3n^2+1}\to\frac13\ne0\).</p>`,String.raw`<p><b>Conclude.</b> Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 6",title:"A bouncing ball",size:"Applied",q:String.raw`<p>A ball dropped from 10 m bounces back to \(\frac34\) of its previous height each time. How far does it travel in total?</p>`,steps:[String.raw`<p><b>Down once, then up and down for each bounce.</b> \(10+2\left(10\cdot\frac34+10\left(\frac34\right)^2+\cdots\right)\).</p>`,String.raw`<p><b>Geometric bracket.</b> \(\frac{7.5}{1-3/4}=30\).</p>`,String.raw`<p><b>Total.</b> \(10+60=70\) m.</p>`],ans:String.raw`70 m`},
{ref:"Exercise 7",title:"Geometric sum",size:"Applied",q:String.raw`<p>Sum \(\displaystyle\sum_{n=1}^\infty \frac{1}{9}\left(\frac{1}{3}\right)^{n-1}\).</p>`,steps:[String.raw`<p><b>First term and ratio.</b> First term \(\frac{1}{9}\), ratio \(\frac{1}{3}\), and \(|r|\lt1\).</p>`,String.raw`<p><b>Sum.</b> \(\frac{a}{1-r}=\frac{1}{6}\).</p>`],ans:String.raw`\(\frac{1}{6}\)`},
{ref:"Exercise 8",title:"Repeating decimal",size:"Applied",q:String.raw`<p>Write \(1.\overline{234}\) as a fraction.</p>`,steps:[String.raw`<p><b>Split.</b> \(1+\frac{234}{1000}+\frac{234}{1000^2}+\cdots\).</p>`,String.raw`<p><b>Geometric.</b> \(1+\frac{234/1000}{1-1/1000}=1+\frac{234}{999}=\frac{1233}{999}=\frac{137}{111}\).</p>`],ans:String.raw`\(\frac{137}{111}\)`},
{ref:"Exercise 9",title:"A telescoping log",size:"Challenge",q:String.raw`<p>Does \(\displaystyle\sum_{n=1}^\infty\ln\frac{n}{n+1}\) converge?</p>`,steps:[String.raw`<p><b>Split the log.</b> \(\ln n-\ln(n+1)\).</p>`,String.raw`<p><b>Partial sum.</b> \(s_N=\ln1-\ln(N+1)=-\ln(N+1)\to-\infty\). Diverges, even though the terms go to 0.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 10",title:"For which x?",size:"Challenge",q:String.raw`<p>For which \(x\) does \(\sum_{n=0}^\infty\frac{(x-1)^n}{2^n}\) converge, and to what?</p>`,steps:[String.raw`<p><b>Geometric with \(r=\frac{x-1}2\).</b> Needs \(|x-1|\lt2\): \(-1\lt x\lt3\).</p>`,String.raw`<p><b>Sum.</b> \(\frac1{1-\frac{x-1}2}=\frac2{3-x}\).</p>`],ans:String.raw`\(-1\lt x\lt3\), sum \(\frac2{3-x}\)`}],
mistakes:[String.raw`Using the divergence test to show convergence. \(a_n\to0\) proves nothing.`,String.raw`Using \(\frac{1}{1-r}\) when the series starts at \(n=1\). Use first term over \(1-r\).`],
check:[Q(String.raw`\(\sum\frac{1}{n}\) has \(a_n\to0\). It`,["diverges","converges","converges to 1","can't be decided"],0,String.raw`The harmonic series grows like \(\ln N\).`,[null,"a_n → 0 is necessary, not sufficient.","It grows without bound.","The integral test settles it: it diverges."]),
Q(String.raw`\(\sum_{n=0}^\infty\left(\frac{-1}{3}\right)^n=\)`,["3/4","3/2","−1/2","diverges"],0,String.raw`\(\frac{1}{1+1/3}=\frac34\).`,[null,"That is 1/(1 − 1/3); the ratio is negative.","Check: 1/(1 − (−1/3)).","|r| < 1, so it converges."]),
Q(String.raw`If \(\lim a_n=2\), then \(\sum a_n\)`,["diverges","converges to 2","converges","might converge"],0,String.raw`Terms not going to 0 means divergence.`,[null,"The terms approach 2, so you keep adding about 2.","It can't converge with terms near 2.","It can't converge with terms near 2."])]},
"11.3":{
idea:String.raw`<p>If the terms come from a positive decreasing function, \(a_n=f(n)\), then the series and the integral \(\int_1^\infty f\,dx\) either both converge or both diverge: the series is a staircase under or over the curve. This settles the \(p\)-series, the benchmark for every comparison.</p>`,
body:String.raw`
<div class="thm"><span class="lab">The integral test</span>
<p>Suppose \(f\) is continuous, positive and decreasing on \([1,\infty)\) and \(a_n=f(n)\). Then \(\sum a_n\) converges exactly when \(\int_1^\infty f(x)\,dx\) converges.</p></div>
<p>All three conditions must be stated on the exam (2026 Calc 4 B3 asked for "every requirement"). Decreasing can be shown with \(f'\lt0\), or because the denominator increases.</p>
<div class="thm"><span class="lab">p-series</span>
<p>\(\displaystyle\sum\frac{1}{n^p}\) converges if \(p\gt1\) and diverges if \(p\le1\).</p></div>
<h3>Estimating the sum</h3>
<p>The error after \(N\) terms, \(R_N=s-s_N\), satisfies \(\int_{N+1}^\infty f\,dx\le R_N\le\int_N^\infty f\,dx\).</p>`,
formulas:[["Integral test","\\(\\sum f(n)\\) and \\(\\int_1^\\infty f\\) together"],["p-series","\\(\\sum n^{-p}\\) converges \\(\\iff p\\gt1\\)"],["Remainder","\\(\\int_{N+1}^\\infty f\\le R_N\\le\\int_N^\\infty f\\)"]],
examples:[
E("Example 1","With a logarithm",String.raw`<p>Does \(\sum_{n\ge2}\frac{1}{n\ln n}\) converge?</p>`,
[String.raw`<p><b>Why the integral test.</b> No comparison is obvious, but \(\frac{1}{x\ln x}\) has an easy antiderivative.</p>`,
String.raw`<p><b>State the conditions.</b> \(f(x)=\frac{1}{x\ln x}\) is continuous and positive for \(x\ge2\), and decreasing because its denominator \(x\ln x\) increases.</p>`,
String.raw`<p><b>Integrate.</b> With \(u=\ln x\), \(du=\frac{dx}x\): \(\int_2^\infty\frac{dx}{x\ln x}=\int_{\ln2}^\infty\frac{du}u=\left[\ln u\right]_{\ln2}^\infty=\infty\).</p>`,
String.raw`<p><b>Conclude.</b> The integral diverges, so the series diverges.</p>`],String.raw`Diverges`),
E("Example 2","How many terms",String.raw`<p>How many terms of \(\sum\frac{1}{n^3}\) guarantee an error below \(0.005\)?</p>`,
[String.raw`<p><b>Why the integral bounds the error.</b> The tail \(R_N=\sum_{n\gt N}\frac1{n^3}\) is a staircase sitting under the curve \(\frac1{x^3}\) from \(N\) on, so \(R_N\le\int_N^\infty x^{-3}\,dx\).</p>`,
String.raw`<p><b>Compute.</b> \(\int_N^\infty x^{-3}\,dx=\frac{1}{2N^2}\).</p>`,
String.raw`<p><b>Solve.</b> \(\frac{1}{2N^2}\lt0.005\) needs \(N^2\gt100\), so \(N\gt10\). Eleven terms are enough.</p>`],String.raw`\(N=11\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{1}{n^{1.01}}\) converge?</p>`,
[String.raw`<p><b>Recognise it.</b> A \(p\)-series with \(p=1.01\).</p>`,
String.raw`<p><b>Apply the rule.</b> \(p\gt1\), so it converges, however slowly. The cut-off is exactly at \(p=1\).</p>`],String.raw`Converges`),
E("Problem 2","",String.raw`<p>Does \(\sum\frac{n}{e^{n^2}}\) converge?</p>`,
[String.raw`<p><b>Why the integral test.</b> \(xe^{-x^2}\) is a perfect substitution integral.</p>`,
String.raw`<p><b>Conditions.</b> \(f(x)=xe^{-x^2}\) is continuous and positive; \(f'(x)=(1-2x^2)e^{-x^2}\lt0\) for \(x\ge1\), so it decreases.</p>`,
String.raw`<p><b>Integrate.</b> \(\int_1^\infty xe^{-x^2}dx=\left[-\frac12e^{-x^2}\right]_1^\infty=\frac1{2e}\), finite. The series converges.</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>For which \(p\) does \(\sum_{n\ge2}\frac{1}{n(\ln n)^p}\) converge?</p>`,
[String.raw`<p><b>Same substitution as Example 1.</b> \(u=\ln x\) turns \(\int_2^\infty\frac{dx}{x(\ln x)^p}\) into \(\int_{\ln2}^\infty u^{-p}\,du\).</p>`,
String.raw`<p><b>That is a \(p\)-integral.</b> It is finite exactly when \(p\gt1\). (The conditions hold for \(p\gt0\); for \(p\le0\) the terms are at least \(\frac1n\) and it diverges anyway.)</p>`],String.raw`\(p\gt1\)`),
{ref:"Exercise 1",title:"p-series",size:"Drill",q:String.raw`<p>Decide: (a) \(\sum\frac1{n^{\sqrt2}}\) (b) \(\sum\frac1{n^{0.9}}\).</p>`,steps:[String.raw`<p><b>Compare \(p\) with 1.</b> (a) \(p=\sqrt2\gt1\): converges. (b) \(p=0.9\le1\): diverges.</p>`],ans:String.raw`(a) converges (b) diverges`},
{ref:"Exercise 2",title:"Integral test",size:"Drill",q:String.raw`<p>Does \(\sum\frac1{n^2+1}\) converge? Use the integral test.</p>`,steps:[String.raw`<p><b>Conditions.</b> \(\frac1{x^2+1}\) is positive, continuous and decreasing.</p>`,String.raw`<p><b>Integral.</b> \(\int_1^\infty\frac{dx}{x^2+1}=\frac\pi2-\frac\pi4=\frac\pi4\), finite. Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 3",title:"Integral test",size:"Drill",q:String.raw`<p>Use the integral test on \(\displaystyle\sum_{n\ge1}n e^{- n}\).</p>`,steps:[String.raw`<p><b>Conditions.</b> \(f(x)=x e^{- x}\) is continuous and positive, and decreasing for large \(x\) (its derivative is negative there).</p>`,String.raw`<p><b>Integral.</b> \(\int_{1}^\infty f\,dx=\frac{2}{e}\).</p>`,String.raw`<p><b>Conclude.</b> Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 4",title:"Integral test",size:"Drill",q:String.raw`<p>Use the integral test on \(\displaystyle\sum_{n\ge1}\frac{1}{2 n + 1}\).</p>`,steps:[String.raw`<p><b>Conditions.</b> \(f(x)=\frac{1}{2 x + 1}\) is continuous and positive, and decreasing for large \(x\) (its derivative is negative there).</p>`,String.raw`<p><b>Integral.</b> \(\int_{1}^\infty f\,dx=\infty\).</p>`,String.raw`<p><b>Conclude.</b> Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 5",title:"Integral test",size:"Drill",q:String.raw`<p>Use the integral test on \(\displaystyle\sum_{n\ge1}\frac{n}{n^{2} + 1}\).</p>`,steps:[String.raw`<p><b>Conditions.</b> \(f(x)=\frac{x}{x^{2} + 1}\) is continuous and positive, and decreasing for large \(x\) (its derivative is negative there).</p>`,String.raw`<p><b>Integral.</b> \(\int_{1}^\infty f\,dx=\infty\).</p>`,String.raw`<p><b>Conclude.</b> Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 6",title:"Error after five terms",size:"Applied",q:String.raw`<p>Bound the error in \(\sum\frac1{n^4}\approx s_5\).</p>`,steps:[String.raw`<p><b>The tail sits under the curve.</b> \(R_5\le\int_5^\infty x^{-4}\,dx\).</p>`,String.raw`<p><b>Compute.</b> \(\frac1{3\cdot125}=\frac1{375}\approx0.0027\).</p>`],ans:String.raw`\(R_5\le\frac1{375}\)`},
{ref:"Exercise 7",title:"Integral test",size:"Applied",q:String.raw`<p>Use the integral test on \(\displaystyle\sum_{n\ge2}\frac{1}{n \ln{\left(n \right)}^{2}}\).</p>`,steps:[String.raw`<p><b>Conditions.</b> \(f(x)=\frac{1}{x \ln{\left(x \right)}^{2}}\) is continuous and positive, and decreasing for large \(x\) (its derivative is negative there).</p>`,String.raw`<p><b>Integral.</b> \(\int_{2}^\infty f\,dx=\frac{1}{\ln{\left(2 \right)}}\).</p>`,String.raw`<p><b>Conclude.</b> Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 8",title:"How many terms?",size:"Applied",q:String.raw`<p>How many terms of \(\sum\frac1{n^2}\) guarantee an error below 0.01?</p>`,steps:[String.raw`<p><b>Bound the tail.</b> \(R_N\le\int_N^\infty x^{-2}dx=\frac1N\).</p>`,String.raw`<p><b>Solve.</b> \(\frac1N\lt0.01\): \(N\gt100\), so 101 terms. (The sharper bound \(\int_{N+1}^\infty\) shows this is close to necessary.)</p>`],ans:String.raw`101 terms`},
{ref:"Exercise 9",title:"Decreasing only eventually",size:"Challenge",q:String.raw`<p>Does \(\sum\frac{\ln n}{n^2}\) converge?</p>`,steps:[String.raw`<p><b>Conditions.</b> \(f=\frac{\ln x}{x^2}\) is positive for \(x\gt1\); \(f'=\frac{1-2\ln x}{x^3}\lt0\) for \(x\gt\sqrt e\), so it decreases eventually, which is enough.</p>`,String.raw`<p><b>Integral by parts.</b> \(\int_1^\infty\frac{\ln x}{x^2}\,dx=\left[-\frac{\ln x}{x}\right]_1^\infty+\int_1^\infty\frac{dx}{x^2}=0+1\). Finite: converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 10",title:"Squeeze the sum",size:"Challenge",q:String.raw`<p>Use \(s_{10}\) and the integral bounds to estimate \(\sum\frac1{n^3}\).</p>`,steps:[String.raw`<p><b>Bounds on the tail.</b> \(\int_{11}^\infty x^{-3}=\frac1{242}\le R_{10}\le\int_{10}^\infty x^{-3}=\frac1{200}\).</p>`,String.raw`<p><b>Add to \(s_{10}\approx1.19753\).</b> \(1.20166\le s\le1.20253\); the true value is \(1.20206\).</p>`],ans:String.raw`Between 1.2017 and 1.2025`}],
mistakes:[String.raw`Skipping the conditions (positive, continuous, decreasing).`,String.raw`Thinking the value of the integral equals the sum of the series. Only convergence matches.`],
check:[Q(String.raw`\(\sum\frac{1}{\sqrt n}\)`,["diverges, p = 1/2","converges, p = 1/2","converges by the divergence test","diverges because terms don't go to 0"],0,String.raw`\(p=\frac12\le1\).`,[null,"p must be greater than 1 to converge.","The divergence test can't prove convergence.","The terms do go to 0."]),
Q(String.raw`The integral test needs \(f\) to be`,["positive, continuous and decreasing","only continuous","increasing","a polynomial"],0,String.raw`All three.`,[null,"Positive and decreasing are needed too.","Then the terms wouldn't go to 0.","Any such function works."]),
Q(String.raw`If \(\int_1^\infty f=2\), the series \(\sum f(n)\)`,["converges, not necessarily to 2","converges to 2","diverges","converges to 1"],0,String.raw`The test matches convergence only, not the value.`,[null,"The staircase and the curve have different areas.","The integral converges, so the series does too.","No reason for that value."])]},
"11.4":{
idea:String.raw`<p>To decide a positive series you can't sum, compare it with one you know: a \(p\)-series or a geometric series. If yours is smaller than a convergent one, it converges; if it is bigger than a divergent one, it diverges. The limit comparison test does the same thing by looking at the ratio of the terms.</p>`,
body:String.raw`
<div class="thm"><span class="lab">The comparison test</span>
<p>For positive terms: if \(a_n\le b_n\) and \(\sum b_n\) converges, so does \(\sum a_n\). If \(a_n\ge b_n\) and \(\sum b_n\) diverges, so does \(\sum a_n\).</p></div>
<p>The inequality has to point the useful way. Being smaller than a divergent series tells you nothing.</p>
<div class="thm"><span class="lab">Limit comparison test</span>
<p>For positive terms, if \(\lim\frac{a_n}{b_n}=c\) with \(0\lt c\lt\infty\), then both series converge or both diverge.</p></div>
<p>Pick \(b_n\) by keeping only the biggest power on top and bottom: \(\frac{3n^2+1}{n^4-n}\) behaves like \(\frac{3}{n^2}\), so use \(b_n=\frac1{n^2}\).</p>
<p><b>Why the comparison test works.</b> For positive terms the partial sums \(s_n\) only go up. If \(a_n\le b_n\) and \(\sum b_n=B\) converges, then every \(s_n\le B\). An increasing sequence that is bounded above converges (the monotone sequence theorem of 11.1), so \(\sum a_n\) converges. The divergence half is the same argument turned round.</p>`,
formulas:[["Comparison","\\(0\\le a_n\\le b_n,\\ \\sum b_n\\) conv \\(\\Rightarrow\\sum a_n\\) conv"],["Limit comparison","\\(a_n/b_n\\to c\\in(0,\\infty)\\)"]],
examples:[
E("Example 1","Direct comparison",String.raw`<p>Does \(\sum\frac{1}{2^n+n}\) converge?</p>`,
[String.raw`<p><b>What does it look like?</b> For large \(n\) the \(2^n\) dominates, so the terms behave like \(\frac1{2^n}\), a convergent geometric series. Guess: converges.</p>`,
String.raw`<p><b>Make the inequality point the right way.</b> A bigger denominator makes a smaller fraction: \(\frac{1}{2^n+n}\lt\frac1{2^n}\).</p>`,
String.raw`<p><b>Conclude.</b> Smaller than a convergent series (all terms positive), so it converges.</p>`],String.raw`Converges`),
E("Example 2","Limit comparison",String.raw`<p>Does \(\sum\frac{2n^2+3n}{\sqrt{5+n^5}}\) converge?</p>`,
[String.raw`<p><b>Keep the biggest powers.</b> Top \(\approx2n^2\), bottom \(\approx n^{5/2}\), so \(a_n\approx\frac{2}{n^{1/2}}\). Compare with \(b_n=\frac1{\sqrt n}\).</p>`,
String.raw`<p><b>Why limit comparison.</b> A direct inequality is fiddly here; the ratio is easy.</p>`,
String.raw`<p><b>The ratio.</b> \(\frac{a_n}{b_n}=\frac{2n^{5/2}+3n^{3/2}}{\sqrt{5+n^5}}\to2\), a positive finite number.</p>`,
String.raw`<p><b>Conclude.</b> \(\sum\frac1{\sqrt n}\) is a \(p\)-series with \(p=\frac12\le1\), so it diverges, and so does the given series.</p>`],String.raw`Diverges`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{\ln n}{n}\) converge?</p>`,
[String.raw`<p><b>Guess.</b> \(\ln n\) grows, so the terms are bigger than \(\frac1n\), which already diverges.</p>`,
String.raw`<p><b>Inequality.</b> For \(n\ge3\), \(\ln n\gt1\), so \(\frac{\ln n}{n}\gt\frac1n\gt0\).</p>`,
String.raw`<p><b>Conclude.</b> Bigger than a divergent series, so it diverges. (Starting at \(n=3\) doesn't change convergence.)</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Does \(\sum\sin\frac1{n^2}\) converge?</p>`,
[String.raw`<p><b>Why it behaves like \(\frac1{n^2}\).</b> For small \(u\), \(\sin u\approx u\), and \(\frac1{n^2}\) is small.</p>`,
String.raw`<p><b>Limit comparison with \(b_n=\frac1{n^2}\).</b> \(\frac{\sin(1/n^2)}{1/n^2}\to1\) (the limit \(\frac{\sin u}u\to1\)). The terms are positive since \(0\lt\frac1{n^2}\le1\).</p>`,
String.raw`<p><b>Conclude.</b> \(\sum\frac1{n^2}\) converges, so this one does too.</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>Does \(\sum\frac{1}{n^2-n+1}\) converge?</p>`,
[String.raw`<p><b>Why not direct comparison with \(\frac1{n^2}\).</b> \(n^2-n+1\lt n^2\), so these terms are bigger than \(\frac1{n^2}\): the inequality points the useless way.</p>`,
String.raw`<p><b>Limit comparison instead.</b> \(\frac{1/(n^2-n+1)}{1/n^2}=\frac{n^2}{n^2-n+1}\to1\).</p>`,
String.raw`<p><b>Conclude.</b> Same behaviour as \(\sum\frac1{n^2}\): converges.</p>`],String.raw`Converges`),
{ref:"Exercise 1",title:"Smaller than convergent",size:"Drill",q:String.raw`<p>Does \(\sum\frac1{n^3+5}\) converge?</p>`,steps:[String.raw`<p><b>Compare.</b> \(\frac1{n^3+5}\lt\frac1{n^3}\), a convergent \(p\)-series. Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 2",title:"Bigger than divergent",size:"Drill",q:String.raw`<p>Does \(\sum\frac{n+1}{n^2}\) converge?</p>`,steps:[String.raw`<p><b>Compare.</b> \(\frac{n+1}{n^2}\gt\frac n{n^2}=\frac1n\), which diverges. Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 3",title:"Limit comparison",size:"Drill",q:String.raw`<p>Does \(\sum\frac{n + 2}{n^{3} + 1}\) converge?</p>`,steps:[String.raw`<p><b>Guess a comparison from the dominant powers.</b> \(b_n=\frac{1}{n^{2}}\).</p>`,String.raw`<p><b>Limit of the ratio.</b> \(\frac{a_n}{b_n}\to1\), positive and finite.</p>`,String.raw`<p><b>Conclude.</b> \(\sum b_n\) converges, so does \(\sum a_n\).</p>`],ans:String.raw`Converges`},
{ref:"Exercise 4",title:"Limit comparison",size:"Drill",q:String.raw`<p>Does \(\sum\frac{1}{\sqrt{n^{2} + n}}\) converge?</p>`,steps:[String.raw`<p><b>Guess a comparison from the dominant powers.</b> \(b_n=\frac{1}{n}\).</p>`,String.raw`<p><b>Limit of the ratio.</b> \(\frac{a_n}{b_n}\to1\), positive and finite.</p>`,String.raw`<p><b>Conclude.</b> \(\sum b_n\) diverges, so does \(\sum a_n\).</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 5",title:"Limit comparison",size:"Drill",q:String.raw`<p>Does \(\sum\frac{2 n^{2} - 1}{n^{4} + 3 n}\) converge?</p>`,steps:[String.raw`<p><b>Guess a comparison from the dominant powers.</b> \(b_n=\frac{1}{n^{2}}\).</p>`,String.raw`<p><b>Limit of the ratio.</b> \(\frac{a_n}{b_n}\to2\), positive and finite.</p>`,String.raw`<p><b>Conclude.</b> \(\sum b_n\) converges, so does \(\sum a_n\).</p>`],ans:String.raw`Converges`},
{ref:"Exercise 6",title:"Against a geometric series",size:"Applied",q:String.raw`<p>Does \(\sum\frac{3^n}{4^n+2}\) converge?</p>`,steps:[String.raw`<p><b>Dominant terms.</b> Like \(\left(\frac34\right)^n\).</p>`,String.raw`<p><b>Inequality.</b> \(\frac{3^n}{4^n+2}\lt\frac{3^n}{4^n}\), a convergent geometric series. Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 7",title:"Limit comparison",size:"Applied",q:String.raw`<p>Does \(\sum\sin^{2}{\left(\frac{1}{n} \right)}\) converge?</p>`,steps:[String.raw`<p><b>Guess a comparison from the dominant powers.</b> \(b_n=\frac{1}{n^{2}}\).</p>`,String.raw`<p><b>Limit of the ratio.</b> \(\frac{a_n}{b_n}\to1\), positive and finite.</p>`,String.raw`<p><b>Conclude.</b> \(\sum b_n\) converges, so does \(\sum a_n\).</p>`],ans:String.raw`Converges`},
{ref:"Exercise 8",title:"Direct comparison",size:"Applied",q:String.raw`<p>Does \(\sum\frac{2+\cos n}{n^2}\) converge?</p>`,steps:[String.raw`<p><b>Bound the top.</b> \(1\le2+\cos n\le3\).</p>`,String.raw`<p><b>Compare.</b> \(0\lt\frac{2+\cos n}{n^2}\le\frac3{n^2}\), convergent. Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 9",title:"Rationalize first",size:"Challenge",q:String.raw`<p>Does \(\sum\frac{\sqrt{n+1}-\sqrt n}{n}\) converge?</p>`,steps:[String.raw`<p><b>Multiply by the conjugate.</b> \(\sqrt{n+1}-\sqrt n=\frac{1}{\sqrt{n+1}+\sqrt n}\), so \(a_n=\frac{1}{n(\sqrt{n+1}+\sqrt n)}\).</p>`,String.raw`<p><b>Limit comparison with \(\frac1{n^{3/2}}\).</b> Ratio \(\frac{\sqrt n}{\sqrt{n+1}+\sqrt n}\to\frac12\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 10",title:"Limit comparison",size:"Challenge",q:String.raw`<p>Does \(\sumn^{-1 - \frac{1}{n}}\) converge?</p>`,steps:[String.raw`<p><b>Guess a comparison from the dominant powers.</b> \(b_n=\frac{1}{n}\).</p>`,String.raw`<p><b>Limit of the ratio.</b> \(\frac{a_n}{b_n}\to1\), positive and finite.</p>`,String.raw`<p><b>Conclude.</b> \(\sum b_n\) diverges, so does \(\sum a_n\).</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 11",title:"A trig term",size:"Applied",q:String.raw`<p>Does \(\displaystyle\sum_{n=1}^\infty\frac{\sin(1/n)}{n}\) converge?</p>`,steps:[String.raw`<p><b>Size of the term.</b> For large \(n\), \(\sin(1/n)\approx\frac1n\), so the term is about \(\frac1{n^2}\). The terms are positive because \(0\lt\frac1n\le1\lt\pi\).</p>`,String.raw`<p><b>Limit comparison with \(\frac1{n^2}\).</b> \(\frac{\sin(1/n)/n}{1/n^2}=\frac{\sin(1/n)}{1/n}\to1\), using \(\frac{\sin t}{t}\to1\).</p>`,String.raw`<p><b>Conclude.</b> The limit is positive and finite, and \(\sum\frac1{n^2}\) converges, so the series converges.</p>`],ans:String.raw`Converges`}],
mistakes:[String.raw`Comparing in the wrong direction (smaller than divergent proves nothing).`,String.raw`Using comparison tests on series with negative terms.`],
check:[Q(String.raw`\(0\le a_n\le\frac1n\). Then \(\sum a_n\)`,["can't be decided from this","converges","diverges","converges to 0"],0,String.raw`Smaller than a divergent series tells you nothing.`,[null,"1/n diverges, so being below it doesn't help.","For example a_n = 1/n² converges.","The sum of positive terms is positive."]),
Q(String.raw`A good comparison for \(\frac{n+1}{n^3+2}\) is`,["1/n²","1/n","1/n³","2ⁿ"],0,String.raw`Top degree 1, bottom degree 3: like \(\frac{n}{n^3}\).`,[null,"That would be degree difference 1.","The top has degree 1, so you lose one power.","Polynomial terms don't behave like geometric ones."]),
Q(String.raw`The limit comparison test needs`,["positive terms and a limit between 0 and ∞","any terms","the limit to be 1","a geometric b_n"],0,String.raw`Both conditions.`,[null,"The terms must be positive.","Any positive finite limit works.","Any comparison series works."])]},
"11.5":{
idea:String.raw`<p>A series whose signs alternate can converge even when the sizes alone would not: the partial sums swing back and forth and close in. If \(\sum|a_n|\) converges, the series converges <b>absolutely</b>; if only the alternating version converges, it converges <b>conditionally</b>. Exams ask you to decide which.</p>`,
body:String.raw`
<p>Why it works: if the terms shrink steadily to zero and the signs alternate, each step overshoots by less than the one before, so the partial sums close in on a limit. The test has three conditions, and exams want each one stated.</p>
<div class="thm"><span class="lab">The alternating series test</span>
<p>\(\sum(-1)^{n}b_n\) converges if (1) \(b_n\gt0\), (2) \(b_n\) is decreasing (at least eventually), and (3) \(b_n\to0\).</p></div>
<p>The error after stopping is at most the first term you left out: \(|s-s_N|\le b_{N+1}\). This error bound is used constantly in 11.10 and 11.11.</p>
<h3>Absolute and conditional convergence</h3>
<p>A series with mixed signs can converge for two very different reasons: the sizes alone already add up to something finite, or it only works because the plus and minus terms cancel. The two names tell these apart.</p>
<div class="def"><span class="lab">Definitions</span>
<p>Absolutely convergent: \(\sum|a_n|\) converges. Conditionally convergent: \(\sum a_n\) converges but \(\sum|a_n|\) doesn't.</p>
<p>Absolute convergence implies convergence.</p></div>
<div class="note"><span class="lab">The routine for "absolutely, conditionally or divergent?"</span><ol><li>Test \(\sum|a_n|\) (comparison, integral, ratio). If it converges: absolutely.</li><li>If not, test \(\sum a_n\) with the alternating series test. If it passes: conditionally.</li><li>Otherwise: divergent (often \(a_n\not\to0\)).</li></ol></div>`,
formulas:[["Alternating test","\\(b_n\\gt0\\), decreasing, \\(\\to0\\)"],["Error","\\(|s-s_N|\\le b_{N+1}\\)"],["Absolute","\\(\\sum|a_n|\\) converges \\(\\Rightarrow\\sum a_n\\) converges"]],
examples:[
E("Example 1","Alternating harmonic",String.raw`<p>Classify \(\sum\frac{(-1)^{n+1}}{n}\).</p>`,
[String.raw`<p><b>Absolute first.</b> \(\sum\left|\frac{(-1)^{n+1}}{n}\right|=\sum\frac1n\), the harmonic series, which diverges. So not absolutely convergent.</p>`,
String.raw`<p><b>Alternating test, every condition.</b> \(b_n=\frac1n\): (1) \(b_n\gt0\); (2) decreasing, since \(n+1\gt n\) gives \(\frac1{n+1}\lt\frac1n\); (3) \(b_n\to0\). So the series converges.</p>`,
String.raw`<p><b>Put the two together.</b> Converges, but not absolutely: conditionally convergent. (Its sum is \(\ln2\), from 11.9.)</p>`],String.raw`Conditionally convergent`),
E("Example 2","An error estimate",String.raw`<p>Estimate \(\sum_{n\ge0}\frac{(-1)^n}{n!}\) to within \(0.01\).</p>`,
[String.raw`<p><b>Why the alternating bound applies.</b> \(b_n=\frac1{n!}\) is positive, decreasing and tends to 0, so the error after stopping is at most the first term left out.</p>`,
String.raw`<p><b>Where to stop.</b> \(\frac1{4!}=\frac1{24}\approx0.042\) is too big, \(\frac1{5!}=\frac1{120}\approx0.0083\lt0.01\). So keep \(n=0\) to \(4\) and leave out \(n=5\).</p>`,
String.raw`<p><b>Add.</b> \(1-1+\frac12-\frac16+\frac1{24}=\frac9{24}=0.375\). (The exact sum is \(e^{-1}\approx0.368\), within 0.01 as promised.)</p>`],String.raw`\(\approx0.375\)`)],
problems:[
E("Problem 1","",String.raw`<p>Classify \(\sum\frac{(-1)^n}{n^2}\).</p>`,
[String.raw`<p><b>Absolute first.</b> \(\sum\frac1{n^2}\) is a \(p\)-series with \(p=2\gt1\): converges.</p>`,
String.raw`<p><b>Conclude.</b> Absolutely convergent. No need for the alternating test: absolute convergence already gives convergence.</p>`],String.raw`Absolutely convergent`),
E("Problem 2","",String.raw`<p>Classify \(\sum\frac{(-1)^nn}{n+1}\).</p>`,
[String.raw`<p><b>Check the terms go to 0 first.</b> \(\frac{n}{n+1}\to1\), so the terms swing between about \(+1\) and \(-1\).</p>`,
String.raw`<p><b>Divergence test.</b> \(a_n\not\to0\), so the series diverges. The alternating test fails at condition (3).</p>`],String.raw`Divergent`),
E("Problem 3","",String.raw`<p>Classify \(\sum\frac{\cos n}{n^2}\).</p>`,
[String.raw`<p><b>Not alternating.</b> The signs of \(\cos n\) follow no regular pattern, so the alternating test is no use.</p>`,
String.raw`<p><b>Absolute values.</b> \(\left|\frac{\cos n}{n^2}\right|\le\frac1{n^2}\), and \(\sum\frac1{n^2}\) converges, so \(\sum\left|\frac{\cos n}{n^2}\right|\) converges by comparison.</p>`,
String.raw`<p><b>Conclude.</b> Absolutely convergent, hence convergent.</p>`],String.raw`Absolutely convergent`),
{ref:"Exercise 1",title:"Classify",size:"Drill",q:String.raw`<p>Classify \(\sum\frac{(-1)^n}{2n+1}\).</p>`,steps:[String.raw`<p><b>Absolute first.</b> \(\frac1{2n+1}\) behaves like \(\frac1{2n}\): limit comparison with \(\frac1n\) shows divergence.</p>`,String.raw`<p><b>Alternating test.</b> \(\frac1{2n+1}\) is positive, decreasing, \(\to0\). Converges.</p>`,String.raw`<p><b>So</b> conditionally convergent. (Its sum is \(\frac\pi4\).)</p>`],ans:String.raw`Conditionally convergent`},
{ref:"Exercise 2",title:"Classify",size:"Drill",q:String.raw`<p>Classify \(\sum\frac{(-1)^nn}{2^n}\).</p>`,steps:[String.raw`<p><b>Absolute values by the ratio test.</b> \(\frac{n+1}{2n}\to\frac12\lt1\).</p>`,String.raw`<p><b>So</b> absolutely convergent.</p>`],ans:String.raw`Absolutely convergent`},
{ref:"Exercise 3",title:"Classify",size:"Drill",q:String.raw`<p>Classify \(\sum\frac{\left(-1\right)^{n}}{\sqrt{n + 1}}\) as absolutely convergent, conditionally convergent or divergent.</p>`,steps:[String.raw`<p><b>Absolute.</b> \(\frac1{\sqrt{n+1}}\) behaves like \(\frac1{\sqrt n}\): diverges.</p>`,String.raw`<p><b>Alternating test.</b> Positive, decreasing, \(\to0\): converges.</p>`],ans:String.raw`Conditionally convergent`},
{ref:"Exercise 4",title:"Classify",size:"Drill",q:String.raw`<p>Classify \(\sum\frac{\left(-1\right)^{n} n}{n^{3} + 1}\) as absolutely convergent, conditionally convergent or divergent.</p>`,steps:[String.raw`<p><b>Absolute.</b> \(\frac{n}{n^3+1}\le\frac1{n^2}\): converges.</p>`],ans:String.raw`Absolutely convergent`},
{ref:"Exercise 5",title:"Classify",size:"Drill",q:String.raw`<p>Classify \(\sum\frac{\left(-1\right)^{n} n}{2 n + 1}\) as absolutely convergent, conditionally convergent or divergent.</p>`,steps:[String.raw`<p><b>Terms.</b> \(\frac{n}{2n+1}\to\frac12\), so the terms don't go to 0: diverges.</p>`],ans:String.raw`Divergent`},
{ref:"Exercise 6",title:"How many terms",size:"Applied",q:String.raw`<p>How many terms of \(\sum\frac{(-1)^{n+1}}{n^3}\) guarantee an error below \(0.001\)?</p>`,steps:[String.raw`<p><b>Alternating bound.</b> The error after \(N\) terms is at most \(\frac1{(N+1)^3}\).</p>`,String.raw`<p><b>Solve.</b> \((N+1)^3\gt1000\) needs \(N+1\ge11\). Ten terms.</p>`],ans:String.raw`10 terms`},
{ref:"Exercise 7",title:"Classify",size:"Applied",q:String.raw`<p>Classify \(\sum\frac{\left(-1\right)^{n} \ln{\left(n \right)}}{n}\) as absolutely convergent, conditionally convergent or divergent.</p>`,steps:[String.raw`<p><b>Absolute.</b> \(\frac{\ln n}n\gt\frac1n\) for \(n\ge3\): diverges.</p>`,String.raw`<p><b>Decreasing?</b> \(f=\frac{\ln x}x\), \(f'=\frac{1-\ln x}{x^2}\lt0\) for \(x\gt e\): decreasing eventually.</p>`,String.raw`<p><b>Alternating test.</b> \(\frac{\ln n}n\to0\), so it converges.</p>`],ans:String.raw`Conditionally convergent`},
{ref:"Exercise 8",title:"Estimate a sum",size:"Applied",q:String.raw`<p>Estimate \(\sum_{n\ge1}\frac{(-1)^{n+1}}{n^2}\) using five terms, and bound the error.</p>`,steps:[String.raw`<p><b>Five terms.</b> \(1-\frac14+\frac19-\frac1{16}+\frac1{25}\approx0.83861\).</p>`,String.raw`<p><b>Bound.</b> The first omitted term is \(\frac1{36}\approx0.028\). (The true sum is \(\frac{\pi^2}{12}\approx0.8225\).)</p>`],ans:String.raw`\(\approx0.8386\), error \(\lt0.028\)`},
{ref:"Exercise 9",title:"Sine of a small number",size:"Challenge",q:String.raw`<p>Classify \(\sum(-1)^n\sin\frac1n\).</p>`,steps:[String.raw`<p><b>Absolute.</b> \(\frac{\sin(1/n)}{1/n}\to1\), so \(\sum\sin\frac1n\) diverges like \(\sum\frac1n\).</p>`,String.raw`<p><b>Alternating test.</b> \(\sin\frac1n\gt0\), decreasing (since \(\frac1n\) decreases in \((0,1]\) where \(\sin\) increases), \(\to0\). Converges.</p>`,String.raw`<p><b>So</b> conditionally convergent.</p>`],ans:String.raw`Conditionally convergent`},
{ref:"Exercise 10",title:"Which way is the error?",size:"Challenge",q:String.raw`<p>For a convergent alternating series that starts with a positive term, is \(s_N\) above or below the sum when \(N\) is odd?</p>`,steps:[String.raw`<p><b>Picture the partial sums.</b> They swing up, down, up, closing in on the sum \(s\).</p>`,String.raw`<p><b>Odd \(N\) ends on a plus step.</b> So \(s_N\gt s\) for odd \(N\), and \(s_N\lt s\) for even \(N\).</p>`],ans:String.raw`Above`},
X('x26c4b3')],
mistakes:[String.raw`Forgetting to check that \(b_n\) decreases.`,String.raw`Calling a series conditionally convergent without first showing \(\sum|a_n|\) diverges.`],
check:[Q(String.raw`\(\sum\frac{(-1)^n}{\sqrt n}\) is`,["conditionally convergent","absolutely convergent","divergent","not alternating"],0,String.raw`\(\sum\frac1{\sqrt n}\) diverges, but the alternating test passes.`,[null,"Its absolute values form a divergent p-series.","The alternating test passes.","The sign flips every term."]),
Q(String.raw`The error after \(N\) terms of a convergent alternating series is at most`,["the first omitted term","the last term used","0","the sum of all omitted terms' sizes, always"],0,String.raw`\(|s-s_N|\le b_{N+1}\).`,[null,"It is the next term, not the last one used.","Only if all later terms are 0.","That bound is true but much weaker; the alternating bound is the first omitted term."]),
Q(String.raw`Absolutely convergent series`,["always converge","may diverge","are always alternating","have positive terms"],0,String.raw`Absolute convergence implies convergence.`,[null,"Absolute convergence is the stronger property.","They can have any signs.","They can have any signs."])]},
"11.6":{
idea:String.raw`<p>The ratio test asks whether the terms eventually shrink like a geometric series. Compute \(L=\lim\left|\frac{a_{n+1}}{a_n}\right|\): if \(L\lt1\) the terms die off geometrically and the series converges absolutely; if \(L\gt1\) it diverges; if \(L=1\) the test is silent. It is the test to use with factorials and exponentials, and the main tool for power series.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Ratio test</span>
<p>\(L=\lim\left|\frac{a_{n+1}}{a_n}\right|\). \(L\lt1\): absolutely convergent. \(L\gt1\) (or \(\infty\)): divergent. \(L=1\): no conclusion.</p></div>
<div class="thm"><span class="lab">Root test</span>
<p>\(L=\lim\sqrt[n]{|a_n|}\), with the same conclusions. Use it when \(a_n\) is something to the power \(n\).</p></div>
<p>\(L=1\) happens for every \(p\)-series, so for rational functions of \(n\), use comparison instead.</p>
<p><b>Order matters for conditional series.</b> The terms of an absolutely convergent series can be rearranged in any order and the sum stays the same. A conditionally convergent series is different: Riemann's rearrangement theorem says its terms can be reordered to add up to any number you like, or to diverge. So "conditionally convergent" really is a weaker kind of convergence.</p>`,
formulas:[["Ratio","\\(L=\\lim|a_{n+1}/a_n|\\)"],["Root","\\(L=\\lim|a_n|^{1/n}\\)"],["Conclusion","\\(L\\lt1\\) conv. abs.; \\(L\\gt1\\) div.; \\(L=1\\) ?"]],
examples:[
E("Example 1","Ratio test",String.raw`<p>Does \(\sum\frac{n^3}{3^n}\) converge?</p>`,
[String.raw`<p><b>Why the ratio test.</b> There is a \(3^n\): powers simplify in a ratio.</p>`,
String.raw`<p><b>Set up the ratio.</b> \(\left|\frac{a_{n+1}}{a_n}\right|=\frac{(n+1)^3}{3^{n+1}}\cdot\frac{3^n}{n^3}=\frac13\left(\frac{n+1}{n}\right)^3\).</p>`,
String.raw`<p><b>Limit.</b> \(\frac{n+1}n\to1\), so \(L=\frac13\).</p>`,
String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely. The polynomial \(n^3\) loses to the exponential.</p>`],String.raw`Converges absolutely`),
E("Example 2","Root test",String.raw`<p>Does \(\sum\left(\frac{2n+3}{3n+2}\right)^n\) converge?</p>`,
[String.raw`<p><b>Why the root test.</b> The whole term is something to the power \(n\), and the \(n\)th root removes it.</p>`,
String.raw`<p><b>Take the root.</b> \(\sqrt[n]{a_n}=\frac{2n+3}{3n+2}\to\frac23\).</p>`,
String.raw`<p><b>Conclude.</b> \(L=\frac23\lt1\): converges absolutely.</p>`],String.raw`Converges absolutely`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{n!}{100^n}\) converge?</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{(n+1)!}{100^{n+1}}\cdot\frac{100^n}{n!}=\frac{n+1}{100}\), using \(\frac{(n+1)!}{n!}=n+1\).</p>`,
String.raw`<p><b>Limit and conclusion.</b> \(\frac{n+1}{100}\to\infty\gt1\): diverges. The first hundred terms shrink, but after that the factorial wins.</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Does \(\sum\frac{n^n}{n!}\) converge?</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n}=\frac{(n+1)^{n+1}}{(n+1)\,n^n}=\left(\frac{n+1}{n}\right)^n\).</p>`,
String.raw`<p><b>Limit.</b> \(\left(1+\frac1n\right)^n\to e\approx2.718\).</p>`,
String.raw`<p><b>Conclude.</b> \(L=e\gt1\): diverges.</p>`],String.raw`Diverges`),
E("Problem 3","",String.raw`<p>What does the ratio test say about \(\sum\frac{1}{n^2}\)?</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{n^2}{(n+1)^2}\to1\).</p>`,
String.raw`<p><b>Conclude.</b> \(L=1\): the test says nothing. The series converges, by the \(p\)-test, but \(\sum\frac1n\) also gives \(L=1\) and diverges. That is why \(L=1\) is silent.</p>`],String.raw`Nothing; \(L=1\)`),
{ref:"Exercise 1",title:"Ratio",size:"Drill",q:String.raw`<p>Does \(\sum\frac n{5^n}\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{n+1}{5n}\to\frac15\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 2",title:"Root",size:"Drill",q:String.raw`<p>Does \(\sum\left(\frac n{2n+1}\right)^n\) converge?</p>`,steps:[String.raw`<p><b>Root.</b> \(\frac n{2n+1}\to\frac12\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 3",title:"Ratio test",size:"Drill",q:String.raw`<p>Does \(\sum\frac{3^{n}}{n!}\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{3}{n + 1}\).</p>`,String.raw`<p><b>Limit.</b> \(L=0\).</p>`,String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 4",title:"Ratio test",size:"Drill",q:String.raw`<p>Does \(\sum2^{- n} n^{2}\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{\left(n + 1\right)^{2}}{2 n^{2}}\).</p>`,String.raw`<p><b>Limit.</b> \(L=\frac{1}{2}\).</p>`,String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 5",title:"Ratio above 1",size:"Applied",q:String.raw`<p>Does \(\sum\frac{(-3)^n}{n^3}\) converge?</p>`,steps:[String.raw`<p><b>Ratio of sizes.</b> \(\frac{3n^3}{(n+1)^3}\to3\gt1\).</p>`,String.raw`<p><b>Conclude.</b> Diverges; the terms even grow without bound.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 6",title:"Ratio test",size:"Applied",q:String.raw`<p>Does \(\sumn^{- n} n!\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\left(\frac{n}{n + 1}\right)^{n}\).</p>`,String.raw`<p><b>Limit.</b> \(L=e^{-1}\).</p>`,String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 7",title:"Root test",size:"Applied",q:String.raw`<p>Does \(\sumn^{- 2 n} \left(2 n\right)^{n}\) converge?</p>`,steps:[String.raw`<p><b>Root.</b> \(\frac{2}{n}\).</p>`,String.raw`<p><b>Limit.</b> \(L=0\).</p>`,String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 8",title:"Factorials in a ratio",size:"Challenge",q:String.raw`<p>Does \(\sum\frac{(n!)^2}{(2n)!}\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{((n+1)!)^2}{(2n+2)!}\cdot\frac{(2n)!}{(n!)^2}=\frac{(n+1)^2}{(2n+2)(2n+1)}\).</p>`,String.raw`<p><b>Limit.</b> \(\to\frac14\lt1\): converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 9",title:"Ratio test",size:"Challenge",q:String.raw`<p>Does \(\sum\frac{5^{- n} \left(2 n\right)!}{n!^{2}}\) converge?</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{2 \left(2 n + 1\right)}{5 \left(n + 1\right)}\).</p>`,String.raw`<p><b>Limit.</b> \(L=\frac{4}{5}\).</p>`,String.raw`<p><b>Conclude.</b> \(L\lt1\): converges absolutely.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 10",title:"When the ratio test is silent",size:"Challenge",q:String.raw`<p>Does \(\sum\frac{(n!)^2 4^n}{(2n)!}\) converge? (Ratio test first.)</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{(n+1)^2\cdot4}{(2n+2)(2n+1)}=\frac{2(n+1)}{2n+1}\to1\): no conclusion.</p>`,String.raw`<p><b>Look at the terms.</b> The ratio is \(\frac{2n+2}{2n+1}\gt1\), so the terms increase and can't go to 0. Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 11",title:"Absolute, conditional or divergent?",size:"Applied",q:String.raw`<p>Classify \(\displaystyle\sum_{n=1}^\infty(-1)^n\ln\left(1+\frac1n\right)\).</p>`,steps:[String.raw`<p><b>Alternating series test.</b> \(b_n=\ln(1+\frac1n)\) is positive, decreasing (since \(1+\frac1n\) decreases) and tends to \(\ln1=0\). So the series converges.</p>`,String.raw`<p><b>Absolute values.</b> \(\frac{\ln(1+1/n)}{1/n}\to1\), so \(\sum\ln(1+\frac1n)\) behaves like \(\sum\frac1n\) and diverges by limit comparison. (Also, its partial sums telescope to \(\ln(N+1)\to\infty\).)</p>`,String.raw`<p><b>Conclude.</b> Convergent but not absolutely: conditionally convergent.</p>`],ans:String.raw`Conditionally convergent`}],
mistakes:[String.raw`Concluding divergence (or convergence) when \(L=1\).`,String.raw`Simplifying \(\frac{(n+1)!}{n!}\) wrongly. It is \(n+1\).`],
check:[Q(String.raw`Ratio test gives \(L=1\). Then`,["try another test","the series diverges","the series converges","it converges conditionally"],0,String.raw`No conclusion.`,[null,"Both convergent and divergent series give L = 1.","Both convergent and divergent series give L = 1.","Nothing follows."]),
Q(String.raw`Best test for \(\sum\frac{5^n}{n!}\)?`,["ratio","integral","p-series","alternating"],0,String.raw`Factorials and exponentials simplify in a ratio: \(\frac{5}{n+1}\to0\).`,[null,"n! has no easy antiderivative.","It isn't a p-series.","It isn't alternating."]),
Q(String.raw`Root test: \(\lim\sqrt[n]{|a_n|}=\frac12\). Then`,["converges absolutely","diverges","converges conditionally","no conclusion"],0,String.raw`\(L\lt1\).`,[null,"L < 1 means convergence.","L < 1 gives absolute convergence.","L ≠ 1, so it decides."])]},
"11.7":{
idea:String.raw`<p>No new tests here, just choosing. Look at the shape of \(a_n\) and the right test usually jumps out. Practise the choice until it is quick, because on an exam every series question starts with "which test?".</p>`,
body:String.raw`
<div class="note"><span class="lab">Which test?</span><ol>
<li>Do the terms go to 0? If not, it diverges. Stop.</li>
<li>Is it geometric or a \(p\)-series? Answer directly.</li>
<li>A rational or algebraic function of \(n\)? Limit comparison with a \(p\)-series.</li>
<li>Factorials or \(c^n\)? Ratio test.</li>
<li>Something to the power \(n\)? Root test.</li>
<li>Alternating signs? Test absolute convergence first, then the alternating series test.</li>
<li>\(f(n)\) you can integrate (often with \(\ln n\))? Integral test.</li></ol></div>
<p>Keep the order: the divergence test first saves time, and absolute before conditional is what exams expect.</p>`,
formulas:[["Shape to test","rational: limit comparison; n! or cⁿ: ratio; ( )ⁿ: root; ln n: integral; (−1)ⁿ: absolute, then alternating"]],
examples:[
E("Example 1","Four quick ones",String.raw`<p>Choose a test and decide: (a) \(\sum\frac{n-1}{2n+1}\) (b) \(\sum\frac{\sqrt{n^3+1}}{3n^3+4n^2+2}\) (c) \(\sum ne^{-n^2}\) (d) \(\sum\frac{2^k}{k!}\).</p>`,
[String.raw`<p><b>(a) Terms first.</b> \(\frac{n-1}{2n+1}\to\frac12\ne0\), so the divergence test settles it: diverges.</p>`,String.raw`<p><b>(b) Algebraic in \(n\): limit comparison.</b> Keep the top powers: \(\frac{n^{3/2}}{3n^3}=\frac{1}{3n^{3/2}}\). Compare with \(\frac1{n^{3/2}}\), ratio \(\to\frac13\); \(p=\frac32\gt1\), so it converges.</p>`,String.raw`<p><b>(c) Integrable \(f(n)\): integral test.</b> \(xe^{-x^2}\) is positive and decreasing for \(x\ge1\), and \(\int_1^\infty xe^{-x^2}dx=\frac1{2e}\) is finite: converges.</p>`,String.raw`<p><b>(d) Factorial: ratio test.</b> \(\frac{2^{k+1}}{(k+1)!}\cdot\frac{k!}{2^k}=\frac{2}{k+1}\to0\lt1\): converges.</p>`],String.raw`diverges; converges; converges; converges`),
E("Example 2","Absolutely or conditionally?",String.raw`<p>Classify \(\sum\frac{(-1)^nn}{n^2+1}\).</p>`,
[String.raw`<p><b>Absolute first.</b> \(\frac{n}{n^2+1}\) behaves like \(\frac1n\): limit comparison gives ratio \(\frac{n^2}{n^2+1}\to1\), and \(\sum\frac1n\) diverges. Not absolutely convergent.</p>`,
String.raw`<p><b>Then the alternating test.</b> \(b_n=\frac{n}{n^2+1}\gt0\). It decreases: \(f(x)=\frac{x}{x^2+1}\) has \(f'=\frac{1-x^2}{(x^2+1)^2}\le0\) for \(x\ge1\). And \(b_n\to0\). Converges.</p>`,
String.raw`<p><b>Conclude.</b> Conditionally convergent.</p>`],String.raw`Conditionally convergent`)],
problems:[
E("Problem 1","",String.raw`<p>Decide \(\sum\frac{(-1)^n}{\ln n}\), \(n\ge2\).</p>`,[String.raw`<p><b>Absolute first.</b> \(\ln n\lt n\), so \(\frac1{\ln n}\gt\frac1n\), and \(\sum\frac1n\) diverges. By comparison \(\sum\frac1{\ln n}\) diverges: not absolutely convergent.</p>`,String.raw`<p><b>Alternating test.</b> \(b_n=\frac1{\ln n}\gt0\), decreasing because \(\ln n\) increases, and \(\to0\). Converges.</p>`,String.raw`<p><b>Conclude.</b> Converges but not absolutely: conditionally convergent.</p>`],String.raw`Conditionally convergent`),
E("Problem 2","",String.raw`<p>Decide \(\sum\left(\frac{n}{n+1}\right)^{n^2}\).</p>`,[String.raw`<p><b>Why the root test.</b> The term is a power with \(n^2\) in it; the \(n\)th root leaves \(\left(\frac{n}{n+1}\right)^n\).</p>`,String.raw`<p><b>Limit.</b> \(\left(\frac{n}{n+1}\right)^n=\frac{1}{(1+1/n)^n}\to\frac1e\).</p>`,String.raw`<p><b>Conclude.</b> \(L=\frac1e\lt1\): converges (absolutely).</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>Decide \(\sum\frac{1}{n^{1+1/n}}\).</p>`,[String.raw`<p><b>Don't be fooled by the power.</b> The exponent \(1+\frac1n\) is above 1, but it isn't a \(p\)-series because the exponent changes and tends to 1.</p>`,String.raw`<p><b>Limit comparison with \(\frac1n\).</b> \(\frac{1/n^{1+1/n}}{1/n}=\frac{1}{n^{1/n}}\to1\), using \(\sqrt[n]n\to1\) from 11.1.</p>`,String.raw`<p><b>Conclude.</b> Behaves like the harmonic series: diverges.</p>`],String.raw`Diverges`),
{ref:"Exercise 1",title:"Pick a test",size:"Drill",q:String.raw`<p>Decide \(\sum\frac1{n+3^n}\).</p>`,steps:[String.raw`<p><b>Shape: exponential in the bottom.</b> Compare with \(\left(\frac13\right)^n\): \(\frac1{n+3^n}\lt\frac1{3^n}\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 2",title:"Pick a test",size:"Drill",q:String.raw`<p>Decide \(\sum\frac{(-1)^nn^2}{n^2+1}\).</p>`,steps:[String.raw`<p><b>Divergence test first.</b> \(\frac{n^2}{n^2+1}\to1\), so the terms don't go to 0. Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 3",title:"Choose a test",size:"Drill",q:String.raw`<p>Decide \(\sum\frac{n^2+1}{n^4+n}\).</p>`,steps:[String.raw`<p><b>Algebraic.</b> Limit comparison with \(\frac1{n^2}\); ratio \(\to1\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 4",title:"Choose a test",size:"Drill",q:String.raw`<p>Decide \(\sum\frac{5^n}{4^n+3^n}\).</p>`,steps:[String.raw`<p><b>Terms.</b> \(\frac{5^n}{4^n+3^n}\ge\frac{5^n}{2\cdot4^n}\to\infty\). Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 5",title:"Pick a test",size:"Applied",q:String.raw`<p>Decide \(\sum_{n\ge2}\frac1{n\sqrt{\ln n}}\).</p>`,steps:[String.raw`<p><b>Shape: \(\ln n\) with a matching \(\frac1n\).</b> Integral test; \(f\) is positive and decreasing for \(x\ge2\).</p>`,String.raw`<p><b>Integral.</b> \(u=\ln x\): \(\int_{\ln2}^\infty u^{-1/2}\,du=\infty\). Diverges.</p>`],ans:String.raw`Diverges`},
{ref:"Exercise 6",title:"Choose a test",size:"Applied",q:String.raw`<p>Decide \(\sum\frac{(-1)^n}{n\ln n}\), \(n\ge2\).</p>`,steps:[String.raw`<p><b>Absolute.</b> \(\sum\frac1{n\ln n}\) diverges (integral test, \(\ln\ln x\)).</p>`,String.raw`<p><b>Alternating.</b> \(\frac1{n\ln n}\) decreases to 0: converges. Conditionally convergent.</p>`],ans:String.raw`Conditionally convergent`},
{ref:"Exercise 7",title:"Choose a test",size:"Applied",q:String.raw`<p>Decide \(\sum\left(1+\frac1n\right)^{-n^2}\).</p>`,steps:[String.raw`<p><b>Root test.</b> \(\left(1+\frac1n\right)^{-n}\to e^{-1}\lt1\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 8",title:"Pick a test",size:"Challenge",q:String.raw`<p>Decide \(\sum n^2e^{-n}\).</p>`,steps:[String.raw`<p><b>Shape: power times exponential.</b> Ratio test.</p>`,String.raw`<p><b>Ratio.</b> \(\left(\frac{n+1}n\right)^2e^{-1}\to\frac1e\lt1\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 9",title:"Choose a test",size:"Challenge",q:String.raw`<p>Decide \(\sum\frac{1}{3^{\ln n}}\).</p>`,steps:[String.raw`<p><b>Rewrite.</b> \(3^{\ln n}=e^{\ln3\ln n}=n^{\ln3}\).</p>`,String.raw`<p><b>p-series.</b> \(p=\ln3\approx1.099\gt1\). Converges.</p>`],ans:String.raw`Converges`},
{ref:"Exercise 10",title:"Choose a test",size:"Challenge",q:String.raw`<p>Decide \(\sum\frac{1}{2^{\ln n}}\).</p>`,steps:[String.raw`<p><b>Rewrite.</b> \(2^{\ln n}=n^{\ln2}\).</p>`,String.raw`<p><b>p-series.</b> \(p=\ln2\approx0.693\le1\). Diverges.</p>`],ans:String.raw`Diverges`}],
mistakes:[String.raw`Using the ratio test on rational functions of \(n\) (always \(L=1\)).`,String.raw`Treating \(n^{1+1/n}\) as a \(p\)-series with \(p\gt1\). The exponent tends to 1.`],
check:[Q(String.raw`First check for any series:`,["do the terms go to 0?","ratio test","integral test","alternating test"],0,String.raw`If not, you are done: it diverges.`,[null,"Do the quick divergence check first.","Do the quick divergence check first.","Do the quick divergence check first."]),
Q(String.raw`\(\sum\frac{3^n}{n^3}\):`,["diverges","converges","conditionally converges","can't tell"],0,String.raw`The terms grow, so they don't go to 0.`,[null,"3ⁿ beats n³, so the terms blow up.","All terms are positive.","The divergence test decides it."]),
Q(String.raw`For \(\sum\frac{1}{n\ln n\,\ln\ln n}\), use`,["the integral test","the ratio test","the root test","geometric"],0,String.raw`Repeated logs integrate by substitution.`,[null,"Ratio gives L = 1.","Root gives L = 1.","Not geometric."])]},
"11.8":{
idea:String.raw`<p>A power series \(\sum c_n(x-a)^n\) is a polynomial that never ends. For each \(x\) it is a series of numbers, which might converge or not. It always converges on an interval centred at \(a\), and the half-width of that interval is the <b>radius of convergence</b> \(R\). Finding \(R\) is a ratio test with \(x\) left in.</p>`,
body:String.raw`
<div class="thm"><span class="lab">The three possibilities</span>
<p>For \(\sum c_n(x-a)^n\), exactly one holds: it converges only at \(x=a\) (\(R=0\)); it converges for all \(x\) (\(R=\infty\)); or there is \(R\gt0\) with convergence for \(|x-a|\lt R\) and divergence for \(|x-a|\gt R\).</p></div>
<div class="note"><span class="lab">Finding the interval</span><ol><li>Ratio test on \(|a_{n+1}/a_n|\) with \(x\) in it. Get \(L=k|x-a|\) (or with a power of \(|x-a|\)).</li><li>\(L\lt1\) gives \(|x-a|\lt R\).</li><li>Test each endpoint separately by plugging it in. The ratio test can't decide them.</li></ol></div>
<p>At the endpoints anything can happen: both, one or neither might converge.</p>`,
formulas:[["Radius","\\(R=\\lim\\left|\\frac{c_n}{c_{n+1}}\\right|\\) (when it exists)"],["Interval","\\(|x-a|\\lt R\\), then check endpoints"]],
examples:[
E("Example 1","Radius and interval",String.raw`<p>Find the interval of convergence of \(\sum\frac{(x-3)^n}{n}\).</p>`,
[String.raw`<p><b>Ratio test with \(x\) inside.</b> \(\left|\frac{a_{n+1}}{a_n}\right|=\frac{|x-3|^{n+1}}{n+1}\cdot\frac{n}{|x-3|^n}=\frac{n}{n+1}|x-3|\to|x-3|\).</p>`,
String.raw`<p><b>Radius.</b> Convergence needs \(|x-3|\lt1\), so \(R=1\) and the open interval is \(2\lt x\lt4\).</p>`,
String.raw`<p><b>Why the endpoints are separate.</b> There \(L=1\) and the ratio test is silent, so substitute each one.</p>`,
String.raw`<p><b>\(x=4\).</b> \(\sum\frac1n\): diverges. <b>\(x=2\).</b> \(\sum\frac{(-1)^n}{n}\): converges by the alternating test.</p>`],String.raw`\([2,4)\), \(R=1\)`),
E("Example 2","Radius infinity",String.raw`<p>Find the radius of \(\sum\frac{x^n}{n!}\).</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{|x|^{n+1}}{(n+1)!}\cdot\frac{n!}{|x|^n}=\frac{|x|}{n+1}\).</p>`,
String.raw`<p><b>Limit.</b> For any fixed \(x\), \(\frac{|x|}{n+1}\to0\lt1\). So it converges for every \(x\): \(R=\infty\). (This is the series for \(e^x\).)</p>`],String.raw`\(R=\infty\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the radius of \(\sum n!\,x^n\).</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{(n+1)!\,|x|^{n+1}}{n!\,|x|^n}=(n+1)|x|\).</p>`,
String.raw`<p><b>Limit.</b> For any \(x\ne0\) this goes to \(\infty\). Only \(x=0\) works: \(R=0\).</p>`],String.raw`\(R=0\)`),
E("Problem 2","",String.raw`<p>Find the interval of convergence of \(\sum\frac{(-3)^nx^n}{\sqrt{n+1}}\).</p>`,
[String.raw`<p><b>Ratio.</b> \(\frac{3^{n+1}|x|^{n+1}}{\sqrt{n+2}}\cdot\frac{\sqrt{n+1}}{3^n|x|^n}=3|x|\sqrt{\tfrac{n+1}{n+2}}\to3|x|\).</p>`,
String.raw`<p><b>Radius.</b> \(3|x|\lt1\): \(R=\frac13\).</p>`,
String.raw`<p><b>\(x=\frac13\).</b> The terms are \(\frac{(-1)^n}{\sqrt{n+1}}\): positive sizes, decreasing, to 0, so it converges by the alternating test.</p>`,
String.raw`<p><b>\(x=-\frac13\).</b> The terms are \(\frac{1}{\sqrt{n+1}}\), like a \(p\)-series with \(p=\frac12\): diverges.</p>`],String.raw`\(\left(-\frac13,\frac13\right]\)`),
E("Problem 3","",String.raw`<p>Find the radius of \(\sum\frac{x^{2n}}{4^n}\).</p>`,
[String.raw`<p><b>Spot a geometric series.</b> \(\frac{x^{2n}}{4^n}=\left(\frac{x^2}4\right)^n\), ratio \(\frac{x^2}4\).</p>`,
String.raw`<p><b>Radius.</b> Converges when \(\frac{x^2}4\lt1\), that is \(|x|\lt2\). \(R=2\).</p>`],String.raw`\(R=2\)`),
{ref:"Exercise 1",title:"Interval",size:"Drill",q:String.raw`<p>Find the interval of convergence of \(\sum\frac{x^n}{n3^n}\).</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{n}{n+1}\cdot\frac{|x|}3\to\frac{|x|}3\): \(R=3\).</p>`,String.raw`<p><b>Endpoints.</b> \(x=3\): \(\sum\frac1n\) diverges. \(x=-3\): \(\sum\frac{(-1)^n}n\) converges.</p>`],ans:String.raw`\([-3,3)\)`},
{ref:"Exercise 2",title:"Interval",size:"Drill",q:String.raw`<p>Find the interval of convergence of \(\sum nx^n\).</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{n+1}n|x|\to|x|\): \(R=1\).</p>`,String.raw`<p><b>Endpoints.</b> At \(x=\pm1\) the terms \(n(\pm1)^n\) don't go to 0: both diverge.</p>`],ans:String.raw`\((-1,1)\)`},
{ref:"Exercise 3",title:"Interval of convergence",size:"Drill",q:String.raw`<p>Find the radius and interval of convergence of \(\sum\frac{2^{- n}}{n}\,x^{n}\).</p>`,steps:[String.raw`<p><b>Ratio test with \(x\).</b> \(\left|\frac{c_{n+1}}{c_n}\right||x|\to\frac{|x|}{R}\), with \(R=2\).</p>`,String.raw`<p><b>Endpoints.</b> \(x=2\): \(\sum\frac1n\) diverges. \(x=-2\): \(\sum\frac{(-1)^n}n\) converges.</p>`],ans:String.raw`\(R=2\), \([-2,2)\)`},
{ref:"Exercise 4",title:"Interval of convergence",size:"Drill",q:String.raw`<p>Find the radius and interval of convergence of \(\sum\frac{1}{\sqrt{n}}\,\left(x - 3\right)^{n}\).</p>`,steps:[String.raw`<p><b>Ratio test with \(x\).</b> \(\left|\frac{c_{n+1}}{c_n}\right||x - 3|\to\frac{|x - 3|}{R}\), with \(R=1\).</p>`,String.raw`<p><b>Endpoints.</b> \(x=4\): \(\sum\frac1{\sqrt n}\) diverges. \(x=2\): \(\sum\frac{(-1)^n}{\sqrt n}\) converges.</p>`],ans:String.raw`\(R=1\), \([2,4)\)`},
{ref:"Exercise 5",title:"Interval of convergence",size:"Drill",q:String.raw`<p>Find the radius and interval of convergence of \(\sum\frac{1}{n!}\,\left(x - 2\right)^{n}\).</p>`,steps:[String.raw`<p><b>Ratio test with \(x\).</b> \(\left|\frac{c_{n+1}}{c_n}\right||x - 2|\to\frac{|x - 2|}{R}\), with \(R=\infty\).</p>`,String.raw`<p><b>Endpoints.</b> No endpoints.</p>`],ans:String.raw`\(R=\infty\), \((-\infty,\infty)\)`},
{ref:"Exercise 6",title:"Off-centre",size:"Applied",q:String.raw`<p>Find the interval of convergence of \(\sum\frac{(x+2)^n}{n^22^n}\).</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\to\frac{|x+2|}2\): centre \(-2\), \(R=2\).</p>`,String.raw`<p><b>Endpoints.</b> \(x=0\): \(\sum\frac1{n^2}\) converges. \(x=-4\): \(\sum\frac{(-1)^n}{n^2}\) converges absolutely.</p>`],ans:String.raw`\([-4,0]\)`},
{ref:"Exercise 7",title:"Interval of convergence",size:"Applied",q:String.raw`<p>Find the radius and interval of convergence of \(\sum4^{- n} n^{2}\,\left(x + 1\right)^{n}\).</p>`,steps:[String.raw`<p><b>Ratio test with \(x\).</b> \(\left|\frac{c_{n+1}}{c_n}\right||x + 1|\to\frac{|x + 1|}{R}\), with \(R=4\).</p>`,String.raw`<p><b>Endpoints.</b> \(x=3\) or \(-5\): terms \(n^2(\pm1)^n\) don't go to 0, both diverge.</p>`],ans:String.raw`\(R=4\), \((-5,3)\)`},
{ref:"Exercise 8",title:"Even powers only",size:"Applied",q:String.raw`<p>Find the radius of \(\sum\frac{x^{2n}}{n\,9^n}\).</p>`,steps:[String.raw`<p><b>Ratio.</b> \(\frac{n}{n+1}\cdot\frac{x^2}9\to\frac{x^2}9\).</p>`,String.raw`<p><b>Radius.</b> \(x^2\lt9\): \(R=3\). At \(x=\pm3\): \(\sum\frac1n\), diverges. Interval \((-3,3)\).</p>`],ans:String.raw`\(R=3\), \((-3,3)\)`},
{ref:"Exercise 9",title:"Central binomial coefficients",size:"Challenge",q:String.raw`<p>Find the radius of \(\sum\frac{(2n)!}{(n!)^2}x^n\).</p>`,steps:[String.raw`<p><b>Ratio of coefficients.</b> \(\frac{(2n+2)(2n+1)}{(n+1)^2}\to4\).</p>`,String.raw`<p><b>Radius.</b> Need \(4|x|\lt1\): \(R=\frac14\).</p>`],ans:String.raw`\(R=\frac14\)`},
{ref:"Exercise 10",title:"Radius 0",size:"Challenge",q:String.raw`<p>Show \(\sum n^nx^n\) converges only at \(x=0\).</p>`,steps:[String.raw`<p><b>Root test.</b> \(\sqrt[n]{n^n|x|^n}=n|x|\to\infty\) for \(x\ne0\).</p>`,String.raw`<p><b>So</b> \(R=0\).</p>`],ans:String.raw`\(R=0\)`}],
mistakes:[String.raw`Forgetting to test the endpoints.`,String.raw`Using the ratio test at an endpoint, where it always gives 1.`],
check:[Q(String.raw`A power series centred at 2 converges at \(x=5\). It also converges at`,["x = 0","x = −2","x = 6","nothing else is certain"],0,String.raw`\(R\ge3\), so every \(x\) with \(|x-2|\lt3\) works, including 0.`,[null,"|−2 − 2| = 4 > 3, so it isn't guaranteed.","|6 − 2| = 4 > 3, so it isn't guaranteed.","Everything closer to the centre than 5 is guaranteed."]),
Q(String.raw`Endpoints of the interval of convergence must be checked`,["separately, by substituting them","with the ratio test","never","by the radius formula"],0,String.raw`The ratio test gives \(L=1\) there.`,[null,"The ratio test gives L = 1 there.","They often differ from each other.","The radius says nothing about the endpoints."]),
Q(String.raw`The radius of \(\sum(2x)^n\) is`,["1/2","2","1","∞"],0,String.raw`Geometric, needs \(|2x|\lt1\).`,[null,"That inverts it.","The factor 2 shrinks the interval.","It's geometric, so R is finite."])]},
"11.9":{
idea:String.raw`<p>The geometric series \(\frac{1}{1-x}=\sum x^n\) is a power series for a function. Substitute, multiply, differentiate or integrate it, and you get power series for many more functions, including \(\ln(1+x)\) and \(\arctan x\), without computing a single derivative.</p>`,
body:String.raw`
<p>Everything in this section grows from one series you already know, the geometric series from 11.2.</p>
<div class="def"><span class="lab">The master series</span>
<p>\[\frac{1}{1-x}=\sum_{n=0}^\infty x^n,\qquad|x|\lt1.\]</p></div>
<p>Substitute: \(\frac{1}{1+x^2}=\sum(-1)^nx^{2n}\) (put \(-x^2\) for \(x\)).</p>
<div class="thm"><span class="lab">Term by term</span>
<p>Inside the radius you can differentiate and integrate a power series term by term, and the radius doesn't change (endpoints might).</p></div>
<ul><li>Integrate \(\frac{1}{1+x}\): \(\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}{n}\).</li><li>Integrate \(\frac{1}{1+x^2}\): \(\arctan x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{2n+1}\), for \(|x|\le1\).</li><li>Differentiate \(\frac1{1-x}\): \(\frac{1}{(1-x)^2}=\sum_{n\ge1}nx^{n-1}\).</li></ul>
<h3>Power series and ODEs</h3>
<p>New on the 2026 paper: substitute \(y=\sum c_nx^n\) into a differential equation, match coefficients of each power of \(x\), and get a recurrence for the \(c_n\).</p>
<p><b>Changing the centre of the number.</b> To expand \(\ln(c+x)\) or \(\frac1{c+x}\) about 0, factor out \(c\) first so the known series applies: \(\ln(c+x)=\ln c+\ln\left(1+\frac xc\right)\). The interval then becomes \(|x|\lt c\).</p>`,
formulas:[["Geometric","\\(\\frac{1}{1-x}=\\sum x^n\\)"],["ln","\\(\\ln(1+x)=\\sum_{n\\ge1}\\frac{(-1)^{n-1}x^n}{n}\\)"],["arctan","\\(\\arctan x=\\sum\\frac{(-1)^nx^{2n+1}}{2n+1}\\)"]],
examples:[
E("Example 1","Substitute",String.raw`<p>Find a power series for \(\frac{x}{2+x}\) and its radius.</p>`,
[String.raw`<p><b>Aim for \(\frac{1}{1-u}\).</b> Factor the 2 out of the bottom: \(\frac{x}{2+x}=\frac x2\cdot\frac{1}{1+x/2}=\frac x2\cdot\frac{1}{1-(-x/2)}\).</p>`,
String.raw`<p><b>Use the master series with \(u=-\frac x2\).</b> \(\frac{1}{1-u}=\sum u^n=\sum\left(-\frac x2\right)^n\).</p>`,
String.raw`<p><b>Multiply by \(\frac x2\).</b> \(\sum\frac{(-1)^nx^{n+1}}{2^{n+1}}\).</p>`,
String.raw`<p><b>Radius.</b> Valid when \(|u|=\left|\frac x2\right|\lt1\), so \(R=2\).</p>`],String.raw`\(\sum\frac{(-1)^nx^{n+1}}{2^{n+1}}\), \(R=2\)`),
E("Example 2","Integrate",String.raw`<p>Find a power series for \(\ln(1-x)\).</p>`,
[String.raw`<p><b>Why integrate.</b> \(\ln(1-x)\) is not geometric, but its derivative is: \(\frac{d}{dx}\ln(1-x)=-\frac1{1-x}=-\sum x^n\).</p>`,
String.raw`<p><b>Integrate term by term.</b> \(\ln(1-x)=C-\sum\frac{x^{n+1}}{n+1}\).</p>`,
String.raw`<p><b>Find the constant.</b> Put \(x=0\): \(\ln1=0=C\).</p>`,
String.raw`<p><b>Radius.</b> Integrating keeps \(R=1\).</p>`],String.raw`\(-\sum_{n\ge1}\frac{x^n}{n}\), \(R=1\)`),
E("Example 3","ln(2+x), then a sum by differentiating",String.raw`<p>(a) Find the Maclaurin series of \(\ln(2+x)\) and its radius. (b) Find \(\displaystyle\sum_{n=1}^\infty\frac{1}{(2n-1)\,4^n}\).</p>`,
[String.raw`<p><b>(a) Factor out 2.</b> \(\ln(2+x)=\ln2+\ln\left(1+\frac x2\right)=\ln2+\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n\,2^n}\), valid for \(\left|\frac x2\right|\lt1\), so \(R=2\).</p>`,
String.raw`<p><b>(b) Spot a power series.</b> \(\frac1{4^n}=\left(\frac12\right)^{2n}\), so the sum is \(g\left(\frac12\right)\) with \(g(x)=\sum_{n\ge1}\frac{x^{2n}}{2n-1}\).</p>`,
String.raw`<p><b>Remove the awkward factor.</b> Divide by \(x\): \(\frac{g(x)}{x}=\sum\frac{x^{2n-1}}{2n-1}\). Differentiating kills the \(2n-1\): \(\frac{d}{dx}\frac{g}{x}=\sum_{n\ge1}x^{2n-2}=\frac1{1-x^2}\) for \(|x|\lt1\).</p>`,
String.raw`<p><b>Integrate back.</b> \(\frac{g(x)}{x}=\int_0^x\frac{dt}{1-t^2}=\frac12\ln\frac{1+x}{1-x}\) (the constant is 0 since both sides vanish at 0). So \(g(x)=\frac x2\ln\frac{1+x}{1-x}\).</p>`,
String.raw`<p><b>Evaluate.</b> \(g\left(\frac12\right)=\frac14\ln3\approx0.2747\).</p>`],String.raw`(a) \(\ln2+\sum\frac{(-1)^{n+1}x^n}{n2^n}\), \(R=2\). (b) \(\frac14\ln3\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find a series for \(\frac{1}{(1+x)^2}\).</p>`,
[String.raw`<p><b>Spot a derivative.</b> \(\frac{d}{dx}\frac1{1+x}=-\frac1{(1+x)^2}\), so \(\frac1{(1+x)^2}=-\frac{d}{dx}\frac1{1+x}\).</p>`,
String.raw`<p><b>Series for \(\frac1{1+x}\).</b> \(\sum(-1)^nx^n\).</p>`,
String.raw`<p><b>Differentiate and negate.</b> \(-\sum_{n\ge1}(-1)^nnx^{n-1}=\sum_{n\ge1}(-1)^{n+1}nx^{n-1}=\sum_{n\ge0}(-1)^n(n+1)x^n\), with \(R=1\).</p>`],String.raw`\(\sum_{n\ge0}(-1)^n(n+1)x^n\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\int\frac{dx}{1+x^7}\) as a power series.</p>`,
[String.raw`<p><b>Substitute \(u=-x^7\).</b> \(\frac1{1+x^7}=\sum(-1)^nx^{7n}\), for \(|x|\lt1\).</p>`,
String.raw`<p><b>Integrate term by term.</b> \(C+\sum\frac{(-1)^nx^{7n+1}}{7n+1}\), with \(R=1\).</p>`],String.raw`\(C+\sum\frac{(-1)^nx^{7n+1}}{7n+1}\)`),
E("Problem 3","",String.raw`<p>Use \(\arctan\) to sum \(\sum_{n\ge0}\frac{(-1)^n}{2n+1}\).</p>`,
[String.raw`<p><b>Match the pattern.</b> \(\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}\). Our series is this with \(x=1\).</p>`,
String.raw`<p><b>Is \(x=1\) allowed?</b> It is an endpoint, but the arctan series converges there (alternating test) and equals \(\arctan1\).</p>`,
String.raw`<p><b>Value.</b> \(\arctan1=\frac\pi4\).</p>`],String.raw`\(\frac\pi4\)`),
{ref:"Exercise 1",title:"Substitute",size:"Drill",q:String.raw`<p>Find a power series for \(\frac1{1+3x}\) and its radius.</p>`,steps:[String.raw`<p><b>Master series with \(u=-3x\).</b> \(\sum(-3)^nx^n\), valid for \(|3x|\lt1\): \(R=\frac13\).</p>`],ans:String.raw`\(\sum(-3)^nx^n\), \(R=\frac13\)`},
{ref:"Exercise 2",title:"Substitute and multiply",size:"Drill",q:String.raw`<p>Find a power series for \(\frac{x^2}{1-x^3}\).</p>`,steps:[String.raw`<p><b>\(u=x^3\).</b> \(\frac1{1-x^3}=\sum x^{3n}\).</p>`,String.raw`<p><b>Multiply by \(x^2\).</b> \(\sum x^{3n+2}\), \(R=1\).</p>`],ans:String.raw`\(\sum x^{3n+2}\), \(R=1\)`},
{ref:"Exercise 3",title:"Build from a known series",size:"Drill",q:String.raw`<p>Find a power series for \(\frac{1}{1 - x^{2}}\) and its radius.</p>`,steps:[String.raw`<p><b>Start from a known series.</b> Put \(x^2\) for \(x\).</p>`,String.raw`<p><b>Result.</b> \(\sum x^{2n}\), radius \(1\). First terms: \(x^{6} + x^{4} + x^{2} + 1+\cdots\).</p>`],ans:String.raw`\(\sum x^{2n}\), \(R=1\)`},
{ref:"Exercise 4",title:"Build from a known series",size:"Drill",q:String.raw`<p>Find a power series for \(\frac{x}{x^{3} + 1}\) and its radius.</p>`,steps:[String.raw`<p><b>Start from a known series.</b> Put \(-x^3\) for \(x\), then multiply by \(x\).</p>`,String.raw`<p><b>Result.</b> \(\sum(-1)^nx^{3n+1}\), radius \(1\). First terms: \(x^{7} - x^{4} + x+\cdots\).</p>`],ans:String.raw`\(\sum(-1)^nx^{3n+1}\), \(R=1\)`},
{ref:"Exercise 5",title:"arctan of 2x",size:"Applied",q:String.raw`<p>Find a power series for \(\arctan2x\) and its radius.</p>`,steps:[String.raw`<p><b>Put \(2x\) into the arctan series.</b> \(\sum\frac{(-1)^n(2x)^{2n+1}}{2n+1}=\sum\frac{(-1)^n2^{2n+1}x^{2n+1}}{2n+1}\).</p>`,String.raw`<p><b>Radius.</b> Need \(|2x|\lt1\): \(R=\frac12\).</p>`],ans:String.raw`\(\sum\frac{(-1)^n2^{2n+1}x^{2n+1}}{2n+1}\), \(R=\frac12\)`},
{ref:"Exercise 6",title:"Build from a known series",size:"Applied",q:String.raw`<p>Find a power series for \(\frac{1}{3 - x}\) and its radius.</p>`,steps:[String.raw`<p><b>Start from a known series.</b> Factor: \(\frac13\cdot\frac1{1-x/3}\).</p>`,String.raw`<p><b>Result.</b> \(\sum\frac{x^n}{3^{n+1}}\), radius \(3\). First terms: \(\frac{x^{7}}{6561} + \frac{x^{6}}{2187} + \frac{x^{5}}{729} + \frac{x^{4}}{243} + \frac{x^{3}}{81} + \frac{x^{2}}{27} + \frac{x}{9} + \frac{1}{3}+\cdots\).</p>`],ans:String.raw`\(\sum\frac{x^n}{3^{n+1}}\), \(R=3\)`},
{ref:"Exercise 7",title:"Build from a known series",size:"Applied",q:String.raw`<p>Find a power series for \(\ln{\left(2 x + 1 \right)}\) and its radius.</p>`,steps:[String.raw`<p><b>Start from a known series.</b> Put \(2x\) into \(\ln(1+u)\).</p>`,String.raw`<p><b>Result.</b> \(\sum_{n\ge1}\frac{(-1)^{n-1}2^nx^n}{n}\), radius \(\frac12\). First terms: \(\frac{128 x^{7}}{7} - \frac{32 x^{6}}{3} + \frac{32 x^{5}}{5} - 4 x^{4} + \frac{8 x^{3}}{3} - 2 x^{2} + 2 x+\cdots\).</p>`],ans:String.raw`\(\sum_{n\ge1}\frac{(-1)^{n-1}2^nx^n}{n}\), \(R=\frac12\)`},
{ref:"Exercise 8",title:"Build from a known series",size:"Applied",q:String.raw`<p>Find a power series for \(\arctan{\left(x^{2} \right)}\) and its radius.</p>`,steps:[String.raw`<p><b>Start from a known series.</b> Put \(x^2\) into the arctan series.</p>`,String.raw`<p><b>Result.</b> \(\sum\frac{(-1)^nx^{4n+2}}{2n+1}\), radius \(1\). First terms: \(- \frac{x^{6}}{3} + x^{2}+\cdots\).</p>`],ans:String.raw`\(\sum\frac{(-1)^nx^{4n+2}}{2n+1}\), \(R=1\)`},
{ref:"Exercise 9",title:"Sum a series by differentiating",size:"Challenge",q:String.raw`<p>Find \(\displaystyle\sum_{n=1}^\infty\frac n{2^n}\).</p>`,steps:[String.raw`<p><b>Start from \(\sum x^n=\frac1{1-x}\) and differentiate.</b> \(\sum nx^{n-1}=\frac1{(1-x)^2}\).</p>`,String.raw`<p><b>Multiply by \(x\).</b> \(\sum nx^n=\frac x{(1-x)^2}\).</p>`,String.raw`<p><b>Put \(x=\frac12\).</b> \(\frac{1/2}{1/4}=2\).</p>`],ans:String.raw`\(2\)`},
{ref:"Exercise 10",title:"Partial fractions first",size:"Challenge",q:String.raw`<p>Find a power series for \(\frac{1}{(1-x)(1-2x)}\).</p>`,steps:[String.raw`<p><b>Split.</b> \(\frac{2}{1-2x}-\frac1{1-x}\).</p>`,String.raw`<p><b>Each is geometric.</b> \(\sum(2^{n+1}-1)x^n\), valid for \(|x|\lt\frac12\).</p>`],ans:String.raw`\(\sum(2^{n+1}-1)x^n\), \(R=\frac12\)`},
X('x26c4a4'),X('x24c4p5')],
mistakes:[String.raw`Forgetting the constant of integration (fix it by putting \(x=0\)).`,String.raw`Assuming the endpoint behaviour stays the same after integrating.`],
check:[Q(String.raw`The radius of \(\sum(-1)^nx^{2n}\), the series for \(\frac{1}{1+x^2}\), is`,["1","∞","2","0"],0,String.raw`Geometric in \(-x^2\).`,[null,"The function is fine everywhere on the real line, but the series isn't.","It's geometric with ratio −x².","It converges for small x."]),
Q(String.raw`Integrating a power series term by term`,["keeps the radius","doubles the radius","halves it","makes it infinite"],0,String.raw`Only the endpoints can change.`,[null,"The radius is unchanged.","The radius is unchanged.","The radius is unchanged."]),
Q(String.raw`\(\ln(1+x)\) has the series`,["x − x²/2 + x³/3 − …","1 − x + x² − …","x + x²/2 + x³/3 + …","1 + x + x²/2! + …"],0,String.raw`Integrate \(1-x+x^2-\dots\).`,[null,"That is 1/(1 + x), its derivative.","That is −ln(1 − x).","That is eˣ."])]},
"11.10":{
idea:String.raw`<p>If a function has a power series at \(a\), the coefficients are forced: \(c_n=\frac{f^{(n)}(a)}{n!}\). That is the Taylor series. It goes both ways: derivatives give the series, and a series you built some other way gives you the derivatives for free, which is how exams ask for \(f^{(67)}(3)\) or \(f^{(113)}(0)\).</p>`,
body:String.raw`
<p>Why the coefficients are forced: suppose \(f(x)=c_0+c_1(x-a)+c_2(x-a)^2+\cdots\). Put \(x=a\) and only \(c_0=f(a)\) survives. Differentiate once and put \(x=a\): \(c_1=f'(a)\). Differentiate \(n\) times: \(n!\,c_n=f^{(n)}(a)\).</p>
<div class="def"><span class="lab">Taylor and Maclaurin series</span>
<p>\[f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n.\] At \(a=0\) it is called a Maclaurin series.</p></div>
<div class="w" data-w="taylor" data-o='{}'></div>
<h3>The table to know</h3>
<div class="tablewrap"><table class="t"><tr><th>Function</th><th>Series</th><th>R</th></tr>
<tr><td>\(e^x\)</td><td>\(\sum\frac{x^n}{n!}\)</td><td>\(\infty\)</td></tr>
<tr><td>\(\sin x\)</td><td>\(\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}\)</td><td>\(\infty\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(\sum\frac{(-1)^nx^{2n}}{(2n)!}\)</td><td>\(\infty\)</td></tr>
<tr><td>\(\frac1{1-x}\)</td><td>\(\sum x^n\)</td><td>1</td></tr>
<tr><td>\(\ln(1+x)\)</td><td>\(\sum_{n\ge1}\frac{(-1)^{n-1}x^n}{n}\)</td><td>1</td></tr>
<tr><td>\(\arctan x\)</td><td>\(\sum\frac{(-1)^nx^{2n+1}}{2n+1}\)</td><td>1</td></tr>
<tr><td>\((1+x)^k\)</td><td>\(\sum\binom kn x^n\)</td><td>1</td></tr></table></div>
<p>\(\binom kn=\frac{k(k-1)\cdots(k-n+1)}{n!}\): the binomial series works for any real \(k\).</p>
<h3>Three exam uses</h3>
<div class="note"><span class="lab">Patterns</span><ol><li><b>Limits.</b> Replace each function by its first nonzero terms (2026 Calc 4 A3).</li><li><b>High derivatives.</b> Find the coefficient of \((x-a)^n\), then \(f^{(n)}(a)=n!\,c_n\).</li><li><b>Products and quotients.</b> Multiply known series and keep the terms you need (2025 Calc 4 A1).</li></ol></div>
<h3>When does \(f\) equal its Taylor series?</h3>
<p>Writing down the series is one step, but the series might converge to something else. It equals \(f\) exactly when the error of the Taylor polynomials goes to zero.</p>
<div class="thm"><span class="lab">Taylor's theorem</span><p>If \(R_n(x)=f(x)-T_n(x)\to0\) as \(n\to\infty\) for \(|x-a|\lt R\), then \(f\) equals its Taylor series there. To show \(R_n\to0\), use Taylor's inequality from 11.11: \(|R_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}\) when \(|f^{(n+1)}|\le M\).</p></div>
<p>A useful limit for this: \(\frac{d^n}{n!}\to0\) for every fixed \(d\), because the factorial eventually beats any power. It is the \(n\)th term of \(\sum\frac{d^n}{n!}\), which converges by the ratio test.</p>
<p><b>sin and cos equal their series too.</b> Every derivative of \(\sin x\) or \(\cos x\) is \(\pm\sin x\) or \(\pm\cos x\), so \(|f^{(n+1)}|\le1\) everywhere. Take \(M=1\) in Taylor's inequality: \(|R_n(x)|\le\frac{|x|^{n+1}}{(n+1)!}\to0\) for every \(x\). So both series are correct on the whole real line.</p>`,
formulas:[["Taylor","\\(c_n=\\frac{f^{(n)}(a)}{n!}\\)"],["Derivative from a coefficient","\\(f^{(n)}(a)=n!\\,c_n\\)"],["Binomial","\\((1+x)^k=\\sum\\binom kn x^n\\)"]],
examples:[
E("Example 1","From derivatives",String.raw`<p>Find the Taylor series of \(e^x\) at \(a=2\).</p>`,
[String.raw`<p><b>Derivatives at the centre.</b> Every derivative of \(e^x\) is \(e^x\), so \(f^{(n)}(2)=e^2\) for every \(n\).</p>`,
String.raw`<p><b>Put them in the formula.</b> \(c_n=\frac{f^{(n)}(2)}{n!}=\frac{e^2}{n!}\), so \(e^x=\sum\frac{e^2}{n!}(x-2)^n\).</p>`,
String.raw`<p><b>Check another way.</b> \(e^x=e^2e^{x-2}=e^2\sum\frac{(x-2)^n}{n!}\). Same answer.</p>`],String.raw`\(\sum\frac{e^2(x-2)^n}{n!}\)`),
E("Example 2","A limit",String.raw`<p>Find \(\lim_{x\to0}\frac{\sin x-x}{x^3}\).</p>`,
[String.raw`<p><b>Why series.</b> L'Hôpital would need three rounds. A series shows the answer at once.</p>`,
String.raw`<p><b>Expand the top.</b> \(\sin x=x-\frac{x^3}6+\frac{x^5}{120}-\cdots\), so \(\sin x-x=-\frac{x^3}6+\frac{x^5}{120}-\cdots\)</p>`,
String.raw`<p><b>Divide by \(x^3\).</b> \(-\frac16+\frac{x^2}{120}-\cdots\to-\frac16\).</p>`],String.raw`\(-\frac16\)`),
E("Example 3","A high derivative",String.raw`<p>Find \(f^{(10)}(0)\) for \(f=x^2e^{-x^2}\).</p>`,
[String.raw`<p><b>Why not differentiate.</b> Ten derivatives of a product is hopeless. A series gives every coefficient at once.</p>`,
String.raw`<p><b>Series.</b> Put \(-x^2\) into \(e^u\): \(x^2\sum\frac{(-x^2)^n}{n!}=\sum\frac{(-1)^nx^{2n+2}}{n!}\).</p>`,
String.raw`<p><b>Coefficient of \(x^{10}\).</b> \(2n+2=10\) gives \(n=4\): \(c_{10}=\frac{(-1)^4}{4!}=\frac1{24}\).</p>`,
String.raw`<p><b>Turn it into a derivative.</b> \(f^{(10)}(0)=10!\,c_{10}=\frac{3628800}{24}=151200\).</p>`],String.raw`\(151200\)`),
E("Example 4","Proving the series is right",String.raw`Prove that \(e^x=\sum\frac{x^n}{n!}\) for every \(x\).`,
[String.raw`<p><b>What has to be shown.</b> That \(R_n(x)\to0\) for each fixed \(x\). Fix \(d\gt0\) and look at \(|x|\le d\).</p>`,
String.raw`<p><b>Find \(M\).</b> Every derivative is \(e^x\), and on \([-d,d]\) it is at most \(e^d\). So \(M=e^d\).</p>`,
String.raw`<p><b>Taylor's inequality.</b> \(|R_n(x)|\le\frac{e^d}{(n+1)!}|x|^{n+1}\le e^d\,\frac{d^{n+1}}{(n+1)!}\).</p>`,
String.raw`<p><b>Let \(n\to\infty\).</b> \(\frac{d^{n+1}}{(n+1)!}\to0\), so \(R_n(x)\to0\). Since \(d\) was any number, the series equals \(e^x\) everywhere.</p>`],String.raw`\(R_n(x)\to0\) for every \(x\), so \(e^x=\sum\frac{x^n}{n!}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the first three nonzero terms of \(\sqrt{1+x}\).</p>`,
[String.raw`<p><b>Binomial series with \(k=\frac12\).</b> \((1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+\cdots\)</p>`,
String.raw`<p><b>Put \(k=\frac12\) in.</b> \(1+\frac12x+\frac{\frac12\cdot(-\frac12)}{2}x^2=1+\frac x2-\frac{x^2}8\).</p>`],String.raw`\(1+\frac x2-\frac{x^2}{8}\)`),
E("Problem 2","",String.raw`<p>Find \(\lim_{x\to0}\frac{1-\cos x}{1+x-e^x}\).</p>`,
[String.raw`<p><b>Top.</b> \(1-\cos x=\frac{x^2}2-\frac{x^4}{24}+\cdots\)</p>`,
String.raw`<p><b>Bottom.</b> \(e^x=1+x+\frac{x^2}2+\cdots\), so \(1+x-e^x=-\frac{x^2}2-\frac{x^3}6-\cdots\)</p>`,
String.raw`<p><b>Divide by \(x^2\) and let \(x\to0\).</b> \(\frac{\frac12+\cdots}{-\frac12+\cdots}\to-1\).</p>`],String.raw`\(-1\)`),
E("Problem 3","",String.raw`<p>Find the Maclaurin series of \(x\cos2x\).</p>`,
[String.raw`<p><b>Substitute \(2x\) into \(\cos\).</b> \(\cos2x=\sum\frac{(-1)^n(2x)^{2n}}{(2n)!}=\sum\frac{(-1)^n4^nx^{2n}}{(2n)!}\).</p>`,
String.raw`<p><b>Multiply by \(x\).</b> \(\sum\frac{(-1)^n4^nx^{2n+1}}{(2n)!}\), valid for all \(x\).</p>`],String.raw`\(\sum\frac{(-1)^n4^nx^{2n+1}}{(2n)!}\)`),
{ref:"Exercise 1",title:"Substitute into e^x",size:"Drill",q:String.raw`<p>Find the Maclaurin series of \(e^{-2x}\).</p>`,steps:[String.raw`<p><b>Put \(-2x\) into \(e^u\).</b> \(\sum\frac{(-2)^nx^n}{n!}\), valid for all \(x\).</p>`],ans:String.raw`\(\sum\frac{(-2x)^n}{n!}\)`},
{ref:"Exercise 2",title:"Centred at 1",size:"Drill",q:String.raw`<p>Find the Taylor series of \(\ln x\) at \(a=1\).</p>`,steps:[String.raw`<p><b>Write \(x=1+(x-1)\).</b> \(\ln x=\ln(1+(x-1))\).</p>`,String.raw`<p><b>Use the \(\ln(1+u)\) series.</b> \(\sum_{n\ge1}\frac{(-1)^{n-1}(x-1)^n}n\), \(R=1\).</p>`],ans:String.raw`\(\sum_{n\ge1}\frac{(-1)^{n-1}(x-1)^n}{n}\)`},
{ref:"Exercise 3",title:"Taylor polynomial from derivatives",size:"Drill",q:String.raw`<p>Find the first 4 terms of the Taylor series of \(\cos{\left(x \right)}\) at \(a=\pi\).</p>`,steps:[String.raw`<p><b>Derivatives at the centre.</b> \(f^{(0)}(\pi)=-1\), \(f^{(1)}(\pi)=0\), \(f^{(2)}(\pi)=1\), \(f^{(3)}(\pi)=0\).</p>`,String.raw`<p><b>Divide by \(n!\) and attach \((x-a)^n\).</b> \(-1 + \frac{\left(x-\pi\right)^{2}}{2}\).</p>`],ans:String.raw`\(-1 + \frac{\left(x-\pi\right)^{2}}{2}\)`},
{ref:"Exercise 4",title:"Taylor polynomial from derivatives",size:"Drill",q:String.raw`<p>Find the first 4 terms of the Taylor series of \(\frac{1}{x}\) at \(a=1\).</p>`,steps:[String.raw`<p><b>Derivatives at the centre.</b> \(f^{(0)}(1)=1\), \(f^{(1)}(1)=-1\), \(f^{(2)}(1)=2\), \(f^{(3)}(1)=-6\).</p>`,String.raw`<p><b>Divide by \(n!\) and attach \((x-a)^n\).</b> \(1 - \left(x-1\right) + \left(x-1\right)^{2} - \left(x-1\right)^{3}\).</p>`],ans:String.raw`\(1 - \left(x-1\right) + \left(x-1\right)^{2} - \left(x-1\right)^{3}\)`},
{ref:"Exercise 5",title:"Limit by series",size:"Drill",q:String.raw`<p>Find \(\displaystyle\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}2}{x^{3}}\).</p>`,steps:[String.raw`<p><b>Expand the top.</b> \(e^x-1-x-\frac{x^2}2=\frac{x^{3}}{6} + \frac{x^{4}}{24} + \frac{x^{5}}{120}+\cdots\): the low powers cancel.</p>`,String.raw`<p><b>Divide by \(x^{3}\) and let \(x\to0\).</b> \(\frac{1}{6}\).</p>`],ans:String.raw`\(\frac{1}{6}\)`},
{ref:"Exercise 6",title:"Limit by series",size:"Drill",q:String.raw`<p>Find \(\displaystyle\lim_{x\to0}\frac{\ln(1+x)-x}{x^{2}}\).</p>`,steps:[String.raw`<p><b>Expand the top.</b> \(\ln(1+x)-x=- \frac{x^{2}}{2} + \frac{x^{3}}{3} - \frac{x^{4}}{4} + \frac{x^{5}}{5}+\cdots\): the low powers cancel.</p>`,String.raw`<p><b>Divide by \(x^{2}\) and let \(x\to0\).</b> \(- \frac{1}{2}\).</p>`],ans:String.raw`\(- \frac{1}{2}\)`},
{ref:"Exercise 7",title:"A sixth derivative",size:"Applied",q:String.raw`<p>Find \(f^{(6)}(0)\) for \(f(x)=x\sin x\).</p>`,steps:[String.raw`<p><b>Series.</b> \(x\sin x=x^2-\frac{x^4}6+\frac{x^6}{120}-\cdots\)</p>`,String.raw`<p><b>Coefficient to derivative.</b> \(f^{(6)}(0)=6!\cdot\frac1{120}=6\).</p>`],ans:String.raw`\(6\)`},
{ref:"Exercise 8",title:"Taylor polynomial from derivatives",size:"Applied",q:String.raw`<p>Find the first 3 terms of the Taylor series of \(\sqrt{x}\) at \(a=4\).</p>`,steps:[String.raw`<p><b>Derivatives at the centre.</b> \(f^{(0)}(4)=2\), \(f^{(1)}(4)=\frac{1}{4}\), \(f^{(2)}(4)=- \frac{1}{32}\).</p>`,String.raw`<p><b>Divide by \(n!\) and attach \((x-a)^n\).</b> \(2 + \frac{\left(x-4\right)}{4} - \frac{\left(x-4\right)^{2}}{64}\).</p>`],ans:String.raw`\(2 + \frac{\left(x-4\right)}{4} - \frac{\left(x-4\right)^{2}}{64}\)`},
{ref:"Exercise 9",title:"Limit by series",size:"Applied",q:String.raw`<p>Find \(\displaystyle\lim_{x\to0}\frac{\cos x-1+\frac{x^2}2}{x^{4}}\).</p>`,steps:[String.raw`<p><b>Expand the top.</b> \(\cos x-1+\frac{x^2}2=\frac{x^{4}}{24}+\cdots\): the low powers cancel.</p>`,String.raw`<p><b>Divide by \(x^{4}\) and let \(x\to0\).</b> \(\frac{1}{24}\).</p>`],ans:String.raw`\(\frac{1}{24}\)`},
{ref:"Exercise 10",title:"A limit",size:"Challenge",q:String.raw`<p>Find \(\displaystyle\lim_{x\to0}\frac{x-\arctan x}{x^3}\).</p>`,steps:[String.raw`<p><b>Expand.</b> \(\arctan x=x-\frac{x^3}3+\cdots\), so the top is \(\frac{x^3}3-\cdots\)</p>`,String.raw`<p><b>Divide.</b> \(\to\frac13\).</p>`],ans:String.raw`\(\frac13\)`},
{ref:"Exercise 11",title:"A derivative from a series",size:"Challenge",q:String.raw`<p>Find \(f^{(9)}(0)\) for \(f(x)=\frac{x^3}{1+x^2}\).</p>`,steps:[String.raw`<p><b>Series.</b> \(x^3\sum(-1)^nx^{2n}=\sum(-1)^nx^{2n+3}\).</p>`,String.raw`<p><b>Coefficient of \(x^9\).</b> \(2n+3=9\), \(n=3\): \(c_9=-1\).</p>`,String.raw`<p><b>Derivative.</b> \(f^{(9)}(0)=-9!=-362880\).</p>`],ans:String.raw`\(-362880\)`},
X('x26c4a3'),X('x25c4a1'),X('x24c4p6'),X('x25c4a2')],
mistakes:[String.raw`Forgetting the \(n!\) when turning a coefficient into a derivative.`,String.raw`Expanding too few terms in a limit, so everything cancels. Keep going until the first term that survives.`],
check:[Q(String.raw`If \(f=\sum c_nx^n\), then \(f^{(5)}(0)=\)`,["5! c₅","c₅","5 c₅","c₅ / 5!"],0,String.raw`\(c_n=\frac{f^{(n)}(0)}{n!}\).`,[null,"You need the factorial.","The factor is 5!, not 5.","That's upside down."]),
Q(String.raw`The Maclaurin series of \(\cos x\) has`,["only even powers","only odd powers","all powers","no constant term"],0,String.raw`\(\cos\) is even.`,[null,"Odd powers are for sin.","The odd coefficients are 0.","It starts with 1."]),
Q(String.raw`\(\lim_{x\to0}\frac{e^x-1}{x}\) by series is`,["1","0","e","∞"],0,String.raw`\(e^x-1=x+\dots\).`,[null,"The x terms match.","Only the first term survives.","It is finite."])]},
"11.11":{
idea:String.raw`<p>A Taylor polynomial \(T_n\) is the series cut off after the \(x^n\) term, and it approximates \(f\) near the centre. The exam always asks how good the approximation is. Two bounds: the alternating series bound (when the series alternates) and Taylor's inequality (always).</p>`,
body:String.raw`
<p>\(T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k\), and the error is \(R_n(x)=f(x)-T_n(x)\).</p>
<div class="thm"><span class="lab">Taylor's inequality</span>
<p>If \(|f^{(n+1)}|\le M\) between \(a\) and \(x\), then \[|R_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}.\]</p></div>
<div class="thm"><span class="lab">Alternating series bound</span>
<p>If the series at \(x\) alternates with decreasing terms going to 0, the error is at most the first omitted term.</p></div>
<p>Most exam questions use the alternating bound: \(e^{-x^3}\), \(\cos(t^2)\) and binomial series with small \(x\) all alternate. State that it alternates and the terms decrease, then name the first omitted term.</p>
<h3>Integrals you can't do otherwise</h3>
<p>\(\int_0^{0.1}e^{-x^3}dx\) has no elementary antiderivative. Expand, integrate term by term, and stop when the next term is below the tolerance (2025 Calc 4 B3).</p>`,
formulas:[["Taylor's inequality","\\(|R_n|\\le\\frac{M}{(n+1)!}|x-a|^{n+1}\\)"],["Alternating bound","\\(|R|\\le\\) first omitted term"]],
examples:[
E("Example 1","An integral to 3 decimals",String.raw`<p>Estimate \(\int_0^1\sin(x^2)\,dx\) with error below \(0.001\).</p>`,
[String.raw`<p><b>Why series.</b> \(\sin(x^2)\) has no elementary antiderivative, but its series integrates term by term.</p>`,
String.raw`<p><b>Series.</b> \(\sin(x^2)=x^2-\frac{x^6}{6}+\frac{x^{10}}{120}-\cdots\)</p>`,
String.raw`<p><b>Integrate from 0 to 1.</b> \(\frac13-\frac1{42}+\frac1{1320}-\cdots\)</p>`,
String.raw`<p><b>Where to stop, and why it's safe.</b> The terms alternate in sign and decrease to 0, so the error is at most the first term left out. \(\frac1{1320}\approx0.00076\lt0.001\), so two terms are enough.</p>`,
String.raw`<p><b>Value.</b> \(\frac13-\frac1{42}=\frac{13}{42}\approx0.3095\).</p>`],String.raw`\(\approx0.310\)`),
E("Example 2","Taylor's inequality",String.raw`<p>Bound the error of \(T_3\) for \(e^x\) at \(a=0\) on \([0,0.5]\).</p>`,
[String.raw`<p><b>Why not the alternating bound.</b> For \(x\gt0\) every term of \(e^x\) is positive, so the series doesn't alternate. Use Taylor's inequality.</p>`,
String.raw`<p><b>Find \(M\).</b> \(n=3\), so you need \(|f^{(4)}|=e^x\) on \([0,0.5]\). It is largest at \(0.5\): \(e^{0.5}\approx1.65\lt2\). Take \(M=2\).</p>`,
String.raw`<p><b>Apply.</b> \(|R_3|\le\frac{M}{4!}|x|^4\le\frac2{24}(0.5)^4=\frac1{192}\approx0.0052\).</p>`],String.raw`\(\le\frac{1}{192}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Use \(T_2\) of \(\sqrt{1+x}\) to estimate \(\sqrt{1.1}\), and bound the error.</p>`,
[String.raw`<p><b>The polynomial.</b> From 11.10, \(T_2=1+\frac x2-\frac{x^2}8\). At \(x=0.1\): \(1+0.05-0.00125=1.04875\).</p>`,
String.raw`<p><b>Why the alternating bound applies.</b> The binomial series is \(1+\frac x2-\frac{x^2}8+\frac{x^3}{16}-\frac{5x^4}{128}+\cdots\). From the \(x\) term on, the signs alternate, and at \(x=0.1\) the sizes decrease to 0.</p>`,
String.raw`<p><b>Bound.</b> The first term left out is \(\frac{(0.1)^3}{16}\approx6.3\times10^{-5}\lt10^{-4}\).</p>`],String.raw`\(\approx1.04875\), error \(\lt10^{-4}\)`),
E("Problem 2","",String.raw`<p>How many terms of the series for \(\cos x\) give \(\cos0.5\) with error below \(10^{-6}\)?</p>`,
[String.raw`<p><b>The terms.</b> \(\cos0.5=\sum\frac{(-1)^n(0.5)^{2n}}{(2n)!}\): alternating, decreasing, to 0, so the error is at most the first omitted term.</p>`,
String.raw`<p><b>Try terms.</b> \(n=3\): \(\frac{0.5^6}{720}\approx2.2\times10^{-5}\), too big. \(n=4\): \(\frac{0.5^8}{40320}\approx9.7\times10^{-8}\lt10^{-6}\).</p>`,
String.raw`<p><b>Conclude.</b> Leave out \(n=4\) and keep \(n=0\) to \(3\), up to the \(x^6\) term.</p>`],String.raw`Up to \(x^6\)`),
{ref:"Exercise 1",title:"A quick estimate",size:"Drill",q:String.raw`<p>Use \(T_2\) of \(\cos x\) to estimate \(\cos0.2\), with an error bound.</p>`,steps:[String.raw`<p><b>\(T_2=1-\frac{x^2}2\).</b> \(1-0.02=0.98\).</p>`,String.raw`<p><b>Alternating bound.</b> The next term is \(\frac{x^4}{24}=\frac{0.0016}{24}\approx6.7\times10^{-5}\).</p>`],ans:String.raw`\(0.98\), error \(\lt7\times10^{-5}\)`},
{ref:"Exercise 2",title:"A Taylor polynomial",size:"Drill",q:String.raw`<p>Find \(T_3\) for \(\ln(1+x)\) at 0.</p>`,steps:[String.raw`<p><b>Cut the series after \(x^3\).</b> \(x-\frac{x^2}2+\frac{x^3}3\).</p>`],ans:String.raw`\(x-\frac{x^2}2+\frac{x^3}3\)`},
{ref:"Exercise 3",title:"sin 0.1",size:"Drill",q:String.raw`<p>Estimate \(\sin0.1\) with two terms and bound the error.</p>`,steps:[String.raw`<p><b>Two terms.</b> \(0.1-\frac{0.001}6\approx0.09983333\).</p>`,String.raw`<p><b>Alternating bound.</b> Next term \(\frac{0.1^5}{120}\approx8.3\times10^{-8}\).</p>`],ans:String.raw`\(\approx0.0998333\)`},
{ref:"Exercise 4",title:"Linear approximation is T1",size:"Drill",q:String.raw`<p>Use \(T_1\) of \(\sqrt{1+x}\) to estimate \(\sqrt{1.04}\), and bound the error.</p>`,steps:[String.raw`<p><b>\(T_1=1+\frac x2\).</b> \(1.02\).</p>`,String.raw`<p><b>Alternating bound.</b> The next term is \(\frac{x^2}8=0.0002\).</p>`],ans:String.raw`\(1.02\), error \(\le0.0002\)`},
{ref:"Exercise 5",title:"Taylor's inequality",size:"Applied",q:String.raw`<p>Estimate \(e^{0.1}\) with \(T_2\) and bound the error with Taylor's inequality.</p>`,steps:[String.raw`<p><b>Estimate.</b> \(1+0.1+0.005=1.105\).</p>`,String.raw`<p><b>Bound the third derivative.</b> \(e^x\le e^{0.1}\lt1.2\) on \([0,0.1]\).</p>`,String.raw`<p><b>Apply.</b> \(|R_2|\le\frac{1.2}{3!}(0.1)^3=0.0002\).</p>`],ans:String.raw`\(1.105\), error \(\le0.0002\)`},
{ref:"Exercise 6",title:"How big a polynomial",size:"Applied",q:String.raw`<p>What degree Maclaurin polynomial of \(e^x\) gives \(e\) to within \(10^{-4}\)?</p>`,steps:[String.raw`<p><b>Taylor's inequality on \([0,1]\).</b> \(|R_n|\le\frac{e}{(n+1)!}\lt\frac3{(n+1)!}\).</p>`,String.raw`<p><b>Try values.</b> \(n=7\): \(\frac3{40320}\approx7.4\times10^{-5}\lt10^{-4}\); \(n=6\): \(\frac3{5040}\approx6\times10^{-4}\), too big.</p>`,String.raw`<p><b>Answer.</b> Degree 7.</p>`],ans:String.raw`Degree 7`},
{ref:"Exercise 7",title:"An integral",size:"Applied",q:String.raw`<p>Estimate \(\int_0^{0.5}e^{-x^2}dx\) to within \(10^{-4}\).</p>`,steps:[String.raw`<p><b>Series.</b> \(\int_0^{0.5}\left(1-x^2+\frac{x^4}2-\frac{x^6}6+\cdots\right)dx=0.5-\frac{0.125}3+\frac{0.03125}{10}-\frac{0.0078125}{42}+\cdots\)</p>`,String.raw`<p><b>Stop.</b> The terms alternate and decrease; \(\frac{0.0078125}{42}\approx1.9\times10^{-4}\) is too big, the next, \(\frac{0.5^9}{216}\approx9\times10^{-6}\), is fine. Keep four terms.</p>`,String.raw`<p><b>Value.</b> \(\approx0.46127\).</p>`],ans:String.raw`\(\approx0.4613\)`},
{ref:"Exercise 8",title:"An integral by series",size:"Challenge",q:String.raw`<p>Estimate \(\int_0^{0.5}\frac{dx}{1+x^4}\) to within \(10^{-4}\).</p>`,steps:[String.raw`<p><b>Series.</b> \(\frac1{1+x^4}=\sum(-1)^nx^{4n}\); integrate: \(\sum\frac{(-1)^n(0.5)^{4n+1}}{4n+1}\).</p>`,String.raw`<p><b>Terms.</b> \(0.5\), \(0.00625\), \(0.000217\), \(0.0000094\), alternating and decreasing.</p>`,String.raw`<p><b>Stop when the next term is below \(10^{-4}\).</b> Keep three: \(0.5-0.00625+0.000217\approx0.49397\).</p>`],ans:String.raw`\(\approx0.4940\)`},
{ref:"Exercise 9",title:"Error on an interval",size:"Challenge",q:String.raw`<p>Bound the error of \(\sin x\approx x-\frac{x^3}6\) for \(|x|\le0.5\).</p>`,steps:[String.raw`<p><b>This is \(T_4\) as well (the \(x^4\) term is 0).</b> So Taylor's inequality with \(n=4\): \(|R_4|\le\frac{M}{5!}|x|^5\), \(M=1\).</p>`,String.raw`<p><b>Bound.</b> \(\frac{0.5^5}{120}\approx2.6\times10^{-4}\).</p>`],ans:String.raw`\(\lt2.6\times10^{-4}\)`},
X('x26c4b4'),X('x25c4b3')],
mistakes:[String.raw`Using the alternating bound without saying the series alternates and decreases.`,String.raw`Using \(n!\) instead of \((n+1)!\) in Taylor's inequality.`],
check:[Q(String.raw`An alternating series with decreasing terms is cut after 3 terms. The error is at most`,["the 4th term","the 3rd term","0","the sum of terms 4 and 5"],0,String.raw`The first omitted term.`,[null,"That's the last used term.","There's still an error.","The first omitted term alone already bounds it."]),
Q(String.raw`Taylor's inequality for \(R_n\) uses`,["(n+1)! and |x − a|^{n+1}","n! and |x − a|ⁿ","(n−1)!","nothing about f"],0,String.raw`The first omitted order is \(n+1\).`,[null,"That is the last kept term's order.","Wrong order.","You need a bound M on f^{(n+1)}."]),
Q(String.raw`To estimate \(\int_0^{0.2}e^{-t^2}dt\), you`,["expand, integrate term by term, use the alternating bound","use the antiderivative of e^{−t²}","use L'Hôpital","use the ratio test"],0,String.raw`There's no elementary antiderivative, so series it is.`,[null,"There isn't one in elementary functions.","There's no limit here.","That tests convergence, it doesn't estimate."])]}
}});
})();
