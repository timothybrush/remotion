import React from 'react';
import {
	AbsoluteFill,
	CanvasImage,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
} from 'remotion';
import {usePaperDiscoLayout} from './layout';
import {NeonRays} from './NeonRays';
import {PaperDiscoBall} from './PaperDiscoBall';
import {CHARCOAL_PAPER_URL} from './textures';

export const PAPER_DISCO_SHOW_DURATION_IN_FRAMES = 300;

// Everything paper moves "on threes" (10 poses per second)
const P = 3;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const PaperDiscoShow: React.FC = () => {
	const frame = useCurrentFrame();
	const {width, height, ballSize, rayLength} = usePaperDiscoLayout();
	const centerX = width / 2;
	const centerY = (height * 860) / 1920;

	return (
		<AbsoluteFill style={{backgroundColor: '#1c1c20', overflow: 'hidden'}}>
			{/* 1. Paper background */}
			<CanvasImage
				name="Paper background"
				src={CHARCOAL_PAPER_URL}
				width={width}
				height={height}
				fit="cover"
				style={{position: 'absolute'}}
			/>

			{/* 2. Neon rays — underneath all the paper */}
			<NeonRays
				gridOpacity={0.4}
				name="Neon rays"
				centerX={centerX}
				centerY={centerY}
				length={rayLength}
				rays={8}
				theme="dark"
				posterize={P}
				degreesPerSecond={10}
				progress={interpolate(frame, [6, 48], [0, 1], {
					...clamp,
					posterize: P,
					easing: Easing.bezier(0.16, 1, 0.3, 1),
				})}
				style={{
					position: 'absolute',
				}}
			/>

			{/* 3. Disco ball scaling in from its center */}
			<Interactive.Div
				name="Ball group"
				style={{
					position: 'absolute',
					inset: 0,
					transformOrigin: `${centerX}px ${centerY}px`,
					scale: interpolate(frame, [0, 33], [0, 1], {
						...clamp,
						posterize: P,
						easing: Easing.spring({damping: 12}),
					}),
				}}
			>
				<PaperDiscoBall
					gridOpacity={0.4}
					name="Paper disco ball"
					size={ballSize}
					posterize={P}
					revolutionsPerSecond={0.08}
					shadow
					shadowOpacity={0.6}
					style={{
						position: 'absolute',
						left: centerX - ballSize / 2,
						top: centerY - ballSize / 2,
					}}
				/>
			</Interactive.Div>
		</AbsoluteFill>
	);
};
