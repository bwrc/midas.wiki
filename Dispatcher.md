## MIDAS dispatcher

The goal of using the dispatcher is to make the connections in the network easier, since the clients only need to know the address of the dispatcher.

In the star topology shown in the clients only need to communicate with the dispatcher, which will then route the requests from clients to the appropriate node, and route the reply from the node back to the requesting client. The drawback of this is that the dispatcher also creates a single point of failure (SPOF) in the network.

The MIDAS dispatcher is basically an HTTP-server, that receives incoming requests from the clients and forwards these to the nodes.

The processing capability of the dispatcher depends on the number of simultaneous connections available, i.e., how many threads the dispatcher is using.