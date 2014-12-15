### Reveiving a data stream
A node gets the raw data from a sensor through the lab streaming layer (LSL) network. In order to communicate with the stream the node must be configured to receive the data by using the options in [[Configuring the node]].

The relevant options for receiving signals are:
```ini
primary_node         = True
n_channels           = 2
channel_names        = Ch1, Ch2
channel_descriptions = First channel,Second channel
sampling_rate        = 500
buffer_size_s        = 10
lsl_stream_name      = Dummy
```
The most important option is the lsl_stream_name which is used to identify and connect to the stream. This option should have the same value as the corresponding LSL-stream.

also if the node produces secondary data, the following options must be defined:
```ini
secondary_data			= True
n_channels_secondary		= 1
buffer_size_samples_secondary	= 300
channel_names_secondary		= S-Ch1
channel_descriptions_seconday	= Secondary Channel 1
```

**Note!**
The primary data channels in the node all share the same *time array*, i.e., it is assumed that each channel being received is sampled at the same rate.

The secondary data channels each have their own time array, so each secondary data channel can have a different sampling rate. However, all secondary data channel arrays are of equal size (*buffer_size_samples_secondary*).

Once these options are correctly configured, the node will automatically receive the data stream (with one or more channels) and store the data in a circular buffer of size *sampling_rate* * *buffer_size_s*.