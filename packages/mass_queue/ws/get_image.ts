import { WSResponseSchemaFailure } from "../types/ws.js";

export interface getImageWSServiceSchema {
  type: "mass_queue/get_image";
  config_entry_id?: string;
  entity_id?: string;
  media_uri: string;
  force_download?: boolean;
  image_size?: 0 | 80 | 160 | 256 | 512 | 1024;
}
export interface getImageSuccessWSServiceResponse {
  status: true;
  image: string;
}

export type getImageWSServiceResponse =
  getImageSuccessWSServiceResponse | WSResponseSchemaFailure;
