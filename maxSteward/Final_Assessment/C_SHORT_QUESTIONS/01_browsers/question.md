Does the HTML below trigger a HTTP GET request for the picture file, when the page first loads?

Put it in a sample page, load it and check out the network tab in the Devtools.

Provide the test page and image that you used within the answer to this question. Then answer the question.

Case 1:
`<img src="dog.jpg" style="visibility: hidden" alt="my dog">`

Case 2:
`<img src="dog.jpg" style="display:none" alt="my dog">`

<!-- ANSWER: yes, as seen from the network tab > Fetch/XHR > status > Request Method -- it triggers a GET request for the pic when the first page loads. Status 304 "Not Modified" and  -->
