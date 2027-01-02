import {useEffect, useMemo, useState} from 'react';
import {createEffect, random, useDelayRender} from 'remotion';
import {PAPER_SURFACE_URL} from './textures';

let scan: Promise<HTMLCanvasElement> | null = null;

export const usePaperGrain = () => {
	const [sheet, setSheet] = useState<HTMLCanvasElement | null>(null);
	const {delayRender, continueRender, cancelRender} = useDelayRender();
	useEffect(() => {
		const handle = delayRender('Loading the paper surface');
		if (!scan) {
			const image = new Image();
			// The hosted scan is drawn to a canvas, which must stay readable.
			image.crossOrigin = 'anonymous';
			image.src = PAPER_SURFACE_URL;
			scan = image.decode().then(() => {
				const canvas = document.createElement('canvas');
				canvas.width = image.naturalWidth;
				canvas.height = image.naturalHeight;
				const ctx = canvas.getContext('2d');
				if (!ctx) throw new Error('Could not prepare the paper surface');
				// Lift the paper toward white while keeping its creases and fibers.
				ctx.filter = 'grayscale(1) contrast(1.95) brightness(1.08)';
				ctx.drawImage(image, 0, 0);
				return canvas;
			});
		}

		let mounted = true;
		scan
			.then((loaded) => {
				if (mounted) {
					setSheet(loaded);
					continueRender(handle);
				}
			})
			.catch((err) => {
				scan = null;
				if (mounted) cancelRender(err);
			});
		return () => {
			mounted = false;
			continueRender(handle);
		};
	}, [delayRender, continueRender, cancelRender]);

	return useMemo(
		() =>
			createEffect<{rotation: number; scrap: number | null}>({
				type: 'paper-disco.grain',
				label: 'Paper surface',
				documentationLink: null,
				backend: '2d',
				schema: {},
				validateParams: () => undefined,
				calculateKey: ({rotation, scrap}) =>
					`paper-grain-${Boolean(sheet)}-${rotation}-${scrap}`,
				setup: () => null,
				cleanup: () => undefined,
				apply: ({source, target, width, height, contentRect, params}) => {
					const ctx = target.getContext('2d');
					if (!ctx) throw new Error('Could not draw the paper surface');
					ctx.clearRect(0, 0, width, height);
					if (!sheet) {
						ctx.drawImage(source, 0, 0, width, height);
						return;
					}

					const {x, y, width: w, height: h} = contentRect;
					const {rotation, scrap} = params;
					const scale = Math.max(w / sheet.width, h / sheet.height);
					// Each letter is cut from a different, smaller portion of the sheet.
					const zoom = scrap === null ? 1 : 3.6;
					const sw = w / scale / zoom;
					const sh = h / scale / zoom;
					const sx =
						(sheet.width - sw) *
						(scrap === null ? 0.5 : random(`paper-x-${scrap}`));
					const sy =
						(sheet.height - sh) *
						(scrap === null ? 0.5 : random(`paper-y-${scrap}`));
					ctx.save();
					ctx.translate(x + w / 2, y + h / 2);
					ctx.rotate((rotation * Math.PI) / 180);
					ctx.drawImage(sheet, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
					ctx.restore();
					ctx.save();
					ctx.globalCompositeOperation = 'multiply';
					ctx.drawImage(source, 0, 0, width, height);
					ctx.globalCompositeOperation = 'destination-in';
					ctx.drawImage(source, 0, 0, width, height);
					ctx.restore();
				},
			}),
		[sheet],
	);
};
