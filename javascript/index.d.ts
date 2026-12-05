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
  /**
   * Serve a stored answer only when it was read at most this many seconds ago (0 to
   * 86400); older, the site is read again. Without it a stored answer is served up to
   * the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value
   * is 400 invalid_max_age
   */
  "max_age"?: number;
}

export declare class SearchBraveClient {
  constructor(options?: ClientOptions);
  request(path: string, params?: Record<string, unknown>, required?: string[]): Promise<Record<string, any>>;
  /**
   * Asks Brave Search to re-fetch (re-crawl) a public web page, as its submit-url form
   * does.
   *
   * accepted is true when Brave answered HTTP 200 (the form shows "Thank you for your
   * submission."); status is the HTTP status Brave answered with.
   *
   * Each successful request uses 5 credits.
   *
   * An answer is kept up to 6 hours and given again to the same request; `age` (or the
   * `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or
   * `max_age=0` to read the site now.
   *
   * Parameters:
   *   url (string): full http:// or https:// address of the public page to re-fetch,
   *     e.g. https://example.com/page
   *   max_age (integer): Serve a stored answer only when it was read at most this many
   *     seconds ago (0 to 86400); older, the site is read again. Without it a stored
   *     answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is
   *     refresh=true. Any other value is 400 invalid_max_age
   */
  submitUrl(params?: SubmitUrlParams): Promise<Record<string, any>>;
}
