import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // ─── Scene Setup ───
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

    // ─── Particles ───
    const N = 1800; // Keep the full 1,800 particles as selected by the user
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const goldColor = new THREE.Color(0xd4af37);
    const blueColor = new THREE.Color(0x1e4d8c);

    for (let i = 0; i < N; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 3.5;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const colorMix = goldColor.clone().lerp(blueColor, Math.random() * 0.65);
      col[i * 3] = colorMix.r;
      col[i * 3 + 1] = colorMix.g;
      col[i * 3 + 2] = colorMix.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.018,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const pts = new THREE.Points(pGeo, pMat);
    scene.add(pts);

    // ─── Wireframe Icosahedron ───
    const icoGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.07,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    scene.add(ico);

    // ─── Inner Ring (Torus) ───
    const torGeo = new THREE.TorusGeometry(0.8, 0.015, 16, 100);
    const torMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.12,
    });
    const torus = new THREE.Mesh(torGeo, torMat);
    torus.rotation.x = Math.PI / 2;
    scene.add(torus);

    // ─── Mouse & Scroll Variables ───
    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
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

    // ─── Animation Loop ───
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = Date.now() * 0.001;

      // Particle rotations
      pts.rotation.y += 0.0004;
      pts.rotation.x += 0.00015;
      pts.rotation.y += (mouseX * 0.4 - pts.rotation.y) * 0.008;
      pts.rotation.x += (mouseY * 0.25 - pts.rotation.x) * 0.008;

      // Icosahedron rotations and scaling
      ico.rotation.y += 0.0028;
      ico.rotation.x += 0.0012;
      ico.rotation.z += 0.0018;
      const s = 1 + Math.sin(t * 0.45) * 0.06;
      ico.scale.set(s, s, s);

      // Torus rotation
      torus.rotation.z += 0.004;
      torus.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.15;

      // Fade out on scroll
      const fade = Math.max(0, 1 - scrollProgress * 6);
      pMat.opacity = 0.55 * fade;
      icoMat.opacity = 0.07 * fade;
      torMat.opacity = 0.12 * fade;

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
      pGeo.dispose();
      pMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torGeo.dispose();
      torMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="hero-canvas" ref={canvasRef} aria-hidden="true" />;
}
