import {loadFont} from '@remotion/google-fonts/Gelasio';
import {Audio} from '@remotion/media';
import React from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	random,
	Sequence,
	staticFile,
	useCurrentFrame,
} from 'remotion';
import {Defs, Moth} from './Moth';
import {Room} from './Room';

const {fontFamily} = loadFont('normal', {
	weights: ['700'],
	subsets: ['latin'],
});

const clamp = {
	extrapolateLeft: 'clamp',
	extrapolateRight: 'clamp',
} as const;
const smooth = {...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1)};
const spring = {...clamp, easing: Easing.out(Easing.back(1.4))};

const blinkAt = (frame: number, at: number) =>
	interpolate(frame, [at, at + 3, at + 6], [1, 0.05, 1], clamp);

const Stage: React.FC<{
	readonly zoom: number;
	readonly focusX: number;
	readonly focusY: number;
	readonly children: React.ReactNode;
}> = ({zoom, focusX, focusY, children}) => {
	const frame = useCurrentFrame();
	return (
		<svg viewBox="0 0 1080 1920" style={{width: '100%', height: '100%'}}>
			<Defs />
			<g
				transform={`translate(${540 + Math.sin(frame / 31) * 5} ${820 + Math.cos(frame / 37) * 5}) scale(${zoom}) translate(${-focusX} ${-focusY})`}
			>
				{children}
			</g>
		</svg>
	);
};

const LightsOut: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Stage
			zoom={interpolate(frame, [0, 120], [1.04, 1.13], clamp)}
			focusX={540}
			focusY={820}
		>
			<Room
				light={interpolate(
					frame,
					[56, 58, 61, 64, 67, 72, 74, 77, 79],
					[1, 0.25, 0.9, 0.15, 0.7, 0.8, 0.1, 0.35, 0],
					clamp,
				)}
				bulbSwing={Math.sin(frame / 14) * 2.2}
				scared={interpolate(frame, [80, 92], [0, 0.45], smooth)}
				blink={blinkAt(frame, 34)}
				breathing={Math.sin(frame / 16)}
				windowEyes={0}
				pull={0}
				behindBed={null}
			/>
		</Stage>
	);
};

const SomethingOutside: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Stage
			zoom={interpolate(frame, [0, 120], [1.5, 1.68], smooth)}
			focusX={385}
			focusY={800}
		>
			<Room
				light={0}
				bulbSwing={Math.sin(frame / 18) * 1.2}
				scared={0.4}
				blink={blinkAt(frame, 22)}
				breathing={Math.sin(frame / 13)}
				windowEyes={interpolate(
					frame,
					[58, 70, 98, 101, 104],
					[0, 1, 1, 0.05, 1],
					clamp,
				)}
				pull={0}
				behindBed={null}
			/>
		</Stage>
	);
};

const Tree: React.FC<{
	readonly x: number;
	readonly y: number;
	readonly size: number;
	readonly color: string;
	readonly shade: string;
}> = ({x, y, size, color, shade}) => (
	<g transform={`translate(${x} ${y}) scale(${size})`}>
		<polygon points="-26,0 26,0 34,900 -40,900" fill={shade} />
		{[0, 1, 2, 3, 4].map((i) => (
			<g
				key={i}
				transform={`translate(0 ${440 - i * 190}) scale(${1 - i * 0.14})`}
			>
				<polygon
					points="0,-330 235,90 90,60 40,110 -50,65 -130,105 -235,80"
					fill={color}
				/>
				<polygon
					points="0,-330 235,90 90,60 40,110 10,-60"
					fill={shade}
					opacity={0.7}
				/>
			</g>
		))}
	</g>
);

