import { channelVideos } from './channelVideos.generated'

const MAX_VIDEOS = 4

/** Newest public videos of the channel, read at build time by scripts/sync-videos.mjs. */
export const videos = channelVideos.slice(0, MAX_VIDEOS)
