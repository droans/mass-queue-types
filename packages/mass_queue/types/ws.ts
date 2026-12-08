export interface baseWSResponseSchema {
    status: boolean;
}

export interface WSResponseSchemaFailure extends baseWSResponseSchema {
    status: false;
    message: string;
}
