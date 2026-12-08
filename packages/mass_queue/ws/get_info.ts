import { PlayerFeature, PlayerType } from "../types/enums.js";
import { baseWSResponseSchema, WSResponseSchemaFailure } from "../types/ws.js";

export interface getInfoWSServiceSchema {
  type: "mass_queue/get_info";
  entity_id: string;
}

export interface getInfoSuccessWSResponseSchema extends baseWSResponseSchema {
  available: boolean;
  can_group_with: string[];
  connection: {
    configuration_url: string;
    url: string;
  };
  entries: {
    music_assistant: string;
    mass_queue: string;
  };
  features: PlayerFeature[];
  manufacturer: string | null;
  model: string | null;
  name: string;
  player_id: string;
  provider: string;
  queue_id: string | null;
  server: {
    connection: {
      url: string;
      websocket: string;
    };
  };
  synced_to: string | null;
  type: PlayerType;
  control_entities: {
    favorite: string | null;
    crossfade: string | null;
    autoplay: string | null;
    bass: string | null;
    treble: string | null;
    loudness: string | null;
    night_mode: string | null;
    speech_enhancement: string | null;
  }
}

export type getInfoWSResponseSchema = getInfoSuccessWSResponseSchema | WSResponseSchemaFailure;
