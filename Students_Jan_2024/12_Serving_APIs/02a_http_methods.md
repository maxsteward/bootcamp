[Back to Goals](./00_goals.md)

# HTTP Protocol

The HTTP (Hypertext Transfer Protocol) is commonly used protocol for data exchange on the Web. HTTP operates as a request-response protocol in the client-server computing model. Let's go over some key area of HTTP: 

## URLs

URLs (Uniform Resource Locators) are a fundamental concept in HTTP and the web as a whole. A URL is essentially the address of a specific resource on the web. It tells your browser where to find the resource you're looking for.

A URL consists of several parts:

1. **Scheme:** This is the first part of the URL, and it tells the browser what protocol to use. For web pages, this is usually `http` or `https`.

1. **Host:** This part of the URL specifies the domain name (like `example.com`) or IP address of the server where the resource is located.

1. **Port:** This is an optional part of the URL that specifies the port number at the server to use. 

1. **Path:** This part of the URL specifies the specific resource on the server that the client wants to access. For example, in the URL `http://example.com/articles`, What is considered the path? `/articles` is the path.

1. **Query Parameters:** These are optional and used to send additional data to the server. They are preceded by a `?` and separated by `&`. For example, in `http://example.com/articles?page=2`, What is considered a query parameter? `page=2` is a query parameter.

When a client makes an HTTP request, it uses the URL to determine where to send the request and what resource to ask for.

## HTTP Methods

HTTP methods, also called "request methods", tell the server what you want to do with a resource you're accessing. Each method has a different purpose, but some of them work in similar ways. Here are the methods you'll use most often:

### GET Method

The GET method is a common HTTP method. It's used to request data from a specified resource. The best example of this is when you enter a URL in your browser to view a webpage. Here are some key points about the GET method:

1. **Idempotent**: GET method will produce the same result when making the same request multiple times. It doesn't change the state of the server. This change is called idempotent. Idempotent changes are those that can be applied multiple times without changing the result beyond the initial application.

1. **Readonly**: It is typically used for read-only operations and does not modifiy data on the server.

1. **Cacheable**: GET requests are cacheable. That means the browser and/or the server can store the requested resource and use it to satisfy a request without contacting the server. This can improve performance and reduce network traffic.

1. **Bookmarkable**: GET requests can be bookmarked and shared with others. This is because they are self contained and can be stored in the browser's history.

1. **Non-sensitive information**: GET requests should never be used when dealing with sensitive data. This is because the data is visible in the URL and can be stored in the browser's history and server logs.

1. **Length restrictions**: GET requests have length restrictions. This means that the amount of data you can send with a GET request is limited by the browser and/or server. This limit is typically around 2,000 characters.

1. **Data**: is sent in the URL of the HTTP request as a query string. For example, in the URL `http://example.com/articles?page=2&version=1&category=healthcare`, the query string is `page=2&version=1&category=healthcare`. If you look closely, this is a set of key: value pairs separated by `&` characters. In this example, the query string has three parameters: `page`, `version`, and `category`.

1. **Text data**: GET requests can only send ASCII data. This means you can't send files, images, videos, etc. with a GET request.

### POST Method

The POST method is used to send data to the server to create/update a resource. The data sent to the server with POST is stored in the request body of the HTTP request. Here are some key points about the POST method:

1. **Create data**: POST is used when you want to send data to the server. For example, when you fill out a form on a website and hit the submit button, your browser often sends a POST request to the server with the data you entered.

1. **Not idempotent**. This means that making the same POST request multiple times may result in different outcomes.

1. **No length restrictions**: Unlike GET requests which include data (if any) in the URL, POST requests send data in the body of the HTTP request. This means you do not have limits on data size with a POST request.

1. **Not cached**: Responses to POST requests are not cached by default. If you want a POST response to be cacheable, it needs to include the appropriate Cache-Control header or Expires header fields.

1. **Sensitive information**: POST requests should be used when dealing with sensitive data. This is because the data is not visible in the URL and is not stored in the browser's history or server logs.

1. **Binary data**: POST requests can send binary data. This means you can send files, images, videos, etc. with a POST request.

1. **Data Format**: POST requests can send data in any format. This means you can send JSON, XML, HTML, plain text, etc. with a POST request. Data is often sent with a mime-type of `application/x-www-form-urlencoded` or `multipart/form-data`. The latter is used with binary data. We'll look at mime-types more in the next upcoming section.

### PUT and PATCH Methods

The PUT and PATCH methods in HTTP are both used to update resources, but they do so in different ways:

1. **PUT**: This method is used to update an existing resource with new data. It's idempotent, meaning if you send the same PUT request multiple times, it will have the same effect as sending it just once. The PUT method replaces the entire resource with the provided data. If you only provide a part of the resource data, the rest of the resource data will be considered as being set to their default values or removed.

2. **PATCH**: This method is used to apply partial updates to a resource. Instead of replacing the entire resource, the PATCH method only changes the specified fields. This is useful when you want to update just a few fields of a resource, without affecting the rest. Unlike PUT, PATCH is not idempotent, meaning if you send the same PATCH request multiple times, it may have different effects.

Hence, use PUT when you want to replace an entire resource and use PATCH when you want to update only certain fields of a resource.

- Like POST, PUT requests send data in the body of the HTTP request. This means you can send as much data as you need to, within the limits of your server and client.

- If a PUT request successfully updates an existing resource, the server will typically send a 200 (OK) or 204 (No Content) status code. If the PUT request creates a new resource, the server should send a 201 (Created) status code. We look at status codes more in the next upcoming section.

### DELETE Method

As you might be able to tell by the name, the DELETE method is used to delete a specified resource on the server. Here are some key points about the DELETE method:

- The DELETE method is idempotent. This means that making the same DELETE request multiple times will always result in the same outcome. After a resource has been deleted, subsequent DELETE requests for the same resource should return a 404 (Not Found) status, but the state of the server remains the same as after the first DELETE request.

- Typically, DELETE requests do not require a body as they are intended to remove a resource identified by the URL. However, some APIs might optionally accept a body to provide more details about the deletion.

- If the deletion is successful, the server should respond with a 200 (OK) if it includes a response body (like a confirmation message or the deleted resource), or 204 (No Content) if there is no response body. If the resource does not exist, the server should respond with a 404 (Not Found).

- Because DELETE requests can remove data, they should be protected to ensure that only authorized clients can perform deletions. This might involve techniques like authentication (verifying the identity of the client) and authorization (checking that the authenticated client has permission to delete the resource).

---
---