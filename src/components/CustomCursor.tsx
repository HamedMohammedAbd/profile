import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    const cursorX = useSpring(0, { stiffness: 500, damping: 28 })
    const cursorY = useSpring(0, { stiffness: 500, damping: 28 })

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
            cursorX.set(e.clientX - 10)
            cursorY.set(e.clientY - 10)
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <>
            <motion.div
                className="custom-cursor hidden md:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
            />
            <div
                className="custom-cursor-dot hidden md:block"
                style={{
                    left: mousePosition.x - 2,
                    top: mousePosition.y - 2,
                }}
            />
        </>
    )
}
