A client only needs to be able to retrieve data using the REST JSON [[API]].

This can be done, e.g., as shown below.

### Simple client in Python
```python
#!/usr/bin/env python3

import requests

apicall = "http://midas_dispatcher:8080/example_node_A/metric/metric_a;Ch1;1;3/10:5"

r       = requests.get(apicall)
result  = r.json()

print(str(result))
```


### Simple client in [R](http://www.r-project.org)

```R
library(RCurl)
library(rjson)

url <- "http://midas_dispatcher:8080/example_node_A/metric/metric_a;Ch1;1;3/10:5"

data <- getURL(url)
data <- fromJSON(data)
print(data)
```