const Forest: React.FC = () => {
	const frame = useCurrentFrame();
	const push = interpolate(frame, [0, 180], [0, 1], smooth);
	const wings =
		interpolate(frame, [62, 92], [0, 1], spring) + Math.sin(frame / 7) * 0.025;
	return (
		<Stage zoom={1 + push * 0.08} focusX={540} focusY={820}>
			<defs>
				<radialGradient id="fr-sky" cx="0.5" cy="0.4" r="0.7">
					<stop offset="0" stopColor="#7fb0a8" />
					<stop offset="0.4" stopColor="#24565f" />
					<stop offset="1" stopColor="#061a24" />
				</radialGradient>
				<linearGradient id="fr-mist" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#5b9b9d" stopOpacity="0" />
					<stop offset="1" stopColor="#5b9b9d" stopOpacity="0.4" />
				</linearGradient>
			</defs>
			<rect x={-200} y={-200} width={1500} height={2400} fill="url(#fr-sky)" />
			<circle cx={540} cy={610} r={330} fill="#cfe5cf" opacity={0.24} />
			{[90, 300, 800, 1010].map((x, i) => (
				<Tree
					key={x}
					x={540 + (x - 540) * (1 + push * 0.03)}
					y={650 + (i % 2) * 60}
					size={0.75}
					color="#245560"
					shade="#1b4853"
				/>
			))}
			<rect x={-200} y={500} width={1500} height={900} fill="url(#fr-mist)" />
			{[30, 1050].map((x) => (
				<Tree
					key={x}
					x={540 + (x - 540) * (1 + push * 0.1)}
					y={420}
					size={1.5}
					color="#123944"
					shade="#0b2832"
				/>
			))}
			<polygon
				points="-200,1340 200,1290 540,1330 900,1285 1300,1340 1300,2200 -200,2200"
				fill="#0a1f29"
			/>
			<g
				transform={`translate(540 ${interpolate(frame, [0, 60], [860, 750], smooth) + Math.sin(frame / 15) * 9}) scale(0.94)`}
				opacity={interpolate(frame, [0, 26], [0, 1], clamp)}
			>
				<Moth
					wings={wings}
					eyes={interpolate(
						frame,
						[38, 48, 128, 131, 134],
						[0, 1, 1, 0.05, 1],
						clamp,
					)}
					eyespots={interpolate(frame, [92, 106], [0, 1], spring)}
					headTilt={interpolate(frame, [112, 134], [0, 11], smooth)}
					bulbGlow={
						interpolate(frame, [24, 30, 34, 42], [0, 0.6, 0.2, 1], clamp) *
						(0.92 + random(`glow-${Math.floor(frame / 3)}`) * 0.08)
					}
				/>
			</g>
			{[-130, 1210].map((x) => (
				<Tree
					key={x}
					x={540 + (x - 540) * (1 + push * 0.22)}
					y={420}
					size={2.1}
					color="#071a24"
					shade="#04111a"
				/>
			))}
			{/* Small moths drawn to the bulb */}
			{new Array(9).fill(true).map((_, i) => {
				const angle = frame / (15 + i * 2) + i * 2.1;
				const radius = 110 + random(`radius-${i}`) * 240;
				return (
					<g
						key={i}
						transform={`translate(${540 + Math.cos(angle) * radius} ${1265 + Math.sin(angle * 1.3) * radius * 0.5}) rotate(${angle * 40})`}
						opacity={interpolate(frame, [42, 70], [0, 0.95], clamp)}
					>
						{[-1, 1].map((side) => (
							<polygon
								key={side}
								points="0,0 22,-16 26,4 8,12"
								fill="#f2cf95"
								transform={`scale(${side * (0.35 + 0.65 * Math.abs(Math.sin(frame * 0.9 + i)))} 1)`}
							/>
						))}
					</g>
				);
			})}
		</Stage>
	);
};

const LightsOn: React.FC = () => {
	const frame = useCurrentFrame();
	const light = interpolate(frame, [84, 85, 87, 89], [0, 1, 0.3, 1], clamp);
	const shake = interpolate(frame, [85, 105], [1, 0], clamp);
	return (
		<Stage
			zoom={
				interpolate(frame, [0, 84], [1.12, 1.2], smooth) +
				interpolate(frame, [85, 97, 140], [0, 0.12, 0.2], clamp)
			}
			focusX={560 + (random(`shake-x-${frame}`) - 0.5) * 26 * shake}
			focusY={800 + (random(`shake-y-${frame}`) - 0.5) * 26 * shake}
		>
			<Room
				light={light}
				bulbSwing={Math.sin(frame / 12) * (frame < 84 ? 1 : 3)}
				scared={interpolate(frame, [85, 91], [0.4, 1], clamp)}
				blink={blinkAt(frame, 40)}
				breathing={Math.sin(frame / 10)}
				windowEyes={0}
				pull={interpolate(frame, [70, 82, 87], [0, 1, 0], smooth)}
				behindBed={
					<g transform="translate(815 830) scale(0.86)" opacity={light}>
						<Moth
							wings={
								interpolate(frame, [85, 99], [0.35, 1.05], spring) +
								Math.sin(frame / 3) * 0.02
							}
							eyes={interpolate(frame, [85, 88], [0, 1], clamp)}
							eyespots={interpolate(frame, [92, 100], [0, 1], spring)}
							headTilt={interpolate(frame, [100, 128], [0, -14], smooth)}
							bulbGlow={null}
						/>
					</g>
				}
			/>
		</Stage>
	);
};

const Caption: React.FC<{
	readonly children: string;
	readonly accent: boolean;
}> = ({children, accent}) => {
	const frame = useCurrentFrame();
	return (
		<Interactive.Div
			name="Caption"
			style={{
				position: 'absolute',
				top: 1450,
				width: '100%',
				textAlign: 'center',
				fontFamily,
				fontWeight: 700,
				fontSize: 62,
				color: accent ? '#e9b45f' : '#fbf7ec',
				textShadow: '0 3px 4px #000c, 0 0 26px #000b',
				opacity: interpolate(frame, [0, 4], [0, 1], clamp),
				translate: interpolate(frame, [0, 7], ['0px 14px', '0px 0px'], smooth),
			}}
		>
			{children}
		</Interactive.Div>
	);
};

