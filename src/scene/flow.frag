varying vec4 tint;
void main(){
 vec2 q=gl_PointCoord*2.-1.;
 float f=max(0.,1.-dot(q,q));
 gl_FragColor=vec4(tint.rgb,tint.a*f*f);
}
