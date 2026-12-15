import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticOrbitalFallback() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 520"
      className="h-full w-full opacity-55"
      preserveAspectRatio="xMidYMid slice"
    >
      <ellipse
        cx="450"
        cy="265"
        rx="320"
        ry="118"
        transform="rotate(-9 450 265)"
        fill="none"
        stroke="#141413"
        strokeOpacity="0.11"
        strokeWidth="1"
      />
      <ellipse
        cx="450"
        cy="275"
        rx="390"
        ry="150"
        transform="rotate(7 450 275)"
        fill="none"
        stroke="#141413"
        strokeOpacity="0.08"
        strokeWidth="1"
      />
      <ellipse
        cx="450"
        cy="260"
        rx="250"
        ry="92"
        transform="rotate(-3 450 260)"
        fill="none"
        stroke="#5E5B55"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
    </svg>
  );
}

interface OrbitalRigProps {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function OrbitalRig({ reducedMotion, pointerRef }: OrbitalRigProps) {
  const parallaxGroupRef = React.useRef<THREE.Group | null>(null);
  const ringOneRef = React.useRef<THREE.Mesh | null>(null);
  const ringTwoRef = React.useRef<THREE.Mesh | null>(null);
  const ringThreeRef = React.useRef<THREE.Mesh | null>(null);
  const dustRef = React.useRef<THREE.Points | null>(null);

  const dustGeometry = React.useMemo(() => {
    const count = 84;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle spiral distribution for clean orbital scatter
      const t = (i + 0.5) / count;
      const angle = i * 2.39996323;
      const radius = 1.65 + t * 2.35;
      const x = Math.cos(angle) * radius * 1.18;
      const y = (Math.sin(angle * 1.7) * 0.68 + (t - 0.5) * 1.45) * 0.85;
      const z = Math.sin(angle) * radius * 0.55 - 0.6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  React.useEffect(() => {
    return () => {
      dustGeometry.dispose();
    };
  }, [dustGeometry]);

  useFrame((state, rawDelta) => {
    if (reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (parallaxGroupRef.current) {
      const targetRotY = pointerRef.current.x * 0.14;
      const targetRotX = -pointerRef.current.y * 0.09;
      parallaxGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        parallaxGroupRef.current.rotation.y,
        targetRotY,
        delta * 3.2
      );
      parallaxGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        parallaxGroupRef.current.rotation.x,
        targetRotX,
        delta * 3.2
      );
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.045;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.032;
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.z += delta * 0.022;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.028;
      dustRef.current.position.y = Math.sin(elapsed * 0.45) * 0.06;
    }
  });

  return (
    <group ref={parallaxGroupRef} position={[0, -0.08, 0]}>
      <mesh
        ref={ringOneRef}
        rotation={[Math.PI * 0.41, Math.PI * 0.08, 0.12]}
      >
        <torusGeometry args={[2.1, 0.0045, 6, 128]} />
        <meshBasicMaterial color="#141413" transparent opacity={0.14} />
      </mesh>

      <mesh
        ref={ringTwoRef}
        rotation={[Math.PI * 0.38, -Math.PI * 0.11, -0.24]}
      >
        <torusGeometry args={[2.75, 0.004, 6, 128]} />
        <meshBasicMaterial color="#5E5B55" transparent opacity={0.11} />
      </mesh>

      <mesh
        ref={ringThreeRef}
        rotation={[Math.PI * 0.44, Math.PI * 0.03, 0.35]}
      >
        <torusGeometry args={[3.35, 0.0038, 6, 128]} />
        <meshBasicMaterial color="#141413" transparent opacity={0.075} />
      </mesh>

      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          color="#141413"
          size={0.024}
          transparent
          opacity={0.26}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroScene3D() {
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [webglReady, setWebglReady] = React.useState(true);
  const pointerRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    setWebglReady(checkWebGLSupport());

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();

    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  React.useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  if (!webglReady) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <StaticOrbitalFallback />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <SceneErrorBoundary fallback={<StaticOrbitalFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? "demand" : "always"}
          camera={{ position: [0, 0, 6.2], fov: 40 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          <OrbitalRig reducedMotion={reducedMotion} pointerRef={pointerRef} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
