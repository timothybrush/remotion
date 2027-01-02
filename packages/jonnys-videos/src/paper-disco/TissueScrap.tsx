import {dropShadow} from '@remotion/effects/drop-shadow';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import type React from 'react';
import {CanvasImage} from 'remotion';
import {usePaperGrain} from './use-paper-grain';

// Room around the scrap for its torn edge and shadow, in scrap units.
export const SCRAP_PADDING = 18;

/**
 * A hand-cut scrap of the same tissue paper as the strobes in <NeonRays>, with
 * one glyph printed on it. The glyph outline is in font units, y-up.
 *
 * `w`, `h` are the scrap in its own units, drawn `scale` times as large.
 * `edge` is the cut, as polygon points in a 100 × 126 box. `grain` picks which
 * part of the paper sheet the scrap is cut from.
 */
export const TissueScrap = ({
	name,
	glyph,
	w,
	h,
	edge,
	color,
	grain,
	scale,
	style,
}: {
	name: string;
	glyph: {readonly d: string; readonly bounds: readonly number[]};
	w: number;
	h: number;
	edge: string;
	color: string;
	grain: number;
	scale: number;
	style: React.CSSProperties;
}) => {
	const paperGrain = usePaperGrain();
	const textureWidth = w + 2 * SCRAP_PADDING;
	const textureHeight = h + 2 * SCRAP_PADDING;
	const [minX, minY, maxX, maxY] = glyph.bounds;
	// Fit the ink into the scrap, leaving a margin of paper around it.
	const fit = Math.min((w * 0.7) / (maxX - minX), (h * 0.7) / (maxY - minY));
	const gridSize = 46 / scale;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${textureWidth * 3}" height="${textureHeight * 3}" viewBox="${-SCRAP_PADDING} ${-SCRAP_PADDING} ${textureWidth} ${textureHeight}">
		<defs>
			<clipPath id="scrap"><polygon points="${edge}" transform="scale(${w / 100} ${h / 126})"/></clipPath>
			<pattern id="paper" patternUnits="userSpaceOnUse" x="${(w - gridSize) / 2}" y="${(h - gridSize) / 2}" width="${gridSize}" height="${gridSize}" viewBox="0 0 46 46">
				<rect width="46" height="46" fill="${color}"/>
				<path d="M23 0V46 M0 23H46" fill="none" stroke="#14141e" stroke-opacity="0.4" stroke-width="1.5"/>
			</pattern>
		</defs>
		<rect width="${w}" height="${h}" clip-path="url(#scrap)" fill="url(#paper)"/>
		<path d="${glyph.d}" fill="white" transform="translate(${w / 2 - ((minX + maxX) / 2) * fit} ${h / 2 + ((minY + maxY) / 2) * fit}) scale(${fit} ${-fit})"/>
	</svg>`;

	return (
		<CanvasImage
			name={name}
			src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
			width={Math.round(textureWidth * scale)}
			height={Math.round(textureHeight * scale)}
			fit="fill"
			style={style}
			effects={[
				paperGrain({rotation: 0, scrap: grain}),
				roughenEdges({amount: 1, border: 6, scale: 0.06, seed: 77 + grain}),
				dropShadow({
					radius: 18,
					offsetX: 8,
					offsetY: 14,
					opacity: 0.6,
					color: '#000000',
				}),
			]}
		/>
	);
};
