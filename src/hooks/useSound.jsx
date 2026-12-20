import { SoundContext } from "@/components/SoundProvider"
import { useContext } from "react"



export const useSound = () => {
    const context = useContext(SoundContext)

    if (!context) {
        throw new Error("useSound must be used inside a SoundProvider")
    }

    const {
        sound,
        toggleSound,
        playHover,
        playPress,
        playMenuOpen,
        playMenuClose,
    } = context

    return {
        sound,
        toggleSound,
        playHover,
        playPress,
        playMenuOpen,
        playMenuClose,
    }
}