// A continuous path in seconds, independent of the display refresh rate.
// Start exactly where the visitor left the object. Turn towards the nearest
// front view, with a slow pass across the material and a gentle return.
const ease = t => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)))
const lerp = (a,b,f) => a+(b-a)*f
export function arc(item, x, y, z) {
  const centre = 2*Math.PI*Math.round(y/(2*Math.PI))
  const bag = item.src==='peak'
  const high = item.src==='whim' ? .31 : bag ? .14 : .21
  const side = centre + (y>centre+.18 ? -1:1)*(bag ? .89 : .58)
  const front = centre+(bag ? -.19 : 0)
  return u => {
    const pass = ease(u/.56), back = ease((u-.56)/.44)
    return {
      yaw:lerp(lerp(y,side,pass),front,back),
      tilt:lerp(lerp(x,high*.35,pass),high,back),
      zoom:lerp(lerp(z,1.035,pass),1,back)
    }
  }
}
