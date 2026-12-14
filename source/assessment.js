// Only the order and workmanship contribute to the score. Art is optional.
export function assess(tasks,results,match){
 const work=tasks.flatMap(([,name,type],i)=>type==='art'?[]:[{name,q:results[i]??0}])
 const score=Math.round(85*work.reduce((total,row)=>total+row.q,0)/Math.max(1,work.length))
 const skips=work.filter(row=>row.q===0).length
 const repairs=work.filter(row=>row.q>0&&row.q<.995).sort((a,b)=>a.q-b.q)
 const worst=repairs[0]
 const recap=worst?'可再練習「'+worst.name+'」　'+Math.round(worst.q*100)+'%':skips?'「下一步」交由師傅代做的工序不計分。':'手作工序全部完成。'
 return {score,skips,recap,total:score+(match?15:0)}
}
export const reviewLine=(lines,total)=>lines[total>=90?0:1]
