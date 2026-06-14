import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export const ThreeHeroScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [initError, setInitError] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f130e, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 15);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    } catch (e) {
      console.warn("WebGL Initialization failed", e);
      setInitError(true);
      return;
    }

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xd6bf95, 0.5); // Soft warm ambient
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xa8784a, 1.8); // Warm Caramel sunset rays
    sunLight.position.set(5, 5, 5);
    scene.add(sunLight);

    const pointLight = new THREE.PointLight(0x6d8068, 2, 30); // Forest Sage glow
    pointLight.position.set(-5, -2, 5);
    scene.add(pointLight);

    // 3. Leaf Texture (Procedural Beautiful Leaf Shape to avoid external assets failing)
    const createLeafTexture = (colorStr: string) => {
      const leafCanvas = document.createElement("canvas");
      leafCanvas.width = 64;
      leafCanvas.height = 64;
      const ctx = leafCanvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 64, 64);
        ctx.fillStyle = colorStr;
        // Draw elegant lanceolate leaf
        ctx.beginPath();
        ctx.moveTo(32, 5);
        ctx.quadraticCurveTo(55, 32, 32, 59);
        ctx.quadraticCurveTo(9, 32, 32, 5);
        ctx.fill();

        // Draw vein
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(32, 5);
        ctx.lineTo(32, 59);
        ctx.stroke();
      }
      return new THREE.CanvasTexture(leafCanvas);
    };

    const leafTex1 = createLeafTexture("#6D8068"); // Forest Sage
    const leafTex2 = createLeafTexture("#BEC6B8"); // Sage Green
    const leafTex3 = createLeafTexture("#A8784A"); // Warm Caramel Autumny touch

    // 4. Create Leaf Particle Field
    const leavesCount = window.innerWidth < 768 ? 20 : 55;
    const leafGeometries: THREE.PlaneGeometry[] = [];
    const leafMaterials: THREE.MeshBasicMaterial[] = [];
    const leafMeshes: THREE.Mesh[] = [];

    const textures = [leafTex1, leafTex2, leafTex3];

    interface LeafData {
      mesh: THREE.Mesh;
      speedY: number;
      speedX: number;
      rotSpeed: THREE.Vector3;
      amplitude: number;
      phase: number;
    }
    const leavesData: LeafData[] = [];

    for (let i = 0; i < leavesCount; i++) {
      const geom = new THREE.PlaneGeometry(1.2, 1.2);
      const tex = textures[i % textures.length];
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        side: THREE.DoubleSide,
        opacity: 0.15 + Math.random() * 0.7,
        alphaTest: 0.05,
      });

      const mesh = new THREE.Mesh(geom, mat);
      
      // Random placement
      mesh.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 15
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(mesh);

      leavesData.push({
        mesh,
        speedY: 0.015 + Math.random() * 0.03,
        speedX: -0.005 + Math.random() * 0.01,
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
        amplitude: 0.1 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 5. Create Floating Geometric Artisanal Mocktail Cup Object
    const cupGroup = new THREE.Group();
    
    // Coffee/Mocktail glass cylinder
    const glassGeom = new THREE.CylinderGeometry(1.2, 0.8, 2.5, 16);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6bf95,
      transmission: 0.85,
      opacity: 0.9,
      transparent: true,
      roughness: 0.1,
      metalness: 0.1,
      ior: 1.5,
      thickness: 0.5,
    });
    const glass = new THREE.Mesh(glassGeom, glassMat);
    cupGroup.add(glass);

    // Liquid inside
    const liquidGeom = new THREE.CylinderGeometry(1.15, 0.78, 2.0, 16);
    const liquidMat = new THREE.MeshStandardMaterial({
      color: 0xa8784a, // Caramel liquid
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const liquid = new THREE.Mesh(liquidGeom, liquidMat);
    liquid.position.y = -0.15;
    cupGroup.add(liquid);

    // Elegant ring garnish (Lemon slice)
    const ringGeom = new THREE.RingGeometry(0.5, 0.8, 16);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd6bf95,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.position.set(0.9, 1.25, 0);
    ring.rotation.x = Math.PI / 2;
    cupGroup.add(ring);

    cupGroup.position.set(5, -2, 2);
    scene.add(cupGroup);

    // 6. Volumetric Light Ray cones (God Rays simulator)
    const coneGeom = new THREE.ConeGeometry(8, 25, 16, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xd6bf95,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const godRay = new THREE.Mesh(coneGeom, coneMat);
    godRay.position.set(-8, 5, -5);
    godRay.rotation.z = -Math.PI / 6;
    godRay.rotation.x = Math.PI / 8;
    scene.add(godRay);

    // 7. Mouse and Scroll Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 8;
      mouseY = -(event.clientY / window.innerHeight - 0.5) * 6;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll);

    // 8. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Smooth mouse easing
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Parallax camera drift based on mouse + Scroll-driven depth zoom
      let baseZoom = 15;
      let zoomScroll = Math.max(2, baseZoom - scrollY * 0.015);
      camera.position.z = zoomScroll;
      camera.position.x = targetX * 0.5;
      camera.position.y = targetY * 0.5 + Math.sin(time * 0.5) * 0.3; // Gentle wave float
      camera.lookAt(0, 0, 0);

      // Rotate God Rays gently
      godRay.rotation.y = time * 0.02;

      // Animate floating cups
      cupGroup.rotation.y = time * 0.3;
      cupGroup.rotation.z = Math.sin(time) * 0.15;
      cupGroup.position.y = -2 + Math.sin(time) * 0.4 - scrollY * 0.005;
      cupGroup.position.x = 5 + targetX * 0.3;

      // Animate leaves drifting down with a wave-like slide
      for (let i = 0; i < leavesData.length; i++) {
        const leaf = leavesData[i];
        
        // Downward and horizontal speed
        leaf.mesh.position.y -= leaf.speedY;
        
        // Swaying motion using sine wave
        leaf.mesh.position.x += Math.sin(time + leaf.phase) * 0.01 + leaf.speedX;

        // Apply rotation
        leaf.mesh.rotation.x += leaf.rotSpeed.x;
        leaf.mesh.rotation.y += leaf.rotSpeed.y;
        leaf.mesh.rotation.z += leaf.rotSpeed.z;

        // Reset if goes off limits
        if (leaf.mesh.position.y < -15) {
          leaf.mesh.position.y = 15;
          leaf.mesh.position.x = (Math.random() - 0.5) * 35;
        }
        if (leaf.mesh.position.x > 22 || leaf.mesh.position.x < -22) {
          leaf.mesh.position.x = -leaf.mesh.position.x;
        }

        // Slight scroll response on leaves
        leaf.mesh.position.z += Math.sin(scrollY * 0.002 + i) * 0.01;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      
      // Dispose resources
      leafGeometries.forEach((g) => g.dispose());
      leafMaterials.forEach((m) => m.dispose());
      leafTex1.dispose();
      leafTex2.dispose();
      leafTex3.dispose();
      glassGeom.dispose();
      glassMat.dispose();
      liquidGeom.dispose();
      liquidMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      coneGeom.dispose();
      coneMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (initError) {
    return (
      <div className="absolute inset-0 bg-jungle-dark overflow-hidden pointer-events-none opacity-40">
        {/* Flat SVG fallback leaves drifting down */}
        <div className="absolute inset-0 flex items-center justify-center text-primary-sage/10 font-serif text-[15rem] leading-none select-none">
          JUNGLEE
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      id="three-container"
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-radial from-transparent to-jungle-dark/50"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
