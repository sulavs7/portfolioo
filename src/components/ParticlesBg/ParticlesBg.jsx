import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import styles from './ParticlesBg.module.css'

export default function ParticlesBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)

    /* Scene */
    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200)
    camera.position.z = 60

    /* Particles */
    const count = window.innerWidth < 768 ? 900 : 1800
    const geo   = new THREE.BufferGeometry()
    const pos   = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 180
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))

    const mat = new THREE.PointsMaterial({
      color: 0x7c6af7,
      size: 0.32,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    /* Second layer (accent2) */
    const geo2  = new THREE.BufferGeometry()
    const pos2  = new Float32Array((count / 3) * 3)
    for (let i = 0; i < pos2.length; i++) pos2[i] = (Math.random() - 0.5) * 180
    geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3))
    const mat2  = new THREE.PointsMaterial({
      color: 0x3dd9a4, size: 0.22, transparent: true, opacity: 0.35, sizeAttenuation: true,
    })
    const points2 = new THREE.Points(geo2, mat2)
    scene.add(points2)

    /* Mouse parallax */
    let mouseX = 0, mouseY = 0
    const onMove = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.45
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.45
    }
    document.addEventListener('mousemove', onMove, { passive: true })

    /* Animation loop */
    let raf
    const animate = () => {
      raf = requestAnimationFrame(animate)
      points.rotation.y  += 0.0006
      points.rotation.x  += 0.0003
      points2.rotation.y -= 0.0004
      camera.position.x  += (mouseX * 6 - camera.position.x) * 0.04
      camera.position.y  += (-mouseY * 6 - camera.position.y) * 0.04
      renderer.render(scene, camera)
    }
    animate()

    /* Resize */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    /* Cleanup */
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geo.dispose()
      geo2.dispose()
      mat.dispose()
      mat2.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
