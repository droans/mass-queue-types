import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceData, getTracksServiceResponse } from "../utils.js";

export type getArtistTopTracksServiceData = getCollectionItemsServiceData;

export type getArtistTopTracksServiceResponse = getTracksServiceResponse;

export interface getArtistTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist_top_tracks';
  service_data: getArtistTopTracksServiceData;
}

