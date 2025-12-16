// FastAPI backend message types
export interface FastAPIMessage {
  message: string;
  session_id?: string;
}

export interface FastAPIResponse {
  message: string;
  session_id?: string;
}
