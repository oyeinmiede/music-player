import { useState, useRef, useEffect } from "react"
import { FaPlay, FaPause, FaForward, FaBackward } from "react-icons/fa"
import songs from '../data/songs'

const MusicPlayer = ({ currentIndex, setCurrentIndex }) => {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [volume, setVolume] = useState(1)
    const [shuffle, setShuffle] = useState(false)
    const [repeat, setRepeat] = useState(false)

    const audioRef = useRef(null)

    const currentSong = songs[currentIndex]

    const togglePlay = () => {
        if (!audioRef.current) return
        if (isPlaying) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }

    const nextSong = () => {
        if (shuffle) {
            const randomIndex = Math.floor(Math.random() * songs.length)
            setCurrentIndex(randomIndex)
        } else {
            setCurrentIndex((prev) => (prev + 1) % songs.length)
        }
    }

    const prevSong = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? songs.length - 1 : prev - 1
        )
        setIsPlaying(false)
    }

    const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime)
    }

    const progress = duration
        ? (currentTime / duration) * 100
        : 0

    const handleSeek = (e) => {
        const bar = e.currentTarget
        const clickX = e.nativeEvent.offsetX
        const width = bar.clientWidth

        const newTime = (clickX / width) * duration
        audioRef.current.currentTime = newTime
        setCurrentTime(newTime)
    }

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.load()
            if (isPlaying) {
                audioRef.current.play()
            }
        }
    }, [currentIndex])

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume
        }
    }, [volume])

    useEffect(() => {
        const audio = audioRef.current
        const handleEnd = () => {
            if (repeat) {
                audioRef.current.currentTime = 0
                audioRef.current.play()
            } else {
                nextSong()
            }
        }
        audio.addEventListener('ended', handleEnd)
        return () => {
            audio.addEventListener('ended', handleEnd)
        }
    }, [])

    useEffect(() => {
        const handleKey = (e) => {
            if (e.code === 'Space') {
                e.preventDefault()
                togglePlay()
            }
            if (e.code === "ArrowRight") {
                nextSong()
            }
            if (e.code === "ArrowLeft") {
                prevSong()
            }
        }
        window.addEventListener('keydown', handleKey)
        return () => window.addEventListener('keydown', handleKey)
    }, [isPlaying])

    return (
        <div className="music-player">
            <div className="player-card">
                <audio
                    src={currentSong.audio}
                    ref={audioRef}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={() => setDuration(audioRef.current.duration)}
                />
                <div className="album-cover">
                    <img src={currentSong.cover} alt="album" />
                </div>
                <div className="song-info">
                    <h2>{currentSong.title}</h2>
                    <p>{currentSong.artist}</p>
                </div>
                <div className="progress-section">
                    <div className="progress-bar" onClick={handleSeek}>
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="time">
                        <span>{Math.floor(currentTime)}s</span>
                        <span>{currentSong.duration}</span>
                    </div>
                </div>
                <div className="controls">
                    <button onClick={prevSong}><FaBackward /></button>
                    <button onClick={togglePlay} className="play-btn">
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                    <button onClick={nextSong}><FaForward /></button>
                </div>
                <div className="extra-controls">
                    <button onClick={() => setShuffle(!shuffle)}>
                        Shuffle
                    </button>

                    <button onClick={() => setRepeat(!repeat)}>
                        Repeat
                    </button>
                    
                    <div className="volume">
                        🔊
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={(e) => setVolume(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MusicPlayer
