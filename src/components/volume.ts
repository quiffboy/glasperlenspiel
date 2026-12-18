const srcImageUrl = import.meta.env.VITE_SRC_IMAGE_URL;
const srcImageNameFormat = import.meta.env.VITE_SRC_IMAGE_NAME_FORMAT;

export function getPageCount(volume: number): number {
    const key = `VITE_UTR${volume}_PAGE_COUNT`;
    const pageCount = Number(import.meta.env[key]);

    if (!Number.isInteger(pageCount) || pageCount < 1) {
        throw new Error(`Invalid or missing ${key}`);
    }

    return pageCount;
}

export function getPageImageUrl(volume: number, page: number): string {
    const imageName = srcImageNameFormat
        .replaceAll("{vol}", String(volume))
        .replaceAll("{pageNum}", String(page));

    return `${srcImageUrl}${imageName}`;
}
