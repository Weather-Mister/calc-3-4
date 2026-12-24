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
[String.raw`<p><b>As a function.</b> \(\frac{\ln x}{x}\) is \(\frac\infty\infty\), so L'Hôpital: \(\frac{1/x}{1}\to0\).</p>`],String.raw`\(0\)`),
E("Example 2","A limit of the form 1^∞",String.raw`<p>Find \(\lim\left(1-\frac2n\right)^{3n}\).</p>`,
[String.raw`<p><b>Rewrite.</b> \(\left[\left(1-\frac2n\right)^n\right]^3\to(e^{-2})^3\).</p>`],String.raw`\(e^{-6}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(a_n=\frac{(-1)^nn}{n^2+1}\) converge?</p>`,
[String.raw`<p>\(|a_n|=\frac{n}{n^2+1}\to0\), so \(a_n\to0\) by squeeze.</p>`],String.raw`Yes, to \(0\)`),
E("Problem 2","",String.raw`<p>Find \(\lim\frac{n!}{n^n}\).</p>`,
[String.raw`<p>\(\frac{n!}{n^n}=\frac1n\cdot\frac2n\cdots\frac nn\le\frac1n\to0\).</p>`],String.raw`\(0\)`),
E("Problem 3","",String.raw`<p>Find \(\lim\sqrt[n]{n}\).</p>`,
[String.raw`<p>\(\ln\sqrt[n]n=\frac{\ln n}{n}\to0\), so the limit is \(e^0=1\). (This is used in the root test.)</p>`],String.raw`\(1\)`)],
mistakes:[String.raw`Confusing the sequence \(a_n\) with the series \(\sum a_n\). A sequence can converge while its series diverges (\(\frac1n\)).`],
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
[String.raw`<p><b>First term and ratio.</b> \(n=1\): \(\frac45\). \(r=\frac25\).</p>`,String.raw`<p>\(\frac{4/5}{1-2/5}=\frac43\).</p>`],String.raw`\(\frac43\)`),
E("Example 2","Telescoping",String.raw`<p>Sum \(\sum_{n=2}^\infty\frac{2}{n^2-1}\).</p>`,
[String.raw`<p><b>Partial fractions.</b> \(\frac{2}{(n-1)(n+1)}=\frac{1}{n-1}-\frac{1}{n+1}\).</p>`,String.raw`<p><b>Collapse.</b> Terms cancel two apart, leaving \(1+\frac12-\frac1N-\frac1{N+1}\to\frac32\).</p>`],String.raw`\(\frac32\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{n}{2n+1}\) converge?</p>`,[String.raw`<p>\(a_n\to\frac12\ne0\): diverges.</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Write \(0.\overline{27}\) as a fraction.</p>`,[String.raw`<p>\(\frac{27}{100}+\frac{27}{100^2}+\dots=\frac{27/100}{1-1/100}=\frac{27}{99}=\frac{3}{11}\).</p>`],String.raw`\(\frac3{11}\)`),
E("Problem 3","",String.raw`<p>For which \(x\) does \(\sum(x-2)^n\) converge, and to what?</p>`,[String.raw`<p>Geometric, \(r=x-2\): \(|x-2|\lt1\), i.e. \(1\lt x\lt3\). Sum \(\frac{1}{3-x}\).</p>`],String.raw`\(1\lt x\lt3\), sum \(\frac{1}{3-x}\)`)],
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
[String.raw`<p><b>Conditions.</b> \(f(x)=\frac{1}{x\ln x}\) is positive, continuous and decreasing for \(x\ge2\).</p>`,
String.raw`<p><b>Integral.</b> With \(u=\ln x\): \(\int_2^\infty\frac{dx}{x\ln x}=\left[\ln\ln x\right]_2^\infty=\infty\). Diverges.</p>`],String.raw`Diverges`),
E("Example 2","How many terms",String.raw`<p>How many terms of \(\sum\frac{1}{n^3}\) guarantee an error below \(0.005\)?</p>`,
[String.raw`<p>\(R_N\le\int_N^\infty x^{-3}dx=\frac{1}{2N^2}\lt0.005\) needs \(N^2\gt100\), so \(N=11\).</p>`],String.raw`\(N=11\)`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{1}{n^{1.01}}\) converge?</p>`,[String.raw`<p>\(p=1.01\gt1\): converges.</p>`],String.raw`Converges`),
E("Problem 2","",String.raw`<p>Does \(\sum\frac{n}{e^{n^2}}\) converge?</p>`,[String.raw`<p>\(f=xe^{-x^2}\) is positive and decreasing for \(x\ge1\). \(\int_1^\infty xe^{-x^2}dx=\frac{1}{2e}\): converges.</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>For which \(p\) does \(\sum_{n\ge2}\frac{1}{n(\ln n)^p}\) converge?</p>`,[String.raw`<p>\(u=\ln x\) turns the integral into \(\int_{\ln2}^\infty u^{-p}du\): converges for \(p\gt1\).</p>`],String.raw`\(p\gt1\)`)],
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
<p>Pick \(b_n\) by keeping only the biggest power on top and bottom: \(\frac{3n^2+1}{n^4-n}\) behaves like \(\frac{3}{n^2}\), so use \(b_n=\frac1{n^2}\).</p>`,
formulas:[["Comparison","\\(0\\le a_n\\le b_n,\\ \\sum b_n\\) conv \\(\\Rightarrow\\sum a_n\\) conv"],["Limit comparison","\\(a_n/b_n\\to c\\in(0,\\infty)\\)"]],
examples:[
E("Example 1","Direct comparison",String.raw`<p>Does \(\sum\frac{1}{2^n+n}\) converge?</p>`,
[String.raw`<p>\(\frac{1}{2^n+n}\lt\frac1{2^n}\), a convergent geometric series. Converges.</p>`],String.raw`Converges`),
E("Example 2","Limit comparison",String.raw`<p>Does \(\sum\frac{2n^2+3n}{\sqrt{5+n^5}}\) converge?</p>`,
[String.raw`<p><b>Dominant terms.</b> \(\frac{2n^2}{n^{5/2}}=\frac{2}{n^{1/2}}\). Compare with \(b_n=\frac{1}{\sqrt n}\).</p>`,
String.raw`<p>\(\frac{a_n}{b_n}\to2\), and \(\sum\frac1{\sqrt n}\) diverges. So does the series.</p>`],String.raw`Diverges`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{\ln n}{n}\) converge?</p>`,[String.raw`<p>For \(n\ge3\), \(\frac{\ln n}{n}\gt\frac1n\), divergent. Diverges.</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Does \(\sum\sin\frac1{n^2}\) converge?</p>`,[String.raw`<p>Limit comparison with \(\frac1{n^2}\): \(\frac{\sin(1/n^2)}{1/n^2}\to1\). Converges.</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>Does \(\sum\frac{1}{n^2-n+1}\) converge?</p>`,[String.raw`<p>Limit comparison with \(\frac1{n^2}\), ratio \(\to1\). Converges.</p>`],String.raw`Converges`)],
mistakes:[String.raw`Comparing in the wrong direction (smaller than divergent proves nothing).`,String.raw`Using comparison tests on series with negative terms.`],
check:[Q(String.raw`\(0\le a_n\le\frac1n\). Then \(\sum a_n\)`,["can't be decided from this","converges","diverges","converges to 0"],0,String.raw`Smaller than a divergent series tells you nothing.`,[null,"1/n diverges, so being below it doesn't help.","For example a_n = 1/n² converges.","The sum of positive terms is positive."]),
Q(String.raw`A good comparison for \(\frac{n+1}{n^3+2}\) is`,["1/n²","1/n","1/n³","2ⁿ"],0,String.raw`Top degree 1, bottom degree 3: like \(\frac{n}{n^3}\).`,[null,"That would be degree difference 1.","The top has degree 1, so you lose one power.","Polynomial terms don't behave like geometric ones."]),
Q(String.raw`The limit comparison test needs`,["positive terms and a limit between 0 and ∞","any terms","the limit to be 1","a geometric b_n"],0,String.raw`Both conditions.`,[null,"The terms must be positive.","Any positive finite limit works.","Any comparison series works."])]},
"11.5":{
idea:String.raw`<p>A series whose signs alternate can converge even when the sizes alone would not: the partial sums swing back and forth and close in. If \(\sum|a_n|\) converges, the series converges <b>absolutely</b>; if only the alternating version converges, it converges <b>conditionally</b>. Exams ask you to decide which.</p>`,
body:String.raw`
<div class="thm"><span class="lab">The alternating series test</span>
<p>\(\sum(-1)^{n}b_n\) converges if (1) \(b_n\gt0\), (2) \(b_n\) is decreasing (at least eventually), and (3) \(b_n\to0\).</p></div>
<p>The error after stopping is at most the first term you left out: \(|s-s_N|\le b_{N+1}\). This error bound is used constantly in 11.10 and 11.11.</p>
<h3>Absolute and conditional convergence</h3>
<div class="def"><span class="lab">Definitions</span>
<p>Absolutely convergent: \(\sum|a_n|\) converges. Conditionally convergent: \(\sum a_n\) converges but \(\sum|a_n|\) doesn't.</p>
<p>Absolute convergence implies convergence.</p></div>
<div class="note"><span class="lab">The routine for "absolutely, conditionally or divergent?"</span><ol><li>Test \(\sum|a_n|\) (comparison, integral, ratio). If it converges: absolutely.</li><li>If not, test \(\sum a_n\) with the alternating series test. If it passes: conditionally.</li><li>Otherwise: divergent (often \(a_n\not\to0\)).</li></ol></div>`,
formulas:[["Alternating test","\\(b_n\\gt0\\), decreasing, \\(\\to0\\)"],["Error","\\(|s-s_N|\\le b_{N+1}\\)"],["Absolute","\\(\\sum|a_n|\\) converges \\(\\Rightarrow\\sum a_n\\) converges"]],
examples:[
E("Example 1","Alternating harmonic",String.raw`<p>Classify \(\sum\frac{(-1)^{n+1}}{n}\).</p>`,
[String.raw`<p><b>Absolute?</b> \(\sum\frac1n\) diverges. No.</p>`,
String.raw`<p><b>Alternating test.</b> \(\frac1n\gt0\), decreasing, \(\to0\). Converges.</p>`,
String.raw`<p><b>So</b> conditionally convergent (to \(\ln2\)).</p>`],String.raw`Conditionally convergent`),
E("Example 2","An error estimate",String.raw`<p>Estimate \(\sum_{n\ge0}\frac{(-1)^n}{n!}\) to within \(0.01\).</p>`,
[String.raw`<p>Stop when the next term is below 0.01: \(\frac{1}{5!}=\frac1{120}\lt0.01\), so use terms up to \(n=4\).</p>`,
String.raw`<p>\(1-1+\frac12-\frac16+\frac1{24}=\frac{9}{24}=0.375\). (The exact sum is \(e^{-1}\approx0.368\).)</p>`],String.raw`\(\approx0.375\)`)],
problems:[
E("Problem 1","",String.raw`<p>Classify \(\sum\frac{(-1)^n}{n^2}\).</p>`,[String.raw`<p>\(\sum\frac1{n^2}\) converges: absolutely convergent.</p>`],String.raw`Absolutely convergent`),
E("Problem 2","",String.raw`<p>Classify \(\sum\frac{(-1)^nn}{n+1}\).</p>`,[String.raw`<p>\(\frac{n}{n+1}\to1\), so \(a_n\not\to0\): divergent.</p>`],String.raw`Divergent`),
E("Problem 3","",String.raw`<p>Classify \(\sum\frac{\cos n}{n^2}\).</p>`,[String.raw`<p>Not alternating, but \(\left|\frac{\cos n}{n^2}\right|\le\frac1{n^2}\): absolutely convergent.</p>`],String.raw`Absolutely convergent`),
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
<p>\(L=1\) happens for every \(p\)-series, so for rational functions of \(n\), use comparison instead.</p>`,
formulas:[["Ratio","\\(L=\\lim|a_{n+1}/a_n|\\)"],["Root","\\(L=\\lim|a_n|^{1/n}\\)"],["Conclusion","\\(L\\lt1\\) conv. abs.; \\(L\\gt1\\) div.; \\(L=1\\) ?"]],
examples:[
E("Example 1","Ratio test with a factorial",String.raw`<p>Does \(\sum\frac{n^3}{3^n}\) converge?</p>`,
[String.raw`<p>\(\frac{(n+1)^3}{3^{n+1}}\cdot\frac{3^n}{n^3}=\frac13\left(1+\frac1n\right)^3\to\frac13\lt1\). Absolutely convergent.</p>`],String.raw`Converges absolutely`),
E("Example 2","Root test",String.raw`<p>Does \(\sum\left(\frac{2n+3}{3n+2}\right)^n\) converge?</p>`,
[String.raw`<p>\(\sqrt[n]{a_n}=\frac{2n+3}{3n+2}\to\frac23\lt1\). Absolutely convergent.</p>`],String.raw`Converges absolutely`)],
problems:[
E("Problem 1","",String.raw`<p>Does \(\sum\frac{n!}{100^n}\) converge?</p>`,[String.raw`<p>Ratio \(\frac{n+1}{100}\to\infty\): diverges.</p>`],String.raw`Diverges`),
E("Problem 2","",String.raw`<p>Does \(\sum\frac{n^n}{n!}\) converge?</p>`,[String.raw`<p>Ratio \(\frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n}=\left(1+\frac1n\right)^n\to e\gt1\): diverges.</p>`],String.raw`Diverges`),
E("Problem 3","",String.raw`<p>What does the ratio test say about \(\sum\frac{1}{n^2}\)?</p>`,[String.raw`<p>\(L=1\): nothing. (It converges, by the \(p\)-test.)</p>`],String.raw`Nothing; \(L=1\)`)],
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
[String.raw`<p>(a) \(a_n\to\frac12\): diverges.</p>`,String.raw`<p>(b) Like \(\frac{n^{3/2}}{3n^3}=\frac{1}{3n^{3/2}}\): limit comparison with \(p=\frac32\), converges.</p>`,String.raw`<p>(c) Integral test, \(\int xe^{-x^2}\) finite: converges.</p>`,String.raw`<p>(d) Ratio \(\frac{2}{k+1}\to0\): converges.</p>`],String.raw`diverges; converges; converges; converges`),
E("Example 2","Absolutely or conditionally?",String.raw`<p>Classify \(\sum\frac{(-1)^nn}{n^2+1}\).</p>`,
[String.raw`<p><b>Absolute first.</b> \(\frac{n}{n^2+1}\) behaves like \(\frac1n\): limit comparison gives ratio \(\frac{n^2}{n^2+1}\to1\), and \(\sum\frac1n\) diverges. Not absolutely convergent.</p>`,
String.raw`<p><b>Then the alternating test.</b> \(b_n=\frac{n}{n^2+1}\gt0\). It decreases: \(f(x)=\frac{x}{x^2+1}\) has \(f'=\frac{1-x^2}{(x^2+1)^2}\le0\) for \(x\ge1\). And \(b_n\to0\). Converges.</p>`,
String.raw`<p><b>Conclude.</b> Conditionally convergent.</p>`],String.raw`Conditionally convergent`)],
problems:[
E("Problem 1","",String.raw`<p>Decide \(\sum\frac{(-1)^n}{\ln n}\), \(n\ge2\).</p>`,[String.raw`<p>\(\frac{1}{\ln n}\gt\frac1n\), so not absolutely. Alternating test passes. Conditionally convergent.</p>`],String.raw`Conditionally convergent`),
E("Problem 2","",String.raw`<p>Decide \(\sum\left(\frac{n}{n+1}\right)^{n^2}\).</p>`,[String.raw`<p>Root test: \(\left(\frac{n}{n+1}\right)^n\to e^{-1}\lt1\). Converges.</p>`],String.raw`Converges`),
E("Problem 3","",String.raw`<p>Decide \(\sum\frac{1}{n^{1+1/n}}\).</p>`,[String.raw`<p>Limit comparison with \(\frac1n\): \(\frac{1/n^{1+1/n}}{1/n}=n^{-1/n}\to1\). Diverges.</p>`],String.raw`Diverges`)],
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
[String.raw`<p><b>Ratio.</b> \(\frac{|x-3|^{n+1}}{n+1}\cdot\frac{n}{|x-3|^n}\to|x-3|\). Need \(\lt1\): \(2\lt x\lt4\), \(R=1\).</p>`,
String.raw`<p><b>\(x=4\).</b> \(\sum\frac1n\): diverges. <b>\(x=2\).</b> \(\sum\frac{(-1)^n}{n}\): converges.</p>`],String.raw`\([2,4)\), \(R=1\)`),
E("Example 2","Radius infinity",String.raw`<p>Find the radius of \(\sum\frac{x^n}{n!}\).</p>`,
[String.raw`<p>Ratio \(\frac{|x|}{n+1}\to0\) for every \(x\). \(R=\infty\).</p>`],String.raw`\(R=\infty\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the radius of \(\sum n!\,x^n\).</p>`,[String.raw`<p>Ratio \((n+1)|x|\to\infty\) unless \(x=0\). \(R=0\).</p>`],String.raw`\(R=0\)`),
E("Problem 2","",String.raw`<p>Find the interval of convergence of \(\sum\frac{(-3)^nx^n}{\sqrt{n+1}}\).</p>`,[String.raw`<p>Ratio \(\to3|x|\): \(|x|\lt\frac13\).</p>`,String.raw`<p>\(x=\frac13\): \(\sum\frac{(-1)^n}{\sqrt{n+1}}\) converges. \(x=-\frac13\): \(\sum\frac{1}{\sqrt{n+1}}\) diverges.</p>`],String.raw`\(\left(-\frac13,\frac13\right]\)`),
E("Problem 3","",String.raw`<p>Find the radius of \(\sum\frac{x^{2n}}{4^n}\).</p>`,[String.raw`<p>Geometric in \(\frac{x^2}{4}\): needs \(x^2\lt4\). \(R=2\).</p>`],String.raw`\(R=2\)`)],
mistakes:[String.raw`Forgetting to test the endpoints.`,String.raw`Using the ratio test at an endpoint, where it always gives 1.`],
check:[Q(String.raw`A power series centred at 2 converges at \(x=5\). It also converges at`,["x = 0","x = −2","x = 6","nothing else is certain"],0,String.raw`\(R\ge3\), so every \(x\) with \(|x-2|\lt3\) works, including 0.`,[null,"|−2 − 2| = 4 > 3, so it isn't guaranteed.","|6 − 2| = 4 > 3, so it isn't guaranteed.","Everything closer to the centre than 5 is guaranteed."]),
Q(String.raw`Endpoints of the interval of convergence must be checked`,["separately, by substituting them","with the ratio test","never","by the radius formula"],0,String.raw`The ratio test gives \(L=1\) there.`,[null,"The ratio test gives L = 1 there.","They often differ from each other.","The radius says nothing about the endpoints."]),
Q(String.raw`The radius of \(\sum(2x)^n\) is`,["1/2","2","1","∞"],0,String.raw`Geometric, needs \(|2x|\lt1\).`,[null,"That inverts it.","The factor 2 shrinks the interval.","It's geometric, so R is finite."])]},
"11.9":{
idea:String.raw`<p>The geometric series \(\frac{1}{1-x}=\sum x^n\) is a power series for a function. Substitute, multiply, differentiate or integrate it, and you get power series for many more functions, including \(\ln(1+x)\) and \(\arctan x\), without computing a single derivative.</p>`,
body:String.raw`
<div class="def"><span class="lab">The master series</span>
<p>\[\frac{1}{1-x}=\sum_{n=0}^\infty x^n,\qquad|x|\lt1.\]</p></div>
<p>Substitute: \(\frac{1}{1+x^2}=\sum(-1)^nx^{2n}\) (put \(-x^2\) for \(x\)).</p>
<div class="thm"><span class="lab">Term by term</span>
<p>Inside the radius you can differentiate and integrate a power series term by term, and the radius doesn't change (endpoints might).</p></div>
<ul><li>Integrate \(\frac{1}{1+x}\): \(\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}{n}\).</li><li>Integrate \(\frac{1}{1+x^2}\): \(\arctan x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{2n+1}\), for \(|x|\le1\).</li><li>Differentiate \(\frac1{1-x}\): \(\frac{1}{(1-x)^2}=\sum_{n\ge1}nx^{n-1}\).</li></ul>
<h3>Power series and ODEs</h3>
<p>New on the 2026 paper: substitute \(y=\sum c_nx^n\) into a differential equation, match coefficients of each power of \(x\), and get a recurrence for the \(c_n\).</p>`,
formulas:[["Geometric","\\(\\frac{1}{1-x}=\\sum x^n\\)"],["ln","\\(\\ln(1+x)=\\sum_{n\\ge1}\\frac{(-1)^{n-1}x^n}{n}\\)"],["arctan","\\(\\arctan x=\\sum\\frac{(-1)^nx^{2n+1}}{2n+1}\\)"]],
examples:[
E("Example 1","Substitute",String.raw`<p>Find a power series for \(\frac{x}{2+x}\) and its radius.</p>`,
[String.raw`<p><b>Make it look like \(\frac{1}{1-u}\).</b> \(\frac{x}{2}\cdot\frac{1}{1-(-x/2)}\).</p>`,
String.raw`<p>\(=\frac x2\sum\left(-\frac x2\right)^n=\sum\frac{(-1)^nx^{n+1}}{2^{n+1}}\), valid for \(|x|\lt2\).</p>`],String.raw`\(\sum\frac{(-1)^nx^{n+1}}{2^{n+1}}\), \(R=2\)`),
E("Example 2","Integrate",String.raw`<p>Find a power series for \(\ln(1-x)\).</p>`,
[String.raw`<p>\(\frac{d}{dx}\ln(1-x)=-\frac1{1-x}=-\sum x^n\).</p>`,String.raw`<p>Integrate from 0: \(\ln(1-x)=-\sum\frac{x^{n+1}}{n+1}\), \(|x|\lt1\).</p>`],String.raw`\(-\sum_{n\ge1}\frac{x^n}{n}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find a series for \(\frac{1}{(1+x)^2}\).</p>`,[String.raw`<p>\(\frac{1}{(1+x)^2}=-\frac{d}{dx}\frac{1}{1+x}=-\frac{d}{dx}\sum(-1)^nx^n=\sum_{n\ge1}(-1)^{n+1}nx^{n-1}\).</p>`],String.raw`\(\sum_{n\ge0}(-1)^n(n+1)x^n\)`),
E("Problem 2","",String.raw`<p>Evaluate \(\int\frac{dx}{1+x^7}\) as a power series.</p>`,[String.raw`<p>\(\sum(-1)^nx^{7n}\), integrated: \(C+\sum\frac{(-1)^nx^{7n+1}}{7n+1}\), \(R=1\).</p>`],String.raw`\(C+\sum\frac{(-1)^nx^{7n+1}}{7n+1}\)`),
E("Problem 3","",String.raw`<p>Use \(\arctan\) to sum \(\sum_{n\ge0}\frac{(-1)^n}{2n+1}\).</p>`,[String.raw`<p>It is \(\arctan1=\frac\pi4\).</p>`],String.raw`\(\frac\pi4\)`),
X('x26c4a4'),X('x24c4p5')],
mistakes:[String.raw`Forgetting the constant of integration (fix it by putting \(x=0\)).`,String.raw`Assuming the endpoint behaviour stays the same after integrating.`],
check:[Q(String.raw`The radius of \(\sum(-1)^nx^{2n}\), the series for \(\frac{1}{1+x^2}\), is`,["1","∞","2","0"],0,String.raw`Geometric in \(-x^2\).`,[null,"The function is fine everywhere on the real line, but the series isn't.","It's geometric with ratio −x².","It converges for small x."]),
Q(String.raw`Integrating a power series term by term`,["keeps the radius","doubles the radius","halves it","makes it infinite"],0,String.raw`Only the endpoints can change.`,[null,"The radius is unchanged.","The radius is unchanged.","The radius is unchanged."]),
Q(String.raw`\(\ln(1+x)\) has the series`,["x − x²/2 + x³/3 − …","1 − x + x² − …","x + x²/2 + x³/3 + …","1 + x + x²/2! + …"],0,String.raw`Integrate \(1-x+x^2-\dots\).`,[null,"That is 1/(1 + x), its derivative.","That is −ln(1 − x).","That is eˣ."])]},
"11.10":{
idea:String.raw`<p>If a function has a power series at \(a\), the coefficients are forced: \(c_n=\frac{f^{(n)}(a)}{n!}\). That is the Taylor series. It goes both ways: derivatives give the series, and a series you built some other way gives you the derivatives for free, which is how exams ask for \(f^{(67)}(3)\) or \(f^{(113)}(0)\).</p>`,
body:String.raw`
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
<div class="note"><span class="lab">Patterns</span><ol><li><b>Limits.</b> Replace each function by its first nonzero terms (2026 Calc 4 A3).</li><li><b>High derivatives.</b> Find the coefficient of \((x-a)^n\), then \(f^{(n)}(a)=n!\,c_n\).</li><li><b>Products and quotients.</b> Multiply known series and keep the terms you need (2025 Calc 4 A1).</li></ol></div>`,
formulas:[["Taylor","\\(c_n=\\frac{f^{(n)}(a)}{n!}\\)"],["Derivative from a coefficient","\\(f^{(n)}(a)=n!\\,c_n\\)"],["Binomial","\\((1+x)^k=\\sum\\binom kn x^n\\)"]],
examples:[
E("Example 1","From derivatives",String.raw`<p>Find the Taylor series of \(e^x\) at \(a=2\).</p>`,
[String.raw`<p>Every derivative is \(e^x\), so \(f^{(n)}(2)=e^2\): \(\sum\frac{e^2}{n!}(x-2)^n\).</p>`],String.raw`\(\sum\frac{e^2(x-2)^n}{n!}\)`),
E("Example 2","A limit",String.raw`<p>Find \(\lim_{x\to0}\frac{\sin x-x}{x^3}\).</p>`,
[String.raw`<p>\(\sin x-x=-\frac{x^3}{6}+\dots\). Limit \(-\frac16\).</p>`],String.raw`\(-\frac16\)`),
E("Example 3","A high derivative",String.raw`<p>Find \(f^{(10)}(0)\) for \(f=x^2e^{-x^2}\).</p>`,
[String.raw`<p><b>Series.</b> \(x^2\sum\frac{(-x^2)^n}{n!}=\sum\frac{(-1)^nx^{2n+2}}{n!}\).</p>`,
String.raw`<p><b>Coefficient of \(x^{10}\).</b> \(2n+2=10\), \(n=4\): \(c_{10}=\frac{1}{24}\).</p>`,
String.raw`<p>\(f^{(10)}(0)=\frac{10!}{24}=151200\).</p>`],String.raw`\(151200\)`)],
problems:[
E("Problem 1","",String.raw`<p>Find the first three nonzero terms of \(\sqrt{1+x}\).</p>`,[String.raw`<p>\(k=\frac12\): \(1+\frac12x+\frac{\frac12(-\frac12)}{2}x^2=1+\frac x2-\frac{x^2}{8}\).</p>`],String.raw`\(1+\frac x2-\frac{x^2}{8}\)`),
E("Problem 2","",String.raw`<p>Find \(\lim_{x\to0}\frac{1-\cos x}{1+x-e^x}\).</p>`,[String.raw`<p>Top \(\frac{x^2}{2}\), bottom \(-\frac{x^2}{2}\): limit \(-1\).</p>`],String.raw`\(-1\)`),
E("Problem 3","",String.raw`<p>Find the Maclaurin series of \(x\cos2x\).</p>`,[String.raw`<p>\(x\sum\frac{(-1)^n(2x)^{2n}}{(2n)!}=\sum\frac{(-1)^n4^nx^{2n+1}}{(2n)!}\).</p>`],String.raw`\(\sum\frac{(-1)^n4^nx^{2n+1}}{(2n)!}\)`),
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
E("Example 1","An integral to 4 decimals",String.raw`<p>Estimate \(\int_0^1\sin(x^2)\,dx\) with error below \(0.001\).</p>`,
[String.raw`<p><b>Series.</b> \(\sin(x^2)=x^2-\frac{x^6}{6}+\frac{x^{10}}{120}-\dots\). Integrate: \(\frac13-\frac{1}{42}+\frac{1}{1320}-\dots\)</p>`,
String.raw`<p><b>Stop.</b> Alternating, decreasing; \(\frac{1}{1320}\lt0.001\), so two terms: \(\frac13-\frac1{42}\approx0.3095\).</p>`],String.raw`\(\approx0.310\)`),
E("Example 2","Taylor's inequality",String.raw`<p>Bound the error of \(T_3\) for \(e^x\) at \(a=0\) on \([0,0.5]\).</p>`,
[String.raw`<p>\(|f^{(4)}|=e^x\le e^{0.5}\lt2\). \(|R_3|\le\frac{2}{24}(0.5)^4=\frac{1}{192}\approx0.0052\).</p>`],String.raw`\(\le\frac{1}{192}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Use \(T_2\) of \(\sqrt{1+x}\) to estimate \(\sqrt{1.1}\), and bound the error.</p>`,[String.raw`<p>\(1+0.05-0.00125=1.04875\).</p>`,String.raw`<p>The next term is \(\frac{x^3}{16}\) and the series alternates for \(x\gt0\) after the first term: error \(\le\frac{0.001}{16}\approx6\times10^{-5}\).</p>`],String.raw`\(\approx1.04875\), error \(\lt10^{-4}\)`),
E("Problem 2","",String.raw`<p>How many terms of the series for \(\cos x\) give \(\cos0.5\) with error below \(10^{-6}\)?</p>`,[String.raw`<p>Terms \(\frac{(0.5)^{2n}}{(2n)!}\): \(n=4\) gives \(\frac{0.0039}{40320}\approx10^{-7}\). So terms up to \(n=3\) suffice.</p>`],String.raw`Up to \(x^6\)`),
X('x26c4b4'),X('x25c4b3')],
mistakes:[String.raw`Using the alternating bound without saying the series alternates and decreases.`,String.raw`Using \(n!\) instead of \((n+1)!\) in Taylor's inequality.`],
check:[Q(String.raw`An alternating series with decreasing terms is cut after 3 terms. The error is at most`,["the 4th term","the 3rd term","0","the sum of terms 4 and 5"],0,String.raw`The first omitted term.`,[null,"That's the last used term.","There's still an error.","The first omitted term alone already bounds it."]),
Q(String.raw`Taylor's inequality for \(R_n\) uses`,["(n+1)! and |x − a|^{n+1}","n! and |x − a|ⁿ","(n−1)!","nothing about f"],0,String.raw`The first omitted order is \(n+1\).`,[null,"That is the last kept term's order.","Wrong order.","You need a bound M on f^{(n+1)}."]),
Q(String.raw`To estimate \(\int_0^{0.2}e^{-t^2}dt\), you`,["expand, integrate term by term, use the alternating bound","use the antiderivative of e^{−t²}","use L'Hôpital","use the ratio test"],0,String.raw`There's no elementary antiderivative, so series it is.`,[null,"There isn't one in elementary functions.","There's no limit here.","That tests convergence, it doesn't estimate."])]}
}});
})();
