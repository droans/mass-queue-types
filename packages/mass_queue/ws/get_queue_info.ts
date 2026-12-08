import { baseWSResponseSchema, WSResponseSchemaFailure } from "../types/ws.js";

export interface getQueueInfoWSServiceSchema {
  type: "mass_queue/get_queue_info";
  entity_id: string;
}
export interface getQueueInfoSuccessWSServiceResponseSchema extends baseWSResponseSchema {
  autoplay_enabled: boolean;
  crossfade_enabled: boolean;
  display_name: string;
  ended: boolean;
  flow_mode: boolean;
  playback_speed: number;
  smart_fades_active: boolean;
  smart_shuffle_active: boolean;
}

export type getQueueInfoWSServiceResponseSchema = getQueueInfoSuccessWSServiceResponseSchema | WSResponseSchemaFailure;
