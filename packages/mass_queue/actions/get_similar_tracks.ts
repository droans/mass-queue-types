import { Track } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceData } from "../utils.js";

export interface getSimilarTracksServiceResponse {response: {tracks: Track[]}};

export type getSimilarTracksServiceData = getCollectionItemsServiceData;

export interface getSimilarTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_similar_tracks';
  service_data: getSimilarTracksServiceData;
}
