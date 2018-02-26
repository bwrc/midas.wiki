Each midas node provides a certain service.

The configuration of the MIDAS system is performed using text files in the [INI-format](http://en.wikipedia.org/wiki/INI_file). One INI-file can contain multiple sections, and the node is instructed to read one specific section at startup.

The options are given as key-value -pairs, e.g.
```ini
[section_name]
node_name = example_node
node_description = An example node
primary_sampling_rate = 500
```

The options in the INI-file relevant for a node are described below:

<table
<tr><td><b>Option</b></td><td><b>Description</b></td><td><b>Example</b></td></tr>
<tr><td>node_name</td><td>The name of the node</td><td>example_node_A</td></tr>
<tr><td>node_type</td><td>The type of the node</td><td>test</td></tr>
<tr><td>node_id</td><td>The ID of the node</td><td>01</td></tr>
<tr><td>node_description</td><td>A short description of the node</td><td>An example node</td></tr>
<tr><td>primary_node</td><td>A boolean indicating if the node is a primary node.</td><td>True</td></tr>
<tr><td>port_frontend</td><td>Port used by the dispatcher to contact the node</td><td>5011</td></tr>
<tr><td>port_backend</td><td>Port used internally by the node for worker processes (responders).</td><td>5012</td></tr>
<tr><td>port_publisher</td><td>Port used by the node to publish messages</td><td>5013</td></tr>
<tr><td>run_publisher</td><td>Boolean indicating if the node runs a publisher</td><td>True</td></tr>
<tr><td>n_responders</td><td>Integer indicating how many responders the node runs simultaneously</td><td>3</td></tr>
<tr><td>primary_n_channels</td><td>Integer indicating the number of data channels present in the data stream received by the node </td><td>2
<tr><td>primary_channel_names</td><td>Channel names as strings</td><td>Ch1, Ch2</td></tr>

<tr><td>lsl_stream_name</td><td>Name of the LSL stream to connect to</td><td>MyStream</td></tr>
<tr><td>primary_sampling_rate</td><td>The sampling rate of the data stream </td><td>500</td></tr>
<tr><td>primary_buffer_size_s</td><td>Buffer size of primary data stream in seconds</td><td>10</td></tr>
<tr><td>primary_channel_descriptions</td><td>Channel names</td><td>First channel,Second channel</td></tr>


<tr><td>secondary_node</td><td>Boolean indicating if the node produces secondary data</td><td>False</td></tr>
<tr><td>secondary_n_channels</td><td>Number of secondary channels</td><td>2</td></tr>
<tr><td>secondary_buffer_size</td><td>Number of samples in the secondary data buffers</td><td>300</td></tr>
<tr><td>secondary_channel_names</td><td>Secondary channel names</td><td>S_Ch1, S_Ch2</td></tr>
<tr><td>secondary_channel_descriptions</td><td>Secondary channel descriptions</td><td>Secondary Channel 1,Secondary channel 2</td></tr>

</table>