'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as THREE from 'three';
import { openProcurementModal } from '@/components/procurement-modal';

type HeroTargetId = 'sam' | 'swarm' | 'corvette';
type HeroPosture = 'strike' | 'recon';

interface HeroTargetSpec {
  id: HeroTargetId;
  code: string;
  label: string;
  telemetry: string;
  worldPos: [number, number, number];
}

const HERO_TARGETS: HeroTargetSpec[] = [
  {
    id: 'sam',
    code: 'TGT-01 // LAND',
    label: 'Mobile SAM & Radar Battery',
    telemetry: 'X-BAND RADAR LOCKED // ELEV 82°',
    worldPos: [-58, -14, -145],
  },
  {
    id: 'swarm',
    code: 'TGT-02 // AIR',
    label: 'Hostile Loitering Drone Swarm',
    telemetry: '12× MICRO-DOPPLER TRACKS // 0.002m² RCS',
    worldPos: [6, 12, -165],
  },
  {
    id: 'corvette',
    code: 'TGT-03 // NAVAL',
    label: 'Stealth Fast Attack Corvette',
    telemetry: 'KELVIN WAKE + LWIR HOTSPOT // 44 KT',
    worldPos: [62, -14, -150],
  },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function buildCompactSa1SwarmUnit(edgeColorHex: number): {
  group: THREE.Group;
  rotors: THREE.Object3D[];
} {
  const g = new THREE.Group();
  const rotors: THREE.Object3D[] = [];

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    metalness: 0.78,
    roughness: 0.22,
    clearcoat: 0.6,
  });
  const edgeMat = new THREE.LineBasicMaterial({
    color: edgeColorHex,
    transparent: true,
    opacity: 0.85,
  });
  const lensMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const glowMat = new THREE.MeshBasicMaterial({
    color: edgeColorHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.85,
  });

  // Blended diamond stealth fuselage
  const coreGeom = new THREE.BoxGeometry(6.8, 1.5, 10.6);
  const core = new THREE.Mesh(coreGeom, bodyMat);
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeom), edgeMat));
  g.add(core);

  // Forward 4K Sapphire Optical Sphere
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 16), lensMat);
  nose.position.set(0, -0.15, -5.4);
  g.add(nose);

  // 4 Serrated Ducted Quad-Rotors
  const armCoords: [number, number][] = [
    [-6.2, -4.8],
    [6.2, -4.8],
    [-6.2, 4.8],
    [6.2, 4.8],
  ];
  armCoords.forEach(([rx, rz]) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.4, 0.75), bodyMat);
    arm.position.set(rx * 0.55, 0, rz * 0.55);
    arm.rotation.y = Math.atan2(rx, rz);
    g.add(arm);

    const shroud = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.5, 24), glowMat);
    shroud.rotateX(-Math.PI / 2);
    shroud.position.set(rx, 0.25, rz);
    g.add(shroud);

    const rotorSpin = new THREE.Group();
    rotorSpin.position.set(rx, 0.35, rz);
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.08, 0.35),
      new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.75 })
    );
    rotorSpin.add(blade);
    g.add(rotorSpin);
    rotors.push(rotorSpin);
  });

  // Sweeping Semi-Transparent LiDAR Sensor Cone
  const coneG = new THREE.ConeGeometry(12, 42, 16, 1, true);
  coneG.rotateX(Math.PI / 2);
  coneG.translate(0, 0, -24);
  const coneM = new THREE.Mesh(
    coneG,
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      wireframe: true,
    })
  );
  g.add(coneM);

  return { group: g, rotors };
}

