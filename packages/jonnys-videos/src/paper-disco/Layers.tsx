import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {usePaperDiscoLayout} from './layout';
import {NeonRays} from './NeonRays';
import {NotebookSheet} from './NotebookSheet';
import {PaperDiscoBall} from './PaperDiscoBall';

/** Transparent ball only — render as ProRes 4444 / PNG sequence for layering. */
export const PaperDiscoBallLayer: React.FC = () => {
	const {width, height} = useVideoConfig();
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<PaperDiscoBall
				gridOpacity={null}
				name="Paper disco ball"
				size={Math.min(width, height)}
				shadow
				shadowOpacity={0.25}
			/>
		</AbsoluteFill>
	);
};

/** Same ball, no shadow — add your own shadow in the edit. */
export const PaperDiscoBallNoShadowLayer: React.FC = () => {
	const {width, height} = useVideoConfig();
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<PaperDiscoBall
				gridOpacity={null}
				name="Paper disco ball"
				size={Math.min(width, height)}
				shadow={false}
			/>
		</AbsoluteFill>
	);
};

/** Neon rays on transparent. Put it under the paper layers. */
export const NeonRaysLayer: React.FC = () => {
	const {width, height, rayLength} = usePaperDiscoLayout();
	return (
		<AbsoluteFill>
			<NeonRays
				gridOpacity={null}
				name="Neon rays"
				centerX={width / 2}
				centerY={height / 2}
				length={rayLength}
			/>
		</AbsoluteFill>
	);
};

/** A full lined notebook page with punched holes, slightly inset so the torn edge shows. */
export const NotebookPageLayer: React.FC = () => {
	const {width, height} = useVideoConfig();
	const inset = Math.round((Math.min(width, height) * 40) / 1080);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<NotebookSheet
				name="Notebook page"
				width={width - 2 * inset}
				height={height - 2 * inset}
				seed={7}
				tornness={26}
			/>
		</AbsoluteFill>
	);
};
