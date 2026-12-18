import { ImageSize } from "./types/enums.js";

export interface baseMassQueueServiceSchema {
  type: "call_service";
  domain: "mass_queue";
  service: string;
}

export interface baseMassQueueServiceWithResponseSchema
  extends baseMassQueueServiceSchema {
  return_response: true;
}

export interface queueItemServiceData {
  entity: string;
  queue_item_id: string;
  username?: string;
}
export interface Track {
  media_title: string;
  media_album_name: string;
  media_artist: string;
  media_content_id: string;
  media_image: string;
  local_image_encoded?: string;
  favorite?: boolean | null;
  duration?: number;
}

export type Tracks = Track[];

export interface getTracksServiceResponse {
  response: {
    tracks: Tracks
  };
}

export interface getCollectionItemsServiceData {
  uri: string;
  config_entry_id: string;
}
export interface getCollectionItemsServiceDataWithImageSize extends getCollectionItemsServiceData {
  image_size?: ImageSize;
}

export interface getCollectionServiceDataWithUser extends getCollectionItemsServiceData {
  username?: string;
}

export interface getCollectionServiceDataWithUserAndImageSize extends getCollectionItemsServiceDataWithImageSize {
  username?: string;
}
