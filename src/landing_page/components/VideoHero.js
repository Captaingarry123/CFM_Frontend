import { useRef, useState } from "react";

const VideoHero = () => {
    const videoRef = useRef(null);
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);
    const [hasEnded, setHasEnded] = useState(false);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
                setHasEnded(false);
            } else {
                videoRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setHasEnded(true);
    };

    const restartVideo = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play();
            setIsPlaying(true);
            setHasEnded(false);
        }
    };

    return (
        <section className="w-full pt-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(8,35,65,0.3)] bg-slate-900 group">
                    <video
                        ref={videoRef}
                        className="w-full h-[80vh] block"
                        autoPlay
                        muted={isMuted}
                        playsInline
                        onEnded={handleEnded}
                        poster="/images/maritime_hero_simple_test_1771157455963.png"
                    >
                        <source src="/images/home_videoo.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Controls Overlay - Top Left */}
                    <div className="absolute top-6 left-6 flex items-center gap-3">
                        {/* Audio Toggle */}
                        <button
                            onClick={toggleMute}
                            className="size-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/50 transition-all shadow-lg"
                            title={isMuted ? "Unmute" : "Mute"}
                        >
                            <span className="material-symbols-outlined text-sm">
                                {isMuted ? "volume_off" : "volume_up"}
                            </span>
                        </button>

                        {/* Play/Pause/Restart Toggle */}
                        <button
                            onClick={hasEnded ? restartVideo : togglePlay}
                            className="size-10 rounded-full bg-white/90 backdrop-blur-sm text-primary flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all"
                            title={hasEnded ? "Restart" : isPlaying ? "Pause" : "Play"}
                        >
                            <span className="material-symbols-outlined text-sm">
                                {hasEnded ? "replay" : isPlaying ? "pause" : "play_arrow"}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoHero;
