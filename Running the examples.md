The examples are found in the 'examples' directory of the main MIDAS repository.

The examples shows how to

1. Start an [LSL](https://code.google.com/p/labstreaminglayer/) stream streaming random data.
2. Start two MIDAS nodes.
3. Start the MIDAS dispatcher.

In order to start the stream, run the script
```
  midas_stream_example.py
```
To start the two MIDAS nodes, run the script
```
  midas_node_example_A.py config.ini node_A
```
and
```
  midas_node_example_B.py config.ini node_B
```
in different terminals (processes) than the streamer.

Finally, start the dispatcher by running
```
  midas_dispatcher_example.py config.ini dispatcher
```

You can now try out the examples in the [[API]].