[Back to Goals](./00_goals.md)

# API - Introduction

## Definition - What is an API?

`APIs`, or `Application Programming Interfaces`, are protocols and tools essential for building data aware software applications. In simpler language, they are needed to pass data between different parts of an application or between different applications.

They act as a vital link, facilitating seamless communication and data exchange between applications. APIs establish rules (protocols) for developers to create sophisticated applications by accessing external data and services. External data and services can be anything from weather data to social media platforms. They are offered by other organizations and data providers. They may be available for free or for a fee or on a freemium model.

Accessing APIs involves making URL requests with service-specific query parameters. For example, WeatherAPI retrieves weather data based on city names, zip codes, or IP addresses.

Ever used Google Maps in an app? That's an API at work. APIs from providers like Mapbox allow developers to integrate maps, geocoding, and location-based services seamlessly.

Think about Twitter, Facebook, or Instagram. They all expose APIs that developers can use to fetch user data, post updates, and interact with social content. Ever wondered how your tweets show up in a third-party app or a mobile app? It's all due to API magic!

APIs empower developers to efficiently build applications that tap into their internal data presented as an API as well as external data services, streamlining development and enabling innovative, data-rich solutions.

### Purpose

APIs serve as a bridge between different software systems, enabling them to exchange data and functionality. They abstract the underlying complexity of systems and provide a standardized way for developers to interact with them.

## Response Formats

When making requests to APIs, such as Instagram or NASA, you might ask for specific data, like retrieving all pictures from the James Webb telescope or obtaining Instagram images posted from Austin, Texas.

APIs respond with data in different formats, including:
-   JSON (JavaScript Object Notation)
-   XML (eXtensible Markup Language) (Older)

#### JSON (JavaScript Object Notation)

JSON is a data format. Data formats define how data is structured when we get it from an API. In some cases, applications have to provide data in a specific format to the API. For example, when you update your user profile on Facebook, it has to be in a specific format.

There is another data format called XML which is less commonly used nowadays. XML predates JSON and was widely used before JSON gained popularity. Unlike JSON's simplicity, XML is more verbose and uses tags to define data elements.

Here's an example of JSON data:

```json
{
  "name": "John Carpenter",
  "age": 30,
  "cars": [
    {
      "model": "Toyota",
      "year": 2018
    },
    {
      "model": "Ford",
      "year": 2024
    }
  ]
}
```

The same data as above but in XML format may look like this:

```xml
<person>
  <name>John Carpenter</name>
  <age>30</age>
  <cars>
    <car>
      <model>Toyota</model>
      <year>2018</year>
    </car>
    <car>
      <model>Ford</model>
      <year>2024</year>
    </car>
  </cars>
```

---
---