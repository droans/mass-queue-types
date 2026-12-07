import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser, Track } from "../utils.js";

export interface getPodcastEpisodesServiceRespnse {
  response: {
    episodes: Track[];
  }
};

export type getPodcastEpisodeServiceData = getCollectionServiceDataWithUser;

export interface getPodcastEpisodeServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_podcast_episodes';
  service_data: getPodcastEpisodeServiceData;
}
