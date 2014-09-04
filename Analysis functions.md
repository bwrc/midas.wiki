### Analysis functions defined externally
This example introduces the way that new analysis functions are added. Analysis functions can reside either in separate classes, in which case they must be imported, or inside the same file as the node. An analysis function is added to the node by appending it to the array *self.metric_functions = []*. After this, one must call the method *self.generate_metric_lists()* in the *__init__*-method of the node.

### Analysis functions defined internally as class methods
It is also possible to add metric functions as class methods. An example of this is, e.g.,

```python    
def metric_b(self, x):
     """ Returns the metric B calculated from the data. """

     x = random.random()

     print('sending message')
     self.message_queue.put('A calculating metric_b')

     return(x)
```

In this example, the analysis node now has access to all of the methods of the class *MidasNodeExample*. This is required, e.g., when one wants to publish messages, which is described next. Publishing messages requires that the analysis function has access to the *message_queue* of the node, and hence such an analysis function must be written as a class method of the node.

### Adding all analysis functions from an external file
If analysis functions are defined in an external file, it is not necessary to add each analysis function separately to the *metric_functions* array.

First, the external module with the analysis functions is imported:
```python
import MyAnalysisFunctions
```

Then, the following syntax can be used in the node's *__init__*-function.

```python
self.metric_functions = [i[1] for i in inspect.getmembers(MyAnalysisFunctions, inspect.isfunction)]
self.generate_metric_lists()
```

### Documenting functions
It is essential that each analysis function is documented using a [docstring](http://legacy.python.org/dev/peps/pep-0257/). The **first line** of the docstring is extracted from the function when the method *self.generate_metric_lists()* is called, and it is reported as a description of the analysis function, accessible through the [[API]]. In short, the **first line** of the docstring should be a short description of the analysis function that provides information to the user regarding the analysis function.

### Calling analysis functions
An analysis function is called through the [[API]] using the following syntax:

```
http://midas_dispatcher/node_name/metric/metric_b;Ch1;1;3/10:6
```

Please refer to the [[API]] for more details.

In brief, in this API call, the analysis function *metric_b* is called with the parameters *bstart=1*, *bstop=3*, using data from channel *Ch1* and a time window starting 10 seconds ago with a length of 6 seconds.

In these API calls, the first parameter following the name of the analysis function is **always** one or more channel names (multiple channels separated by commas). The following parameters (each separated by a colon (:)) are the parameters in the order that they appear in the definition of the function. Functions are hence called using positional arguments, which means that the order of the arguments is essential.

