import { useState, useEffect } from 'react'

export function useTypewriter(words: string[], typingSpeed = 150, deletingSpeed = 100, pauseTime = 2000) {
    const [index, setIndex] = useState(0)
    const [subIndex, setSubIndex] = useState(0)
    const [reverse, setReverse] = useState(false)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        if (isPaused) {
            const timeout = setTimeout(() => setIsPaused(false), pauseTime)
            return () => clearTimeout(timeout)
        }

        if (subIndex === words[index].length + 1 && !reverse) {
            setReverse(true)
            setIsPaused(true)
            return
        }

        if (subIndex === 0 && reverse) {
            setReverse(false)
            setIndex((prev) => (prev + 1) % words.length)
            return
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1))
        }, reverse ? deletingSpeed : typingSpeed)

        return () => clearTimeout(timeout)
    }, [subIndex, index, reverse, words, typingSpeed, deletingSpeed, pauseTime, isPaused])

    return words[index].substring(0, subIndex)
}
