import { baseWSResponseSchema, WSResponseSchemaFailure } from "../types/ws.js";

export interface getAccessTokenServiceSchema {
    type: "mass_queue/get_access_token";
    entity_id?: string;
    config_entry_id?: string;
}


export interface getAccessTokenSuccessWSResponseSchema extends baseWSResponseSchema {
    token: string;
}

export type getAccessTokenWSResponseSchema = getAccessTokenSuccessWSResponseSchema | WSResponseSchemaFailure;
