import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FallbackPlanet() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-64 w-64 items-center justify-center md:h-96 md:w-96">
        <div
          className="absolute inset-4 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 38% 35%, rgba(124,155,255,0.34), rgba(109,74,255,0.22) 50%, transparent 72%)',
          }}
        />
        <svg viewBox="0 0 320 320" className="relative h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="planet-core" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#354894" />
              <stop offset="48%" stopColor="#131a3a" />
              <stop offset="100%" stopColor="#050712" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="160" r="82" fill="url(#planet-core)" stroke="rgba(154,215,228,0.25)" strokeWidth="1" />
          <ellipse
            cx="160"
            cy="160"
            rx="132"
            ry="38"
            transform="rotate(-18 160 160)"
            fill="none"
            stroke="rgba(197,210,245,0.55)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="148"
            ry="44"
            transform="rotate(-18 160 160)"
            fill="none"
            stroke="rgba(139,92,246,0.4)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            className="orbit-dash"
          />
          <circle cx="272" cy="120" r="4.5" fill="#d5e2ff" />
        </svg>
      </div>
    </div>
  )
}

class PlanetBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <FallbackPlanet />
    }
    return this.props.children
  }
}

function CosmicDust({ count }) {
  const ref = useRef(null)
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 2.9 + Math.random() * 4.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.62
      positions[index * 3 + 2] = radius * Math.cos(phi)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    if (ref.current && !document.hidden) ref.current.rotation.y += delta * 0.015
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#c9d6ff"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  )
}

function AtmosphereHalo() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uInnerColor: { value: new THREE.Color('#7c9bff') },
          uOuterColor: { value: new THREE.Color('#7c3aed') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uInnerColor;
          uniform vec3 uOuterColor;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 normal = normalize(vNormal);
            vec3 viewDir = normalize(vViewPos);
            float rim = 1.0 - max(dot(normal, viewDir), 0.0);
            float glow = pow(rim, 2.7);
            vec3 color = mix(uInnerColor, uOuterColor, rim);
            gl_FragColor = vec4(color, glow * 0.72);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        depthWrite: false,
      }),
    [],
  )

  useEffect(() => () => material.dispose(), [material])

  return (
    <mesh material={material}>
      <sphereGeometry args={[1.27, 64, 64]} />
    </mesh>
  )
}

function Universe({ still }) {
  const rig = useRef(null)
  const planet = useRef(null)
  const outerRing = useRef(null)
  const satellite = useRef(null)
  const innerMoon = useRef(null)
  const spin = useRef(0)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event) => {
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame(({ clock }, delta) => {
    if (document.hidden) return
    current.current.x += (target.current.x - current.current.x) * 0.045
    current.current.y += (target.current.y - current.current.y) * 0.045

    if (!still) spin.current += delta * 0.1
    if (planet.current) {
      planet.current.rotation.y = spin.current + current.current.x * 0.32
      planet.current.rotation.x = current.current.y * 0.2
    }
    if (outerRing.current && !still) {
      outerRing.current.rotation.z -= delta * 0.06
    }
    if (rig.current) {
      rig.current.position.x = current.current.x * 0.14
      rig.current.position.y = current.current.y * -0.1
    }
    if (!still) {
      const time = clock.getElapsedTime()
      if (satellite.current) {
        satellite.current.position.set(
          Math.cos(time * 0.52) * 2.22,
          Math.sin(time * 0.52) * 0.38,
          Math.sin(time * 0.52) * 2.22,
        )
      }
      if (innerMoon.current) {
        innerMoon.current.position.set(
          Math.cos(-time * 0.85 + 1.4) * 1.62,
          Math.sin(-time * 0.85 + 1.4) * -0.45,
          Math.sin(-time * 0.85 + 1.4) * 1.62,
        )
      }
    }
  })

  return (
    <group ref={rig}>
      <CosmicDust count={still ? 300 : 580} />
      <group ref={planet} rotation={[0.34, 0, 0.19]}>
        {/* Core planetary sphere */}
        <mesh>
          <sphereGeometry args={[1.15, 72, 72]} />
          <meshStandardMaterial
            color="#0f1530"
            metalness={0.38}
            roughness={0.46}
            emissive="#251f66"
            emissiveIntensity={0.42}
          />
        </mesh>

        {/* Atmospheric fresnel rim glow */}
        <AtmosphereHalo />

        {/* Geodetic wireframe lattice */}
        <mesh>
          <sphereGeometry args={[1.18, 30, 22]} />
          <meshBasicMaterial color="#9eb4ff" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Primary equatorial ring */}
        <mesh rotation={[Math.PI / 2.15, 0.14, 0]}>
          <torusGeometry args={[1.82, 0.012, 14, 180]} />
          <meshBasicMaterial color="#c9d6ff" transparent opacity={0.76} />
        </mesh>

        {/* Violet secondary halo ring */}
        <mesh ref={outerRing} rotation={[Math.PI / 2.15, 0.14, 0]}>
          <torusGeometry args={[1.98, 0.005, 8, 160]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.45} />
        </mesh>

        {/* Inclined orbital inclination arc */}
        <mesh rotation={[Math.PI / 2.7, -0.38, 0.4]}>
          <torusGeometry args={[1.56, 0.004, 8, 140]} />
          <meshBasicMaterial color="#9ad7e4" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Outer luminous satellite */}
      <mesh ref={satellite} position={[2.22, 0, 0]}>
        <sphereGeometry args={[0.052, 18, 18]} />
        <meshBasicMaterial color="#e0e8ff" />
      </mesh>

      {/* Inner violet-blue micro moon */}
      <mesh ref={innerMoon} position={[-1.4, 0.35, 0.7]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshBasicMaterial color="#9ad7e4" />
      </mesh>
    </group>
  )
}

export default function PlanetScene() {
  const [still] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  return (
    <PlanetBoundary>
      <Canvas
        camera={{ position: [0, 0.12, 5.4], fov: 32 }}
        dpr={[1, 1.5]}
        frameloop={still ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.15
        }}
      >
        <ambientLight intensity={0.22} />
        <directionalLight position={[4.5, 2.5, 4]} intensity={2.6} color="#eef2ff" />
        <directionalLight position={[-4.5, -1.6, -2.5]} intensity={2.1} color="#7c3aed" />
        <pointLight position={[0, 2.8, -2.4]} intensity={1.4} color="#60a5fa" />
        <Universe still={still} />
      </Canvas>
    </PlanetBoundary>
  )
}
