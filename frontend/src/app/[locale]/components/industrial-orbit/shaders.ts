export const vertex = `
varying vec2 v;
varying vec3 n,localNormal;
void main(){
 localNormal=normal;v=uv; n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
export const ocean = `
uniform sampler2D atlas;
uniform float spread;
uniform vec3 origin;
varying vec2 v;
varying vec3 n,localNormal;
void main(){
 vec3 a=texture2D(atlas,v).rgb;
 float land=smoothstep(-.07,.025,a.r-a.b);
 vec3 N=normalize(n);
 float sun=clamp(dot(N,normalize(vec3(-.65,.75,.55))),0.,1.);
 vec3 sea=mix(vec3(.018,.128,.25),vec3(.05,.54,.69),sun)*(.56+.64*a.b);
 vec3 rock=mix(vec3(.1,.4,.48),vec3(.77,.98,1.),sun)*(.27+.94*a.g);
 vec3 c=mix(sea,rock,land);
 vec2 g=abs(fract(v*vec2(36.,18.)+.5)-.5)/max(fwidth(v*vec2(36.,18.)),vec2(.00001));
 c+=vec3(.46,.91,1.)*(1.-min(min(g.x,g.y),1.))*.15;
 float d=acos(clamp(dot(normalize(localNormal),origin),-1.,1.));
 float front=spread*4.-d;
 float lit=smoothstep(0.,.22,front);
 c=mix(c,vec3(.01,.66,.68)*(.45+a.g*.68),land*lit*.51);
 float wave=max(0.,1.-abs(front-.08)*11.)*smoothstep(0.,.02,spread);
 c=mix(c,vec3(1.,.086,.204),wave);
 float rim=pow(1.-max(0.,N.z),3.);
 c=mix(c,vec3(.62,1.,1.),rim);
 gl_FragColor=vec4(c,1.);
}`;
export const dotsVertex = `
uniform sampler2D atlas;
uniform float spread, pixel;
varying float alpha;
void main(){
 vec3 a=texture2D(atlas,uv).rgb;
 alpha=smoothstep(-.07,.025,a.r-a.b)*(.35+.55*spread);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=pixel;
}`;
export const dotsFragment = `
varying float alpha;
void main(){
 gl_FragColor=vec4(.77,1.,1.,alpha*(1.-smoothstep(.25,.5,length(gl_PointCoord-.5))));
}`;
