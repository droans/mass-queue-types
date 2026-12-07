import { baseMassQueueServiceWithResponseSchema, getCollectionItemsServiceData } from "../utils.js";
import { getArtistAlbumsServiceResponse } from "./get_artist_albums.js";

export type getArtistTopAlbumsServiceData = getCollectionItemsServiceData;

export type getArtistTopAlbumsServiceResponse = getArtistAlbumsServiceResponse;

export interface getArtistTopAlbumsServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist_top_albums';
  service_data: getArtistTopAlbumsServiceData;
}
