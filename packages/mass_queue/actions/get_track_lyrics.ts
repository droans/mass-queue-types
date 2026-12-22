import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser, Track } from "../utils.js";

export type LyricType = `default` | `lrc_lyrics` | `all`;

export interface PlaylistTrack extends Track {
  position: number;
}

export interface getTrackLyricsServiceResponse {
  response: {
    lyrics?: string;
    lrc_lyrics?: string;
    parsed_lrc_lyrics?: Record<number, string>;
  }
}

export interface getTrackLyricsServiceData extends getCollectionServiceDataWithUser {
    lyrics_type: LyricType;
}

export interface getPlaylistTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_track_lyrics';
  service_data: getTrackLyricsServiceData;
}
