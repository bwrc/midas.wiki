### Publishing messages
(Publishing system is mostly experimental in the current version. Use with caution.)

In order to publish messages, the following code must be added to the node's *__init__* -method:

```python
self.topic_list = {'topic_one' : 'a test topic'}

```

This is a dictionary that holds certain topics, that are used by the node to signal events to clients. The clients are able to request a list of available topics through the [[API]] and can use the topics to filter events (this must be done internally in the client).

In order to send a messages, it is placed in the node's message queue:
```python
self.message_queue.put('A calculating metric_b')

```

Also, in the node's [[Configuring the node]], the option *run_publisher* must be set to *True*.