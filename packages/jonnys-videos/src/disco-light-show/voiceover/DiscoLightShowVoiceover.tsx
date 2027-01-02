import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {Audio, Video} from '@remotion/media';
import {crossZoom, linearTiming, TransitionSeries} from '@remotion/transitions';
import {
	Img,
	interpolate,
	Track,
	useCurrentFrame,
	useRemotionEnvironment,
	Marker,
} from 'remotion';
import {
	PAPER_DISCO_INTRO_DURATION_IN_FRAMES,
	PaperDiscoIntro,
} from '../../paper-disco/PaperDiscoIntro';
import {
	YEAR_THROWBACK_DURATION_IN_FRAMES,
	YearThrowback,
} from '../../paper-disco/YearThrowback';
import {asset} from '../assets';
import {
	BIRTHDAY_INVITATION_DURATION_IN_FRAMES,
	BirthdayInvitation,
} from '../BirthdayInvitation';
import {
	BIRTHDAY_POLAROIDS_DURATION_IN_FRAMES,
	BirthdayPolaroids,
} from '../BirthdayPolaroids';
import {
	LAPTOP_CONTROLS_LIGHT_DURATION_IN_FRAMES,
	LaptopControlsLight,
} from '../LaptopControlsLight';
import {RERECORDING_VIDEO_URL} from '../recordings/assets';
import {
	AGENT_SKILLS_POST_DURATION_IN_FRAMES,
	AgentSkillsPost,
	VIBE_EDIT_POST_DURATION_IN_FRAMES,
	VibeEditPost,
} from '../VibeEditPost';
import {VoiceoverPreview} from './VoiceoverPreview';

const lovestruckStart = 1081;
const lovestruckDrop = 2182; // “DJ” in “performing my own DJ set”
const lovestruckDropInSource = 3255;
const lovestruckDropInCue = lovestruckDrop - lovestruckStart;