function buildHeroTargetMesh(type: HeroTargetId): {
  group: THREE.Group;
  radarSpin: THREE.Object3D | null;
} {
  const g = new THREE.Group();
  let radarSpin: THREE.Object3D | null = null;

  const armorMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.35,
  });
  const hotMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.8,
  });

  const addPart = (
    geom: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number]
  ) => {
    const m = new THREE.Mesh(geom, mat);
    m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geom), edgeMat));
    g.add(m);
    return m;
  };

  if (type === 'sam') {
    // 8x8 TEL Chassis + Elevated Missile Pods + Rotating Radar
    addPart(new THREE.BoxGeometry(11, 4.2, 24), armorMat, [0, 3.2, 0]);
    addPart(new THREE.BoxGeometry(9, 4.2, 6), armorMat, [0, 5.5, 8.5]);
    const podG = new THREE.CylinderGeometry(1.1, 1.1, 12, 8);
    podG.rotateX(Math.PI / 2);
    [-2.4, 0, 2.4].forEach((ox) => {
      addPart(podG, hotMat, [ox, 8.8, -3.5], [0.55, 0, 0]);
    });
    const dishGroup = new THREE.Group();
    dishGroup.position.set(0, 8.2, 4);
    const dish = new THREE.Mesh(new THREE.BoxGeometry(7, 2.5, 1.2), hotMat);
    dishGroup.add(dish);
    g.add(dishGroup);
    radarSpin = dishGroup;
  } else if (type === 'swarm') {
    // Delta Stealth UCAV + 4 Flanking Micro-Drones
    const bodyG = new THREE.ConeGeometry(7, 14, 4);
    bodyG.rotateX(-Math.PI / 2);
    bodyG.scale(1.6, 0.25, 1.0);
    addPart(bodyG, armorMat, [0, 0, 0]);
    addPart(new THREE.BoxGeometry(22, 0.7, 4), armorMat, [0, 0, -1]);
    addPart(new THREE.BoxGeometry(5, 0.9, 5), hotMat, [-16, 4, -8]);
    addPart(new THREE.BoxGeometry(5, 0.9, 5), hotMat, [16, 3.5, -7]);
    addPart(new THREE.BoxGeometry(4.5, 0.8, 4.5), hotMat, [-11, -4, 6]);
    addPart(new THREE.BoxGeometry(4.5, 0.8, 4.5), hotMat, [11, -3.5, 5]);
  } else {
    // Stealth Littoral Corvette
    addPart(new THREE.BoxGeometry(10, 4.5, 28), armorMat, [0, 2.2, 0]);
    addPart(new THREE.BoxGeometry(7.2, 5.2, 10), armorMat, [0, 6.2, 2]);
    const mast = new THREE.Group();
    mast.position.set(0, 10.2, 2);
    mast.add(new THREE.Mesh(new THREE.BoxGeometry(6, 2.0, 1.0), hotMat));
    g.add(mast);
    radarSpin = mast;
    addPart(new THREE.BoxGeometry(4, 3.5, 7), hotMat, [0, 5.2, -8], [0.35, 0, 0]);
  }

  // Target perimeter ring
  const ringG = new THREE.RingGeometry(13.5, 15.2, 32);
  ringG.rotateX(-Math.PI / 2);
  const ringM = new THREE.Mesh(
    ringG,
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    })
  );
  ringM.position.y = 0.5;
  g.add(ringM);

  return { group: g, radarSpin };
}

