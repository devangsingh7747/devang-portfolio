function BackgroundGlow() {
    return (
        <>
        <div
            className="
            fixed
            top-20
            left-10
            w-72
            h-72
            bg-cyan-500/20
            rounded-full
            blur-3xl
            animate-pulse
            -z-10
            "
        />

        <div
            className="
            fixed
            bottom-20
            right-10
            w-96
            h-96
            bg-blue-500/10
            rounded-full
            blur-3xl
            animate-pulse
            -z-10
            "
        />

        <div
            className="
            fixed
            top-1/2
            left-1/2
            w-80
            h-80
            bg-cyan-400/10
            rounded-full
            blur-3xl
            -translate-x-1/2
            -translate-y-1/2
            -z-10
            "
        />
        </>
    );
}

export default BackgroundGlow;