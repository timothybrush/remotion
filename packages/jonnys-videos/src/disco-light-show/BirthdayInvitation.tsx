import {scale as scaleEffect} from '@remotion/effects/scale';
import {loadFont as loadMonaSans} from '@remotion/google-fonts/MonaSans';
import {Video} from '@remotion/media';
import {
	CanvasImage,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {cutoutPaperEffects} from '../paper-disco/cutout-paper';
import {CHARCOAL_PAPER_URL} from '../paper-disco/textures';
import {asset} from './assets';
import {NOTEBOOK_ARROW_SRC} from './notebook-arrow';
import {PaperBox} from './PaperBox';

const {fontFamily: monaSans} = loadMonaSans('normal', {
	weights: ['600', '900'],
	subsets: ['latin'],
});

export const BIRTHDAY_INVITATION_DURATION_IN_FRAMES = 126;

const cardSize = 800;
const cardLeft = 120;

// "So I wanted to make an invitation using my own software, Remotion.": the
// invitation that was sent out plays in a paper frame on the dark paper, with
// its title next to it.
const BirthdayInvitationInner = () => {
	const frame = useCurrentFrame();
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
			<PaperBox
				name="Invitation paper frame"
				width={cardSize}
				height={cardSize}
				visualScale={1}
				seed={5}
				style={{
					position: 'absolute',
					left: cardLeft,
					top: (height - cardSize) / 2,
					transformOrigin: '50% 50%',
					rotate: '-2.5deg',
					scale: interpolate(frame, [0, 4], [1.25, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
						posterize: 2,
						easing: Easing.out(Easing.cubic),
					}),
				}}
			>
				<Video
					name="Birthday Bash 2026 invitation"
					src={asset('birthday-bash-2026-invitation-68e5e41935ce.mp4')}
					muted
					style={{width: '100%', height: '100%'}}
				/>
			</PaperBox>
			<div
				style={{
					position: 'absolute',
					left: 1010,
					top: 330,
					width: 880,
					fontFamily: monaSans,
					color: 'white',
					textShadow: '0 6px 24px rgba(0, 0, 0, 0.6)',
				}}
			>
				<div style={{fontWeight: 900, fontSize: 84, lineHeight: 1}}>
					Jonny’s Birthday Party invite
				</div>
				<div
					style={{
						fontWeight: 600,
						fontSize: 52,
						lineHeight: 1.2,
						marginTop: 22,
					}}
				>
					one of the first vibe-coded videos
				</div>
			</div>
			<CanvasImage
				name="Arrow pointing at the invitation"
				src={NOTEBOOK_ARROW_SRC}
				width={300}
				height={185}
				style={{
					position: 'absolute',
					translate: '990px 640px',
					rotate: '195deg',
				}}
				effects={[
					scaleEffect({scale: 0.8}),
					...cutoutPaperEffects({
						gridOpacity: null,
						edgeRoughness: 0.12,
						unit: 1 / 0.8,
						seed: 10,
					}),
				]}
			/>
		</>
	);
};

export const BirthdayInvitation = Interactive.create({
	Component: BirthdayInvitationInner,
	layout: 'absolute-fill',
});
