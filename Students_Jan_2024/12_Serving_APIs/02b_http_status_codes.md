[Back to Goals](./00_goals.md)

# HTTP Protocol

## Status Codes

HTTP status codes are three-digit numbers that are returned by a server in response to a client's request. They are part of the HTTP response structure and indicate the status of the requested resource. Here are the five classes of HTTP status codes:

### Status Codes - 1xx

**1xx** status codes are informational and indicate that the request was received and understood. It is rare to see these in actual use, as they're typically used for network protocols, not for things like web APIs. 

Here are the standard **1xx** status codes:

1. **100 Continue:** The server received the start of a request. The client should continue to send the rest.
1. **101 Switching Protocols:** The client requested to switch protocols and the server agreed.
1. **102 Processing (WebDAV):** The server uses this to keep the client from timing out while the server processes the request.
1. **103 Early Hints:** The server sends this while preparing the response to let the client start preloading resources.


### Status Codes - 2xx

**2xx** status codes indicate that the client's request was successfully received, understood, and accepted. 

Here are some of the most common **2xx** status codes:

1. **200 OK:** Standard success response. GET returns the resource, POST may return the result.
1. **201 Created:** New resource(s) were successfully created, usually following a POST request.
1. **202 Accepted:** Request accepted and is processing, but not complete. Used for asynchronous processing.
1. **203 Non-Authoritative Information:** Request was successful, but the information may be from another source.
1. **204 No Content:** Request was successful, but there's no representation to return (i.e. the response is empty).
1. **205 Reset Content:** Request was successful, but the client should clear the view that caused the request.
1. **206 Partial Content:** Only part of the resource is returned due to a range header from the client. Used for large media downloads.

### Status Codes - 3xx

**3xx** status codes are used to indicate that the client must take additional action to complete the request. These status codes are primarily used to handle URL redirection. 

Here are some of the most common **3xx** status codes:

1. **300 Multiple Choices:** There are multiple options the client can select from.

1. **301 Moved Permanently:** The URL has permanently changed to a new location.

1. **302 Found:** The resource is temporarily located at a different URL.

1. **303 See Other:** The response is at a different URL; GET should be used to retrieve it.

1. **304 Not Modified:** The resource hasn't changed, and the cached version can be used.

1. **307 Temporary Redirect:** The resource is temporarily at a different URL; use the same HTTP method for future requests.

1. **308 Permanent Redirect:** The resource has moved permanently to a new URL; use the same HTTP method for future requests.


### Status Codes - 4xx

**4xx** status codes are client error responses. They indicate that the client seems to have erred. 

Here are some of the most common **4xx** status codes:

1. **400 Bad Request:** The server didn't understand the request. Don't repeat without changes.
1. **401 Unauthorized:** Authentication needed. Response includes a WWW-Authenticate challenge.
1. **403 Forbidden:** Request understood, but refused. Authentication required.
1. **404 Not Found:** Requested resource can't be found.
1. **405 Method Not Allowed:** Server knows but doesn't support the request method.
1. **406 Not Acceptable:** Server can't match acceptable values in request's headers.
1. **408 Request Timeout:** Server wants to close unused connection.
1. **429 Too Many Requests:** User has exceeded request limit.
1. **451 Unavailable For Legal Reasons:** Requested resource is illegal in some areas.

### Status Codes - 5xx

**5xx** status codes indicate server errors. This means that the server failed to fulfill a valid request. The issue lies with the server's ability to process the request, not with the request itself. 

Here are some common **5xx** status codes:

1. **500 Internal Server Error:** General server error. The server doesn't know the problem.
1. **501 Not Implemented:** The server can't fulfill the request due to unsupported functionality.
1. **502 Bad Gateway:** The server, acting as a gateway, got an invalid response from another server.
1. **503 Service Unavailable:** The server can't handle the request right now due to overload or maintenance.
1. **504 Gateway Timeout:** The server, acting as a gateway, didn't get a timely response from another server.
1. **505 HTTP Version Not Supported:** The server doesn't support the HTTP version used in the request.
1. **507 Insufficient Storage:** The server can't store the needed data to complete the request.
1. **508 Loop Detected:** The server found an infinite loop while processing a request.
1. **511 Network Authentication Required:** The client needs to authenticate to access the network.

---
---