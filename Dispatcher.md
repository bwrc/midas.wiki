## MIDAS dispatcher

The goal of using the dispatcher is to make the connections in the network easier, since the clients only need to communicate with the dispatcher, and hence only need to be configured with the address of the dispatcher instead of being aware of the entire topology of the MIDAS network.


The MIDAS dispatcher is basically an HTTP-server, that receives incoming requests from clients and forwards these to the nodes. In the star topology shown in Figure 1 (repated below) the clients only need to communicate with the dispatcher, which then routes the requests from clients to the appropriate node, and route the reply from the node back to the requesting client. The drawback of this is that the dispatcher also creates a single point of failure (SPOF) in the network. This SPOF can, however, be circumvented by running multiple dispatchers in parallel.

The dispatcher is able to automatically discover the nodes in the MIDAS network based on the beacons in the nodes. The dispatcher can be configured to only look for and communicate with particular nodes, which can be used to partition the MIDAS network, since it is also possible to use multiple dispatchers, if needed.

The processing capability of the dispatcher depends on the number of simultaneous connections available, i.e., how many threads the dispatcher is using.

[[images/overview.png|width=250px]]

*Figure 1. (repeated) The client-server architecture of the MIDAS system*
