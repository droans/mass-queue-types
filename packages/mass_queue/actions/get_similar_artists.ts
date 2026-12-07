import { Artist } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceData } from "../utils.js";

export interface getSimilarArtistsServiceResponse {response: {artists: Artist[]}};

export type getSimilarArtistsServiceData = getCollectionItemsServiceData;

export interface getSimilarArtistsServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_similar_artists';
  service_data: getSimilarArtistsServiceData;
}
