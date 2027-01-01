const clamp = (value, lo, hi) => Math.min(Math.max(value, lo), hi);
const point = (x,y) => ({x,y});

// Coordinates are measured from the real typography and the real dock,
// so no hard-coded desktop landing point is needed.
export function buildFlightPath({ width, height, title, dock, size }) {
  const gutter = Math.min(size * .56, width * .12);
  const left = clamp(title.left - size * .2, gutter, width * .34);
  const right = clamp(title.right + size * .2, width * .66, width - gutter);
  const top = clamp(title.top - size * .44, Math.min(105,height*.2), height*.46);
  const bottom = clamp(title.bottom + size * .33, top + height*.18, height*.83);
  const center = (left + right) / 2;
  const span = right - left;
  const middle = (top + bottom) / 2;
  const start = point(-size * 1.25, height * .75);
  const lift = point(left, middle);
  const crest = point(center + span*.12, top);
  const dive = point(right, middle + (bottom-top)*.15);
  const sweep = point(center - span*.17, bottom);
  const end = point(dock.x,dock.y);
  const near=size<80?1.48:1.80;
  const flyingScale=size<80?1.32:1.58;

  return [
    { duration:.43, ease:"sine.in", points:[start,point(left-span*.18,bottom+size*.45),point(left,middle+size*.65),lift], scales:[.72,flyingScale], boost:1 },
    { duration:.75, ease:"none", points:[lift,point(left,top-size*.52),point(center-span*.15,top-size*.23),crest], scales:[flyingScale,1.02], boost:.8 },
    { duration:.56, ease:"none", points:[crest,point(right+span*.08,top+size*.02),point(right+size*.27,middle-size*.3),dive], scales:[1.02,near], boost:1 },
    { duration:.52, ease:"none", points:[dive,point(right-size*.36,bottom+size*.16),point(center+span*.1,bottom+size*.16),sweep], scales:[near,1.24], boost:.9 },
    { duration:.68, ease:"power3.out", points:[sweep,point(center-span*.24,bottom-size*.05),point(end.x-size*.85,end.y-size*.62),end], scales:[1.24,1], boost:.7 }
  ];
}

export function sampleFlight(segment, t) {
  const [a,b,c,d]=segment.points;
  const u=1-t;
  const x=u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x;
  const y=u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y;
  const dx=3*u*u*(b.x-a.x)+6*u*t*(c.x-b.x)+3*t*t*(d.x-c.x);
  const dy=3*u*u*(b.y-a.y)+6*u*t*(c.y-b.y)+3*t*t*(d.y-c.y);
  const length=Math.hypot(dx,dy)||1;
  return {x,y,dx:dx/length,dy:dy/length,scale:segment.scales[0]+(segment.scales[1]-segment.scales[0])*t};
}
