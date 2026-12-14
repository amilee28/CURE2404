export const perfect=.10
export function bar(g,x,y,w,t,goal,width=.165){
 g.save()
 g.fillStyle='#351e12';g.fillRect(x-6,y-6,w+12,36)
 g.fillStyle='#a34d31';g.fillRect(x,y,w,24)
 g.fillStyle='#307563';g.fillRect(x+w*(goal-width),y,w*width*2,24)
 g.fillStyle='#f7cd71';g.fillRect(x+w*(goal-perfect),y,w*perfect*2,24)
 for(let i=1;i<40;i++){g.fillStyle='#ffe9b3aa';g.fillRect(x+w*i/40,y,1,i%5?4:9)}
 g.translate(x+w*t,y)
 g.shadowColor='#2d150d';g.shadowBlur=3;g.fillStyle='#fff6df';g.fillRect(-2,-4,4,33)
 g.beginPath();g.moveTo(-10,39);g.lineTo(0,27);g.lineTo(10,39);g.fill()
 g.restore()
}
export const swing=(t,period=1900)=>.5-.5*Math.cos(t*Math.PI*2/period)
export const timing=(value,goal)=>Math.max(.14,1-3.2*Math.max(0,Math.abs(value-goal)-perfect))
