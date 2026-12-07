import { baseMassQueueServiceSchema } from "../utils.js";

export interface skipServiceData {
  entity: string;
  skip_seconds: number;
  username?: string;
}

export interface skipServiceSchema
  extends baseMassQueueServiceSchema {
  service: "skip";
  service_data: skipServiceData;
}
