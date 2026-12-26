import {loadFont} from '@remotion/google-fonts/LilitaOne';
import {Audio} from '@remotion/media';
import React, {useLayoutEffect, useRef} from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	Sequence,
	staticFile,
	useCurrentFrame,
	useRemotionEnvironment,
	useVideoConfig,
} from 'remotion';
import {createScene} from './scene';

const {fontFamily} = loadFont('normal', {
	weights: ['400'],
	subsets: ['latin'],
});

const Chase: React.FC = () => {
	const ref = useRef<HTMLCanvasElement>(null);
	const sceneRef = useRef<ReturnType<typeof createScene> | null>(null);
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	const {isRendering} = useRemotionEnvironment();

	useLayoutEffect(() => {
		const scene = createScene(ref.current as HTMLCanvasElement, width, height);
		sceneRef.current = scene;
		return () => {
			scene.dispose();
			sceneRef.current = null;
		};
	}, [width, height]);

	useLayoutEffect(() => {
		// Fewer samples in the Studio keep playback responsive
		sceneRef.current?.render(frame, fps, isRendering ? 16 : 2);
	}, [frame, fps, width, height, isRendering]);

	return <canvas ref={ref} style={{width: '100%', height: '100%'}} />;
};

const Caption: React.FC<{
	readonly before: string;
	readonly highlight: string;
	readonly after: string;
}> = ({before, highlight, after}) => {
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
				fontSize: 104,
				color: 'white',
				WebkitTextStroke: '22px #1b1530',
				paintOrder: 'stroke fill',
				textShadow: '0 9px 0 #1b1530',
				scale: interpolate(frame, [0, 6], [0.7, 1], {
					extrapolateRight: 'clamp',
					easing: Easing.out(Easing.back(2.2)),
				}),
			}}
		>
			{before}
			<span style={{color: '#ffd23f'}}>{highlight}</span>
			{after}
		</Interactive.Div>
	);
};

export const MalingTelur: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#8fcbee'}}>
			<Audio src={staticFile('maling-telur.mp3')} />
			<Chase />
			<Sequence name="Aku cuma ambil" from={3} durationInFrames={26}>
				<Caption before="Aku cuma ambil" highlight="" after="" />
			</Sequence>
			<Sequence name="Satu telur" from={29} durationInFrames={35}>
				<Caption before="satu " highlight="telur" after="." />
			</Sequence>
			<Sequence name="Ternyata" from={68} durationInFrames={24}>
				<Caption before="Ternyata..." highlight="" after="" />
			</Sequence>
			<Sequence name="Ibunya" from={94} durationInFrames={36}>
				<Caption before="" highlight="ibunya" after=" gak terima." />
			</Sequence>
			<Sequence name="Dan ibunya" from={134} durationInFrames={42}>
				<Caption before="Dan ibunya..." highlight="" after="" />
			</Sequence>
			<Sequence name="Gede banget" from={208} durationInFrames={32}>
				<Caption before="" highlight="GEDE" after=" banget." />
			</Sequence>
		</AbsoluteFill>
	);
};
