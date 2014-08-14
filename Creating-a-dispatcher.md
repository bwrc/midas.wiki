A dispatcher typically does not need to be modified in the same way as a node.
It is hence usually sufficient to just create a new instance of a MIDAS dispatcher as follows:


```
#!/usr/bin/env python3

import sys
from midas import utilities as mu
from midas.dispatcher import Dispatcher

# ------------------------------------------------------------------------------
# Run the dispatcher if started from the command line
# ------------------------------------------------------------------------------

if __name__ == "__main__":
    dp = mu.midas_parse_config(Dispatcher, sys.argv)

    if dp is not None:
        dp.start()

# ------------------------------------------------------------------------------

```

In addition to this, the dispatcher must be configured as described in [[Configuring the dispatcher]].