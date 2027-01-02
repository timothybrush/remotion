import {HtmlInCanvasMotionBlur} from '@remotion/motion-blur';
import {
	CanvasImage,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {MONA_SANS_GLYPHS} from './mona-sans-glyphs';
import {NEON_COLORS_DARK} from './NeonRays';
import {CHARCOAL_PAPER_URL} from './textures';
import {SCRAP_PADDING, TissueScrap} from './TissueScrap';

export const YEAR_THROWBACK_DURATION_IN_FRAMES = 69;

const rowWidth = 574;
const rowHeight = 194;
const scale = 2.3;

// Each digit sits on its own paper scrap.
const slots = [
	{
		x: 0,
		y: 14,
		w: 150,
		h: 176,
		angle: -5,
		edge: '3,6 91,1 99,10 97,119 14,125 1,117',
	},
	{
		x: 142,
		y: 0,
		w: 146,
		h: 170,
		angle: 4,
		edge: '4,2 96,4 100,106 93,123 0,120',
	},
	{
		x: 280,
		y: 18,
		w: 152,
		h: 172,
		angle: -3,
		edge: '2,3 94,1 99,14 96,108 91,125 4,121',
	},
	{
		x: 424,
		y: 4,
		w: 150,
		h: 178,
		angle: 6,
		edge: '6,1 97,7 98,115 92,124 0,119',
	},
] as const;

// One year as paper scraps. `row` is how many screens above the first year it sits.
const Year = ({year, row}: {year: string; row: number}) => {
	const {width, height} = useVideoConfig();
	const left = (width - rowWidth * scale) / 2;
	const top = (height - rowHeight * scale) / 2 - row * height;
	return (
		<>
			{slots.map((slot, index) => (
				<TissueScrap
					key={index}
					name={`${year} · ${year[index]}`}
					glyph={MONA_SANS_GLYPHS[year[index] as keyof typeof MONA_SANS_GLYPHS]}
					w={slot.w}
					h={slot.h}
					edge={slot.edge}
					color={NEON_COLORS_DARK[index % NEON_COLORS_DARK.length]}
					grain={10 + row * 4 + index}
					scale={scale}
					style={{
						position: 'absolute',
						left: left + (slot.x - SCRAP_PADDING) * scale,
						top: top + (slot.y - SCRAP_PADDING) * scale,
						rotate: `${slot.angle}deg`,
						opacity: 0.85,
					}}
				/>
			))}
		</>
	);
};

// The years sit one screen apart and the reel runs back from 2027 to 2025.
const Reel = () => {
	const frame = useCurrentFrame();
	const {height} = useVideoConfig();
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				translate: interpolate(
					frame,
					[10, 40],
					['0px 0px', `0px ${2 * height}px`],
					{
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						easing: Easing.bezier(0.7, 0, 0.2, 1),
					},
				),
			}}
		>
			<Year year="2027" row={0} />
			<Year year="2026" row={1} />
			<Year year="2025" row={2} />
		</div>
	);
};

// "This story starts in 2025.": the year rewinds from 2027 and lands on 2025
// as it is spoken.
const YearThrowbackInner = () => {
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
			<HtmlInCanvasMotionBlur
				name="Year reel with motion blur"
				width={width}
				height={height}
				samples={16}
				shutterAngle={270}
				style={{position: 'absolute'}}
			>
				<Reel />
			</HtmlInCanvasMotionBlur>
		</>
	);
};

export const YearThrowback = Interactive.create({
	Component: YearThrowbackInner,
	layout: 'absolute-fill',
});
