import React from 'react';
import {
	AbsoluteFill,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
} from 'remotion';
import {usePaperDiscoLayout} from './layout';
import {NeonRays} from './NeonRays';
import {PaperDiscoBall} from './PaperDiscoBall';

// A ~1.2s version of PaperDiscoShow for the "How did I do this?" beat:
// the ball pops in and the tissue rays shoot out, hold, then the rays spin
// and retract while the ball lifts out of the frame. Transparent background so it
// sits on the Master's paper background.
const PaperDiscoStingInner: React.FC = () => {
	const frame = useCurrentFrame();
	const {width, height, ballSize, rayLength} = usePaperDiscoLayout();
	const exitDistance = Math.max((height * 5) / 6, (height + ballSize) / 2);
	return (
		<AbsoluteFill style={{overflow: 'visible'}}>
			<Interactive.Div
				name="Rays"
				style={{
					position: 'absolute',
					inset: 0,
					overflow: 'visible',
					transformOrigin: '50% 50%',
					rotate: interpolate(frame, [22, 37], ['0deg', '150deg'], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						easing: Easing.in(Easing.cubic),
					}),
				}}
			>
				<NeonRays
					name="Tissue paper rays"
					gridOpacity={0.4}
					centerX={width / 2}
					centerY={height / 2}
					rays={8}
					length={rayLength}
					posterize={2}
					degreesPerSecond={20}
					progress={interpolate(frame, [2, 13, 22, 32], [0, 1, 1, 0], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						posterize: 2,
						easing: [
							Easing.out(Easing.cubic),
							Easing.linear,
							Easing.in(Easing.cubic),
						],
					})}
					style={{position: 'absolute', overflow: 'visible'}}
				/>
			</Interactive.Div>
			<Interactive.Div
				name="Disco ball"
				style={{
					position: 'absolute',
					left: (width - ballSize) / 2,
					top: (height - ballSize) / 2,
					width: ballSize,
					height: ballSize,
					overflow: 'visible',
					transformOrigin: '50% 50%',
					// Keep the transform invertible for Chrome 157 canvas capture.
					scale: interpolate(frame, [0, 8], [0.0001, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						posterize: 2,
						easing: Easing.out(Easing.back(1.6)),
						output: 'perceptual-scale',
					}),
					translate: interpolate(
						frame,
						[24, 34],
						['0px 0px', `0px -${exitDistance}px`],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							posterize: 2,
							easing: Easing.inOut(Easing.cubic),
						},
					),
				}}
			>
				<PaperDiscoBall
					name="Paper disco ball"
					gridOpacity={0.4}
					size={ballSize}
					posterize={2}
					shadow
				/>
			</Interactive.Div>
		</AbsoluteFill>
	);
};

export const PAPER_DISCO_STING_DURATION_IN_FRAMES = 37;

export const PaperDiscoSting = Interactive.create({
	Component: PaperDiscoStingInner,
	layout: 'absolute-fill',
});
