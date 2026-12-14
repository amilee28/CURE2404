import * as T from 'three'
export function createFire(){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,2)
 let uniforms={u:{value:0},rect:{value:new T.Vector4()}}
 let shader=new T.ShaderMaterial({
 transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,uniforms,
 vertexShader:`varying vec2 coord;
 uniform vec4 rect;
 void main(){coord=uv;gl_Position=vec4(position.xy*rect.zw+rect.xy,0.,1.);}`,
 fragmentShader:`varying vec2 coord;
 uniform float u;
 float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 x){
 vec2 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
 }
 float turb(vec2 v){
 float sum=0.,amp=.52;
 for(int i=0;i<5;i++){
 sum+=amp*noise(v);v=mat2(1.72,1.06,-1.06,1.72)*v+5.13;amp*=.5;
 }
 return sum;
 }
 void main(){
 vec2 p=coord;
 float tm=u*1.8;
 float rise=clamp((u-.75)/6.0,0.,1.);
 float edge=(1.-smoothstep(.23,.43,abs(p.x-.5)))*(1.-smoothstep(.76,1.,p.y));
 float base=.13+rise*.59+.035*sin(p.x*35.+tm)+.012*cos(82.*p.x+tm);
 float y=p.y-base;
 vec2 v=vec2(p.x*10.,p.y*4.-tm);
 float a=turb(v+vec2(1.,-tm*.2));
 v.x+=.81*(a-.5)+.43*sin(8.*p.y-tm)*max(.0,y);
 float fb=turb(v*1.84+vec2(2.,a));
 float fire=1.1*fb+.64*a-.29-max(y*1.98,-y*5.2);
 fire*=edge*smoothstep(.0,.105,p.y)*smoothstep(0.,1.,u)*(1.-smoothstep(5.85,8.,u));
 vec3 c=vec3(1.5,.25,.01)*smoothstep(.12,.53,fire)+vec3(.3,.64,.13)*smoothstep(.39,.67,fire)+vec3(.2,.25,.65)*smoothstep(.52,.83,fire);
 c+=vec3(.36,.045,.004)*edge*max(0.,fire);
 gl_FragColor=vec4(c,1.);
 }`
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 return (renderer,x,y,w,h,t)=>{
 uniforms.u.value=t;uniforms.rect.value.set(x,y,w,h)
 renderer.autoClear=false;renderer.render(scene,camera);renderer.autoClear=true
 }
}
