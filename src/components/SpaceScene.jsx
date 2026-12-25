import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Line } from "@react-three/drei"
import { Color, DoubleSide } from "three"

// Planets are shaded in flat steps, like the astronaut's inked colours,
// instead of with a realistic falloff.
const vertexShader = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vPos;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vPos = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uShade;
  uniform vec3 uBase;
  uniform vec3 uLight;
  uniform float uBands;
  varying vec3 vNormalW;
  varying vec3 vPos;

  float cut(float edge, float v) {
    float w = fwidth(v);
    return smoothstep(edge - w, edge + w, v);
  }

  void main() {
    // Wavy cloud bands wrapped around the axis
    float angle = atan(vPos.z, vPos.x);
    float wave = 0.05 * sin(angle * 3.0 + vPos.y * 5.0) + 0.025 * sin(angle * 7.0 - vPos.y * 9.0);
    float stripes = sin((vPos.y + wave) * uBands) + 0.5 * sin((vPos.y + wave) * uBands * 2.3 + 1.0);
    vec3 color = mix(uBase, uLight, cut(0.45, stripes) * 0.55);
    color = mix(color, uShade, cut(0.75, -stripes) * 0.35);

    float light = dot(normalize(vNormalW), normalize(vec3(-0.65, 0.6, 0.5)));
    color = mix(color, uShade, 1.0 - 0.55 * cut(0.0, light) - 0.45 * cut(0.38, light));
    color = mix(color, uLight, cut(0.93, light) * 0.35);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`

function Planet({ radius, shade, base, light, bands = 9, spin = 0.05, ...props }) {
  const mesh = useRef()
  const uniforms = useMemo(
    () => ({
      uShade: { value: new Color(shade) },
      uBase: { value: new Color(base) },
      uLight: { value: new Color(light) },
      uBands: { value: bands },
    }),
    [shade, base, light, bands]
  )
  useFrame((_, delta) => {
    mesh.current.rotation.y += Math.min(delta, 0.1) * spin
  })
  return (
    <mesh ref={mesh} {...props}>
      <sphereGeometry args={[radius, 64, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  )
}

function Ring({ inner, outer, color, opacity }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[inner, outer, 128]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={DoubleSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

// A thin orbit line with one moon travelling along it.
function Orbit({ radius, speed, start, children }) {
  const moon = useRef()
  const angle = useRef(start)
  const points = useMemo(
    () =>
      Array.from({ length: 129 }, (_, i) => {
        const a = (i / 128) * Math.PI * 2
        return [Math.cos(a) * radius, 0, Math.sin(a) * radius]
      }),
    [radius]
  )
  useFrame((_, delta) => {
    // Capped: after a pause the first frame reports all the time away
    angle.current += Math.min(delta, 0.1) * speed
    moon.current.position.set(
      Math.cos(angle.current) * radius,
      0,
      Math.sin(angle.current) * radius
    )
  })
  return (
    <>
      <Line points={points} color="#a9a4e0" lineWidth={1} transparent opacity={0.22} />
      <group ref={moon}>{children}</group>
    </>
  )
}

const SpaceScene = ({ isMobile, still }) => {
  const motion = still ? 0 : 1
  return (
    <group
      position={isMobile ? [0.7, -2.1, -5] : [3.7, -0.1, -5]}
      scale={isMobile ? 0.62 : 1}
      rotation={[0.32, 0, -0.38]}
    >
      <Planet radius={2.7} shade="#17123d" base="#4a2bb0" light="#8f6cf0" spin={0.04 * motion} />
      <Ring inner={3.25} outer={3.75} color="#ea4884" opacity={0.75} />
      <Ring inner={3.85} outer={4.35} color="#d6995c" opacity={0.55} />
      <Ring inner={4.43} outer={4.5} color="#d6995c" opacity={0.4} />

      <Orbit radius={5.7} speed={0.09 * motion} start={2.5}>
        <Planet radius={0.36} shade="#0b3a48" base="#1f8f9b" light="#6fe3e0" bands={7} spin={0.2 * motion} />
      </Orbit>
      <Orbit radius={7.1} speed={-0.05 * motion} start={4.1}>
        <Planet radius={0.24} shade="#5a1f33" base="#cc6033" light="#f0b070" bands={6} spin={0.2 * motion} />
      </Orbit>
    </group>
  )
}

export default SpaceScene
