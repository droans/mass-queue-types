import { ImageSize } from "../types/enums.js";
import { baseMassQueueServiceWithResponseSchema } from "../utils.js";

export interface queueItem {
  media_title: string;
  media_album_name: string;
  media_artist: string;
  media_content_id: string;
  queue_item_id: string;
  media_image: string;
  favorite?: boolean | null;
}

export type queueItems = queueItem[];

type getQueueItemsPartialServiceResponse = Record<string, queueItems>;

export interface getQueueItemsServiceResponse {
  response: getQueueItemsPartialServiceResponse;
}

export interface getQueueItemsServiceData {
  entity: string;
  limit_before?: number;
  limit_after?: number;
  limit?: number;
  offset?: number;
  image_size?: ImageSize;
}

export interface getQueueItemsServiceSchema
  extends baseMassQueueServiceWithResponseSchema {
  service: "get_queue_items";
  service_data: getQueueItemsServiceData;
}
