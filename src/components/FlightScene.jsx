import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';
import { Plane } from '../models/Plane';

function Aircraft() {
  const craft = useRef();
  const phase = useRef(0);
  const scroll = useRef(0);
  useFrame(({ viewport }, delta) => {
    if (!craft.current) return;
    const dt = Math.min(delta, .05);
    const target = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scroll.current = MathUtils.damp(scroll.current, target, 2.5, dt);
    phase.current += dt * .18;
    const t = phase.current + scroll.current * Math.PI * 2;
    // Continuous figure-eight flight: no teleport at the end of a pass.
    const x = Math.sin(t) * viewport.width * .56;
    const y = Math.sin(t * 2) * viewport.height * .28;
    const z = -1.8 + Math.cos(t) * 1.6;
    craft.current.position.set(x, y, z);
    const heading = Math.cos(t) >= 0 ? .55 : -.55;
    craft.current.rotation.y = MathUtils.damp(craft.current.rotation.y, heading, 2, dt);
    craft.current.rotation.z = MathUtils.damp(craft.current.rotation.z, -Math.sin(t) * .45, 3, dt);
    craft.current.rotation.x = MathUtils.damp(craft.current.rotation.x, Math.cos(t * 2) * .18, 3, dt);
  });
  return <group ref={craft} scale={.7}><Plane isRotating scale={[2,2,2]} /></group>;
}

export default function FlightScene() {
  const [visible,setVisible] = useState(!document.hidden);
  useEffect(()=>{const update=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update);},[]);
  return <div className="flight-world flight-scene" aria-hidden="true">
    <Canvas dpr={[1,1.5]} frameloop={visible ? 'always' : 'never'} camera={{position:[0,0,9],fov:45}} gl={{alpha:true,antialias:true}}>
      <ambientLight intensity={1.4}/><directionalLight position={[4,6,5]} intensity={2}/>
      <Suspense fallback={null}><Aircraft/></Suspense>
    </Canvas>
  </div>;
}
