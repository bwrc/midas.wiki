Nodes are capable of running multiple background processes. Background processes can be used to, e.g., continuously analyze a signal and extract features for it. An example of this is to do real-time [R-peak detection](http://en.wikipedia.org/wiki/QRS_complex) of a ECG signal, to be used as a basis for, e.g., [HRV-analysis](http://en.wikipedia.org/wiki/Heart_rate_variability).

A background process is always created as a class method, i.e., the body of a basic node with one background process is written as follows:

```python
class MidasNodeExample(MidasNodeBase):
    def __init__(self, *args):
        super().__init__(*args)
        
        # Generate dict for metric descriptions and function pointers
        # these are saved to metric_list and metric_functions dicts
        self.metric_functions = [i[1] for i in inspect.getmembers(MyAnalysisFunctions, inspect.isfunction)]
        self.generate_metric_lists()

        ## Add the online R-peak detection process to the process list
        self.process_list.append(self.my_background_process)

    # ------------------------------------------------------------------------------
    # Function running in the background
    # ------------------------------------------------------------------------------
    def my_background_process(self):
        # this is an example, so do nothing
        pass

```

Any function added to the array *self.process_list* are automatically started and stopped automatically. All such processes are run using the [multiprocessing](https://docs.python.org/3.4/library/multiprocessing.html) library in Python.