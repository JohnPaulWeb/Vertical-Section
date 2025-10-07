"use client"

import { useEffect } from "react"


interface ScrollProps {
    targetRef: React.RefObject<HTMLElement>
}

const Scroll: React.FC<ScrollProps> = ({ targetRef }) => {
    useEffect(() => {
        const style = document.createElement("style")
        style.textContent = ` 
        @keyframes mouse-wheel {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(6px); opacity: 0; }
        }
        @keyframes mouse-scroll {
            0% {opacity: 0; }
            50% {opacity: 0.5; }
            100% {opacity: 1; }
        }    
        `
        document.head.appendChild(style)
        return () => {
            document.head.removeChild(style)
        }
    }, [])
    const handleClick = () => {
        targetRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div className="absolute bottom-8"></div>
    )
}