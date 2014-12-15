MIDAS is licensed under the [MIT license](https://github.com/bwrc/midas/blob/master/LICENSE).

MIDAS also requires the following projects:

* [Python 3](https://www.python.org) which is licensed under the [Python Software Foundation License](https://docs.python.org/3/license.html)
* [Lab Streaming Layer](https://code.google.com/p/labstreaminglayer/) for handling of signal streams (MIT license)
* [ZeroMQ](http://zeromq.org/) using the [PyZMQ](https://github.com/zeromq/pyzmq/) Python bindings for interprocess communication (LGPL license)
* [Bottle](http://bottlepy.org/docs/dev/index.html) to provide a web framework (MIT license)
* [Waitress](https://github.com/Pylons/waitress) to provide a web server (ZPL license)

Only a slightly modified version of [PyLSL](https://code.google.com/p/labstreaminglayer/source/browse/LSL/liblsl-Python/pylsl.py) is distributed with MIDAS, the other dependencies must be fetched and installed manually, according to the instuctions in [[Installation]].