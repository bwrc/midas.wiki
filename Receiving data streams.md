### Reveiving a data stream

The properties of the data stream (an LSL-stream) being received by the node must first be configured, using the options in [[Configuring the node]].

The relevant options are, e.g.,
```ini
primary_node         = True
n_channels           = 2
channel_names        = Ch1, Ch2
channel_descriptions = First channel,Second channel
sampling_rate        = 500
buffer_size_s        = 10
lsl_stream_name      = Dummy
```

and if the node produces secondary data, also add the following options:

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

In an analysis function (defined as a class method, see [[Analysis functions]]), which in this case typically would be a background process (see [[Processes]]), the data can be accessed as follows:

```python
def MyAnalysiFunction(self):
     # ------------------------------------------------------------
     # Read data samples and do something
     # ------------------------------------------------------------
        t = 0
        counter = 0

        while self.run_state.value:
            # get a new data sample
            sample   = self.get_sample()

            results = sample / 2.0

        # store the data sample
        self.lock_secondary.acquire()

        self.channel_data_secondary[0][self.writepointer_secondary[0]] = result

        # store timestamps in seconds
        self.time_array_secondary[0][:]  = t + (1 / self.sampling_rate)
        
        # update the write pointer, describing which sample in the circular buffer that is written to
        self.writepointer_secondary[0] = counter % self.buffer_size_secondary 

      
        self.lock_secondary.release()

        # check if the circular buffer is full
        if (0 == self.buffer_full_secondary[0]) and (counter >= self.buffer_size_secondary):
             self.buffer_full_secondary[0] = 1

```

This example shows how to 

1. use the method **get_sample()** to access data from the primary_data_buffer. Note that this function returns an array of samples with a length of *n_channels_secondary*, i.e., the newest sample from each primary data channel.
2. use locks to synchronize reading/writing between processes accessing the data
3. update the time vector
4. check if the circular buffer is full, and change the internal variable *self.buffer_full_secondary* accordinglu.
