# Brave Search Unofficial SDK

Unofficial **Brave Search API** client for Python, JavaScript/TypeScript, Go, PHP, Ruby, Java and C#. Ask Brave Search to fetch a public web page again: submit the page's URL and get back whether Brave accepted the submission.

- **1 endpoint**, each returning JSON, with one method per endpoint in every language.
- **Works with no setup.** With no key, a client uses a shared demo key (30 requests a minute and 300 a day per network).
- **Your own key lifts the limit.** [Create a free key](https://maviapi.com/sign-up?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave): a 7-day trial with 5,000 credits, no card.
- **Kept working.** The API is hosted by [maviapi](https://maviapi.com/apis/search-brave?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave), which monitors it and repairs it when the website changes.

> This project is not affiliated with, endorsed by or sponsored by Brave Search (search.brave.com). All trademarks belong to their owners.

## Quick start

### Python

```bash
pip install "git+https://github.com/maviapi-sdks/search-brave-unofficial-sdk#subdirectory=python"
```

```python
from search_brave_sdk import SearchBraveClient

client = SearchBraveClient()  # or SearchBraveClient("mvk_live_...")
result = client.submit_url(url="https://example.com/")
print(result)
```

### JavaScript / TypeScript

```bash
npm install github:maviapi-sdks/search-brave-unofficial-sdk
```

```javascript
import { SearchBraveClient } from "search-brave-unofficial-sdk";

const client = new SearchBraveClient(); // or new SearchBraveClient({ apiKey: "mvk_live_..." })
const result = await client.submitUrl({ url: "https://example.com/" });
console.log(result);
```

### Go

```bash
go get github.com/maviapi-sdks/search-brave-unofficial-sdk
```

```go
package main

import (
	"context"
	"fmt"
	"log"

	searchbrave "github.com/maviapi-sdks/search-brave-unofficial-sdk"
)

func main() {
	client := searchbrave.New("") // or searchbrave.New("mvk_live_...")
	result, err := client.SubmitUrl(context.Background(), searchbrave.Params{"url": "https://example.com/"})
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(string(result))
}
```

### PHP

```bash
composer config repositories.search-brave-unofficial-sdk vcs https://github.com/maviapi-sdks/search-brave-unofficial-sdk
composer require maviapi-sdks/search-brave-unofficial-sdk:dev-main
```

```php
<?php

require 'vendor/autoload.php';

use SearchBraveSdk\SearchBraveClient;

$client = new SearchBraveClient(); // or new SearchBraveClient('mvk_live_...')
$result = $client->submitUrl(url: 'https://example.com/');
print_r($result);
```

### Ruby

```ruby
# Gemfile
gem "search_brave_sdk", git: "https://github.com/maviapi-sdks/search-brave-unofficial-sdk", branch: "main"
```

```ruby
require "search_brave_sdk"

client = SearchBraveSdk::Client.new # or SearchBraveSdk::Client.new(api_key: "mvk_live_...")
result = client.submit_url(url: "https://example.com/")
puts result
```

### Java

```xml
<!-- pom.xml: the JitPack repository, then the dependency -->
<repository>
  <id>jitpack.io</id>
  <url>https://jitpack.io</url>
</repository>

<dependency>
  <groupId>com.github.maviapi-sdks</groupId>
  <artifactId>search-brave-unofficial-sdk</artifactId>
  <version>main-SNAPSHOT</version>
</dependency>
```

The client is one file with no dependencies, so you can also copy [`SearchBraveClient.java`](java/src/main/java/com/maviapi/searchbrave/SearchBraveClient.java) into your project.

```java
import com.maviapi.searchbrave.SearchBraveClient;
import java.util.Map;

public class Example {
    public static void main(String[] args) {
        SearchBraveClient client = new SearchBraveClient(); // or new SearchBraveClient("mvk_live_...")
        String json = client.submitUrl(Map.of("url", "https://example.com/"));
        System.out.println(json);
    }
}
```

### C#

```bash
git clone https://github.com/maviapi-sdks/search-brave-unofficial-sdk
dotnet add reference search-brave-unofficial-sdk/csharp/SearchBraveSdk.csproj
```

The client is one file with no dependencies, so you can also copy [`SearchBraveClient.cs`](csharp/SearchBraveClient.cs) into your project.

```csharp
using SearchBraveSdk;

var client = new SearchBraveClient(); // or new SearchBraveClient("mvk_live_...")
var result = await client.SubmitUrlAsync(new Dictionary<string, object?> { ["url"] = "https://example.com/" });
Console.WriteLine(result);
```

## Endpoints

| Endpoint | What it returns | Credits per call |
|---|---|---|
| [`GET /submit_url`](#get-submit_url) | Asks Brave Search to re-fetch (re-crawl) a public web page, as its submit-url form does. | 5 |

Try each one in the browser on the [Brave Search API page](https://maviapi.com/apis/search-brave?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave).

## Authentication

A client takes the key you give it. With none, it reads the `MAVIAPI_API_KEY` environment variable, and then uses the shared demo key (30 requests a minute and 300 a day per network). To get your own, [sign up](https://maviapi.com/sign-up?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave) and create a key on the [keys page](https://maviapi.com/dashboard/keys). A successful request uses the credits its endpoint lists; a failed request is free. Plans are on the [pricing page](https://maviapi.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave).

## Errors

A request the API answers with an error status raises an `ApiError` (in Go, returns an `*Error`) with the HTTP status, a machine-readable code and a message. In Java it carries the status and the response body.

| Status | Code | Meaning |
|---|---|---|
| 400 | `bad_request` | A parameter is missing or cannot be used (`bad_request`), or, with the `x-maviapi-strict: 1` request header, a query param the operation does not take was sent (`unknown_param`, with the names in `params`). |
| 401 | `missing_api_key` | No API key was sent, or the key is invalid or revoked (`missing_api_key`, `invalid_api_key`). |
| 402 | `credit_limit_reached` | The plan's credits for this period are used up. |
| 403 | `account_banned` | The account that owns the key is suspended. |
| 429 | `rate_limited` | Too many requests for this key (`rate_limited`), or too many at once for its plan (`concurrency_limited`). Wait the number of seconds in `Retry-After`. |
| 502 | `scrape_failed` | The source site could not be read this time. Retrying later usually works. |

## Endpoint reference

Base URL: `https://api.maviapi.com/v1/sites/search-brave`. API version 2026-12-02. The same contract is in [`openapi.json`](openapi.json).

### `GET /submit_url`

Asks Brave Search to re-fetch (re-crawl) a public web page, as its submit-url form does.

accepted is true when Brave answered HTTP 200 (the form shows "Thank you for your submission."); status is the HTTP status Brave answered with.

Each successful request uses 5 credits.

An answer is kept up to 6 hours and given again to the same request; `age` (or the `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or `max_age=0` to read the site now.

Methods: `submit_url` (Python, Ruby) · `submitUrl` (JavaScript/TypeScript, PHP, Java) · `SubmitUrl` (Go) · `SubmitUrlAsync` (C#)

Parameters:

- `url` (string, optional): full http:// or https:// address of the public page to re-fetch, e.g. https://example.com/page. Example: `https://example.com/`.
- `max_age` (integer, optional): Serve a stored answer only when it was read at most this many seconds ago (0 to 86400); older, the site is read again. Without it a stored answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value is 400 invalid_max_age.

<details>
<summary>Example response</summary>

```json
{
  "url": "https://example.com/",
  "accepted": true,
  "status": 200,
  "message": "Thank you for your submission.",
  "fetched_at": "2026-11-25T09:30:00.000Z",
  "age": 0
}
```

</details>

## More

- [Brave Search API page](https://maviapi.com/apis/search-brave?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave): live examples and the changelog.
- [OpenAPI document](https://api.maviapi.com/v1/apis/search-brave/openapi.json) and [Postman collection](https://api.maviapi.com/v1/apis/search-brave/postman.json).
- [maviapi MCP server](https://maviapi.com/docs#mcp): the same API as tools for Claude, Cursor and other AI agents.
- [All maviapi APIs](https://maviapi.com/apis?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave). Need a website that is not there? [Ask for it](https://maviapi.com/?utm_source=github&utm_medium=readme&utm_campaign=sdk-search-brave) and get an API for it.

Other unofficial SDKs: [A101](https://github.com/maviapi-sdks/a101-unofficial-sdk) · [Airbnb](https://github.com/maviapi-sdks/airbnb-unofficial-sdk) · [Amazon Türkiye](https://github.com/maviapi-sdks/amazon-tr-unofficial-sdk) · [Booking.com](https://github.com/maviapi-sdks/booking-unofficial-sdk) · [Bubilet](https://github.com/maviapi-sdks/bubilet-unofficial-sdk) · [FlightList](https://github.com/maviapi-sdks/flightlist-unofficial-sdk) · [GetYourGuide](https://github.com/maviapi-sdks/getyourguide-unofficial-sdk) · [Google Maps](https://github.com/maviapi-sdks/google-maps-unofficial-sdk) · [Google Search](https://github.com/maviapi-sdks/google-search-unofficial-sdk) · [Hepsiburada](https://github.com/maviapi-sdks/hepsiburada-unofficial-sdk) · [Instagram](https://github.com/maviapi-sdks/instagram-unofficial-sdk) · [Kiwi.com](https://github.com/maviapi-sdks/kiwi-unofficial-sdk) · [Madrid Cultural Agenda](https://github.com/maviapi-sdks/madrid-cultural-agenda-unofficial-sdk) · [MarineTraffic](https://github.com/maviapi-sdks/marinetraffic-unofficial-sdk) · [Speedtest](https://github.com/maviapi-sdks/speedtest-unofficial-sdk) · [Trainline](https://github.com/maviapi-sdks/trainline-unofficial-sdk) · [Trendyol](https://github.com/maviapi-sdks/trendyol-unofficial-sdk) · [Tripadvisor](https://github.com/maviapi-sdks/tripadvisor-unofficial-sdk) · [Yemeksepeti](https://github.com/maviapi-sdks/yemeksepeti-unofficial-sdk) · [YouTube](https://github.com/maviapi-sdks/youtube-unofficial-sdk)

## License

MIT. See [LICENSE](LICENSE).
