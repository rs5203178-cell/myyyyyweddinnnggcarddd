// CSS-3D Islamic star: 4 gold squares stacked at different depths, gently swaying (transform-only animation)
export default function Ornament3D(){return <div className="orn" aria-hidden="true"><div className="orn-in">
  {[0,22.5,45,67.5].map((r,i)=><span key={r} style={{transform:`translateZ(${(i-1.5)*14}px) rotateZ(${r}deg)`}}/>)}<i/></div></div>}
