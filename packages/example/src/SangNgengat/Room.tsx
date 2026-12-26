import React from 'react';
import {Bulb} from './Moth';

const Girl: React.FC<{readonly scared: number; readonly blink: number}> = ({
	scared,
	blink,
}) => (
	<g>
		{/* Hair bun and back hair */}
		<polygon
			points="-150,-150 -120,-205 -60,-215 -25,-170 -50,-110 -115,-100"
			fill="#16202f"
		/>
		<polygon points="-150,-150 -120,-205 -60,-215 -100,-150" fill="#35516a" />
		<polygon points="-30,95 60,80 75,220 -70,220" fill="#8b5140" />
		<polygon points="-30,95 60,80 20,150 -50,200" fill="#5f3435" />
		{/* Face, facing right */}
		<path
			d="M-60 -95 L45 -115 L98 -70 L104 -18 L136 28 L108 42 L112 62 L102 72 L108 88 L88 118 L38 122 L-50 70 Z"
			fill="url(#rm-skin)"
		/>
		<polygon
			points="-50,70 38,122 88,118 40,70 10,10"
			fill="#6d3b39"
			opacity={0.5}
		/>
		<polygon
			points="104,-18 136,28 108,42 92,16"
			fill="#f2b88e"
			opacity={0.7}
		/>
		<ellipse cx={-22} cy={22} rx={17} ry={25} fill="#a9674f" />
		<path
			d="M-28 12 Q-12 14 -20 34"
			stroke="#5f3435"
			strokeWidth={4}
			fill="none"
		/>
		{/* Hair */}
		<polygon
			points="-90,60 -118,-30 -95,-125 -20,-172 60,-158 108,-104 100,-58 62,-92 10,-80 2,-18 -30,-8 -44,60 -66,110"
			fill="#121b2a"
		/>
		<polygon
			points="-95,-125 -20,-172 60,-158 -10,-130 -70,-60"
			fill="#2f4a63"
		/>
		<polygon points="62,-92 100,-58 98,-24 80,-60" fill="#0d1420" />
		{/* Eye, brow, mouth */}
		<g transform="translate(74 -8)">
			<ellipse rx={20} ry={(9 + scared * 9) * blink} fill="#f4efe2" />
			<ellipse
				cx={8}
				rx={8 - scared * 2.5}
				ry={(8 + scared) * blink}
				fill="#150d12"
			/>
			<path
				d={`M-22 ${-6 - scared * 6} L20 ${-11 - scared * 7}`}
				stroke="#150d12"
				strokeWidth={6}
			/>
			<path
				d={`M-24 ${-27 - scared * 10} L20 ${-30 - scared * 18}`}
				stroke="#121b2a"
				strokeWidth={8}
			/>
		</g>
		<ellipse cx={95} cy={76} rx={12} ry={3 + scared * 11} fill="#3b1519" />
	</g>
);