export default function HomeCommandHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const [selectedTargetIdx, setSelectedTargetIdx] = useState(0);
  const [posture, setPosture] = useState<HeroPosture>('strike');
  const [strikePhase, setStrikePhase] = useState<'tracking' | 'inbound' | 'impact'>('tracking');
  const [phaseProgress, setPhaseProgress] = useState(0);

  const targetIdxRef = useRef(0);
  const postureRef = useRef<HeroPosture>('strike');
  const cycleResetRef = useRef(false);

  useEffect(() => {
    targetIdxRef.current = selectedTargetIdx;
    cycleResetRef.current = true;
  }, [selectedTargetIdx]);

  useEffect(() => {
    postureRef.current = posture;
    if (posture === 'strike') {
      cycleResetRef.current = true;
    }
  }, [posture]);

  const handleFireIntercept = () => {
    setPosture('strike');
    postureRef.current = 'strike';
    cycleResetRef.current = true;
  };

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const width = wrapper.clientWidth || 1280;
    const height = wrapper.clientHeight || 800;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05070B');
    scene.fog = new THREE.FogExp2('#05070B', 0.0024);

    const camera = new THREE.PerspectiveCamera(42, width / height, 1, 1400);
    camera.position.set(0, 26, 52);
    camera.lookAt(0, 0, -110);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.style.touchAction = 'pan-y';

    wrapper.innerHTML = '';
    wrapper.appendChild(renderer.domElement);

    // Studio & Tactical Lighting
    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x05070b, 1.3));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(90, 180, 140);
    scene.add(keyLight);
    const greenRim = new THREE.DirectionalLight(0x00ff41, 1.8);
    greenRim.position.set(-120, 60, -90);
    scene.add(greenRim);
    const blueRim = new THREE.DirectionalLight(0x38bdf8, 1.6);
    blueRim.position.set(120, 70, -100);
    scene.add(blueRim);

    // Moving Endless Tactical Ground & Sea Grid
    const terrainGroup = new THREE.Group();
    const gridA = new THREE.GridHelper(640, 48, 0x00ff41, 0x0f1d2e);
    gridA.position.set(0, -16, -120);
    (gridA.material as THREE.Material).transparent = true;
    (gridA.material as THREE.Material).opacity = 0.28;
    terrainGroup.add(gridA);

    const gridB = new THREE.GridHelper(640, 48, 0x00ff41, 0x0f1d2e);
    gridB.position.set(0, -16, -760);
    (gridB.material as THREE.Material).transparent = true;
    (gridB.material as THREE.Material).opacity = 0.28;
    terrainGroup.add(gridB);
    scene.add(terrainGroup);

    // Instantiate 3-Drone SA-1 "Vanguard" Swarm V-Formation
    const leadDrone = buildCompactSa1SwarmUnit(0x00ff41);
    const wingLeft = buildCompactSa1SwarmUnit(0x38bdf8);
    const wingRight = buildCompactSa1SwarmUnit(0x38bdf8);
    wingLeft.group.scale.setScalar(0.8);
    wingRight.group.scale.setScalar(0.8);
    scene.add(leadDrone.group);
    scene.add(wingLeft.group);
    scene.add(wingRight.group);

    // Instantiate 3 Downrange Selectable Hostile Targets
    const targetNodes = HERO_TARGETS.map((spec) => {
      const built = buildHeroTargetMesh(spec.id);
      built.group.position.set(spec.worldPos[0], spec.worldPos[1], spec.worldPos[2]);
      scene.add(built.group);
      return {
        spec,
        group: built.group,
        radarSpin: built.radarSpin,
        basePos: new THREE.Vector3(spec.worldPos[0], spec.worldPos[1], spec.worldPos[2]),
      };
    });

    // Laser Designator Lines + Parabolic Ballistic Arc
    const leadLaserMat = new THREE.LineBasicMaterial({
      color: 0x00ff41,
      transparent: true,
      opacity: 0.9,
    });
    const leadLaserGeom = new THREE.BufferGeometry();
    const leadLaserLine = new THREE.Line(leadLaserGeom, leadLaserMat);
    scene.add(leadLaserLine);

    const wingLaserMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    });
    const wingLaserLGeom = new THREE.BufferGeometry();
    const wingLaserRGeom = new THREE.BufferGeometry();
    scene.add(new THREE.Line(wingLaserLGeom, wingLaserMat));
    scene.add(new THREE.Line(wingLaserRGeom, wingLaserMat));

    const arcMat = new THREE.LineBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.72,
    });
    const arcGeom = new THREE.BufferGeometry();
    const arcLine = new THREE.Line(arcGeom, arcMat);
    scene.add(arcLine);

    // Kinetic Micro-Munition Dart + Volumetric Multi-Layered Explosion
    const munitionGroup = new THREE.Group();
    munitionGroup.visible = false;
    const coneG = new THREE.ConeGeometry(1.1, 4.8, 12);
    coneG.rotateX(Math.PI / 2);
    munitionGroup.add(new THREE.Mesh(coneG, new THREE.MeshBasicMaterial({ color: 0xffffff })));
    munitionGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 })
      )
    );
    scene.add(munitionGroup);

    const shockRing1G = new THREE.RingGeometry(1.5, 3.2, 36);
    shockRing1G.rotateX(-Math.PI / 2);
    const shockRing1Mat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const shockRing1 = new THREE.Mesh(shockRing1G, shockRing1Mat);
    shockRing1.visible = false;
    scene.add(shockRing1);

    const shockRing2G = new THREE.RingGeometry(1.8, 3.2, 36);
    const shockRing2Mat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const shockRing2 = new THREE.Mesh(shockRing2G, shockRing2Mat);
    shockRing2.visible = false;
    scene.add(shockRing2);

    const fireballMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0,
    });
    const fireball = new THREE.Mesh(new THREE.SphereGeometry(4.4, 18, 18), fireballMat);
    fireball.visible = false;
    scene.add(fireball);

    const shrapnelGroup = new THREE.Group();
    shrapnelGroup.visible = false;
    const shrapnelMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.95,
    });
    const shrapnelHotMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const shrapnelParticles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number }[] = [];
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * Math.PI * 2 + (i % 3) * 0.25;
      const elev = 0.24 + ((i * 7) % 10) * 0.085;
      const spd = 24 + ((i * 11) % 30);
      const pm = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.75, 2.0),
        i % 3 === 0 ? shrapnelHotMat : shrapnelMat
      );
      shrapnelGroup.add(pm);
      shrapnelParticles.push({
        mesh: pm,
        vx: Math.cos(ang) * Math.cos(elev) * spd,
        vy: Math.sin(elev) * spd + 15,
        vz: Math.sin(ang) * Math.cos(elev) * spd,
      });
    }
    scene.add(shrapnelGroup);

    // Animation Loop — Paused automatically via IntersectionObserver whenever scrolled offscreen
    let isDisposed = false;
    let isInViewport = false;
    let animId = 0;
    let lastUiSync = 0;
    let cycleStart = 0;
    const clock = new THREE.Clock();

    const smoothedAim = targetNodes[0].basePos.clone().add(new THREE.Vector3(0, 4, 0));
    const smoothedLeadPos = new THREE.Vector3(-8, 10, -28);
    const smoothedCamLook = new THREE.Vector3(0, 0, -110);

    const animate = () => {
      if (isDisposed || !isInViewport) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const idx = targetIdxRef.current;
      const isStrike = postureRef.current === 'strike';

      if (cycleResetRef.current) {
        cycleStart = elapsed;
        cycleResetRef.current = false;
      }

      // Advance ground grid seamlessly toward camera for sensation of speed
      const scrollZ = (elapsed * 36) % 640;
      terrainGroup.position.z = scrollZ;

      // Spin drone rotors & hostile target radars
      [...leadDrone.rotors, ...wingLeft.rotors, ...wingRight.rotors].forEach((r, rIdx) => {
        r.rotation.y += (rIdx % 2 === 0 ? 1 : -1) * 0.35;
      });
      targetNodes.forEach((tn, tIdx) => {
        if (tn.radarSpin) tn.radarSpin.rotation.y = elapsed * 2.0 + tIdx;
        tn.group.position.x = tn.basePos.x + Math.sin(elapsed * 0.9 + tIdx * 1.4) * 3.5;
        tn.group.position.y =
          tn.basePos.y + (tn.spec.id === 'swarm' ? Math.cos(elapsed * 1.4) * 2.5 : 0);
      });

      const activeNode = targetNodes[idx];
      const rawAim = activeNode.group.position.clone().add(new THREE.Vector3(0, 4.5, 0));
      smoothedAim.lerp(rawAim, 0.085);

      // Lead drone banks smoothly across the scene as user or cycle switches targets
      const desiredLead = new THREE.Vector3(
        THREE.MathUtils.lerp(0, smoothedAim.x, 0.32) + Math.sin(elapsed * 1.3) * 3.5,
        11 + Math.cos(elapsed * 1.7) * 1.6,
        -32
      );
      const prevLeadX = smoothedLeadPos.x;
      smoothedLeadPos.lerp(desiredLead, 0.075);

      leadDrone.group.position.copy(smoothedLeadPos);
      leadDrone.group.lookAt(smoothedAim);
      const bankAngle = THREE.MathUtils.clamp((smoothedLeadPos.x - prevLeadX) * -0.45, -0.55, 0.55);
      leadDrone.group.rotateZ(bankAngle);

      // Flanking V-Formation wingmen
      wingLeft.group.position.set(
        smoothedLeadPos.x - 21 + Math.sin(elapsed * 1.6) * 1.2,
        smoothedLeadPos.y + 3.0,
        smoothedLeadPos.z + 10
      );
      wingLeft.group.lookAt(smoothedAim);
      wingLeft.group.rotateZ(bankAngle * 0.9);

      wingRight.group.position.set(
        smoothedLeadPos.x + 21 + Math.cos(elapsed * 1.5) * 1.2,
        smoothedLeadPos.y + 2.5,
        smoothedLeadPos.z + 11
      );
      wingRight.group.lookAt(smoothedAim);
      wingRight.group.rotateZ(bankAngle * 0.9);

      // Synchronized laser designators + curved parabolic strike arc
      leadLaserMat.color.setHex(isStrike ? 0xef4444 : 0x00ff41);
      leadLaserGeom.setFromPoints([smoothedLeadPos, smoothedAim]);
      wingLaserLGeom.setFromPoints([wingLeft.group.position, smoothedAim]);
      wingLaserRGeom.setFromPoints([wingRight.group.position, smoothedAim]);

      arcLine.visible = isStrike;
      if (isStrike) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 24; i++) {
          const u = i / 24;
          const x = THREE.MathUtils.lerp(smoothedLeadPos.x, smoothedAim.x, u);
          const z = THREE.MathUtils.lerp(smoothedLeadPos.z, smoothedAim.z, u);
          const y = THREE.MathUtils.lerp(smoothedLeadPos.y, smoothedAim.y, u) + Math.sin(u * Math.PI) * 16;
          pts.push(new THREE.Vector3(x, y, z));
        }
        arcGeom.setFromPoints(pts);
      }

      // Autonomous Engagement Cycle (4.6s):
      // 0.0 -> 1.8s: Precision Lock Track | 1.8 -> 2.8s: AGM-M1 Dart Flight | 2.8 -> 4.6s: Volumetric Explosion
      const cycleDur = 4.6;
      const cycleT = (elapsed - cycleStart) % cycleDur;

      let hudState: 'tracking' | 'inbound' | 'impact' = 'tracking';
      let hudFrac = 0;
      let camShakeX = 0;
      let camShakeY = 0;

      if (isStrike && cycleT >= 1.8 && cycleT < 2.8) {
        const u = clamp01((cycleT - 1.8) / 1.0);
        const uNext = clamp01(u + 0.05);
        hudState = 'inbound';
        hudFrac = u;

        const mx = THREE.MathUtils.lerp(smoothedLeadPos.x, smoothedAim.x, u);
        const mz = THREE.MathUtils.lerp(smoothedLeadPos.z, smoothedAim.z, u);
        const my = THREE.MathUtils.lerp(smoothedLeadPos.y, smoothedAim.y, u) + Math.sin(u * Math.PI) * 16;

        const nx = THREE.MathUtils.lerp(smoothedLeadPos.x, smoothedAim.x, uNext);
        const nz = THREE.MathUtils.lerp(smoothedLeadPos.z, smoothedAim.z, uNext);
        const ny = THREE.MathUtils.lerp(smoothedLeadPos.y, smoothedAim.y, uNext) + Math.sin(uNext * Math.PI) * 16;

        munitionGroup.visible = true;
        munitionGroup.position.set(mx, my, mz);
        munitionGroup.lookAt(nx, ny, nz);

        shockRing1.visible = false;
        shockRing2.visible = false;
        fireball.visible = false;
        shrapnelGroup.visible = false;
      } else if (isStrike && cycleT >= 2.8) {
        const impactSec = cycleT - 2.8;
        const k = clamp01(impactSec / 1.8);
        hudState = 'impact';
        hudFrac = k;

        munitionGroup.visible = false;

        if (k < 0.25) {
          const decay = 1.0 - k / 0.25;
          camShakeX = Math.sin(elapsed * 64) * decay * 1.45;
          camShakeY = Math.cos(elapsed * 58) * decay * 1.15;
        }

        shockRing1.visible = true;
        shockRing1.position.copy(smoothedAim);
        const s1 = 1.0 + k * 14.0;
        shockRing1.scale.set(s1, s1, s1);
        shockRing1Mat.opacity = (1.0 - k) * 0.92;

        shockRing2.visible = true;
        shockRing2.position.copy(smoothedAim);
        shockRing2.rotation.set(Math.PI * 0.32, elapsed * 2.4, 0.35);
        const s2 = 0.8 + k * 10.5;
        shockRing2.scale.set(s2, s2, s2);
        shockRing2Mat.opacity = (1.0 - k) * 0.78;

        fireball.visible = true;
        fireball.position.copy(smoothedAim);
        const fbScale = 0.65 + Math.sin(k * Math.PI) * 3.4;
        fireball.scale.set(fbScale, fbScale, fbScale);
        fireballMat.opacity = (1.0 - k) * 0.88;

        shrapnelGroup.visible = true;
        shrapnelGroup.position.copy(smoothedAim);
        shrapnelMat.opacity = Math.max(0, (1.0 - k) * 0.95);
        shrapnelHotMat.opacity = Math.max(0, (1.0 - k) * 0.95);
        shrapnelParticles.forEach((pItem) => {
          const px = pItem.vx * impactSec;
          const py = pItem.vy * impactSec - 0.5 * 26.0 * impactSec * impactSec;
          const pz = pItem.vz * impactSec;
          pItem.mesh.position.set(px, Math.max(-16, py), pz);
          pItem.mesh.rotation.x += 0.16;
          pItem.mesh.rotation.y += 0.22;
        });
      } else {
        hudState = 'tracking';
        hudFrac = clamp01(cycleT / 1.8);
        munitionGroup.visible = false;
        shockRing1.visible = false;
        shockRing2.visible = false;
        fireball.visible = false;
        shrapnelGroup.visible = false;
      }

      // Smooth Camera Framing + Concussion Impulse
      const desiredCamLook = new THREE.Vector3(smoothedAim.x * 0.4, smoothedAim.y * 0.3, -110);
      smoothedCamLook.lerp(desiredCamLook, 0.05);
      camera.position.set(smoothedLeadPos.x * 0.25 + camShakeX, 25 + camShakeY, 48);
      camera.lookAt(smoothedCamLook);

      renderer.render(scene, camera);

      if (elapsed - lastUiSync > 0.05) {
        lastUiSync = elapsed;
        setStrikePhase(hudState);
        setPhaseProgress(hudFrac);
      }
    };

    // Render a single initial static frame, then only run 60fps loop when visible on screen
    renderer.render(scene, camera);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isInViewport = visible;
        if (visible && !animId && !isDisposed) {
          clock.getDelta();
          animId = requestAnimationFrame(animate);
        } else if (!visible && animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    const handleResize = () => {
      if (!wrapper) return;
      const w = wrapper.clientWidth || 1280;
      const h = wrapper.clientHeight || 800;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const activeTarget = HERO_TARGETS[selectedTargetIdx];
  const isStrike = posture === 'strike';

  return (
    <section className="relative bg-[#05070B] overflow-hidden min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] lg:min-h-[calc(100vh-6rem)] flex flex-col justify-between border-b border-white/10">
      {/* Live 3D SA-1 Swarm & Kinetic Intercept Stage */}
      <div ref={wrapperRef} className="absolute inset-0 z-0" />

      {/* Gradient Scrim so Investor Typography Reads Crisp at All Contrast Ratios */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,11,0.92) 0%, rgba(5,7,11,0.68) 46%, rgba(5,7,11,0.18) 100%), linear-gradient(180deg, rgba(5,7,11,0.55) 0%, transparent 28%, rgba(5,7,11,0.9) 100%)',
        }}
      />

      {/* Top Live Status Bar */}
      <div className="relative z-20 site-container pt-6 sm:pt-8 lg:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-black/70 backdrop-blur-xl border border-[#00ff41]/35 px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse shrink-0" />
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#00ff41] font-bold">
              SISKO AEROSPACE LLP // SOVEREIGN SINGAPORE DEFENSE TECHNOLOGY
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-black/75 backdrop-blur-xl border border-white/15 rounded-xl px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-wider">
            <span className="text-white/50">LIVE ENGAGEMENT:</span>
            <span className={strikePhase === 'impact' && isStrike ? 'text-amber-400 font-bold' : 'text-[#00ff41] font-bold'}>
              {isStrike
                ? strikePhase === 'impact'
                  ? '● KINETIC IMPACT CONFIRMED'
                  : strikePhase === 'inbound'
                  ? `● AGM-M1 INBOUND [${(phaseProgress * 100).toFixed(0)}%]`
                  : `● TRACKING ${activeTarget.code}`
                : '● PASSIVE ISR OVERWATCH'}
            </span>
          </div>
        </div>
      </div>

      {/* Central Left-Aligned Investor Headline & Primary CTAs */}
      <div className="relative z-20 site-container my-auto py-8 sm:py-12">
        <div className="max-w-3xl space-y-5 sm:space-y-6">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.04] tracking-tight drop-shadow-2xl">
            DEFINING THE FUTURE OF{' '}
            <span className="text-[#00ff41]">AERIAL INTELLIGENCE.</span>
          </h2>

          <p className="text-sm sm:text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
            Autonomous <strong className="text-white font-semibold">&lt; 5 ms onboard Edge TPU</strong> target
            recognition, <strong className="text-white font-semibold">120 FPS multi-spectral sensor fusion</strong>,
            and zero-drag surgical kinetic interdiction engineered for sovereign contested airspace.
          </p>

          {/* Investor Key Performance Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-[11px] sm:text-xs font-mono text-white/70">
            <span>
              <strong className="text-[#00ff41]">&lt; 5 ms</strong> EDGE INFERENCE
            </span>
            <span className="text-white/25">|</span>
            <span>
              <strong className="text-[#00ff41]">64 TARGETS</strong> SIMULTANEOUS LOCK
            </span>
            <span className="text-white/25">|</span>
            <span>
              <strong className="text-[#00ff41]">100% AIR-GAPPED</strong> GPS-DENIED VIO
            </span>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
            <Link
              href="/aviars"
              className="text-center bg-[#00ff41] text-black px-7 py-3.5 sm:py-4 font-bold uppercase tracking-widest text-xs rounded-lg hover:bg-white transition-all shadow-[0_0_24px_rgba(0,255,65,0.35)]"
            >
              Explore A.V.I.A.R.S. 3D POV
            </Link>
            <Link
              href="/vanguard"
              className="text-center bg-white/[0.06] backdrop-blur-md border border-white/25 text-white px-7 py-3.5 sm:py-4 font-bold uppercase tracking-widest text-xs rounded-lg hover:bg-white hover:text-black transition-all"
            >
              Inspect SA-1 &ldquo;Vanguard&rdquo;
            </Link>
            <button
              type="button"
              onClick={() => openProcurementModal('Investor & Defense Briefing')}
              className="text-center border border-[#00ff41]/50 text-[#00ff41] px-6 py-3.5 sm:py-4 font-mono font-bold uppercase tracking-widest text-xs rounded-lg hover:bg-[#00ff41]/15 transition-all"
            >
              Investor &amp; Defense Briefing
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Interactive 3D Target Selector & Live Strike Controls */}
      <div className="relative z-20 site-container pb-6 sm:pb-8">
        <div className="bg-black/80 backdrop-blur-2xl border border-white/15 rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-2xl">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {HERO_TARGETS.map((tgt, idx) => {
              const isSelected = selectedTargetIdx === idx;
              return (
                <button
                  key={tgt.id}
                  type="button"
                  onClick={() => setSelectedTargetIdx(idx)}
                  className={`rounded-xl px-3 py-2 text-left transition-all border ${
                    isSelected
                      ? 'bg-[#00ff41]/15 border-[#00ff41]/60 text-white'
                      : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:border-white/25'
                  }`}
                >
                  <span
                    className={`block text-[9px] font-mono font-bold uppercase tracking-wider ${
                      isSelected ? 'text-[#00ff41]' : 'text-white/45'
                    }`}
                  >
                    {tgt.code}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold">{tgt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2">
            <div className="flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setPosture('recon')}
                className={`rounded-lg px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-all ${
                  posture === 'recon'
                    ? 'bg-[#00ff41] text-black font-bold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Recon (ISR)
              </button>
              <button
                type="button"
                onClick={() => setPosture('strike')}
                className={`rounded-lg px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-all ${
                  posture === 'strike'
                    ? 'bg-red-500 text-white font-bold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Kinetic Strike
              </button>
            </div>

            <button
              type="button"
              onClick={handleFireIntercept}
              className="rounded-xl bg-red-500/20 hover:bg-red-500 border border-red-500/60 text-red-300 hover:text-white px-4 py-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider transition-all"
            >
              Fire Kinetic Intercept
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
