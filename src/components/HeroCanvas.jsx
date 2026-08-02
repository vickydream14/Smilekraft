import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // ─── Scene & Camera Setup ───
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // ─── Tooth 2D Contour Path ───
    const toothShape = new THREE.Shape();
    toothShape.moveTo(0, 1.35);
    toothShape.bezierCurveTo(0.4, 1.45, 0.7, 1.75, 0.9, 1.6);
    toothShape.bezierCurveTo(1.15, 1.2, 1.1, 0.6, 0.75, 0.1);
    toothShape.bezierCurveTo(0.85, -0.6, 0.95, -1.5, 0.75, -2.0);
    toothShape.bezierCurveTo(0.65, -2.15, 0.5, -2.15, 0.45, -1.95);
    toothShape.bezierCurveTo(0.35, -1.4, 0.2, -0.8, 0, -0.45);
    toothShape.bezierCurveTo(-0.2, -0.8, -0.35, -1.4, -0.45, -1.95);
    toothShape.bezierCurveTo(-0.5, -2.15, -0.65, -2.15, -0.75, -2.0);
    toothShape.bezierCurveTo(-0.95, -1.5, -0.85, -0.6, -0.75, 0.1);
    toothShape.bezierCurveTo(-1.1, 0.6, -1.15, 1.2, -0.9, 1.6);
    toothShape.bezierCurveTo(-0.7, 1.75, -0.4, 1.45, 0, 1.35);

    const spacedPoints = toothShape.getSpacedPoints(400);

    // ─── Create 3D Tooth Constellation Particles ───
    const NUM_TOOTH_PARTICLES = 2200;
    const originPos = new Float32Array(NUM_TOOTH_PARTICLES * 3);
    const currPos = new Float32Array(NUM_TOOTH_PARTICLES * 3);
    const velocities = new Float32Array(NUM_TOOTH_PARTICLES * 3);
    const particleColors = new Float32Array(NUM_TOOTH_PARTICLES * 3);

    const goldBright = new THREE.Color(0xf0d78c);
    const goldColor = new THREE.Color(0xd4af37);
    const blueColor = new THREE.Color(0x3b82f6);

    for (let i = 0; i < NUM_TOOTH_PARTICLES; i++) {
      const baseP = spacedPoints[i % spacedPoints.length];
      const isInterior = Math.random() < 0.35;
      const scale = isInterior ? Math.random() * 0.9 : 1.0;
      
      const zDepth = (Math.random() - 0.5) * 0.75 * scale;
      const jitterX = (Math.random() - 0.5) * 0.08;
      const jitterY = (Math.random() - 0.5) * 0.08;

      const ox = (baseP.x + jitterX) * scale * 0.75;
      const oy = (baseP.y + jitterY) * scale * 0.75;
      const oz = zDepth * 0.75;

      originPos[i * 3] = ox;
      originPos[i * 3 + 1] = oy;
      originPos[i * 3 + 2] = oz;

      currPos[i * 3] = ox;
      currPos[i * 3 + 1] = oy;
      currPos[i * 3 + 2] = oz;

      // Color gradient
      let c;
      const mixRatio = Math.random();
      if (mixRatio > 0.4) {
        c = goldBright.clone().lerp(goldColor, Math.random());
      } else {
        c = goldColor.clone().lerp(blueColor, Math.random() * 0.7);
      }

      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const toothGeo = new THREE.BufferGeometry();
    toothGeo.setAttribute('position', new THREE.BufferAttribute(currPos, 3));
    toothGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const toothMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const toothParticles = new THREE.Points(toothGeo, toothMat);

    // Group for tooth constellation
    const toothGroup = new THREE.Group();
    toothGroup.add(toothParticles);
    scene.add(toothGroup);

    // ─── Ambient Outer Starfield ───
    const NUM_AMBIENT = 1200;
    const ambPos = new Float32Array(NUM_AMBIENT * 3);
    const ambCol = new Float32Array(NUM_AMBIENT * 3);

    for (let i = 0; i < NUM_AMBIENT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 3.5;

      ambPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      ambPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      ambPos[i * 3 + 2] = r * Math.cos(phi);

      const mix = goldColor.clone().lerp(blueColor, Math.random() * 0.7);
      ambCol[i * 3] = mix.r;
      ambCol[i * 3 + 1] = mix.g;
      ambCol[i * 3 + 2] = mix.b;
    }

    const ambGeo = new THREE.BufferGeometry();
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
    ambGeo.setAttribute('color', new THREE.BufferAttribute(ambCol, 3));

    const ambMat = new THREE.PointsMaterial({
      size: 0.016,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const ambientParticles = new THREE.Points(ambGeo, ambMat);
    scene.add(ambientParticles);

    // ─── Orbiting Ring (Torus) ───
    const torGeo = new THREE.TorusGeometry(1.6, 0.012, 16, 100);
    const torMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.18,
    });
    const torus = new THREE.Mesh(torGeo, torMat);
    torus.rotation.x = Math.PI / 2;
    scene.add(torus);

    // ─── Mouse & Raycaster Setup ───
    let mouseX = 0;
    let mouseY = 0;
    let currMouseX = 0;
    let currMouseY = 0;
    let scrollProgress = 0;

    const raycaster = new THREE.Raycaster();
    const mouseVec = new THREE.Vector2(-999, -999);
    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouse3D = new THREE.Vector3(999, 999, 0);

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

      mouseVec.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseVec.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // ─── Intersection Observer ───
    let isVisible = true;
    const heroSection = document.querySelector('.hero');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );

    if (heroSection) {
      observer.observe(heroSection);
    }

    // ─── Animation & Physics Loop ───
    let animationId;
    let spinAngle = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = Date.now() * 0.001;

      // Smooth mouse lerp
      currMouseX += (mouseX - currMouseX) * 0.06;
      currMouseY += (mouseY - currMouseY) * 0.06;

      // Compute 3D mouse position in world space
      raycaster.setFromCamera(mouseVec, camera);
      const targetIntersect = new THREE.Vector3();
      raycaster.ray.intersectPlane(planeZ, targetIntersect);
      if (targetIntersect) {
        mouse3D.copy(targetIntersect);
      }

      // Transform mouse 3D position into local coordinates of toothGroup
      const localMouse = mouse3D.clone();
      toothGroup.worldToLocal(localMouse);

      // ─── Physics Dispersion & Return for Tooth Constellation ───
      const posAttr = toothGeo.attributes.position;
      const positions = posAttr.array;

      const dispersionRadius = 1.3;
      const forceMult = 0.18;
      const returnSpring = 0.06;
      const damping = 0.85;

      for (let i = 0; i < NUM_TOOTH_PARTICLES; i++) {
        const i3 = i * 3;
        let px = positions[i3];
        let py = positions[i3 + 1];
        let pz = positions[i3 + 2];

        const ox = originPos[i3];
        const oy = originPos[i3 + 1];
        const oz = originPos[i3 + 2];

        let vx = velocities[i3];
        let vy = velocities[i3 + 1];
        let vz = velocities[i3 + 2];

        // Distance from particle to local mouse cursor
        const dx = px - localMouse.x;
        const dy = py - localMouse.y;
        const dz = pz - localMouse.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Repulsion force when cursor comes close
        if (dist < dispersionRadius && dist > 0.001) {
          const factor = (1 - dist / dispersionRadius) * forceMult;
          vx += (dx / dist) * factor;
          vy += (dy / dist) * factor;
          vz += (dz / dist) * factor;
        }

        // Spring return force to original position
        vx += (ox - px) * returnSpring;
        vy += (oy - py) * returnSpring;
        vz += (oz - pz) * returnSpring;

        // Apply damping
        vx *= damping;
        vy *= damping;
        vz *= damping;

        velocities[i3] = vx;
        velocities[i3 + 1] = vy;
        velocities[i3 + 2] = vz;

        // Update position
        positions[i3] += vx;
        positions[i3 + 1] += vy;
        positions[i3 + 2] += vz;
      }

      posAttr.needsUpdate = true;

      // ─── Constellation Group Animations ───
      spinAngle += 0.003;
      const targetRotY = spinAngle + currMouseX * 0.45;
      const targetRotX = Math.sin(t * 0.4) * 0.08 - currMouseY * 0.35;

      toothGroup.rotation.y += (targetRotY - toothGroup.rotation.y) * 0.05;
      toothGroup.rotation.x += (targetRotX - toothGroup.rotation.x) * 0.05;

      const floatY = Math.sin(t * 0.7) * 0.12;
      toothGroup.position.y = floatY - currMouseY * 0.2;
      toothGroup.position.x = currMouseX * 0.3;

      // Rotate ambient starfield
      ambientParticles.rotation.y += 0.0004;
      ambientParticles.rotation.x += 0.00015;

      // Rotate orbiting torus
      torus.rotation.z += 0.002;
      torus.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.15;
      torus.position.x = toothGroup.position.x * 0.4;
      torus.position.y = toothGroup.position.y * 0.4;

      // Static particle opacity for fixed banner graphic
      toothMat.opacity = 0.55;
      ambMat.opacity = 0.45;
      torMat.opacity = 0.18;

      renderer.render(scene, camera);
    };

    animate();

    // ─── Clean Up ───
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);

      if (heroSection) {
        observer.unobserve(heroSection);
      }
      observer.disconnect();

      // Dispose WebGL resources
      toothGeo.dispose();
      toothMat.dispose();
      ambGeo.dispose();
      ambMat.dispose();
      torGeo.dispose();
      torMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="hero-canvas" ref={canvasRef} aria-hidden="true" />;
}
