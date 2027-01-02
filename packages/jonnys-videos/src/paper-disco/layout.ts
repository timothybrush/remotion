import {useVideoConfig, type CalculateMetadataFunction} from 'remotion';
import {z} from 'zod';

export const paperDiscoSchema = z.object({widescreen: z.boolean()});

export const calculatePaperDiscoMetadata: CalculateMetadataFunction<
	z.infer<typeof paperDiscoSchema>
> = ({props}) => (props.widescreen ? {width: 1920, height: 1080} : {});

export const usePaperDiscoLayout = () => {
	const {width, height} = useVideoConfig();
	return {
		width,
		height,
		ballSize: Math.round((Math.min(width, height) * 900) / 1080),
		rayLength: (Math.max(width, height) * 1500) / 1920,
	};
};
