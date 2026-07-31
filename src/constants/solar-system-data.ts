export const stars = Array.from({ length: 450 }, (_, i) => ({
    id: i,
    x: Math.random() * 700,
    y: Math.random() * 380,
    r: Math.random() * 1.8 + 0.3,
    opacity: Math.random() * 0.7 + 0.2,
    twinkle: Math.random() * 2,
    speed: Math.random() * 0.35 + 0.12,
}));
export const planets = [
    {
        name: "Mercury",
        rx: 45,
        ry: 18,
        tilt: -8,
        size: 3,
        color: "#B5B5B5",
        speed: 8,
        angle: 15
    },
    {
        name: "Venus",
        rx: 70,
        ry: 30,
        tilt: 4,
        size: 5,
        color: "#D7B46A",
        speed: 12,
        angle: 120
    },
    {
        name: "Earth",
        rx: 100,
        ry: 42,
        tilt: -3,
        size: 6,
        gradient: "url(#earthGradient)",
        speed: 16,
        angle: 230
    },
    {
        name: "Mars",
        rx: 130,
        ry: 58,
        tilt: 6,
        size: 5,
        gradient: "url(#marsGradient)",
        speed: 20,
        angle: 300
    },
    {
        name: "Jupiter",
        rx: 170,
        ry: 78,
        tilt: -5,
        size: 10,
        gradient: "url(#jupiterGradient)",
        speed: 32,
        angle: 80
    },
    {
        name: "Saturn",
        rx: 215,
        ry: 98,
        tilt: 9,
        size: 9,
        gradient: "url(#saturnGradient)",
        speed: 40,
        angle: 160
    },
    {
        name: "Uranus",
        rx: 255,
        ry: 118,
        tilt: -10,
        size: 8,
        color: "#6FD8E8",
        speed: 55,
        angle: 260
    },
    {
        name: "Neptune",
        rx: 300,
        ry: 138,
        tilt: 5,
        size: 8,
        gradient: "url(#neptuneGradient)",
        speed: 70,
        angle: 20
    }
];
