import {Video} from '@remotion/media';
import {Interactive, interpolate, useCurrentFrame} from 'remotion';
import {asset} from './assets';

export const LAPTOP_CONTROLS_LIGHT_DURATION_IN_FRAMES = 125;

const lightPanelWidth = 1100;
const gap = 8;

// One take, shown twice: the moving head on the left and a close-up of the
// pan/tilt pad on the laptop on the right, so the drag and the movement it
// causes are both readable.
const LaptopControlsLightInner = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: lightPanelWidth,
					height: 1080,
					overflow: 'hidden',
				}}
			>
				<Video
					name="Moving head follows"
					src={asset('IMG_0763-pan-tilt-4k-40dfb850c6e0.mp4')}
					trimBefore={20}
					muted
					style={{
						position: 'absolute',
						width: 2592,
						height: 1458,
						left: -449,
						top: 0,
					}}
				/>
			</div>
			<div
				style={{
					position: 'absolute',
					left: lightPanelWidth + gap,
					top: 0,
					width: 1920 - lightPanelWidth - gap,
					height: 1080,
					overflow: 'hidden',
				}}
			>
				<Video
					name="Dragging the pan/tilt pad"
					src={asset('IMG_0763-pan-tilt-4k-40dfb850c6e0.mp4')}
					trimBefore={20}
					muted
					style={{
						position: 'absolute',
						width: 6144,
						height: 3456,
						left: -2685,
						top: -2276,
						// Counters the handheld camera drift so the pad stays put
						translate: interpolate(
							frame,
							[0, 20, 95, 124],
							['36px 135px', '0px 0px', '-10px 55px', '-65px 120px'],
							{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
						),
					}}
				/>
			</div>
		</>
	);
};

export const LaptopControlsLight = Interactive.create({
	Component: LaptopControlsLightInner,
	layout: 'absolute-fill',
});
