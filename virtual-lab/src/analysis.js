import jStat from 'jstat'
import Papa from 'papaparse'
import {metric,esc,graph,seq} from './ui'
export const sizes=x=>x.length
export const mean=x=>x.reduce((a,b)=>a+b,0)/x.length,sd=x=>{const m=mean(x);return Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/(x.length-1))}
export function check(test,msg){if(!test)throw Error(msg)}
export const num=x=>{check(String(x).trim()!==''&&isFinite(+x)&&Math.abs(+x)<=1e12,'Use finite numbers no larger than 10¹².');return +x}
export const f=x=>+x.toPrecision(5)
export function fasta(s){
 check(s.trim()&&s.length<=120000,'Enter up to 120,000 characters.')
 let records=[]
 for(let line of s.trim().split(/\r?\n/)){if(line.startsWith('>'))records.push({name:line.slice(1).trim()||'Untitled',dna:''})
 else{if(!records.length)records.push({name:'Sample',dna:''});records.at(-1).dna+=line.toUpperCase().replace(/\s/g,'').replaceAll('U','T')}}
 check(records.length<=100&&records.every(o=>/^[ACGTN]+$/.test(o.dna)),'Use A, C, G, T, U or N and up to 100 non-empty records. Put FASTA names on lines starting with >.')
 return records
}
export const rc=s=>[...s].reverse().map(b=>'TGCAN'['ACGTN'.indexOf(b)]).join('')
export function translate(s,frame){
 let abc='TCAG',code='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
 return (s.slice(frame).match(/.../g)||[]).map(t=>t.includes('N')?'X':code[abc.indexOf(t[0])*16+abc.indexOf(t[1])*4+abc.indexOf(t[2])]).join('')}
export function analyze(s,frame){
 let records=fasta(s)
 return records.map(({name,dna})=>{let gc=(dna.match(/[GC]/g)||[]).length,n=(dna.match(/N/g)||[]).length,rev=rc(dna),protein=translate(frame>2?rev:dna,frame%3)
 return `<h3>${esc(name)}</h3><div class="metrics">${metric('Bases',dna.length)+metric('GC · excluding N',n===dna.length?'Undefined':f(100*gc/(dna.length-n))+'%')+metric('Unknown',n)}</div><b>Reverse complement</b><pre>${rev}</pre><b>Protein</b><pre>${protein||'No complete codon'}</pre>`}).join('')+'<p>Standard code. U is read as T. Translation spans all complete codons in the selected frame, without searching for a start. * marks a stop and X an unknown codon.</p>'
}
export function align(s){
 let records=fasta(s);check(records.length===2,'Supply exactly two FASTA records with headers.');let [a,b]=records.map(v=>v.dna);check(a.length<=1400&&b.length<=1400&&!/[N]/.test(a+b),'Two sequences of up to 1,400 known bases each are supported.')
 let m=seq(a.length+1,i=>new Int32Array(b.length+1));for(let i=0;i<=a.length;i++)m[i][0]=-2*i;for(let j=0;j<=b.length;j++)m[0][j]=-2*j
 let cost=(i,j)=>a[i-1]===b[j-1]?2:-1
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.max(m[i-1][j-1]+cost(i,j),m[i-1][j]-2,m[i][j-1]-2)
 let x='',y='',i=a.length,j=b.length,v=m[i][j]
 while(i||j){if(i&&j&&m[i][j]===m[i-1][j-1]+cost(i,j)){x=a[--i]+x;y=b[--j]+y}else if(i&&m[i][j]===m[i-1][j]-2){x=a[--i]+x;y='-'+y}else{x='-'+x;y=b[--j]+y}}
 let match=[...x].map((t,j)=>t===y[j]?'|':' ').join(''),pct=match.trim().replaceAll(' ','').length/x.length*100
 return '<div class="metrics">'+metric('Global score',v)+metric('Identity',f(pct)+'%')+'</div><pre>'+seq(Math.ceil(x.length/25),j=>[x,match,y].map(z=>z.slice(j*25,j*25+25)).join('\n')).join('\n\n')+'</pre><p>Needleman–Wunsch global alignment. Match +2, mismatch −1, gap −2. Identity includes gap columns. Ties can give other optimal alignments.</p>'}
export function tree(s){
 let rec=fasta(s);check(rec.length>1&&rec.length<=20&&rec.every(v=>v.dna.length===rec[0].dna.length&&!v.dna.includes('N')),'Use 2–20 pre-aligned equal-length sequences, ACGT only.')
 let d=rec.map(u=>rec.map(v=>[...u.dna].reduce((r,b,i)=>r+(v.dna[i]!==b),0)/u.dna.length))
 let groups=rec.map((v,i)=>({ids:[i],h:0,n:v.name}))
 while(groups.length>1){
 let best=Infinity,x,y
 groups.forEach((a,i)=>groups.slice(i+1).forEach((b,j)=>{let v=mean(a.ids.map(u=>mean(b.ids.map(t=>d[u][t]))));if(v<best){x=i;y=i+j+1;best=v}}))
 let a=groups[x],b=groups[y];groups.splice(y,1);groups.splice(x,1,{ids:a.ids.concat(b.ids),h:best/2,a,b})}
 let root=groups[0],k=0,paths='',labels=''
 function draw(o){
 let x=18+247*(1-o.h/(root.h||1));if(o.n!==undefined){o.y=20+k++*32;labels+=`<text x="270" y="${o.y+4}">${esc(o.n.slice(0,22))}</text>`}
 else{let a=draw(o.a),b=draw(o.b);o.y=(o.a.y+o.b.y)/2;paths+=`<path d="M${a} ${o.a.y} H${x} V${o.b.y} H${b}" fill="none" stroke="#6954d9" stroke-width="2"/>`}return x}
 draw(root)
 let nw=o=>o.n!==undefined?"'"+o.n.replaceAll("'","''")+"'":'('+[o.a,o.b].map(c=>nw(c)+':'+f(o.h-c.h)).join(',')+')'
 return `<svg class="plot" viewBox="0 0 485 ${32*k+12}">${paths+labels}</svg><p>UPGMA tree based on the fraction of differing sites. Root height ${f(root.h)} substitutions per site before correction. Assumes equal rates and prior alignment. Ties resolve by input order. This does not establish ancestry.</p><b>Newick</b><pre>${esc(nw(root))};</pre>`}
