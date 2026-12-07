export interface getImageWSServiceSchema {
  type: "mass_queue/get_image";
  config_entry_id?: string;
  entity_id?: string;
  media_uri: string;
  force_download?: boolean;
}
export interface getImageWSSuccessfulServiceResponse {
  status: true;
  image: string;
}

export interface getImageWSFailureServiceResponse {
  status: false;
  message: string;
}

export type getImageWSServiceResponse =
  getImageWSFailureServiceResponse | getImageWSSuccessfulServiceResponse;
