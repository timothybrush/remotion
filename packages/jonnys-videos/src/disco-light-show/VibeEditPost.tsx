import {Video} from '@remotion/media';
import type {CSSProperties} from 'react';
import {
	CanvasImage,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {CHARCOAL_PAPER_URL} from '../paper-disco/textures';
import {asset} from './assets';

export const VIBE_EDIT_POST_DURATION_IN_FRAMES = 171;
export const AGENT_SKILLS_POST_DURATION_IN_FRAMES = 300;

// Both recordings are 590px wide. Frame the author through the engagement row.
const sourceWidth = 590;
const displayHeight = 991;

type RecordedPostProps = {
	name: string;
	file: string;
	sourceHeight: number;
	cropTop: number;
	cropHeight: number;
	playerTop: number;
	playerHeight: number;
	trimBefore?: number;
	playbackRate?: number;
};

const RecordedPost = ({
	name,
	file,
	sourceHeight,
	cropTop,
	cropHeight,
	playerTop,
	playerHeight,
	trimBefore,
	playbackRate,
}: RecordedPostProps) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const postScale = displayHeight / cropHeight;
	const postWidth = sourceWidth * postScale;
	const postStyle: CSSProperties = {
		position: 'absolute',
		width: postWidth,
		height: displayHeight,
		left: (width - postWidth) / 2,
		top: (height - displayHeight) / 2,
		transformOrigin: '50% 50%',
		rotate: '1.5deg',
		scale: interpolate(frame, [0, 4], [1.05, 1], {
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			posterize: 2,
			easing: Easing.out(Easing.cubic),
		}),
	};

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
			{/* Screen against black inside the recorded player to keep its original contrast. */}
			<svg
				viewBox={`0 ${cropTop} ${sourceWidth} ${cropHeight}`}
				style={postStyle}
				aria-hidden="true"
			>
				<rect
					x={13}
					y={playerTop}
					width={566}
					height={playerHeight}
					rx={16}
					fill="black"
				/>
			</svg>
			<div
				style={{
					...postStyle,
					overflow: 'hidden',
					mixBlendMode: 'screen',
				}}
			>
				<Video
					name={name}
					src={asset(file)}
					trimBefore={trimBefore}
					playbackRate={playbackRate}
					muted
					style={{
						position: 'absolute',
						top: -cropTop * postScale,
						width: postWidth,
						height: sourceHeight * postScale,
					}}
				/>
			</div>
		</>
	);
};

const VibeEditPostInner = () => (
	<RecordedPost
		name="Vibe-edit test post"
		file="vibe-edit-post-f6e4d15791b7.mp4"
		sourceHeight={600}
		cropTop={52}
		cropHeight={516}
		playerTop={154}
		playerHeight={319}
		trimBefore={386}
	/>
);

export const VibeEditPost = Interactive.create({
	Component: VibeEditPostInner,
	layout: 'absolute-fill',
});

const AgentSkillsPostInner = () => (
	<RecordedPost
		name="Agent Skills announcement recording"
		file="agent-skills-post-70cd09f793a9.mp4"
		sourceHeight={742}
		cropTop={40}
		cropHeight={662}
		playerTop={240}
		playerHeight={366}
		// The recorded demo restarts at 7.5s. Keep one pass under the narration.
		playbackRate={0.74}
	/>
);

export const AgentSkillsPost = Interactive.create({
	Component: AgentSkillsPostInner,
	layout: 'absolute-fill',
});
