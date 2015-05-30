Before the MIDAS system can be used, one or more new (nodes)[[Node]] have to be created.

The steps involved in creating a new node are as follows.

1. MIDAS uses an object-oriented approach. A new node is constructed by creating a new class that inherits from the *BaseNode* class in MIDAS.

2. After a new node is created, it must be configured by writing a configuration section in an INI-file, as described on the [[Configuring the node]] page.

3. In the configuration for the dispatcher, make sure that the dispatcher is configured to contact the new node.


## Subclassing the BaseNode
The sections describing how to create new nodes is based on the following code, which shows how to create a minimal new primary node. In this example node, the metric function *metric_a* is a separate function but could just as well be a class method or a function in a separate module. More details about writing metric functions for nodes can be found in the section [[Analysis functions]]

```python
#!/usr/bin/env python3

import sys
import numpy

from midas.node import BaseNode
from midas import utilities as mu

# ------------------------------------------------------------------------------
# Create an Example Node based on the Base Node
# ------------------------------------------------------------------------------
class MidasNodeExample(BaseNode):
    def __init__(self, *args):
        super().__init__(*args)

        # Generate dict for metric descriptions and function pointers
        # these are saved to metric_list and metric_functions dicts
        self.metric_functions.append(metric_a)
        self.metric_functions.append(metric_b)

    # ------------------------------------------------------------------------------
    # Define analysis functions.
    # ------------------------------------------------------------------------------

    def metric_a(x):
        """ Calculates the mean of the first channel of incoming data """
        y = numpy.mean(x['data'][0])
        return y

    def metric_b(self, x):
         """ Dummy function that returns a random number regardless of the input and
             broadcasts a status message.
         """

         print('sending message')
         self.message_queue.put('A calculating metric_b')

         y = random.random()
         return y

    # ------------------------------------------------------------------------------
    # Run the node if started from the command line
    # ------------------------------------------------------------------------------
    if __name__ == '__main__':
        node = mu.midas_parse_config(MidasNodeExample, sys.argv)

        if node is not None:
            node.start()
            node.show_ui()
```