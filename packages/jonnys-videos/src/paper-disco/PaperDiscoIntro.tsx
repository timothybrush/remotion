import {CanvasImage, Interactive, Sequence, useVideoConfig} from 'remotion';
import {JonnysCutouts} from './PaperDiscoJonnys';
import {PaperDiscoShow} from './PaperDiscoShow';
import {CHARCOAL_PAPER_URL} from './textures';

export const PAPER_DISCO_INTRO_DURATION_IN_FRAMES = 84;

// Timed to the drop of "Running Around" when the scene starts at frame 622 of
// DiscoLightShowVoiceover: the beats land on frames 4, 15 and 27 of the scene.
const BALL_AT = 27;

// The title beat of the voiceover: the JONNY'S ransom note is slapped down
// letter by letter, then the disco ball bursts in, scatters the letters and
// throws its strobes.
const PaperDiscoIntroInner = () => {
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
			<Sequence name="Disco ball and strobes" from={BALL_AT}>
				<PaperDiscoShow />
			</Sequence>
			<JonnysCutouts enterAt={0} exitAt={BALL_AT - 2} />
		</>
	);
};

export const PaperDiscoIntro = Interactive.create({
	Component: PaperDiscoIntroInner,
	layout: 'absolute-fill',
});
