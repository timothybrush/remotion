import {
	AbsoluteFill,
	CanvasImage,
	Easing,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {MONA_SANS_GLYPHS} from './mona-sans-glyphs';
import {NEON_COLORS_DARK} from './NeonRays';
import {CHARCOAL_PAPER_URL} from './textures';
import {SCRAP_PADDING, TissueScrap} from './TissueScrap';

const titleWidth = 840;
const titleHeight = 230;

const scraps = [
	{
		letter: 'J',
		x: 10,
		y: 30,
		w: 141,
		h: 168,
		angle: -7,
		edge: '3,6 91,1 99,10 97,119 14,125 1,117',
	},
	{
		letter: 'O',
		x: 135,
		y: 49,
		w: 153,
		h: 146,
		angle: 5,
		edge: '4,2 96,4 100,106 93,123 0,120',
	},
	{
		letter: 'N',
		x: 271,
		y: 23,
		w: 127,
		h: 172,
		angle: -3,
		edge: '2,3 94,1 99,14 96,108 91,125 4,121',
	},
	{
		letter: 'N',
		x: 386,
		y: 48,
		w: 150,
		h: 148,
		angle: 7,
		edge: '1,11 17,1 96,5 99,117 85,125 3,119',
	},
	{
		letter: 'Y',
		x: 523,
		y: 30,
		w: 144,
		h: 169,
		angle: -6,
		edge: '6,1 97,7 98,115 92,124 0,119',
	},
	{
		letter: "'",
		x: 659,
		y: 26,
		w: 43,
		h: 61,
		angle: 9,
		edge: '2,9 87,1 99,13 85,117 7,125',
	},
	{
		letter: 'S',
		x: 692,
		y: 43,
		w: 136,
		h: 149,
		angle: 4,
		edge: '3,5 94,2 98,102 92,121 11,125 0,116',
	},
] as const;

// How far each letter flies when the note scatters, in fractions of the frame.
const scatter = [
	[-0.8, -0.45],
	[-0.55, 0.9],
	[-0.2, -1.05],
	[0.15, 1.05],
	[0.5, -0.95],
	[0.45, -1.1],
	[0.8, 0.5],
];

/**
 * The seven JONNY'S cut-outs. With `enterAt`, the letters are slapped down one
 * by one from that frame. With `exitAt`, they scatter off the frame from the
 * middle outwards. `null` keeps them in place.
 */
export const JonnysCutouts = ({
	enterAt,
	exitAt,
}: {
	enterAt: number | null;
	exitAt: number | null;
}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const scale = Math.min(
		(width * 0.86) / titleWidth,
		(height * 0.55) / titleHeight,
	);
	const left = (width - titleWidth * scale) / 2;
	const top = (height - titleHeight * scale) / 2;

	return (
		<AbsoluteFill>
			{scraps.map((scrap, index) => {
				const enter = enterAt === null ? null : enterAt + index * 2;
				const exit = exitAt === null ? null : exitAt + Math.abs(index - 3) * 2;
				const out =
					exit === null
						? 0
						: interpolate(frame, [exit, exit + 12], [0, 1], {
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
								posterize: 2,
								easing: Easing.in(Easing.quad),
							});
				return (
					<TissueScrap
						key={index}
						name={`Cutout ${index + 1} · ${scrap.letter}`}
						glyph={MONA_SANS_GLYPHS[scrap.letter]}
						w={scrap.w}
						h={scrap.h}
						edge={scrap.edge}
						color={NEON_COLORS_DARK[index % NEON_COLORS_DARK.length]}
						grain={index}
						scale={scale}
						style={{
							position: 'absolute',
							left: left + (scrap.x - SCRAP_PADDING) * scale,
							top: top + (scrap.y - SCRAP_PADDING) * scale,
							opacity: enter !== null && frame < enter ? 0 : 0.85,
							translate: `${scatter[index][0] * width * out}px ${scatter[index][1] * height * out}px`,
							rotate: `${scrap.angle + (index % 2 ? 70 : -70) * out}deg`,
							scale:
								enter === null
									? 1
									: interpolate(frame, [enter, enter + 4], [1.35, 1], {
											extrapolateLeft: 'clamp',
											extrapolateRight: 'clamp',
											posterize: 2,
											easing: Easing.out(Easing.cubic),
										}),
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

export const PaperDiscoJonnys = () => {
	const {width, height} = useVideoConfig();

	return (
		<AbsoluteFill style={{backgroundColor: '#1c1c20'}}>
			<CanvasImage
				name="Dark paper background"
				src={CHARCOAL_PAPER_URL}
				width={width}
				height={height}
				fit="cover"
				style={{position: 'absolute', filter: 'grayscale(1)'}}
			/>
			<JonnysCutouts enterAt={null} exitAt={null} />
		</AbsoluteFill>
	);
};
