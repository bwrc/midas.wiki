The examples are found in the 'examples' directory of the main MIDAS repository.

The examples show how to

1. Start an [LSL stream](https://code.google.com/p/labstreaminglayer/) streaming random data.
2. Start two MIDAS nodes.
3. Start the MIDAS dispatcher.

In order to start the stream, run the script
```
  stream_example.py
```
To start the two MIDAS nodes, run the script
```
  node_example_a.py config.ini node_a
```
and
```
  node_example_b.py config.ini node_b
```
in different terminals (processes) than the streamer.

Finally, start the dispatcher by running
```
  dispatcher_example.py config.ini dispatcher
```

You can now try out the examples in the [[API]].

Below are also listed some simple request you can try in your browser. In these examples it is assumed 
that dispatcher is running locally on port 8080.

http://127.0.0.1:8080/test  
http://127.0.0.1:8080/status/nodes  
http://127.0.0.1:8080/example_node_a/status/data  
http://127.0.0.1:8080/example_node_a/status/metrics  
(http://127.0.0.1:8080/example_node_a/data/'{"channels":["Ch1"], "time_window":[5]}')
