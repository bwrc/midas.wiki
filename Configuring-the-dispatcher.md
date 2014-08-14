The configuration of the MIDAS dispatcher is also performed using text files in the INI-format. One INI-file can contain multiple sections, and the dispatcher is instructed to read one specific section at startup.

The options are given as key-value -pairs.

The options in the INI-file relevant for the dispatcher are described below:

<table
<tr><td>**Option**</td><td>**Description**</td><td>**Example**</td></tr>
<tr><td>port</td><td>The port used by the dispatcher. Typically 80 or 8080</td><td>8080</td></tr>
<tr><td>node_list</td><td>A comma-separated list of nodes that the dispatcher will look for. Only nodes listed here are used.</td><td>example_node_A, example_node_B</td></tr>
<tr><td>ip</td><td>The IP that the dispatcher will run on.</td><td>localhost</td></tr>
<tr><td>n_threads</td><td>The number of threads used by the dispatcher.</td><td>5</td></tr>
<tr><td>run_pubsub_proxy</td><td>Boolean indicating whether or not the dispatcher will run a proxy relaying messages published by the nodes.</td><td>True</td></tr>
<tr><td>proxy_port_in</td><td>The port used by the dispatcher to receive messages published by the nodes.</td><td>5999</td></tr>
<tr><td>proxy_port_out</td><td>The port on which the dispatcher will forward the messages published by the node. A client would connect a ZeroMQ subscriber socket on this port to receive messages. Messages can be filtered by the client using the names of the nodes.</td><td>6000</td></tr>
</table>