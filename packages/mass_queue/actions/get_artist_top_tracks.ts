import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceDataWithImageSize, getTracksServiceResponse } from "../utils.js";

export type getArtistTopTracksServiceData = getCollectionItemsServiceDataWithImageSize;

export type getArtistTopTracksServiceResponse = getTracksServiceResponse;

export interface getArtistTopTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist_top_tracks';
  service_data: getArtistTopTracksServiceData;
}

