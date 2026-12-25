[Back to Goals](./00_goals.md)

## Documentation of APIs

In this lesson, we will learn how to document APIs using Swagger and Thunderclient. The biggest challenge with APIs is that they are not self-explanatory. They need to be documented so that other developers can understand how to use them. This is where Swagger comes in. Swagger is a powerful tool that allows you to create and document APIs. It is used to define the structure of an API, and to generate documentation for the API. It also allows you to test the API directly from its interface.

  **Note**: this is an **optional** lesson. You may go through it if you have completed your other reading and homework tasks. You may also visit this lesson later when you are building your project APIs.

  **Note**: The challenge in learing Swagger is that it is a large and complex tool.  We will only cover the basics here.  You may need to spend more time learning Swagger to use it effectively. Also, there are many ways and tools to use with Swagger. In this lesson, we will learn to use it in one way. Then later you may explore other ways to use it.

### How to Use Swagger

Swagger may be downloaded on your computer or used on the web (swagger.io). For the purposes of this lesson, we will use the Swagger with our ExpressJS API application, which we shall serve on our local machine.

**Important**: Before we jump in, let's explore a Swagger API example here: [Swagger Petstore](https://petstore.swagger.io/).  Go ahead and try the various endpoints and see what happens.  You can also see the documentation for the API by clicking on the "API" tab.  And execute some of the requests by clicking on the "Try it out" button. We'll wait for you here.

### How to setup our own Swagger Documentation

1. In the server folder, create a file called `swagger.yaml` and add the following code:

```yaml
openapi: 3.0.0
info:
  title: Express API
  description: API for a simple Express application
  version: 1.0.0
servers:
  - url: http://localhost:3000
paths:
  /:
    get:
      summary: Get all the data
      responses:
        '200':
          description: A successful response
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: "Hello, world!"
                  status: 
                    type: string
                    example: "success"
                  
```
   In order to view this file in a more user-friendly way, we can use the Swagger Viewer.  You can use the Swagger Viewer extension in VSC. Open the `swagger.yaml` file in VSC and click on the "Open Preview to the Side" button in the top right corner of the file.  This will open the file in a more user-friendly way.

  Note: you may have to start the Preview by clicking on F1 and typing "Preview Swagger". Being able to view the preview while editing the yaml file, will help you define other paths and methods for your API.

2. Install the following packages using npm:

```bash
# module to serve the swagger doc using ExpressJS
npm install swagger-ui-express
# module to convert yaml to json
npm install yamljs
```

3. In the `app.js` file, add the following code:

```javascript
// you may already have this line
const express = require('express');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml');

// you may already have this
const app = express();

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// you may already have this route defined
app.get('/', (req, res) => {
  res.json({ message: 'Hello, world!', status: 'success' });
});

// you may already have this line
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```

4. Run the server using the following command:

```bash
npm start
```

Note: you may need to add the following line to the `scripts` section of the `package.json` file:

```json
  "scripts": {
    "start": "node app.js"
  }
```

4. Now open your browser and go to `http://localhost:3000/api-docs`. You should see the Swagger documentation for your API.

This is a very basic example of how to use Swagger to document your API. You can add more paths and methods to the `swagger.yaml` file to document your API more thoroughly. 

The benefits of using it on Express is that the documentation is served from the same server as the API.

### Conclusion

In this lesson, we learned how to document an API using Swagger. We also learned how to serve the documentation using ExpressJS. This is a very basic example of how to use Swagger. You can add more paths and methods to the `swagger.yaml` file to document your API more thoroughly.

Remember that your API is only as useful as the documentation that accompanies it.  So, it is important to document your API well.  Not only does it help other developers understand how to use your API, but it also helps you to understand your own API better.

---
---




