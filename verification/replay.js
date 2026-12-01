const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
const masks=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pop(i)===k);
function matchable(sets,s) {
  const owner=Array(s).fill(-1);
  function augment(j,seen) {
    for(let i=0;i<s;i++)if((sets[j]>>i&1)&&!seen[i]){
      seen[i]=true;
      if(owner[i]<0||augment(owner[i],seen)){owner[i]=j;return true;}
    }
    return false;
  }
  return sets.every((_,j)=>augment(j,Array(s).fill(false)));
}
function count(n) {
  const counts=Array(n+1).fill(0n);
  for(let s=0;s<=n;s++)for(let r=0;r<=Math.min(s,n-s);r++){
    const m=s+r;
    for(const cover of masks(m,s)){
      const left=[],right=[];
      for(let i=0;i<m;i++)(cover>>i&1?left:right).push(i);
      const edges=[];
      for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(cover&(1<<i|1<<j))edges.push([i,j]);
      const better=[];
      for(let v=0;v<1<<m;v++){
        const diff=v^cover,first=diff&-diff;
        if(pop(v)<s||(pop(v)===s&&(v&first)))better.push(v);
      }
      for(let graph=0;graph<1<<edges.length;graph++){
        const adj=Array(m).fill(0), present=[];
        edges.forEach(([i,j],e)=>{if(graph>>e&1){adj[i]|=1<<j;adj[j]|=1<<i;present.push(1<<i|1<<j);}});
        const b=right.map(j=>left.reduce((nb,i,h)=>nb|((adj[j]>>i&1)<<h),0));
        if(!matchable(b,s))continue;
        const allowed=Array.from({length:r+1},(_,p)=>Array.from({length:1<<s},(_,a)=>a).filter(a=>!matchable([...b.slice(0,p),a],s)));
        const retain=better.filter(v=>present.every(edge=>v&edge));
        let table=Array.from({length:m+1},()=>Array(1<<s).fill(0n));table[0][0]=1n;
        for(let label=0;label<n;label++){
          const next=Array.from({length:m+1},()=>Array(1<<s).fill(0n));
          for(let j=0;j<=Math.min(label,m);j++) {
            const p=right.filter(i=>i<j).length;
            for(let w=0;w<1<<s;w++){
              const ways=table[j][w];if(!ways)continue;
              if(j<m)next[j+1][w]+=ways;
              for(const a of allowed[p])next[j][w|a]+=ways;
            }
          }
          table=next;
        }
        for(let w=0;w<1<<s;w++) {
          const need=left.reduce((nb,i,h)=>nb|((w>>h&1)<<i),0);
          if(!retain.some(v=>(v&need)===need))counts[s]+=table[m][w];
        }
      }
    }
  }
  return counts;
}
function brute(n) {
  const edges=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push(1<<i|1<<j);
  const covers=Array.from({length:1<<n},(_,i)=>i).sort((a,b)=>pop(a)-pop(b));
  const counts=Array(n+1).fill(0n);
  for(let graph=0;graph<1<<edges.length;graph++){
    const present=edges.filter((_,e)=>graph>>e&1);
    counts[pop(covers.find(v=>present.every(edge=>v&edge)))]++;
  }
  return counts;
}
for(let n=1;n<=6;n++){
  const a=count(n),b=brute(n);
  if(a.some((v,i)=>v!==b[i]))throw Error([n,a,b]);
  console.log(n,a.join(","));
}
