import { Podcast } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser } from "../utils.js";

export interface getPodcastServiceResponse {response: Podcast};

export type getPodcastServiceData = getCollectionServiceDataWithUser

export interface getPodcastServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_podcast';
  service_data: getPodcastServiceData;
}
