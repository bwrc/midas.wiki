Before the MIDAS system is used in some application, a new [[Node]] has to be created.

The steps involved in creating a new node are as follows.

1. MIDAS is written in Python and is object-oriented. A new node is hence written by creating a new class, which inherits from the *BaseNode* object in MIDAS.

2. After the new node is created, it must be configured by writing a configuration section in an INI-file, as described on the [[Configuration]] page.

3. In the configuration for the dispatcher, make sure that the dispatcher is configured to contact the new node.


## Subclassing the BaseNode

A minimal new primary node with one analysis function is created as follows:

```
#!/usr/bin/env python3

import sys
import inspect
import random

from midas.node import BaseNode
from midas import pylsl_python3 as lsl
from midas import utilities as mu

# ------------------------------------------------------------------------------
# Create an Example Node based on the Base Node
# ------------------------------------------------------------------------------
class MidasNodeExample(BaseNode):
    def __init__(self, *args):
        super().__init__(*args)

        # Generate dict for metric descriptions and function pointers
        # these are saved to metric_list and metric_functions dicts
        self.metric_functions = []
        self.metric_functions.append(metric_a)

        self.generate_metric_lists()

# ------------------------------------------------------------------------------
# Define an analysis functions.
# ------------------------------------------------------------------------------

def metric_a(x, bstart, bstop):
    """ Returns the metric A calculated from the data. The function takes parameters bstart and bstop."""
    x = random.random()
    return(x)

# ------------------------------------------------------------------------------
# Run the node if started from the command line
# ------------------------------------------------------------------------------
if __name__ == '__main__':
    node = mu.midas_parse_config(MidasNodeExample, sys.argv)

    if node is not None:
        node.start()First
        node.show_ui()
```

### Analysis functions defined externally
This example introduces the way that new analysis functions are added. Analysis functions can reside either in separate classes, in which case they must be imported, or inside the same file as the node. An analysis function is added to the node by appending it to the array *self.metric_functions = []*. After this, one must call the method *self.generate_metric_lists()* in the *__init__*-method of the node.

### Analysis functions defined internally as class methods
It is also possible to add metric functions as class methods. An example of this is, e.g.,

```    
def metric_b(self, x):
     """ Returns the metric B calculated from the data. """

     x = random.random()

     print('sending message')
     self.message_queue.put('A calculating metric_b')

     return(x)
```

In this example, the analysis node now has access to all of the methods of the class *MidasNodeExample*. This is required, e.g., when one wants to publish messages, which is described next. Publishing messages requires that the analysis function has access to the *message_queue* of the node, and hence such an analysis function must be written as a class method of the node.

### Publishing messages
In order to publish messages, the following code must be added to the node's *__init__* -method:

```
self.topic_list = {'topic_one' : 'a test topic'}

```

This is a dictionary that holds certain topics, that are used by the node to signal events to clients. The clients are able to request a list of available topics through the [[API]] and can use the topics to filter events (this must be done internally in the client).

In order to send a messages, it is placed in the node's message queue:
```
self.message_queue.put('A calculating metric_b')

```

Also, in the node's [[Configuration]], the option *run_publisher* must be set to *True*.
