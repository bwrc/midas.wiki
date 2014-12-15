### Publishing messages
The publishing system is currently to be regarded as experimental. Use with caution.

In order for a node to be able to publish messages, the variable *run_publisher* must be set to True in the nodes configuration (see [[Configuring-the-node]]). The following code must also be added to the node's *__init__* -method:

```python
self.topic_list = {'topic_one' : 'a test topic'}

```

The *topic_list* is a dictionary that holds certain topics used by the node to signal events to clients. The clients are able to request a list of available topics through the [[API]] and can use the topics to filter events (this must be done internally in the client).

In order to send a messages, it is placed in the node's message queue:
```python
self.message_queue.put('A calculating metric_b')

```
