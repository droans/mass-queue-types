import { Artist } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser } from "../utils.js";

export interface getArtistServiceResponse {response: Artist};

export type getArtistServiceData = getCollectionServiceDataWithUser

export interface getArtistServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist';
  service_data: getArtistServiceData;
}
