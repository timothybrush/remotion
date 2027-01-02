import {
	CanvasImage,
	Easing,
	Img,
	Interactive,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {CHARCOAL_PAPER_URL} from '../paper-disco/textures';
import {asset} from './assets';

export const BIRTHDAY_POLAROIDS_DURATION_IN_FRAMES = 158;

// One scanned polaroid from the 30th birthday party, slapped onto the paper
// at frame `at`. `x` and `y` are its center.
const Polaroid = ({
	name,
	src,
	x,
	y,
	rotation,
	at,
}: {
	name: string;
	src: string;
	x: number;
	y: number;
	rotation: number;
	at: number;
}) => {
	const frame = useCurrentFrame();
	return (
		<Img
			name={name}
			src={asset(src)}
			style={{
				position: 'absolute',
				left: x,
				top: y,
				height: 780,
				translate: '-50% -50%',
				rotate: `${rotation}deg`,
				filter: 'drop-shadow(8px 14px 18px rgba(0, 0, 0, 0.6))',
				opacity: frame < at ? 0 : 1,
				scale: interpolate(frame, [at, at + 4], [1.3, 1], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
					posterize: 2,
					easing: Easing.out(Easing.cubic),
				}),
			}}
		/>
	);
};

// "After I had such a good time at my 30th birthday party": the polaroids
// are slapped onto one stack, spread across the line, ending on the labelled one.
const BirthdayPolaroidsInner = () => {
	const {width, height} = useVideoConfig();
	return (
		<>
			<CanvasImage
				name="Dark paper background"
				src={CHARCOAL_PAPER_URL}
				width={width}
				height={height}
				fit="cover"
				style={{position: 'absolute'}}
			/>
			<Polaroid
				name="Polaroid 1"
				src="birthday-30-polaroid-1-13a12dcb2af1.png"
				x={935}
				y={545}
				rotation={-5}
				at={0}
			/>
			<Polaroid
				name="Polaroid 2"
				src="birthday-30-polaroid-6-947b20b10fda.png"
				x={990}
				y={530}
				rotation={4}
				at={16}
			/>
			<Polaroid
				name="Polaroid 3"
				src="birthday-30-polaroid-3-4517f80b48ff.png"
				x={950}
				y={560}
				rotation={-8}
				at={32}
			/>
			<Polaroid
				name="Polaroid 4"
				src="birthday-30-polaroid-5-4aa4ff0b9a85.png"
				x={975}
				y={525}
				rotation={7}
				at={48}
			/>
			<Polaroid
				name="Polaroid 5"
				src="birthday-30-polaroid-2-1c2eb00c7f2d.png"
				x={940}
				y={550}
				rotation={-3}
				at={64}
			/>
			<Polaroid
				name="Polaroid 6"
				src="birthday-30-polaroid-7-4bc909aee822.png"
				x={985}
				y={540}
				rotation={6}
				at={80}
			/>
			<Polaroid
				name="Polaroid 7"
				src="birthday-30-polaroid-4-fc9104700563.png"
				x={955}
				y={535}
				rotation={-7}
				at={96}
			/>
			<Polaroid
				name="Polaroid 8"
				src="birthday-30-polaroid-8-99796003f08c.png"
				x={965}
				y={545}
				rotation={2}
				at={112}
			/>
			<Polaroid
				name="Polaroid 9 · 30's Jonny BDay"
				src="birthday-30-polaroid-9-451c6d83eb6a.png"
				x={960}
				y={540}
				rotation={-2}
				at={128}
			/>
		</>
	);
};

export const BirthdayPolaroids = Interactive.create({
	Component: BirthdayPolaroidsInner,
	layout: 'absolute-fill',
});
