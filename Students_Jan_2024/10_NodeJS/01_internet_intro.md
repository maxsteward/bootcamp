## How does the internet work?

In order to get a brief idea on how the internet works, let us first watch the following video: 

[How the Internet Works - Youtube video (3:30 min)](https://www.youtube.com/watch?v=ewrBalT_eBM)
 
---

Surprisingly, as web developers we do not need to know the nitty gritty details of how the internet works. Things such as networking layers, data transfer protocols, the TCP/IP stack, etc. are things we do not immediately need to know. There are whole courses and majors that are dedicated to these topics. 

However, we do need to know more than the average internet user.

### What happens when you type a URL into a browser?

When a user types an address into a browser, such as google.com, they are actually making a request for a web document (the HTML of the web page). This is known as an HTTP request. 

When a client (e.g.  a web browser or a mobile app), makes a request to a server, the contents of the response are then sent back to the computer that made the request. This process is known as the `request-response` cycle.  The client makes a request, and the server sends a response.

Take the following as an example: A user runs a search on `www.google.com`. When the user submits a URL, the first thing that happens is that your computer needs to know the exact internet protocol (IP) address to send the request to.  An IP address looks like this .. 213.51.113.13 (4 numbers that range between 0-255 separated by periods).

### IP Address

All IP addresses are globally unique, just like postal addresses in cities and countries. Each network device (in this case, the network hardware card of the server) has a globally unique Id called it's MAC Id. The IP address is assigned to this network card using its MAC Id in a memory area called ARP.  No other network card should also have the same IP address at the same time. 

When a request is sent to the server, it lands on this network card's IP address. Then the server forwards the request to the internals of the server. 

**Question**: when is this IP address assigned? Who assigns it?  

**Answer**: the IP address is assigned by the internet service provider (ISP) when the server is connected to the internet. Most of the time this happens when the server is booted up.

**Question**: But how does the browser's request reach this network card? How does the browser's computer know where to send the request?

**Answer**: First, the user's browser's computer sends the request to the internet service provider (aka ISP), e.g. Comcast or AT&T or T-Mobile. The ISP front-line server forwards the request to a special kind of server called a Domain Name Server (DNS). There are thousands of DNS all over the world. They keep whispering to each other and try to stay in sync with each other about the IP addresses of all the servers in the world.

### Domain Name Server (DNS)

The DNS takes the domain name (in this case, www.google.com) and looks up the DNS database for an IP address: <b>23.543.35.769</b> and sends that information back to the browser.  

The browser's computer's operating system stores this information in its network memory.  Then your computer makes another request, but this time to the IP address instead of the actual URL. 


### Network Utilities

To experience these request - response process, we shall use a couple of networking utilties that are include in your operating system. If you don't find it, then you may have to install it.

- ping
- traceroute

#### ping

1. Open up your bash terminal
2. Type `ping www.google.com` and hit enter
3. You should see something similar to this:

       PING google.com (142.251.116.101) 56(84) bytes of data.
       64 bytes from rt-in-f101.1e100.net (142.251.116.101): icmp_seq=1 ttl=55 time=11.8 ms
       64 bytes from rt-in-f101.1e100.net (142.251.116.101): icmp_seq=2 ttl=55 time=10.9 ms

4. Hit `CTRL + C` to stop the ping process

#### traceroute

5. Now type `traceroute www.google.com` and hit "Enter". If you don't have this installed, you may have to run `brew install traceroute` or `sudo apt-get install traceroute` depending on your operating system.
6. You should see something similar to this:

       traceroute to www.google.com (142.250.113.104), 30 hops max, 60 byte packets
       1  ACC-PM-Win-10.mshome.net (172.25.240.1)  0.282 ms  0.257 ms  0.096 ms
       2  dsldevice.attlocal.net (192.168.1.254)  2.173 ms  2.419 ms  2.474 ms
       3  162-229-208-1.lightspeed.austtx.sbcglobal.net (162.229.208.1)  3.956 ms  2.805 ms  2.800 ms
       4  71.149.77.138 (71.149.77.138)  3.917 ms  3.912 ms  3.908 ms
       5  * * *
       6  32.130.17.87 (32.130.17.87)  8.869 ms  8.585 ms  9.396 ms
       7  12.255.10.120 (12.255.10.120)  39.978 ms 12.255.10.124 (12.255.10.124)  8.879 ms  9.308 ms
       8  * * *
       9  72.14.237.156 (72.14.237.156)  9.279 ms 209.85.251.24 (209.85.251.24)  8.812 ms 108.170.240.129 (108.170.240.129)  11.666 ms
       10  108.170.252.163 (108.170.252.163)  10.312 ms 108.170.252.131 (108.170.252.131)  11.257 ms 108.170.252.163 (108.170.252.163)  11.171 ms
       11  108.170.228.84 (108.170.228.84)  11.444 ms 108.170.228.81 (108.170.228.81)  11.202 ms *
       12  108.170.231.7 (108.170.231.7)  103.893 ms  99.422 ms 142.251.76.47 (142.251.76.47)  11.817 ms
       13  216.239.51.220 (216.239.51.220)  11.799 ms 209.85.252.210 (209.85.252.210)  11.851 ms 216.239.35.140 (216.239.35.140)  11.894 ms
       14  142.250.224.15 (142.250.224.15)  11.778 ms 142.250.224.25 (142.250.224.25)  11.802 ms 209.85.241.167 (209.85.241.167)  11.834 ms
       15  * * *
       16  * * *
       17  * * *
       18  * * *
       19  * * *
       20  * * *
       21  * * *
       22  * * *
       23  * * *
       24  rs-in-f104.1e100.net (142.250.113.104)  11.668 ms  11.012 ms  10.997 ms     

### Server code

Once the request reaches the server, the server will figure out what we are asking for: Are you asking for the home page? The sign up page? Contact page?  It does that by reading the URL that was sent. 

The portion after the domain name tells it where to go, e.g. my Google URL for Maps may look like this ... 

https://www.google.com/maps/@30.4281169,-97.6873719,15z. 

This tells the Google web server that I am actually interested in the Google Maps product and I am searching for the coordinates of Latitude: 30.4281169 and Longitude: -97.6873719.

Hence the URL contains information on where I wanna go, and the data that I want. The server's job is to figure this out and then builds us the right content, often pulling information from other servers and one or many databases. 

### Server Response

The server first responds with a HTML document. The HTML document has instructions for the browser on how to render the page. The browser then reads the HTML document and starts making requests for other resources such as images, CSS files, JavaScript files, etc. A separate request is made for each resource by the browser.

The server accomplishes its work by running a program (or programs) that is (or are) listening for requests. These programs are generally called a web server. The web server is a program that runs on a computer and listens for requests from clients. When a request comes in, the web server processes the request and sends back a response.

However in order to make the information relevant to the user, e.g. to show the orders that the user has placed on an ecommerce website, the server needs to pull information from a database and/or other sources. The web server and the database communicate with each other via an intermediate program. This program may be written in one of many languages.

### Server-side programming languages

Below, you will notice different languages used on the back end:

<img src='./assets/1.png' alt='slide power point' width="90%" />

Another example can be seen here:

<img src='./assets/2.png' alt='slide power point'  width="90%" />

Think of the workflow like this:

<img src='./assets/3.png' alt='slide power point'  width="90%" />

But how do we initiate this workflow? How do we handle the data once it gets back to the front end? This is where Node.js comes in. We shall learn more about Node.js in the following sections.

---
---