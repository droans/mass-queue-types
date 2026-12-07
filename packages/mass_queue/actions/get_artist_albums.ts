import { Album } from "../types/media-items.js";
import { baseMassQueueServiceWithResponseSchema, getCollectionServiceDataWithUser} from "../utils.js";

export type getArtistAlbumsServiceData = getCollectionServiceDataWithUser;

export interface getArtistAlbumsServiceResponse {
  response: {
    albums: Album[];
  }
}

export interface getArtistTracksServiceSchema extends baseMassQueueServiceWithResponseSchema {
  service: 'get_artist_albums';
  service_data: getArtistAlbumsServiceData;
}
