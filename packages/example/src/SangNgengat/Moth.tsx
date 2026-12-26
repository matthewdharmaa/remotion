import React from 'react';

const GOLD = '#d9a75a';

const UPPER_WING =
	'0,0 110,-200 320,-340 530,-380 485,-215 510,-60 405,70 200,115 40,80';
const LOWER_WING =
	'0,40 200,110 395,105 440,260 352,425 235,520 165,405 62,300 10,150';

const Eyespot: React.FC<{
	readonly x: number;
	readonly y: number;
	readonly r: number;
	readonly open: number;
}> = ({x, y, r, open}) => (
	<g transform={`translate(${x} ${y})`}>
		<ellipse rx={r * 1.25} ry={r * 1.1} fill="#150d16" />
		<ellipse rx={r} ry={r * Math.max(0.05, open)} fill="url(#ng-amber)" />
		<ellipse
			rx={r * 0.62}
			ry={r * 0.62 * Math.max(0.05, open)}
			fill="#1a0a10"
		/>
		<ellipse
			cx={-r * 0.2}
			cy={-r * 0.22 * open}
			rx={r * 0.15}
			ry={r * 0.15 * open}
			fill="#ffe9b8"
		/>
	</g>
);

const Wing: React.FC<{readonly eyespots: number}> = ({eyespots}) => (
	<>
		<g>
			<polygon points={LOWER_WING} fill="url(#ng-wing-low)" />
			<polygon
				points="200,110 395,105 440,260 300,230"
				fill="#8a5a4a"
				opacity={0.35}
			/>
			<polygon
				points="440,260 352,425 235,520 300,380"
				fill="#0d0a18"
				opacity={0.55}
			/>
			{[
				[395, 105],
				[440, 260],
				[352, 425],
				[235, 520],
				[165, 405],
			].map(([x, y]) => (
				<line
					key={x}
					x1={20}
					y1={70}
					x2={x}
					y2={y}
					stroke={GOLD}
					strokeWidth={2}
					opacity={0.35}
				/>
			))}
			<Eyespot x={285} y={285} r={42} open={eyespots} />
		</g>
		<g>
			<polygon points={UPPER_WING} fill="url(#ng-wing-up)" />
			<polygon
				points="110,-200 320,-340 530,-380 300,-240"
				fill="#e2b489"
				opacity={0.4}
			/>
			<polygon
				points="530,-380 485,-215 510,-60 405,70 420,-80 415,-230"
				fill="#120d1d"
				opacity={0.6}
			/>
			<polygon
				points="0,0 200,115 405,70 230,20"
				fill="#120d1d"
				opacity={0.35}
			/>
			{[
				[320, -340],
				[530, -380],
				[485, -215],
				[510, -60],
				[405, 70],
			].map(([x, y]) => (
				<line
					key={y}
					x1={20}
					y1={0}
					x2={x}
					y2={y}
					stroke={GOLD}
					strokeWidth={2.5}
					opacity={0.45}
				/>
			))}
			<polyline
				points="135,-178 325,-305 480,-335 445,-210 465,-70 385,42 205,85"
				fill="none"
				stroke={GOLD}
				strokeWidth={5}
				opacity={0.75}
			/>
			<Eyespot x={318} y={-135} r={74} open={eyespots} />
		</g>
	</>
);

const Antenna: React.FC = () => {
	// Quadratic curve with barbs that shrink towards the tip
	const at = (t: number) => {
		const u = 1 - t;
		return [
			u * u * 34 + 2 * u * t * 70 + t * t * 270,
			u * u * -110 + 2 * u * t * -350 + t * t * -400,
		];
	};

	return (
		<>
			{new Array(22).fill(true).map((_, i) => {
				const t = 0.14 + (i / 21) * 0.84;
				const [x, y] = at(t);
				const [x2, y2] = at(t + 0.01);
				const angle = Math.atan2(y2 - y, x2 - x);
				const length = 66 * Math.sin(Math.PI * (0.18 + t * 0.76));
				return [-1, 1].map((side) => (
					<line
						key={`${i}-${side}`}
						x1={x}
						y1={y}
						x2={x + Math.cos(angle + side * 0.95) * length}
						y2={y + Math.sin(angle + side * 0.95) * length}
						stroke={side === -1 ? '#e0b070' : '#94603c'}
						strokeWidth={6}
						strokeLinecap="round"
					/>
				));
			})}
			<path
				d="M34 -110 Q70 -350 270 -400"
				fill="none"
				stroke="#5c3527"
				strokeWidth={10}
				strokeLinecap="round"
			/>
		</>
	);
};

