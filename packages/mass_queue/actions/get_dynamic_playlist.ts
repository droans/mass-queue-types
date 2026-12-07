import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser } from "../utils.js";
import { getPlaylistServiceResponse } from "./get_playlist.js";

export type getDynamicPlaylistServiceResponse = getPlaylistServiceResponse;

export type getDynamicPlaylistServiceData = getCollectionServiceDataWithUser

export interface getDynamicPlaylistServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_dynamic_playlist';
  service_data: getDynamicPlaylistServiceData;
}
