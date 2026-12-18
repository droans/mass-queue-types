import { Track } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceDataWithImageSize } from "../utils.js";

export interface getSimilarTracksServiceResponse {response: {tracks: Track[]}};

export type getSimilarTracksServiceData = getCollectionItemsServiceDataWithImageSize;

export interface getSimilarTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_similar_tracks';
  service_data: getSimilarTracksServiceData;
}
