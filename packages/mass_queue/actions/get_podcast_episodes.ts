import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUserAndImageSize, Track } from "../utils.js";

export interface getPodcastEpisodesServiceRespnse {
  response: {
    episodes: Track[];
  }
};

export type getPodcastEpisodeServiceData = getCollectionServiceDataWithUserAndImageSize;

export interface getPodcastEpisodeServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_podcast_episodes';
  service_data: getPodcastEpisodeServiceData;
}