const Title: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Interactive.Div
			name="Title"
			style={{
				position: 'absolute',
				top: 120,
				width: '100%',
				textAlign: 'center',
				fontFamily,
				fontWeight: 700,
				fontSize: 92,
				color: '#f0bd68',
				textShadow: '0 4px 0 #2b1614, 0 0 40px #000a',
				opacity: interpolate(frame, [0, 10], [0, 1], clamp),
				letterSpacing: interpolate(frame, [0, 50], ['0.22em', '0.06em'], {
					...clamp,
					easing: Easing.out(Easing.cubic),
				}),
			}}
		>
			SANG NGENGAT
		</Interactive.Div>
	);
};

const FilmLook: React.FC = () => {
	const frame = useCurrentFrame();
	// Hold every grain position for two frames, like animation shot on twos
	const step = Math.floor(frame / 2);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 75% 62% at 50% 42%, transparent 45%, #02060dcc 100%), linear-gradient(transparent 58%, #02060dcc 82%, #02060d 100%)',
				}}
			/>
			<svg
				width={1280}
				height={2120}
				style={{
					position: 'absolute',
					left: -random(`grain-x-${step}`) * 200,
					top: -random(`grain-y-${step}`) * 200,
					mixBlendMode: 'overlay',
					opacity: 0.34,
				}}
			>
				<filter id="grain">
					<feTurbulence
						type="fractalNoise"
						baseFrequency="0.55 0.75"
						numOctaves={2}
						seed={4}
					/>
					<feColorMatrix type="saturate" values="0" />
					<feComponentTransfer>
						<feFuncA type="linear" slope={0} intercept={1} />
					</feComponentTransfer>
				</filter>
				<rect width="100%" height="100%" filter="url(#grain)" />
			</svg>
			<svg viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
				{new Array(36).fill(true).map((_, i) => (
					<circle
						key={i}
						cx={random(`dust-x-${i}`) * 1080 + Math.sin(frame / 40 + i) * 24}
						cy={
							(random(`dust-y-${i}`) * 1920 +
								frame * (0.5 + random(`dust-v-${i}`))) %
							1920
						}
						r={1.5 + random(`dust-r-${i}`) * 2.5}
						fill="#dcebdc"
						opacity={0.15 + random(`dust-o-${i}`) * 0.35}
					/>
				))}
			</svg>
			<div
				style={{
					position: 'absolute',
					top: 1750,
					width: '100%',
					textAlign: 'center',
					fontFamily,
					fontWeight: 700,
					fontSize: 27,
					letterSpacing: '0.24em',
					color: '#c9bd9e',
				}}
			>
				SEBELUM TIDUR
			</div>
		</AbsoluteFill>
	);
};

export const SangNgengat: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#02060d'}}>
			<Audio src={staticFile('sang-ngengat.mp3')} />
			<Sequence name="Lights out" durationInFrames={120}>
				<LightsOut />
			</Sequence>
			<Sequence name="Something outside" from={120} durationInFrames={120}>
				<SomethingOutside />
			</Sequence>
			<Sequence name="Forest" from={240} durationInFrames={180}>
				<Forest />
			</Sequence>
			<Sequence name="Lights on" from={420} durationInFrames={140}>
				<LightsOn />
			</Sequence>
			<Sequence name="Film look" durationInFrames={560}>
				<FilmLook />
			</Sequence>
			<Sequence name="Title" from={336} durationInFrames={84}>
				<Title />
			</Sequence>
			<Sequence name="Jam dua malam" from={8} durationInFrames={44}>
				<Caption accent={false}>Jam dua malam,</Caption>
			</Sequence>
			<Sequence name="Lampu mati" from={56} durationInFrames={62}>
				<Caption accent={false}>lampu kamarmu mati sendiri.</Caption>
			</Sequence>
			<Sequence name="Kalau itu terjadi" from={126} durationInFrames={46}>
				<Caption accent={false}>Kalau itu terjadi...</Caption>
			</Sequence>
			<Sequence name="Jangan dinyalakan" from={174} durationInFrames={64}>
				<Caption accent>jangan dinyalakan lagi.</Caption>
			</Sequence>
			<Sequence name="Karena di luar sana" from={248} durationInFrames={38}>
				<Caption accent={false}>Karena di luar sana,</Caption>
			</Sequence>
			<Sequence name="Mencari cahaya" from={288} durationInFrames={46}>
				<Caption accent={false}>ada yang mencari cahaya.</Caption>
			</Sequence>
			<Sequence name="Dan barusan" from={430} durationInFrames={40}>
				<Caption accent={false}>Dan barusan...</Caption>
			</Sequence>
			<Sequence name="Kamu menyalakannya" from={504} durationInFrames={56}>
				<Caption accent>kamu menyalakannya.</Caption>
			</Sequence>
		</AbsoluteFill>
	);
};
