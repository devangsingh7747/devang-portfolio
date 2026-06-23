import Particles from "@tsparticles/react";

function ParticlesBackground() {
    return (
        <Particles
        id="tsparticles"
        options={{
            fpsLimit: 60,

            particles: {
            color: {
                value: "#00e5ff",
            },

            links: {
                color: "#00e5ff",
                distance: 150,
                enable: true,
                opacity: 0.15,
                width: 1,
            },

            move: {
                enable: true,
                speed: 1,
            },

            number: {
                value: 200,
            },

            opacity: {
                value: 0.3,
            },

            size: {
                value: {
                min: 5,
                max: 10,
                },
            },
            },

            detectRetina: true,
        }}
        className="fixed inset-0 z-50"
        />
    );
}

export default ParticlesBackground;