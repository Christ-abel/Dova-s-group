// ResponseBuilder could be expanded later to handle multi-lingual or more complex response formatting
export class ResponseBuilder {
  static buildErrorResponse(message: string) {
    return {
      success: false,
      error: message,
      timestamp: new Date().toISOString()
    };
  }
}
