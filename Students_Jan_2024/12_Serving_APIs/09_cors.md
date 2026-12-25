[Back to Goals](./00_goals.md)

## CORS

CORS stands for Cross-Origin Resource Sharing. It is a mechanism that allows restricted resources on a web page to be requested from a third party domain. 

If you are running your frontend app on localhost:3000 and your backend on localhost:5000, or a cloud service provider, you will need to enable CORS in order for your frontend to be able to make requests to your backend.

### CORS in Express

To enable CORS in Express, you can use the [cors](https://www.npmjs.com/package/cors) package. 

```bash
npm install cors
```

Then, in your server file, you can add the following code:

```js
const cors = require('cors');

app.use(cors());
```

This will enable CORS for all routes in your app. If you want to enable CORS for only certain routes, you can pass in an options object to the `cors()` function. For example, to enable CORS for only the `/posts` route, you can do the following:

```js
const cors = require('cors');

app.use('/posts', cors());
```

### CORS in AWS Serverless

To enable CORS in AWS Serverless, you can use the [serverless-express-cors](https://www.npmjs.com/package/serverless-express-cors) package. 

```bash
npm install serverless-express-cors
```

Then, in your server file, you can add the following code:

```js
const cors = require('serverless-express-cors');

app.use(cors());
```

### Why is CORS needed?

CORS is needed because of the same-origin policy. The same-origin policy is a security measure that prevents JavaScript code from making requests to a different domain than the one it originated from. This is done to prevent malicious code from accessing sensitive data on other websites.

For example, if you are on a website, say coinmarketcap.ru that has bitcoin price information, you wouldn't want a malicious script on that website to be able to access your bank account information on wellsfargo.com. The same-origin policy prevents this from happening by only allowing JavaScript code to make requests to the same domain that it originated from.

However, there are times when you want to make requests to a different domain than the one your JavaScript code originated from. For example, if you are building a web app that uses an API hosted on a different domain, you would need to enable CORS in order for your JavaScript code to be able to make requests to that API.

Note: **this only applies to requests made from JavaScript code running in a browser**. If you are making requests from a server-side application, you do not need to enable CORS.

### How does CORS work?

CORS works by adding an `Origin` header to the request. This header contains the domain that the request originated from. The server then checks this header to see if the request is allowed. If it is, the server sends back a response with the `Access-Control-Allow-Origin` header set to the domain that the request originated from. If it is not, the server sends back a response with the `Access-Control-Allow-Origin` header set to `null`.

---
---