export const Room: React.FC<{
	readonly light: number;
	readonly bulbSwing: number;
	readonly scared: number;
	readonly blink: number;
	readonly breathing: number;
	readonly windowEyes: number;
	readonly pull: number;
	readonly behindBed: React.ReactNode;
}> = ({
	light,
	bulbSwing,
	scared,
	blink,
	breathing,
	windowEyes,
	pull,
	behindBed,
}) => (
	<g>
		<defs>
			<linearGradient id="rm-wall" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#0a1b2b" />
				<stop offset="1" stopColor="#17405a" />
			</linearGradient>
			<linearGradient id="rm-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#2f7196" />
				<stop offset="1" stopColor="#8cc7d2" />
			</linearGradient>
			<linearGradient id="rm-wood" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stopColor="#43282b" />
				<stop offset="1" stopColor="#1b1119" />
			</linearGradient>
			<linearGradient id="rm-blanket" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#7f9fba" />
				<stop offset="0.45" stopColor="#35506f" />
				<stop offset="1" stopColor="#0b1626" />
			</linearGradient>
			<linearGradient id="rm-skin" x1="1" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#eeb089" />
				<stop offset="1" stopColor="#9a5c4c" />
			</linearGradient>
			<radialGradient
				id="rm-light"
				gradientUnits="userSpaceOnUse"
				cx="640"
				cy="470"
				r="1150"
			>
				<stop offset="0" stopColor="#ffbd5c" stopOpacity="0.5" />
				<stop offset="0.4" stopColor="#d9782c" stopOpacity="0.26" />
				<stop offset="1" stopColor="#6b2a1a" stopOpacity="0" />
			</radialGradient>
			<clipPath id="rm-window">
				<rect x={90} y={330} width={400} height={600} />
			</clipPath>
		</defs>
		<rect x={-300} y={-300} width={1700} height={1700} fill="url(#rm-wall)" />
		{new Array(13).fill(true).map((_, i) => (
			<rect
				key={i}
				x={-200 + i * 120}
				y={-300}
				width={i % 2 === 0 ? 5 : 60}
				height={1600}
				fill="#051019"
				opacity={i % 2 === 0 ? 0.6 : 0.14}
			/>
		))}
		<rect x={-300} y={190} width={1700} height={44} fill="#081622" />
		<rect
			x={-300}
			y={190}
			width={1700}
			height={6}
			fill="#3e6f88"
			opacity={0.5}
		/>

		{/* Window with something outside */}
		<g clipPath="url(#rm-window)">
			<rect x={90} y={330} width={400} height={600} fill="url(#rm-sky)" />
			<circle cx={390} cy={450} r={74} fill="#dcefe2" opacity={0.85} />
			<polygon
				points="90,930 90,700 160,750 210,650 270,760 340,690 400,780 490,720 490,930"
				fill="#1c4a60"
			/>
			<polygon
				points="90,930 90,820 200,790 330,850 490,800 490,930"
				fill="#0f2c40"
			/>
			<g opacity={Math.min(1, windowEyes * 1.6)}>
				<polygon
					points="150,930 185,690 215,590 288,545 360,590 392,690 430,930"
					fill="#0a1220"
				/>
				<path
					d="M255 570 Q235 450 150 425 M321 570 Q341 450 426 425"
					stroke="#0a1220"
					strokeWidth={24}
					strokeDasharray="9 5"
					fill="none"
				/>
				{[-1, 1].map((side) => (
					<g
						key={side}
						transform={`translate(${288 + side * 36} 655) rotate(${side * -20})`}
					>
						<circle r={62} fill="url(#ng-glow)" opacity={windowEyes * 0.8} />
						<ellipse rx={18} ry={26 * windowEyes} fill="url(#ng-amber)" />
						<ellipse rx={6} ry={19 * windowEyes} fill="#14060a" />
					</g>
				))}
			</g>
		</g>
		<path
			d="M90 330 H490 V930 H90Z M290 330 V930 M90 610 H490"
			fill="none"
			stroke="#0a1a28"
			strokeWidth={22}
		/>
		<path
			d="M101 341 V919 M301 341 V919"
			stroke="#4f8ba5"
			strokeWidth={3}
			opacity={0.6}
		/>
		<rect x={60} y={930} width={460} height={34} fill="#0b1b2a" />
		<polygon
			points="20,290 150,290 128,560 88,760 104,1000 20,1000"
			fill="#173f63"
		/>
		<polygon points="60,290 92,290 78,620 52,1000 38,1000" fill="#0c2743" />
		<polygon
			points="560,290 440,290 462,560 500,760 486,1000 560,1000"
			fill="#173f63"
		/>
		<polygon
			points="520,290 494,290 508,620 526,1000 540,1000"
			fill="#0c2743"
		/>
		<rect x={0} y={276} width={584} height={18} fill="#5a3b2c" />

		{/* Wardrobe */}
		<rect x={730} y={420} width={420} height={880} fill="url(#rm-wood)" />
		<polygon points="705,420 1150,420 1150,380 725,380" fill="#50302e" />
		{[755, 950].map((x) => (
			<g key={x} fill="none" stroke="#754a37" strokeWidth={5} opacity={0.7}>
				<rect x={x} y={455} width={170} height={350} />
				<rect x={x} y={845} width={170} height={400} />
			</g>
		))}
		<circle cx={934} cy={826} r={13} fill="#c08a4b" />

		{/* Floor */}
		<rect x={-300} y={1290} width={1700} height={1000} fill="#0d1520" />
		{new Array(15).fill(true).map((_, i) => (
			<line
				key={i}
				x1={540 + (i - 7) * 105}
				y1={1290}
				x2={540 + (i - 7) * 320}
				y2={2100}
				stroke="#253848"
				strokeWidth={4}
				opacity={0.5}
			/>
		))}

		{behindBed}

		{/* Hanging bulb and pull string */}
		<g transform={`rotate(${bulbSwing} 640 -100)`}>
			<line
				x1={640}
				y1={-300}
				x2={640}
				y2={420}
				stroke="#05080e"
				strokeWidth={7}
			/>
			<g transform="translate(640 455)">
				<path
					d={`M26 -30 Q34 80 30 ${210 + pull * 34}`}
					fill="none"
					stroke="#b08a5c"
					strokeWidth={3}
				/>
				<polygon
					points={`30,${206 + pull * 34} 39,${226 + pull * 34} 30,${246 + pull * 34} 21,${226 + pull * 34}`}
					fill="#d9a75a"
				/>
				<Bulb glow={light} />
			</g>
		</g>

		{/* Bed */}
		<polygon points="-200,930 40,900 60,1500 -200,1500" fill="url(#rm-wood)" />
		<polygon
			points="20,1080 130,985 300,1000 380,1090 330,1200 30,1210"
			fill="#a9c0cf"
		/>
		<polygon points="20,1080 130,985 180,1100 30,1210" fill="#6d8ba4" />
		<g
			transform={`translate(300 ${985 - breathing * 5}) rotate(${-4 - scared * 5}) scale(1.05)`}
		>
			<Girl scared={scared} blink={blink} />
		</g>
		<g transform={`translate(0 ${-breathing * 7})`}>
			<polygon
				points="-200,1240 60,1165 150,1190 235,1130 330,1175 440,1120 500,1185 640,1150 760,1215 900,1190 1010,1290 1060,1700 -200,1700"
				fill="url(#rm-blanket)"
			/>
			<polygon
				points="235,1130 330,1175 300,1290 180,1260"
				fill="#b5cbd8"
				opacity={0.5}
			/>
			<polygon
				points="440,1120 500,1185 470,1330 380,1220"
				fill="#1d3049"
				opacity={0.75}
			/>
			<polygon
				points="640,1150 760,1215 720,1360 560,1260"
				fill="#a4bdcf"
				opacity={0.3}
			/>
			<polygon
				points="900,1190 1010,1290 960,1450 830,1300"
				fill="#14233a"
				opacity={0.7}
			/>
			<polygon
				points="60,1165 150,1190 130,1360 0,1290"
				fill="#1d3049"
				opacity={0.55}
			/>
		</g>

		{/* Darkness, then warm light on top */}
		<rect
			x={-300}
			y={-300}
			width={1700}
			height={2600}
			fill="#030a18"
			opacity={(1 - light) * 0.42}
		/>
		<rect
			x={-300}
			y={-300}
			width={1700}
			height={2600}
			fill="url(#rm-light)"
			opacity={light}
			style={{mixBlendMode: 'screen'}}
		/>
	</g>
);
