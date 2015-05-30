### Receiving a data stream
A node receives the raw data from a sensor from a *streamer*, which transmits the sensor data using the lab streaming layer (LSL). In order to communicate with the streamer the node must be configured to receive the data by using the options in [[Configuring the node]].

The relevant options for receiving a signal from a streamer using the LSL are:

```ini
primary_node         = True
n_channels           = 2
channel_names        = Ch1, Ch2
channel_descriptions = First channel, Second channel
sampling_rate        = 500
buffer_size_s        = 10
lsl_stream_name      = MyStream
```

The most important option is the lsl_stream_name which is used to identify and connect to the stream. This option should have the same value as the corresponding LSL-stream used by the streamer.

If the node produces secondary data, the following options must also be defined:

```ini
secondary_data			= True
n_channels_secondary		= 1
buffer_size_samples_secondary	= 300
channel_names_secondary		= S_Ch1
channel_descriptions_seconday	= Secondary Channel 1
```

**Note!**
The primary data channels in the node all share the same *time array*, i.e., it is assumed that each channel being received is sampled at the same rate.

However, the secondary data channels in the node each have their own time array. This means, that each secondary data channel can have a different sampling rate. However, all secondary data channel arrays are of equal size (*buffer_size_samples_secondary* in the INI file).

Once these options are correctly configured, the node will automatically receive the data stream (with one or more channels) and store the data, for each channel, in a circular buffer of size (in samples) *sampling_rate* * *buffer_size_s*. If the LSL-stream is operating at a variable sampling rate, setting the sampling rate to 0 in the configuration file will interpet the *buffer_size_s* as samples.