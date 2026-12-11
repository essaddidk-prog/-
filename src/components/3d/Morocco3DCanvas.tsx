/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Monument, Lang } from '../../data/moroccoQuestData';

interface Morocco3DCanvasProps {
  monument: Monument;
  lang: Lang;
  onChallengeComplete: (stampCode: string) => void;
}

export const Morocco3DCanvas: React.FC<Morocco3DCanvasProps> = ({
  monument,
  lang,
  onChallengeComplete,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [interactionState, setInteractionState] = useState<string>(
    lang === 'ar'
      ? 'استكشف المعلمة الحقيقية بدقة عالية: انقر على العناصر المعمارية (الأقواس، الصوامع، الفسيفساء).'
      : lang === 'fr'
      ? 'Explorez le monument haute fidélité : cliquez sur les éléments architecturaux.'
      : 'Explore the high-fidelity landmark: click architectural elements (arches, minarets, mosaics).'
  );
  const [progressCount, setProgressCount] = useState<number>(0);
  const totalItems = 3;
  const [completed, setCompleted] = useState<boolean>(false);

  // Ultra-detailed Moroccan Zellige & Mosaic texture generator
  const createPhotorealisticZellige = (baseCol: string, accentCol: string) => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = baseCol;
      ctx.fillRect(0, 0, 512, 512);

      // Moroccan 12-point star zellige pattern
      ctx.strokeStyle = accentCol;
      ctx.lineWidth = 10;
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(256, 256);
        ctx.lineTo(256 + Math.cos(angle) * 220, 256 + Math.sin(angle) * 220);
        ctx.stroke();
      }

      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.arc(256, 256, 45, 0, Math.PI * 2);
      ctx.fill();

      // Geometric border frame
      ctx.lineWidth = 16;
      ctx.strokeRect(16, 16, 480, 480);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    return texture;
  };

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060913); // Atmospheric night sky

    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 6, 15);
    camera.lookAt(0, 2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Studio & Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0xfffbeb, 1.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfef08a, 2.5);
    sunLight.position.set(15, 30, 20);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const pointLight = new THREE.PointLight(0xf97316, 3, 30);
    pointLight.position.set(0, 4, 3);
    scene.add(pointLight);

    // Ground Plaza with Zellige
    const baseGeo = new THREE.CylinderGeometry(9, 9, 0.8, 64);
    const zelligeTexture = createPhotorealisticZellige('#1e293b', '#0ea5e9');
    const baseMat = new THREE.MeshStandardMaterial({
      map: zelligeTexture,
      roughness: 0.2,
      metalness: 0.1,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.6;
    scene.add(baseMesh);

    // Compound Architectural Group
    const interactiveObjects: THREE.Mesh[] = [];
    const group = new THREE.Group();

    // High fidelity materials
    const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.5, metalness: 0.1 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.95, roughness: 0.1 });
    const cedarWoodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 });
    const cobaltBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 });

    if (monument.id === 'volubilis') {
      // Volubilis Triumphal Arch (Detailed compound structure)
      const leftPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 5, 32), stoneMat);
      leftPillar.position.set(-2.6, 2.2, 0);
      leftPillar.userData = { id: 1, name: lang === 'ar' ? 'الأعمدة الرومانية الكورنثية' : 'Colonnes romaines' };
      group.add(leftPillar);
      interactiveObjects.push(leftPillar);

      const rightPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 5, 32), stoneMat);
      rightPillar.position.set(2.6, 2.2, 0);
      rightPillar.userData = { id: 2, name: lang === 'ar' ? 'هيكل القوس التذكاري' : 'Structure de l’arc' };
      group.add(rightPillar);
      interactiveObjects.push(rightPillar);

      const archTop = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.8, 1.6), terracottaMat);
      archTop.position.set(0, 5.2, 0);
      archTop.userData = { id: 3, name: lang === 'ar' ? 'النقوش التذكارية العليا' : 'Entablement sculpté' };
      group.add(archTop);
      interactiveObjects.push(archTop);
    } else if (monument.id === 'qarawiyyin') {
      // Al-Qarawiyyin Courtyard & Fountain
      const centralBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 1, 32), cobaltBlueMat);
      centralBasin.position.set(0, 0, 0);
      centralBasin.userData = { id: 1, name: lang === 'ar' ? 'النافورة الرخامية الأندلسية' : 'Fontaine andalouse en marbre' };
      group.add(centralBasin);
      interactiveObjects.push(centralBasin);

      const minaretTower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7, 2.2), terracottaMat);
      minaretTower.position.set(-3.5, 3.2, -2);
      minaretTower.userData = { id: 2, name: lang === 'ar' ? 'صومعة القرويين التاريخية' : 'Minaret historique' };
      group.add(minaretTower);
      interactiveObjects.push(minaretTower);

      const libraryDome = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 16), brassMat);
      libraryDome.position.set(3, 1.2, 1);
      libraryDome.userData = { id: 3, name: lang === 'ar' ? 'خزانة القرويين والمخطوطات' : 'Bibliothèque et manuscrits' };
      group.add(libraryDome);
      interactiveObjects.push(libraryDome);
    } else if (monument.id === 'hassan2') {
      // Hassan II Mosque: High-rise Minaret & Spire
      const baseTower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 8, 2.2), stoneMat);
      baseTower.position.set(0, 3.8, 0);
      baseTower.userData = { id: 1, name: lang === 'ar' ? 'الصومعة الأطلسية الشامخة (210 م)' : 'Grand Minaret Atlantique' };
      group.add(baseTower);
      interactiveObjects.push(baseTower);

      const lanternTier = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 1.4), cobaltBlueMat);
      lanternTier.position.set(0, 8.9, 0);
      lanternTier.userData = { id: 2, name: lang === 'ar' ? 'فانوس الصومعة والزليج الملكي' : 'Lanterne royale en zellige' };
      group.add(lanternTier);
      interactiveObjects.push(lanternTier);

      const goldenSpheres = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), brassMat);
      goldenSpheres.position.set(0, 10.3, 0);
      goldenSpheres.userData = { id: 3, name: lang === 'ar' ? 'الجمور والكرات النحاسية الملكية' : 'Boules de bronze doré' };
      group.add(goldenSpheres);
      interactiveObjects.push(goldenSpheres);
    } else if (monument.id === 'koutoubia') {
      // Koutoubia Mosque: Stepped Minaret & Ornaments
      const mainShaft = new THREE.Mesh(new THREE.BoxGeometry(2.4, 6.5, 2.4), terracottaMat);
      mainShaft.position.set(0, 3.2, 0);
      mainShaft.userData = { id: 1, name: lang === 'ar' ? 'بدن صومعة الكتبية المراكشية' : 'Corps du minaret de la Koutoubia' };
      group.add(mainShaft);
      interactiveObjects.push(mainShaft);

      const lanternShaft = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 1.5), stoneMat);
      lanternShaft.position.set(0, 7.5, 0);
      lanternShaft.userData = { id: 2, name: lang === 'ar' ? 'الجمصة والزخارف الحجرية' : 'Lanternon sculpté' };
      group.add(lanternShaft);
      interactiveObjects.push(lanternShaft);

      const copperGlobes = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), brassMat);
      copperGlobes.position.set(0, 8.9, 0);
      copperGlobes.userData = { id: 3, name: lang === 'ar' ? 'الكرات النحاسية التاريخية' : 'Boules de cuivre historique' };
      group.add(copperGlobes);
      interactiveObjects.push(copperGlobes);
    } else {
      // Default Realistic Monument Structure
      const monumentTower = new THREE.Mesh(new THREE.BoxGeometry(2.4, 6, 2.4), stoneMat);
      monumentTower.position.set(0, 3, 0);
      monumentTower.userData = { id: 1, name: lang === 'ar' ? 'البدن المعماري الأصيل' : 'Structure architecturale' };
      group.add(monumentTower);
      interactiveObjects.push(monumentTower);

      const royalDome = new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), brassMat);
      royalDome.position.set(0, 6.7, 0);
      royalDome.userData = { id: 2, name: lang === 'ar' ? 'القبّة الملكية المزخرفة' : 'Dôme royal' };
      group.add(royalDome);
      interactiveObjects.push(royalDome);

      const cedarDoor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.4, 0.4), cedarWoodMat);
      cedarDoor.position.set(0, 0.9, 1.25);
      cedarDoor.userData = { id: 3, name: lang === 'ar' ? 'الباب الخشبي المنقوش بالخشب' : 'Porte en bois de cèdre sculpté' };
      group.add(cedarDoor);
      interactiveObjects.push(cedarDoor);
    }

    scene.add(group);

    // Raycasting for interactive clicks
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const clickedIds = new Set<number>();

    const onPointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveObjects);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const data = hit.userData;
        if (data && !clickedIds.has(data.id)) {
          clickedIds.add(data.id);
          setProgressCount(clickedIds.size);
          (hit.material as THREE.MeshStandardMaterial).color.setHex(0x10b981); // Emerald green success

          setInteractionState(
            lang === 'ar'
              ? `تم اكتشاف: ${data.name}! (${clickedIds.size}/${totalItems})`
              : lang === 'fr'
              ? `Découvert : ${data.name} (${clickedIds.size}/${totalItems})`
              : `Discovered: ${data.name} (${clickedIds.size}/${totalItems})`
          );

          if (clickedIds.size >= totalItems) {
            setCompleted(true);
            onChallengeComplete(monument.passportStamp.code);
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Cinematic Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      group.rotation.y += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(animationFrameId);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [monument, lang, onChallengeComplete]);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-slate-900 border border-amber-500/40 shadow-2xl">
      {/* HUD Overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center bg-slate-950/85 backdrop-blur-md px-4 py-3 rounded-2xl border border-amber-500/30 text-slate-100 text-sm">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="font-bold">{monument.title[lang]}</span>
        </div>
        <div className="bg-amber-500/20 text-amber-300 font-extrabold px-3.5 py-1 rounded-xl border border-amber-500/40">
          {progressCount} / {totalItems} {lang === 'ar' ? 'معالم مكتشفة' : lang === 'fr' ? 'éléments' : 'found'}
        </div>
      </div>

      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-[500px] cursor-pointer" />

      {/* Bottom Instruction Footer */}
      <div className="absolute bottom-4 left-4 right-4 z-10 bg-slate-950/90 backdrop-blur-md p-3.5 rounded-2xl border border-amber-500/30 text-center">
        <p className="text-sm text-amber-200 font-semibold mb-1">{interactionState}</p>
        {completed ? (
          <div className="mt-2 inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-xl font-bold shadow-lg animate-bounce">
            🎉 {lang === 'ar' ? 'تهانينا! تم اكتشاف المعلمة الحقيقية بنجاح' : lang === 'fr' ? 'Monument exploré avec succès !' : 'Landmark successfully explored!'}
          </div>
        ) : (
          <p className="text-xs text-slate-400">
            {lang === 'ar'
              ? 'انقر واسحب لتدوير المجسم المعماري، وانقر على الأجزاء البارزة للتفاعل'
              : lang === 'fr'
              ? 'Faites glisser pour pivoter, puis cliquez sur les détails 3D'
              : 'Drag to rotate, click high-fidelity 3D parts to interact'}
          </p>
        )}
      </div>
    </div>
  );
};
