uniform float time, density, morph, opening, approach;
uniform vec2 pointer;
attribute vec3 seed;
attribute vec2 logo;
varying vec4 tint;

float hash(vec3 p){
 p=fract(p*.1031);
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float noise(vec3 p){
 vec3 a=floor(p),b=fract(p);
 b=b*b*(3.-2.*b);
 vec3 e=vec3(1,0,0);
 return mix(mix(mix(hash(a),hash(a+e),b.x),mix(hash(a+e.yxy),hash(a+e+e.yxy),b.x),b.y),
 mix(mix(hash(a+e.yyx),hash(a+e+e.yyx),b.x),mix(hash(a+e.yxy+e.yyx),hash(a+1.),b.x),b.y),b.z);
}
// Same family of curves as the baked filaments. Keep the live layer in object space.
vec3 flow(float mode,float u,float v,float r){
 float a=cos(u),b=sin(u);
 if(mode==1.){
 float f=v+u*2.;
 return vec3(u*.23 + r*.1*cos(f),.27*sin(1.6*u)+r*.28*sin(f),.35*r*cos(f));
 }
 if(mode==2.){
 float inc=.42*sin(v)+.21*r;
 return vec3(.68*a,.68*b*cos(inc)-.21*r*sin(v+u*3.),.68*b*sin(inc)+.15*r*cos(v+u*3.));
 }
 float f=v+u+.42*sin(2.*u+v)+.13*sin(3.*u-v);
 float radius=.56+.025*sin(3.*u+.5)+r*(.215*cos(f)+.046*sin(3.*f+u));
 float y=radius*b,z=.085*sin(2.*u+1.8)+.24*r*sin(f);
 return vec3(radius*a,.65*y+.76*z,.828*y-.56*z);
}
uniform float fromShape,toShape;
void main(){
 float u=mod(seed.x+time*(.068+.08*seed.z),6.283185)-3.141593;
 float v=seed.y*6.283185+.12*sin(time*.3);
 float r=.88+.42*(seed.z-.5);
 vec3 pos=flow(toShape,u,v,r);
 if(morph<1.)pos=mix(flow(fromShape,u,v,r),pos,morph);
 float swirl=sin(morph*3.141593);
 float n=noise(pos*3.+vec3(time*.27,0.,0.))-.5;
 pos+=vec3(sin(v),cos(u+v),cos(v))*(.025+.08*seed.z+swirl*.63)*n;
 float angle=.61+.04*n;
 pos.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*pos.xy;
 vec2 d=pos.xy-pointer;
 pos.xy+=d*.46*exp(-dot(d,d)*24.);
 vec3 cloud=vec3(sin(v),cos(v),sin(u))*(.1+1.8*seed.z);
 pos=mix(mix(cloud,vec3(logo,0.),smoothstep(0.,.42,opening)), pos, smoothstep(.55,1.,opening));
 pos.xy*=mix(.81,1.,opening)+approach*.22;
 vec4 eye=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*eye;
 float flare=pow(seed.z,16.)*.82+pow(.5+.5*sin(u*4.-time*1.7+v),9.);
 float coc=abs(pos.z)*1.5;
 gl_PointSize=max(1.,density*(1.22+flare*1.85+coc));
 vec3 color=mix(vec3(.32,.55,1.),vec3(.83,.92,1.),seed.y);
 float energy=(.225+flare*.4)/(1.+coc);
 tint=vec4(color,energy*mix(.08,1.,smoothstep(.05,.45,opening))*(1.-smoothstep(.88,1.04,length(pos.xy))*opening));
}
