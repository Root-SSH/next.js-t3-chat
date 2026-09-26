'use client';

import { useCallback, useState } from 'react';
import { getResourceSize } from 'utils';

export function ImageWithSizeOverlay({ src, srcSet, sizes, overlayPosition }) {
    const [imgSize, setImgSize] = useState(undefined);

    const updateSize = useCallback((imgElement) => {
        setImgSize(imgElement?.complete ? getResourceSize(imgElement.currentSrc) : undefined);
    }, []);

    // The image may already be loaded (e.g. from cache) before hydration, in which case
    // onLoad never fires - so also check once when the element is attached.
    const imageRef = useCallback(
        (imgElement) => {
            if (imgElement?.complete) updateSize(imgElement);
        },
        [updateSize]
    );

    return (
        <div className="relative">
            {imgSize && (
                <span
                    className={`absolute py-1.5 px-2.5 text-sm rounded bg-neutral-900/70 top-2.5 ${
                        overlayPosition === 'right' ? 'right-2.5' : 'left-2.5'
                    }`}
                >{`Size: ${Math.ceil(imgSize / 1024)}KB`}</span>
            )}

            <img src={src} srcSet={srcSet} sizes={sizes} alt="Corgi" onLoad={(e) => updateSize(e.currentTarget)} ref={imageRef} />
        </div>
    );
}
