import { stars, planets } from "../../constants/solar-system-data";
import { useEffect, useRef, useState } from "react";

export default function RetroSolarSystem() {

    const timeRef = useRef(0);
    const [, forceRender] = useState(0);
    const [clock, setClock] = useState(new Date());
    const [shootingStars, setShootingStars] = useState([
        {
            id: 0,
            start: performance.now(),
            delay: Math.random() * 1200,
            startY: -60,
            speed: 1000,
            trail: 60,
        },
    ]);

    useEffect(() => {

        let frame: number;

        const animate = () => {
            timeRef.current = performance.now() / 1000;

            forceRender((value) => (value + 1) % 1000);

            frame = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(frame);

    }, []);
useEffect(() => {

    const interval = setInterval(() => {

        setShootingStars([
            {
                id: Date.now(),
                start: performance.now(),
                delay: Math.random() * 1200,
                startY: -60 + Math.random() * 100,
                speed: 900 + Math.random() * 300,
                trail: 50 + Math.random() * 25,
            },
        ]);

    }, 1800);

    return () => clearInterval(interval);

}, []);

useEffect(() => {

    const interval = setInterval(() => {

        setClock(new Date());

    }, 1000);

    return () => clearInterval(interval);

}, []);
const formattedTime = clock.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
});
    return (
        <div className="solar-window">

            <div className="solar-header">

                <span>SOLAR.SYS</span>

                <span className="solar-clock">
                    {formattedTime}
                </span>

                <span className="solar-live">
                    <span className="live-dot"></span>
                    LIVE
                </span>

            </div>

            <div className="solar-space">

                <svg
                    className="solar-svg"
                    viewBox="0 0 700 380"
                >

                    <defs>

                        {/* Sun */}

                        <radialGradient id="sunGlow">
                            <stop offset="0%" stopColor="#fff5b5" />
                            <stop offset="45%" stopColor="#ffd34d" />
                            <stop offset="100%" stopColor="#ff9800" />
                        </radialGradient>

                        <filter id="sunBlur">
                            <feGaussianBlur stdDeviation="10" />
                        </filter>

                        {/* Earth */}

                        <radialGradient id="earthGradient">
                            <stop offset="0%" stopColor="#9EE8FF" />
                            <stop offset="45%" stopColor="#3D8CFF" />
                            <stop offset="100%" stopColor="#103D9E" />
                        </radialGradient>

                        {/* Mars */}

                        <radialGradient id="marsGradient">
                            <stop offset="0%" stopColor="#FFBE8B" />
                            <stop offset="45%" stopColor="#D86A34" />
                            <stop offset="100%" stopColor="#7C2D12" />
                        </radialGradient>

                        {/* Jupiter */}

                        <linearGradient
                            id="jupiterGradient"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                        >
                            <stop offset="0%" stopColor="#F0C28C" />
                            <stop offset="20%" stopColor="#C58C55" />
                            <stop offset="40%" stopColor="#F2D2A2" />
                            <stop offset="60%" stopColor="#B97845" />
                            <stop offset="100%" stopColor="#8C5A36" />
                        </linearGradient>

                        {/* Saturn */}

                        <radialGradient id="saturnGradient">
                            <stop offset="0%" stopColor="#F6E2A6" />
                            <stop offset="100%" stopColor="#B89B4D" />
                        </radialGradient>

                        {/* Neptune */}

                        <radialGradient id="neptuneGradient">
                            <stop offset="0%" stopColor="#9CC4FF" />
                            <stop offset="100%" stopColor="#2453FF" />
                        </radialGradient>
                        <clipPath id="frontOrbit">

                            <rect
                                x="350"
                                y="0"
                                width="350"
                                height="380"
                            />

                        </clipPath>

                        <clipPath id="backOrbit">

                            <rect
                                x="0"
                                y="0"
                                width="350"
                                height="380"
                            />

                        </clipPath>

                    </defs>

                    {/* Background */}

                    <rect
                        width="700"
                        height="380"
                        fill="#030303"
                    />

                    {/* Nebula */}

                    <ellipse
                        cx="180"
                        cy="120"
                        rx="180"
                        ry="90"
                        fill="#203060"
                        opacity=".10"
                    />

                    <ellipse
                        cx="520"
                        cy="280"
                        rx="160"
                        ry="80"
                        fill="#402060"
                        opacity=".08"
                    />
                    <ellipse
                        cx="600"
                        cy="70"
                        rx="120"
                        ry="45"
                        fill="#3b3d72"
                        opacity=".05"
                    />

                    <ellipse
                        cx="90"
                        cy="310"
                        rx="100"
                        ry="50"
                        fill="#22334f"
                        opacity=".05"
                    />

                    {/* Stars */}

                    {stars.map((star) => (
                        <circle
                            key={star.id}
                            cx={star.x}
                            cy={star.y}
                            r={
                                star.id % 30 === 0
                                    ? star.r * 2.3
                                    : star.r
                            }
                            fill={
                                star.id % 18 === 0
                                    ? "#9bd7ff"
                                    : star.id % 25 === 0
                                    ? "#ffdba3"
                                    : "white"
                            }
                            opacity={
                                star.opacity *
                                (
                                    0.82 +
                                    0.18 *
                                    Math.sin(
                                        timeRef.current * star.speed + star.twinkle
                                    )
                                )
                            }
                            filter={
                                star.id % 30 === 0
                                    ? "url(#sunBlur)"
                                    : undefined
                            }
                        />
                    ))}
                {shootingStars.map((star) => {

                    const progress =
                    ((performance.now() - star.start - star.delay) % star.speed) /
                    star.speed;

                    if (progress < 0) return null;

                   const x = -120 + progress * 980;

                   const y = star.startY + progress * 520;

                    return (

                        <g key={star.id}>

                            <line
                                x1={x}
                                y1={y}
                                x2={x - star.trail}
                                y2={y - star.trail * 0.5}
                                stroke="white"
                                strokeOpacity=".18"
                                strokeWidth="1.2"
                            />
                            <line
                                x1={x}
                                y1={y}
                                x2={x - star.trail}
                                y2={y - star.trail * .5}
                                stroke="white"
                                strokeWidth="5"
                                strokeOpacity=".04"
                            />

                            <g>

                                <circle
                                    cx={x}
                                    cy={y}
                                    r="6"
                                    fill="white"
                                    opacity=".12"
                                />

                                <circle
                                    cx={x}
                                    cy={y}
                                    r="3"
                                    fill="white"
                                    opacity=".35"
                                />

                                <circle
                                    cx={x}
                                    cy={y}
                                    r="1.8"
                                    fill="white"
                                />

                            </g>

                        </g>

                    );

                })}
            <g
                transform={`
                    translate(
                        ${Math.sin(timeRef.current * 0.08) * 2},
                        ${Math.cos(timeRef.current * 0.11) * 1.5}
                    )
                `}
            >
                    {/* Orbit Paths */}

                    <g
                        className="orbits-back"
                        clipPath="url(#backOrbit)"
                    >

                        {planets.map((planet) => (
                            <ellipse
                                key={`${planet.name}-orbit`}
                                cx="350"
                                cy="190"
                                rx={planet.rx}
                                ry={planet.ry}
                                fill="none"
                                stroke="white"
                                strokeOpacity="0.14"
                                strokeDasharray="3 6"
                                transform={`rotate(${planet.tilt} 350 190)`}
                            />
                        ))}

                    </g>
                    {/* Planets */}

                    <g className="planet-layer">

                        {planets.map((planet) => {

                            const angle =
                            ((planet.angle + timeRef.current * planet.speed * 0.5) * Math.PI) / 180;

                            const orbitX = planet.rx * Math.cos(angle);
                            const orbitY = planet.ry * Math.sin(angle);

                            const tilt = (planet.tilt * Math.PI) / 180;

                            const x =
                                350 +
                                orbitX * Math.cos(tilt) -
                                orbitY * Math.sin(tilt);

                            const y =
                                190 +
                                orbitX * Math.sin(tilt) +
                                orbitY * Math.cos(tilt);

                            return (
                                <g key={planet.name}>

                                    {/* Planet */}
                                    {planet.name !== "Jupiter" &&
                                     planet.name !== "Saturn" && (
                                        <g>

                                            {/* Planet */}

                                            <circle
                                                cx={x}
                                                cy={y}
                                                r={planet.size}
                                                fill={planet.gradient ?? planet.color}
                                            />

                                            {/* Shadow */}

                                            <ellipse
                                                cx={x + planet.size * 0.28}
                                                cy={y + planet.size * 0.18}
                                                rx={planet.size * 0.72}
                                                ry={planet.size * 0.82}
                                                fill="black"
                                                opacity=".18"
                                            />

                                            {/* Highlight */}

                                            <circle
                                                cx={x - planet.size * 0.35}
                                                cy={y - planet.size * 0.35}
                                                r={planet.size * 0.25}
                                                fill="white"
                                                opacity=".30"
                                            />

                                        </g>
                                    )}

                                    {planet.name === "Jupiter" && (

                                        <g>

                                            {/* Planet */}

                                            <circle
                                                cx={x}
                                                cy={y}
                                                r={planet.size}
                                                fill="url(#jupiterGradient)"
                                            />

                                            {/* Bands */}

                                            <line
                                                x1={x-planet.size}
                                                x2={x+planet.size}
                                                y1={y-4}
                                                y2={y-4}
                                                stroke="#B77B4B"
                                                strokeWidth="1"
                                            />

                                            <line
                                                x1={x-planet.size}
                                                x2={x+planet.size}
                                                y1={y}
                                                y2={y}
                                                stroke="#E9C596"
                                                strokeWidth="1"
                                            />

                                            <line
                                                x1={x-planet.size}
                                                x2={x+planet.size}
                                                y1={y+4}
                                                y2={y+4}
                                                stroke="#A66A42"
                                                strokeWidth="1"
                                            />

                                            {/* Great Red Spot */}

                                            <ellipse
                                                cx={x+3}
                                                cy={y+2}
                                                rx="2"
                                                ry="1"
                                                fill="#C95A42"
                                            />

                                        </g>

                                    )}
                                {planet.name === "Saturn" && (

                                    <g>

                                        {/* Back Ring */}

                                        <ellipse
                                            cx={x}
                                            cy={y}
                                            rx={planet.size + 6}
                                            ry={planet.size * 0.45}
                                            fill="none"
                                            stroke="#CBB88A"
                                            strokeWidth="1.4"
                                            opacity=".35"
                                            transform={`rotate(-25 ${x} ${y})`}
                                        />

                                        {/* Planet */}

                                        <circle
                                            cx={x}
                                            cy={y}
                                            r={planet.size}
                                            fill="url(#saturnGradient)"
                                        />

                                        {/* Front Ring */}

                                        <ellipse
                                            cx={x}
                                            cy={y}
                                            rx={planet.size + 6}
                                            ry={planet.size * 0.45}
                                            fill="none"
                                            stroke="#F0DEB2"
                                            strokeWidth="2.1"
                                            transform={`rotate(-25 ${x} ${y})`}
                                        />
                                        <ellipse
                                            cx={x}
                                            cy={y}
                                            rx={planet.size + 10}
                                            ry={planet.size * .55}
                                            fill="none"
                                            stroke="#9D8A60"
                                            strokeWidth=".8"
                                            opacity=".5"
                                            transform={`rotate(-25 ${x} ${y})`}
                                        />

                                    </g>

                                )}

                                    {/* Earth Details */}
                                    {planet.name === "Earth" && (
                                        <>
                                            {/* Continents */}
                                            <path
                                                d={`
                                                    M ${x - 2} ${y - 1}
                                                    q 2 -2 4 0
                                                    q -1 2 -3 2
                                                    z
                                                `}
                                                fill="#46C66B"
                                            />

                                            <path
                                                d={`
                                                    M ${x + 1} ${y + 2}
                                                    q 1 -1 2 0
                                                    q -1 2 -2 1
                                                    z
                                                `}
                                                fill="#3FAF55"
                                            />

                                            {/* Clouds */}
                                            <circle
                                                cx={x - 1}
                                                cy={y - 3}
                                                r="0.8"
                                                fill="white"
                                                opacity=".8"
                                            />
                                            <ellipse
                                                cx={x}
                                                cy={y}
                                                rx={planet.size}
                                                ry={planet.size}
                                                fill="none"
                                                stroke="#ffffff"
                                                strokeOpacity=".08"
                                            />

                                            <circle
                                                cx={x + 2}
                                                cy={y + 1}
                                                r="0.7"
                                                fill="white"
                                                opacity=".7"
                                            />
                                            {/* Moon */}

                                            <g
                                                transform={`
                                                    rotate(${timeRef.current * 90} ${x} ${y})
                                                `}
                                            >

                                                <circle
                                                    cx={x + planet.size + 5}
                                                    cy={y}
                                                    r="1.4"
                                                    fill="#d8d8d8"
                                                />

                                            </g>
                                        </>

                                    )}

                                </g>
                            );

                        })}

                    </g>

                    {/* Sun Glow */}

                    <circle
                        cx="350"
                        cy="190"
                        r="26"
                        fill="#ffb300"
                        opacity=".25"
                        filter="url(#sunBlur)"
                    />

                    {/* Sun */}

                    <circle
                        className="sun-core"
                        cx="350"
                        cy="190"
                        r={11 + Math.sin(timeRef.current * 1.2) * 0.5}
                        fill="url(#sunGlow)"
                    />
                    <circle
                        cx="350"
                        cy="190"
                        r={22 + Math.sin(timeRef.current * 0.8)}
                        fill="#ffcc33"
                        opacity=".05"
                    />

                    <circle
                        cx="350"
                        cy="190"
                        r={18 + Math.sin(timeRef.current * 0.9)}
                        fill="#ffcc33"
                        opacity=".08"
                    />

                    <g transform={`rotate(${timeRef.current * 4} 350 190)`}>

                        <circle
                            cx="350"
                            cy="190"
                            r="16"
                            fill="none"
                            stroke="#ffcb4a"
                            strokeOpacity=".18"
                            strokeWidth="1"
                            strokeDasharray="3 6"
                        />

                        <circle
                            cx="350"
                            cy="190"
                            r="20"
                            fill="none"
                            stroke="#ffcb4a"
                            strokeOpacity=".08"
                            strokeWidth=".8"
                            strokeDasharray="2 8"
                        />
                        <circle
                            cx="350"
                            cy="190"
                            r="27"
                            fill="none"
                            stroke="#ff9900"
                            strokeOpacity=".05"
                            strokeWidth=".7"
                            strokeDasharray="1 9"
                        />
                        <g
                            className="orbits-front"
                            clipPath="url(#frontOrbit)"
                        >

                            {planets.map((planet) => (

                                <ellipse
                                    key={`${planet.name}-front`}
                                    cx="350"
                                    cy="190"
                                    rx={planet.rx}
                                    ry={planet.ry}
                                    fill="none"
                                    stroke="white"
                                    strokeOpacity="0.14"
                                    strokeDasharray="3 6"
                                    transform={`rotate(${planet.tilt} 350 190)`}
                                />

                            ))}

                        </g>

                    </g>
                    </g>

                </svg>

            </div>

        </div>
    );
}