import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser, getTracksServiceResponse } from "../utils.js";

export type getArtistTracksServiceResponse = getTracksServiceResponse;

export type getArtistTracksServiceData = getCollectionServiceDataWithUser

export interface getArtistTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist_tracks';
  service_data: getArtistTracksServiceData;
}
