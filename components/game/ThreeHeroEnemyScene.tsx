import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ThreeHeroEnemyScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const width = 400
    const height = 300
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement)
    }

    // Cartoon hero (simple sphere + body)
    const heroBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32),
      new THREE.MeshLambertMaterial({ color: 0xffd700 })
    )
    heroBody.position.set(-1, 0, 0)
    scene.add(heroBody)
    const heroHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.MeshLambertMaterial({ color: 0xffe0b2 })
    )
    heroHead.position.set(-1, 1.1, 0)
    scene.add(heroHead)

    // Cartoon enemy (simple sphere + body)
    const enemyBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32),
      new THREE.MeshLambertMaterial({ color: 0x222222 })
    )
    enemyBody.position.set(1, 0, 0)
    scene.add(enemyBody)
    const enemyHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.MeshLambertMaterial({ color: 0x333333 })
    )
    enemyHead.position.set(1, 1.1, 0)
    scene.add(enemyHead)

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1, 100)
    light.position.set(0, 5, 5)
    scene.add(light)

    camera.position.z = 5

    function animate() {
      requestAnimationFrame(animate)
      heroHead.rotation.y += 0.01
      enemyHead.rotation.y -= 0.01
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} />
}
