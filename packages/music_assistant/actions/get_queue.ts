import { QueueItemSchema } from "../types.js";
import { baseMusicAssistantServiceWithResponseSchema } from "../utils.js";

export interface baseMediaItemFromMassItem {
  media_type: string;
  uri: string;
  name: string;
  version: string;
  image: string | null;
  favorite?: boolean | null
  explicit: boolean | null;
  dscart_image?: string | null;
  fanart_image?: string | null;
  artists?: baseMediaItemFromMassItem[];
  album?: baseMediaItemFromMassItem;
}


export interface getQueueQueueItemStreamDetailsSchema {
  provider: string;
  item_id: string;
  content_type: string;
  sample_rate: number;
  bit_depth: number;
  bitrate?: number | null;
}
export interface getQueueQueueItemSchema {
  queue_item_id: string;
  name: string;
  duration?: number | null;
  media_item?: baseMediaItemFromMassItem;
  stream_title?: string | null;
  stream_details?: getQueueQueueItemStreamDetailsSchema;
}


export interface getQueuePartialServiceResponse {
  queue_id: string;
  active: boolean;
  name: string;
  items: number;
  shuffle_enabled: boolean;
  repeat_mode: boolean;
  current_index: number | null;
  elapsed_time: number;
  current_item: QueueItemSchema | null;
  next_item: QueueItemSchema | null;
  queue_items?: getQueueQueueItemSchema[];


}
type getQueueServiceEntitiesResponse = Record<string, getQueuePartialServiceResponse>;

export interface getQueueServiceResponse {
  response: getQueueServiceEntitiesResponse;
}

export interface getQueueServiceData {
  entity_id: string;
  limit?: number;
  offset?: number;
  username?: number;
}

export interface getQueueServiceSchema
  extends baseMusicAssistantServiceWithResponseSchema {
  service: "get_queue"
  service_data: getQueueServiceData
}
