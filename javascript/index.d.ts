export declare const DEMO_KEY: string;

export interface ClientOptions {
  /** Your maviapi API key. Default: the MAVIAPI_API_KEY environment variable, then the shared demo key. */
  apiKey?: string;
  baseUrl?: string;
  /** Milliseconds. Default 120000. */
  timeout?: number;
  fetch?: typeof fetch;
}

/** An error status answered by the API. */
export declare class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string);
}

export interface SubmitUrlParams {
  /**
   * full http:// or https:// address of the public page to re-fetch, e.g.
   * https://example.com/page
   */
  "url"?: string;
  undefined?: string;
}

export declare class SearchBraveClient {
  constructor(options?: ClientOptions);
  request(path: string, params?: Record<string, unknown>, required?: string[]): Promise<Record<string, any>>;
  /**
   * Asks Brave Search to re-fetch (re-crawl) a public web page, as the form at
   * https://search.brave.com/submit-url does. Returns {"url", "accepted", "status",
   * "message"}: accepted is true when Brave answered HTTP 200, which the form shows as
   * "Thank you for your submission."; status is the HTTP status Brave answered the
   * submission with.
   *
   * Each successful request uses 5 credits.
   *
   * Parameters:
   *   url (string): full http:// or https:// address of the public page to re-fetch,
   *     e.g. https://example.com/page
   *   undefined (string)
   */
  submitUrl(params?: SubmitUrlParams): Promise<Record<string, any>>;
}
