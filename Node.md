## MIDAS node
The MIDAS node is a processing unit in the MIDAS network. Nodes can be of two main types. A node that receives a physiologic signal, processes it and performs feature extraction can be considered a **primary node**, whereas *intelligence nodes* that use information provided by the primary nodes are considered **secondary nodes**. In short, primary nodes rely directly on some raw signal (time series), whereas secondary nodes utilize refined information provided by primary nodes.

All nodes share a similar architecture. The architecture of a node is shown in Figure 3, and the main functions of the node are described below.

[[images/node.png|width=300px]]

*Figure 3. Architecture of a MIDAS node*

### Receiver
The receiver reads incoming data, either from an LSL stream in the case of a primary node, or requests data from other nodes in the case of a secondary node.

The receiver can also perform some signal processing, e.g., R-peak detection for an ECG signal. The resulting series of interbeat intervals (IBIs) would then be used in subsequent analysis steps.

### Broker
The broker is a load-balancer that receives messages from the dispatcher and routes the messages to an available responder. The use of a broker allows for concurrency within the node, since several parallel requests can be handled. The number of parallel requests depends on the number of responder processes

### Responder
The responder processes incoming requests to the node and performs tasks depending on the type of message, e.g., a request for a metric, data or a command to the node. The Midas Messaging Protocol is described below in more detail.


### Beacon
Each node in the MIDAS network implements a beacon which allows the nodes to be automatically discovered by the dispatcher. This means that each node has a beacon broadcasting information concerning the node which apart from transmitting status messages also provides heartbeating. The beacons are utilised by the dispatcher.

Each beacon broadcasts a message with the information fields on UDP port 5670.

The message broadcast by the beacon is one string, where each field is separated by semicolons. Functions simplifying the broadcasting and receiving of beacon messages are provided.

### Publisher
The MIDAS system also supports a publisher-subscription model for data distribution. In this model, nodes can publish information (e.g. broadcast the value of a metric once every ten seconds, or broadcast when some index has exceeded a certain level). This makes the MIDAS system more flexible, since it does not require that the clients constantly pull information from the nodes, as it allows the nodes to push information to the clients and allows for event-based actions.
All broadcast messages are relayed through the dispatcher also in this model, for simplicity. Each client can choose to subscribe to messages from a certain topic.

If a client wants to subscribe to messages that are broadcast in the MIDAS system, the language that the client is written in must be any of the languages for which there exists [bindings for ZeroMQ](http://zeromq.org/bindings:_start).

### Analysis functions
Depending on the type of request, the responder calls the analysis function, which calculates metrics from the data in the node, and returns the results. Analysis functions can also be processes that automatically calculate and store processed values from the raw data. Processed values show up as secondary channels of the node. In contrast to the other parts of node, the analysis functions are task-specific and are to be written by the user.