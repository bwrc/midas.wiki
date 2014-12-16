MIDAS uses a REST JSON API.

The API can be found [here](http://htmlpreview.github.io/?https://raw.githubusercontent.com/wiki/bwrc/midas/api/index.html).

The API can be automatically generated from the source code using apiDoc as follows.

1. Install [apiDoc](http://apidocjs.com/)
2. Clone the MIDAS repository
3. In the main MIDAS repository (the directory containing the folders *midas* and *examples*) run the commmand
```
apidoc -i midas -o midas_api
```
4. The API can now be accessed by opening *index.html* inside the directory *midas_api*.