const Ruff: React.FC = () => (
	<>
		{[
			{count: 15, length: 235, color: '#3a2a3c', spread: 1.75},
			{count: 13, length: 185, color: '#8b6250', spread: 1.6},
			{count: 11, length: 135, color: '#d8b690', spread: 1.4},
		].map((row) => (
			<g key={row.color} transform="translate(0 95)">
				{new Array(row.count).fill(true).map((_, i) => {
					const angle = ((i / (row.count - 1)) * 2 - 1) * row.spread;
					const length = row.length * (i % 2 === 0 ? 1 : 0.86);
					return (
						<g key={angle} transform={`rotate(${(angle * 180) / Math.PI})`}>
							<polygon points={`-34,0 0,${length} 0,0`} fill={row.color} />
							<polygon
								points={`34,0 0,${length} 0,0`}
								fill={row.color}
								style={{filter: 'brightness(0.72)'}}
							/>
						</g>
					);
				})}
			</g>
		))}
	</>
);

const Arm: React.FC = () => (
	<>
		<polygon points="105,235 175,265 275,500 250,520" fill="#2b2136" />
		<polygon points="175,265 275,500 262,510" fill="#5a4152" />
		<polygon points="250,490 278,505 66,612 58,590" fill="#8b6250" />
		<polygon points="250,490 58,590 62,600" fill="#d8b690" />
		{[0, 1, 2, 3].map((i) => (
			<polyline
				key={i}
				points={`70,${594 + i * 6} ${44 - i * 3},${566 + i * 22} ${14 + i * 2},${574 + i * 21}`}
				fill="none"
				stroke={i % 2 === 0 ? '#e3c39c' : '#b58a68'}
				strokeWidth={9}
				strokeLinejoin="bevel"
				strokeLinecap="round"
			/>
		))}
	</>
);

export const Bulb: React.FC<{readonly glow: number}> = ({glow}) => (
	<>
		<circle r={330} cy={30} fill="url(#ng-glow)" opacity={glow} />
		<rect x={-20} y={-48} width={40} height={40} fill="#6f5136" />
		<path d="M-20 -36 H20 M-20 -22 H20" stroke="#2a1c17" strokeWidth={5} />
		<path
			d="M-20 -10 C-24 10 -46 20 -46 48 A46 46 0 0 0 46 48 C46 20 24 10 20 -10Z"
			fill="#33414a"
		/>
		<path
			d="M-20 -10 C-24 10 -46 20 -46 48 A46 46 0 0 0 46 48 C46 20 24 10 20 -10Z"
			fill="url(#ng-bulb)"
			opacity={glow}
		/>
		<path
			d="M-10 -8 L-15 42 L-5 28 L5 42 L15 28 L10 -8"
			fill="none"
			stroke={glow > 0.2 ? '#fff6d8' : '#8b6f50'}
			strokeWidth={3.5}
		/>
	</>
);

