import { Playlist } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser } from "../utils.js";

export interface getPlaylistServiceResponse {response: Playlist};

export type getPlaylistServiceData = getCollectionServiceDataWithUser

export interface getPlaylistServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_playlist';
  service_data: getPlaylistServiceData;
}
