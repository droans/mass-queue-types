import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUserAndImageSize } from "../utils.js";
import { getPlaylistTracksServiceResponse } from "./get_playlist_tracks.js";


export type getDynamicPlaylistTracksServiceResponse = getPlaylistTracksServiceResponse;

export type getDynamicPlaylistTracksServiceData = getCollectionServiceDataWithUserAndImageSize;

export interface getDynamicPlaylistTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_dynamic_playlist_tracks';
  service_data: getDynamicPlaylistTracksServiceData;
}
