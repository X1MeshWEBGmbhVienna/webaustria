// Extract the YouTube video ID from various URL formats or plain ID
export const getYouTubeId = (input: string): string => {
  const m =
    input.match(/(?:youtu\.be\/|v=)([\w-]{11})/) ||
    input.match(/^([\w-]{11})$/);
  return m ? m[1] : "";
};

// Build the YouTube thumbnail URL
export const getYouTubeThumb = (
  idOrUrl: string,
  size: "max" | "hq" = "max"
): string => {
  const id = getYouTubeId(idOrUrl);
  return size === "max"
    ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg`
    : `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};