export function stats(s,kind){
 let data=s.trim().split(/\n/).map(row=>row.trim().split(/[,\s]+/).map(num))
 check(data.length>=2&&data.every(a=>a.length>=2)&&data.flat().length<=20000,'Enter two or more rows with at least two values each, up to 20,000 values.')
 let [a,b]=data,A=mean(a),B=mean(b)
 let html=data.map((v,j)=>`<p>Group ${j+1} · n = ${v.length} · mean ${f(mean(v))} · sample SD ${f(sd(v))}</p>`).join('')
 let v,p,df,note,stat
 if(kind===0){check(data.length===2,'Welch’s test uses two rows.');let x=sd(a)**2/a.length,y=sd(b)**2/b.length
 check(x+y>0,'No variability within groups.');v=(A-B)/Math.sqrt(x+y);df=(x+y)**2/(x*x/(a.length-1)+y*y/(b.length-1));p=2*jStat.studentt.cdf(-Math.abs(v),df);note='Two-sided Welch test for independent groups. Check sampling and the distribution of group means.';stat='t'}
 else if(kind===1){let total=data.flat(),m=mean(total),k=data.length-1,d=total.length-data.length;let ss=data.reduce((z,g)=>z+sd(g)**2*(g.length-1),0);check(ss>0,'Within-group variance is zero.');v=data.reduce((z,g)=>z+g.length*(mean(g)-m)**2,0)/k/(ss/d);df=k+', '+d;p=jStat.centralF.cdf(1/(v||1e-100),d,k);stat='F';note='One-way ANOVA assumes independent observations, approximately normal residuals and equal variances. An omnibus result does not name specific pairs.'}
 else {check(data.length===2&&a.length===b.length&&a.length>=3&&sd(a)*sd(b)>0,'Supply two equal-length nonconstant rows of at least three paired observations.')
 let slope=a.reduce((u,x,i)=>u+(x-A)*(b[i]-B),0)/((a.length-1)*sd(a)**2)
 v=Math.min(1,Math.max(-1,slope*sd(a)/sd(b)));df=a.length-2;p=Math.abs(v)===1?0:2*jStat.studentt.cdf(-Math.abs(v)*Math.sqrt(df/(1-v*v)),df);stat='Pearson r';note='Least squares slope '+f(slope)+', intercept '+f(B-A*slope)+'. Two-sided test assumes independent pairs and a bivariate normal distribution. Correlation does not imply causality.'}
 check(isFinite(v)&&isFinite(p),'Result outside numerical range.')
 return '<div class="metrics">'+metric(stat,f(v))+metric('df',typeof df==='number'?f(df):df)+metric('p',p<1e-10?'&lt; 10⁻¹⁰':f(p))+'</div>'+html+'<p>'+note+'</p>'
}
export function csvRows(s){let r=Papa.parse(s.trim(),{skipEmptyLines:'greedy',delimiter:','});check(!r.errors.length&&r.data.length>=3&&r.data.length<=5001&&r.data[0].length>=2&&r.data.every(a=>a.length===r.data[0].length),'Use a header and 2–5,000 rows with matching numbers of comma-separated fields.');return r.data}
export function csv(s,x=0,y=1,mode=0){
 let [h,...rows]=csvRows(s)
 check(x!==y&&x<h.length&&y<h.length,'Select two different columns.')
 let values=rows.map(r=>[num(r[x]),num(r[y])]),Y=values.map(r=>r[1]),X=values.map(r=>r[0])
 let html=graph([values],h[x].slice(0,35),h[y].slice(0,35),false)+'<div class="metrics">'+metric('Rows',rows.length)+metric('Mean Y',f(mean(Y)))+metric('Sample SD',f(sd(Y)))+'</div>'
 if(mode){check(X.every((a,i)=>!i||a>X[i-1])&&Y.every(a=>a>0),'Use increasing times and positive, background-corrected readings.');let L=Y.map(a=>Math.log(a)),mx=mean(X),my=mean(L),v=X.reduce((u,t,i)=>u+(t-mx)*(L[i]-my),0)/((X.length-1)*sd(X)**2)
 html+='<div class="metrics">'+metric('Log slope',f(v)+' h⁻¹')+metric('Doubling time',v>0?f(Math.LN2/v)+' h':'No increase')+'</div><p>Fits ln(signal) against time across all supplied rows. Include only an exponential interval where signal is proportional to abundance. Time must be in hours.</p>'}
 return html+'<p>Points are joined in input order.</p>'}