export const DiscoLightShowVoiceover = () => {
	const frame = useCurrentFrame();
	// Camera move over the DJ.Studio crossfade: swing around while pushing in
	const djStudioYaw = interpolate(frame, [280, 314], [-22, -8], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const djStudioPitch = interpolate(frame, [280, 314], [13, 8], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const djStudioScale = interpolate(frame, [280, 314], [1.45, 1.7], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const djStudioShift = interpolate(frame, [280, 314], [10, -70], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const {isStudio, isRendering} = useRemotionEnvironment();
	const narration = (
		<Track name="Voiceover">
			<Audio
				name="I figured out that you can program disco lights."
				from={0}
				durationInFrames={95}
				src={asset('narration-01-program-disco-lights-6a505c869c62.wav')}
			/>
			<Audio
				name="So I did the only reasonable thing and spent months making a 75-minute light show, DJ set, along with Remotion visuals, and then threw a party for my birthday, invited my friends and performed it in front of them."
				from={95}
				durationInFrames={456}
				src={asset('narration-02-birthday-show-00fafc198d88.wav')}
			/>
			<Audio
				name="Welcome to Jonny’s Disco Light Show."
				from={551}
				durationInFrames={72}
				src={asset('narration-03-welcome-187737541083.wav')}
			/>
			<Audio
				name="This story starts in 2025."
				from={706}
				durationInFrames={69}
				src={asset('narration-04-the-story-ee6e3a97d205.wav')}
			/>
			<Audio
				name="I turned 30 years old this year, enjoying my life at festivals and being stunned at the production of the concerts."
				from={775}
				durationInFrames={213}
				src={asset('narration-05-festivals-7072a8847f80.wav')}
			/>
			<Audio
				name="In particular, the lights and motion graphics."
				from={988}
				durationInFrames={93}
				src={asset('narration-06-lights-and-motion-9626c7921446.wav')}
			/>
			<Audio
				name="After I had such a good time at my 30th birthday party, I wanted to throw another one."
				from={1081}
				durationInFrames={158}
				src={asset('narration-07-another-party-9e2b339b6c36.wav')}
			/>
			<Audio
				name="So I wanted to make an invitation using my own software, Remotion."
				from={1239}
				durationInFrames={126}
				src={asset('narration-08-invitation-55fb0e3af9f6.wav')}
			/>
			<Audio
				name="For the first time I realized that AI can help me be a lot faster in my video production."
				from={1365}
				durationInFrames={171}
				src={asset('narration-09-faster-with-ai-9eb197994079.wav')}
			/>
			<Audio
				name="This discovery eventually led to the release of Remotion’s Agent Skills, the first example of a type of AI-generated motion graphics which are now absolutely everywhere."
				from={1536}
				durationInFrames={300}
				src={asset('narration-10-agent-skills-62de402f753c.wav')}
			/>
			<Audio
				name="But that is a story for another time."
				from={1836}
				durationInFrames={81}
				src={asset('narration-11-another-time-1366b3458763.wav')}
			/>
			<Audio
				name="After I tried myself as a stand-up comedian at my 31st birthday party, I got fascinated by the idea of performing my own DJ set with visuals and lights, all powered by code."
				from={1917}
				durationInFrames={389}
				src={asset('narration-12-powered-by-code-4a9410d3eafe.wav')}
			/>
		</Track>
	);

	return (
		<>
			{isStudio && !isRendering && (
				<VoiceoverPreview clips={narration.props.children} />
			)}
			<Track name="Footage">
				<LaptopControlsLight
					name="Laptop controls the first light"
					from={0}
					durationInFrames={LAPTOP_CONTROLS_LIGHT_DURATION_IN_FRAMES}
				/>
				<Video
					name="Violet and green lights at the desk"
					src={asset('IMG_7760-desk-lights-8812fa8435ff.mp4')}
					from={125}
					durationInFrames={95}
					trimBefore={120}
					muted
					style={{width: '100%', height: '100%'}}
				/>
				<Video
					name="Dancing at the desk after the drop"
					src={asset('IMG_7244-dance-after-drop-468394257e48.mp4')}
					from={220}
					durationInFrames={60}
					muted
					style={{width: '100%', height: '100%'}}
				/>
				<Video
					name="DJ.Studio crossfade · Rain On Me into Round Round"
					src={asset('dj-studio-crossfade-bd0bcee69509.mp4')}
					from={280}
					durationInFrames={35}
					trimBefore={87}
					muted
					style={{
						width: '100%',
						height: '100%',
						transformOrigin: '44% 45%',
						transform: `translate(${djStudioShift}px, -82px) perspective(2200px) rotateZ(-3deg) rotateX(${djStudioPitch}deg) rotateY(${djStudioYaw}deg) scale(${djStudioScale})`,
					}}
					effects={[
						linearProgressiveBlur({
							start: [0.52, 0.3],
							end: [0.46, 0],
							endBlur: 13,
						}),
					]}
				/>
				<Video
					name="Remotion visuals · timeline close-up following the playhead"
					src={asset('dmx-all-timeline-scrub-e16d3a448b52.mp4')}
					from={315}
					trimBefore={435}
					durationInFrames={86}
					playbackRate={165 / 76}
					muted
					style={{
						width: '100%',
						height: '100%',
						// Pans right at constant speed, ending on the playhead
						transform: `perspective(1600px) rotateX(12deg) rotateY(-16deg) scale(2.2) translate(${interpolate(
							frame,
							[315, 355],
							[-369, -580],
							{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
						)}px, -160px)`,
					}}
				/>
				<Video
					name="Remotion visuals · preview close-up"
					src={asset('dmx-all-timeline-scrub-e16d3a448b52.mp4')}
					from={355}
					trimBefore={522}
					durationInFrames={78}
					playbackRate={165 / 76}
					muted
					style={{
						width: '100%',
						height: '100%',
						transform: `perspective(1600px) rotateX(3deg) rotateY(14deg) scale(${interpolate(
							frame,
							[355, 390],
							[1.55, 1.65],
							{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
						)}) translate(0px, 100px)`,
					}}
				/>
				<Video
					name="Setting up the lights at the birthday venue"
					src={asset('IMG_7301-birthday-venue-setup-4601f15879d7.mp4')}
					from={391}
					trimBefore={36}
					durationInFrames={248}
					playbackRate={4}
					muted
					style={{width: '100%', height: '100%'}}
				/>
				<TransitionSeries
					name="Dance floor to DJ"
					from={453}
					durationInFrames={169}
				>
					<TransitionSeries.Sequence
						name="Pan from friends on the dance floor to Jonny"
						durationInFrames={115}
					>
						<Video
							src={asset('party-suggestions-dance-11-e79ea6d0ad74.mp4')}
							muted
							style={{width: '100%', height: '100%'}}
						/>
					</TransitionSeries.Sequence>
					<TransitionSeries.Transition
						presentation={crossZoom({strength: 0.32})}
						timing={linearTiming({durationInFrames: 11})}
					/>
					<TransitionSeries.Sequence
						name="Wide DJ shot from the video separation short"
						durationInFrames={65}
					>
						<Video
							src={asset('text-background.mov')}
							trimBefore={2927}
							muted
							style={{width: '100%', height: '100%'}}
						/>
					</TransitionSeries.Sequence>
				</TransitionSeries>
				<Img
					name="Daytime at the festival campsite"
					src={asset('festival-campsite-daytime-c9d3df3d6c0c.jpg')}
					from={775}
					durationInFrames={64}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						objectPosition: '50% 30%',
						transformOrigin: '47% 24%',
						scale: interpolate(frame, [775, 838], [1, 1.12], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				/>
				<Video
					name="Walking across the festival field at sunset"
					src={asset('festival-walk-sunset-322f79080cad.mp4')}
					from={839}
					durationInFrames={34}
					muted
					objectFit="cover"
					style={{width: '100%', height: '100%', objectPosition: '50% 41%'}}
				/>
				<Video
					name="Boombox stage visuals at night"
					src={asset('festival-IMG_4504-concert-night-22cf77201b18.mp4')}
					from={873}
					durationInFrames={57}
					trimBefore={90}
					muted
					objectFit="cover"
					style={{width: '100%', height: '100%', objectPosition: '50% 43%'}}
				/>
				<Video
					name="Miami stage visuals at night"
					src={asset('festival-IMG_4505-concert-night-2754315f26b3.mp4')}
					from={930}
					durationInFrames={58}
					trimBefore={96}
					muted
					objectFit="cover"
					style={{width: '100%', height: '100%', objectPosition: '50% 40%'}}
				/>
				<Video
					name="Open-air stage · white strobes into magenta on the drop"
					src={asset('festival-open-air-light-drop-3f72416d5046.mp4')}
					from={988}
					durationInFrames={93}
					trimBefore={212}
					volume={(frame) =>
						interpolate(
							frame,
							[0, 14, 33, 39, 47, 83, 92],
							[0, 0.04, 0.06, 0.12, 0.07, 0.07, 0],
							{
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
							},
						)
					}
					objectFit="cover"
					style={{width: '100%', height: '100%', objectPosition: '50% 43%'}}
					muted
				/>
				<Img
					name="Stand-up at the flipchart, pointing at the ride"
					src={asset('standup-flipchart-1-f283ff99e869.jpg')}
					from={1917}
					durationInFrames={73}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						objectPosition: '50% 55%',
						transformOrigin: '22% 40%',
						scale: interpolate(frame, [1917, 1989], [1, 1.1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				/>
				<Img
					name="Stand-up at the flipchart, talking to the crowd"
					src={asset('standup-flipchart-2-98f22c1b47b1.jpg')}
					from={1990}
					durationInFrames={78}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						objectPosition: '50% 52%',
						transformOrigin: '75% 40%',
						scale: interpolate(frame, [1990, 2067], [1.12, 1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				/>
				<Video
					name="Fist up at the decks with the disco ball projection"
					src={asset('IMG_7933-fist-up-4bd52b6001c1.mp4')}
					from={2068}
					durationInFrames={126}
					trimBefore={9}
					muted
					style={{
						width: '100%',
						height: '100%',
						transformOrigin: '45% 48%',
						scale: interpolate(frame, [2068, 2193], [1.25, 1.38], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}),
					}}
				/>
				<Video
					name="Office re-recording · code on the wall, then the lights come on"
					src={RERECORDING_VIDEO_URL}
					from={2194}
					trimBefore={138641}
					durationInFrames={174}
					playbackRate={174 / 112}
					muted
					style={{width: '100%', height: '100%'}}
				/>
			</Track>
			<Track name="Graphics">
				<PaperDiscoIntro
					name="Paper disco intro"
					from={622}
					durationInFrames={PAPER_DISCO_INTRO_DURATION_IN_FRAMES}
				/>
				<YearThrowback
					name="2027 to 2025 throwback"
					from={706}
					durationInFrames={YEAR_THROWBACK_DURATION_IN_FRAMES}
				/>
				<BirthdayPolaroids
					name="30th birthday polaroids"
					from={1081}
					durationInFrames={BIRTHDAY_POLAROIDS_DURATION_IN_FRAMES}
				/>
				<BirthdayInvitation
					name="Birthday Bash 2026 invitation"
					from={1239}
					durationInFrames={BIRTHDAY_INVITATION_DURATION_IN_FRAMES}
				/>
				<VibeEditPost
					name="Vibe-edit test post"
					from={1365}
					durationInFrames={VIBE_EDIT_POST_DURATION_IN_FRAMES}
				/>
				<AgentSkillsPost
					name="Remotion Agent Skills announcement"
					from={1536}
					durationInFrames={AGENT_SKILLS_POST_DURATION_IN_FRAMES}
				/>
			</Track>
			<Track name="Music">
				<Audio
					name="Running Around · instrumental build and drop"
					src={asset('running-around-build-and-openair-1a165ee741b8.wav')}
					from={95}
					trimBefore={95}
					durationInFrames={986}
					volume={(frame) =>
						interpolate(
							frame,
							[0, 12, 159, 456, 520, 524, 593, 611, 680, 893, 926, 962, 985],
							[
								0, 0.045, 0.07, 0.09, 0.1, 0.58, 0.58, 0.07, 0.085, 0.085,
								0.025, 0.025, 0,
							],
							{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
						)
					}
				/>
				<Audio
					name="Lovestruck · build to my own DJ set"
					src={asset('lovestruck-instrumental-fba4e12076a9.mp3')}
					from={lovestruckStart}
					trimBefore={lovestruckDropInSource - lovestruckDropInCue}
					durationInFrames={2306 - lovestruckStart}
					volume={(frame) =>
						interpolate(
							frame,
							[
								0,
								18,
								836,
								1020,
								lovestruckDropInCue,
								lovestruckDropInCue + 5,
								1208,
								1224,
							],
							[0, 0.14, 0.14, 0.18, 0.21, 0.105, 0.105, 0],
							{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
						)
					}
				/>
			</Track>
			<Track name="Song vocals">
				<Audio
					name="Running Around · first hook"
					src={asset('running-around-drop-vocal-8511e340aed1.wav')}
					from={619}
					durationInFrames={75}
					volume={(frame) =>
						interpolate(frame, [69, 74], [0.67, 0], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						})
					}
				/>
			</Track>
			{narration}
			<Marker from={42}>
				this needs some hint "programmable", with an arrow
			</Marker>
			<Marker from={1986}>too long and too boring</Marker>
			<Marker from={628}>
				{
					'the title should have also a spinning record, and maybe it should say disco light show? also, we might wanna consider removing the background and just blur the previous scene'
				}
			</Marker>
			<Marker from={1785}>I'm spending too long bragging here.</Marker>
		</>
	);
};