export const Moth: React.FC<{
	// 0 = folded behind the body, 1 = fully spread
	readonly wings: number;
	readonly eyes: number;
	readonly eyespots: number;
	readonly headTilt: number;
	readonly bulbGlow: number | null;
}> = ({wings, eyes, eyespots, headTilt, bulbGlow}) => (
	<g>
		{[-1, 1].map((side) => (
			<g
				key={side}
				transform={`translate(${side * 60} 260) scale(${side * (0.12 + wings * 0.88)} 1) rotate(${(1 - wings) * 38})`}
			>
				<Wing eyespots={eyespots} />
			</g>
		))}
		<polygon
			points="-130,215 130,215 215,560 250,1050 -250,1050 -215,560"
			fill="url(#ng-robe)"
		/>
		<polygon
			points="0,215 130,215 215,560 250,1050 0,1050"
			fill="#07060f"
			opacity={0.4}
		/>
		{[0, 1, 2, 3, 4].map((i) => (
			<g key={i} opacity={0.85 - i * 0.14} fill="none" stroke={GOLD}>
				<polyline
					points={`${-125 - i * 16},${420 + i * 92} 0,${490 + i * 92} ${125 + i * 16},${420 + i * 92}`}
					strokeWidth={5}
				/>
				<polygon
					points={`0,${510 + i * 92} 13,${530 + i * 92} 0,${550 + i * 92} -13,${530 + i * 92}`}
					strokeWidth={3}
				/>
			</g>
		))}
		<Ruff />
		{bulbGlow === null ? null : (
			<g transform="translate(0 610)">
				<Bulb glow={bulbGlow} />
			</g>
		)}
		{[-1, 1].map((side) => (
			<g key={side} transform={`scale(${side} 1)`}>
				<Arm />
			</g>
		))}
		<g transform={`rotate(${headTilt} 0 140)`}>
			{[-1, 1].map((side) => (
				<g key={side} transform={`scale(${side} 1)`}>
					<Antenna />
				</g>
			))}
			<polygon
				points="0,-150 82,-132 138,-48 108,62 50,135 0,190 -50,135 -108,62 -138,-48 -82,-132"
				fill="url(#ng-mask)"
			/>
			<polygon
				points="0,-150 82,-132 138,-48 108,62 50,135 0,190 0,40"
				fill="#4d2c2a"
				opacity={0.42}
			/>
			<polygon
				points="0,-150 34,-70 0,40 -34,-70"
				fill="#fff0d0"
				opacity={0.55}
			/>
			<polygon points="0,-150 34,-70 0,40" fill="#7c4c38" opacity={0.35} />
			<polygon
				points="-108,62 -50,135 0,190 0,95"
				fill="#5f3330"
				opacity={0.6}
			/>
			<polygon
				points="0,-128 12,-104 0,-80 -12,-104"
				fill="#c93d2b"
				stroke="#3b1512"
				strokeWidth={4}
			/>
			{[-1, 1].map((side) => (
				<g
					key={side}
					transform={`translate(${side * 70} -8) rotate(${side * -20})`}
				>
					<polygon
						points="-50,-52 6,-76 54,-40 52,34 14,80 -40,54"
						fill="#2a1419"
					/>
					<ellipse rx={41} ry={Math.max(2, 55 * eyes)} fill="#0b0710" />
					<ellipse rx={33} ry={46 * eyes} fill="url(#ng-amber)" />
					<ellipse rx={14} ry={35 * eyes} fill="#14060a" />
					<ellipse
						cx={-11}
						cy={-20 * eyes}
						rx={6}
						ry={9 * eyes}
						fill="#fff3cf"
					/>
				</g>
			))}
			{/* Mandibles */}
			<polygon points="0,62 30,96 22,140 0,182 -22,140 -30,96" fill="#12070d" />
			{[-1, 1].map((side) => (
				<g key={side} transform={`scale(${side} 1)`}>
					<polygon points="34,86 52,120 30,168 6,192 20,142" fill="#e8c594" />
					<polygon points="52,120 30,168 6,192 28,140" fill="#7c4c38" />
					<polygon points="25,100 9,108 24,114" fill="#f7e3bd" />
					<polygon points="25,120 8,128 21,136" fill="#f7e3bd" />
				</g>
			))}
		</g>
	</g>
);

export const Defs: React.FC = () => (
	<defs>
		<linearGradient id="ng-wing-up" x1="0" y1="1" x2="1" y2="0">
			<stop offset="0" stopColor="#2c1c33" />
			<stop offset="0.55" stopColor="#7a4a49" />
			<stop offset="1" stopColor="#c58a62" />
		</linearGradient>
		<linearGradient id="ng-wing-low" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#21172e" />
			<stop offset="1" stopColor="#6d4048" />
		</linearGradient>
		<linearGradient id="ng-robe" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#4a3049" />
			<stop offset="0.6" stopColor="#1d1629" />
			<stop offset="1" stopColor="#080a14" />
		</linearGradient>
		<linearGradient id="ng-mask" x1="0" y1="0" x2="0.8" y2="1">
			<stop offset="0" stopColor="#ecd0a2" />
			<stop offset="1" stopColor="#8a5240" />
		</linearGradient>
		<radialGradient id="ng-amber">
			<stop offset="0" stopColor="#fff0b0" />
			<stop offset="0.5" stopColor="#f6a02f" />
			<stop offset="1" stopColor="#a8380f" />
		</radialGradient>
		<radialGradient id="ng-bulb">
			<stop offset="0" stopColor="#fffbe6" />
			<stop offset="1" stopColor="#ffb648" />
		</radialGradient>
		<radialGradient id="ng-glow">
			<stop offset="0" stopColor="#ffc766" stopOpacity="0.85" />
			<stop offset="0.35" stopColor="#f08a2c" stopOpacity="0.3" />
			<stop offset="1" stopColor="#f08a2c" stopOpacity="0" />
		</radialGradient>
	</defs>
);
