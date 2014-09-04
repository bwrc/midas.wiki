Before the MIDAS system is used in some application, a new [[Node]] has to be created.

The steps involved in creating a new node are as follows.

1. MIDAS is written in Python and is object-oriented. A new node is hence written by creating a new class, which inherits from the *BaseNode* object in MIDAS.

2. After the new node is created, it must be configured by writing a configuration section in an INI-file, as described on the [[Configuring the node]] page.

3. In the configuration for the dispatcher, make sure that the dispatcher is configured to contact the new node.


## Subclassing the BaseNode

The sections describing how to create new nodes is based on the following code, which shows how to create a minimal new primary node.

```python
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



