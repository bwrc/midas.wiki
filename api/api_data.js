define({ api: [
  {
    "type": "get",
    "url": "/:nodename/data/:channel_list/:time_window",
    "title": "Request data",
    "group": "Data",
    "name": "GetData_Request",
    "description": "<p>Return data from the nodes.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "field": "channel_list",
            "optional": false,
            "description": "<p>The data channels to be       returned. Multiple channels are separate by semicolons (;).</p>"
          },
          {
            "group": "Parameter",
            "type": "Float",
            "field": "time_window",
            "optional": false,
            "description": "<p>The time window specifying the       amount of data to be returned. The time window is composed of       two numbers: the first number indicates the starting point of       the data in seconds from the present time, and the second       number indicates the length of data to be used in seconds. The       parts are separated by a colon (:). If the colon and the       second number are omitted, all data from the past n seconds       are used, where n is the number given as the time window.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request the past 3 seconds of data from channel Ch1 from the",
        "content": "                  node named 'example_node_one'\n                   curl -i http://midas_dispatcher:8080/example_node_one/data/Ch1/3\n"
      },
      {
        "title": "Request data from channels Ch1 and Ch2 from node named",
        "content": "                  'example_node_one'. The data should be returned\n                  for a 2-second time window starting 5 seconds ago.\n                   curl -i http://midas_dispatcher:8080/example_node_one/data/Ch1;Ch2/3:1\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      {\n          \"Ch1\":{\n              \"data\":[\n                  24.0,\n                  25.0,\n                  26.0,\n                  27.0\n              ],\n              \"time\":[\n                  0.008341878999999608,\n                  0.006259979998503695,\n                  0.004175565998593811,\n                  0.002090279998810729\n              ]\n          },\n          \"Ch2\":{\n              \"data\":[\n                  24.0,\n                  25.0,\n                  26.0,\n                  27.0\n              ],\n              \"time\":[\n                  0.008341878999999608,\n                  0.006259979998503695,\n                  0.004175565998593811,\n                  0.002090279998810729\n              ]\n          }\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/:nodename/metric/:metric_list/:time_window",
    "title": "Request metrics",
    "group": "Metrics",
    "name": "GetMetric_@apiDescription_Request_one_or_more_metrics_from_a_specific_node.",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "field": "metric_names",
            "optional": false,
            "description": "<p>The metrics to be calculated       by the node. Parameters to a metric are separated by colons       (:), multiple metrics are separated by semicolons       (;). Parameters can be passed to the metrics. The channel name       must always be given as the first argument to the       metric.Multiple channel names are separated by commas (,) for       metrics that use data from multiple channel as input. If the       node only receives a data stream with one channel, the channel       name can be omitted from the arguments to the metric.</p>"
          },
          {
            "group": "Parameter",
            "type": "Float",
            "field": "time_window",
            "optional": false,
            "description": "<p>The time window of data to be       used in the calculation of the metric. All metrics are       calculated from the same data and are hence comparable. The       time window is composed of two numbers: the first number       indicates the starting point of the data in seconds from the       present time, and the second number indicates the length of       data to be used in seconds. The parts are separated by a colon       (:). If the colon and the second number are omitted, all data       from the past n seconds are used, where n is the number given       as the time window.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request one metric without parameters",
        "content": "                  # Request the metric 'metric_e' from the node\n                  # 'example_node_two'.\n                  # using a time window of length 3 seconds, starting 10\n                  # seconds ago from the present time.\n                  # The metric will be calculated from the channel 'Ch1'\n                   curl -i http://midas_dispatcher:8080/example_node_two/metric/metric_e:Ch1/10:3\n"
      },
      {
        "title": "Request one metric specifying channel name",
        "content": "                  # Request the metric 'metric_b' from the node 'example_node_one'.\n                  # using a time window of length 3 seconds, starting 10 seconds ago from the present time.\n                  # The metric will be calculated from the channel Ch2\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_b:Ch2/10:3\n"
      },
      {
        "title": "Request the same metric calculated from different channels",
        "content": "                  # Request the metric 'metric_b' from the node 'example_node_one'.\n                  # using a time window of length 3 seconds, starting 10 seconds ago from the present time.\n                  # The metric will be calculated from the channels Ch1 and Ch2.\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_b:Ch1;metric_b:Ch2/10:3\n"
      },
      {
        "title": "Request one metric with extra parameters",
        "content": "                  # Request the metric 'metric_a' from the node 'example_node_one' with parameters 2.5 and 3.7,\n                  # using a time window of length 3 seconds, starting 10 seconds ago from the present time.\n                  # The metric will be calculated from the channel Ch1\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_a:Ch2:2.5:3.7/10:3\n"
      },
      {
        "title": "Request multiple metrics",
        "content": "                  # Request the metrics 'metric_b' and 'metric_c' from the node 'example_node_one' without parameters.\n                  # using a time window of length 3 seconds, starting 10 seconds ago from the present time.\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_b:Ch2;metric_c:Ch1/10:3\n"
      },
      {
        "title": "Request multiple metrics metrics with and without parameters",
        "content": "                  # Request the metrics 'metric_a' and 'metric_b' from the node 'example_node_one' with parameters\n                  # for metric_a and no parameters for metric_b,\n                  # using a time window of length 3 seconds, starting 10 seconds ago from the present time.\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_a:Ch1:2.5:3.7;metric_b:Ch2/10:3\n"
      },
      {
        "title": "Specifying the time window",
        "content": "                  # Request the metric 'metric_a' from the node 'example_node_one' with parameters 1.3 and 2.9\n                  # using all data from 7 seconds ago to the present time\n                   curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_a:Ch2:1.3:2.9/7\n                   # This call is equivalent\n                  curl -i http://midas_dispatcher:8080/example_node_one/metric/metric_a:Ch2:1.3:2.9/7:7\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      {\n          \"metric_a_Ch1_2.5_3.7\":0.09886096999680793,\n          \"metric_b_Ch2\":0.9123432571384757\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/:nodename/status/data",
    "title": "Available data",
    "group": "Status",
    "name": "GetStatusData",
    "description": "<p>Return the available data that can be returned by the                       nodes.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node. Omit to target all                          nodes.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request data from all nodes",
        "content": "                  curl -i http://midas_dispatcher:8080/status/data\n"
      },
      {
        "title": "Request data from the node named 'example_node_one'",
        "content": "                  curl -i http://midas_dispatcher:8080/example_node_one/status/data\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      HTTP/1.1 200 OK\n      {\n          \"example_node_one\" : {\n              \"Ch1\" : \"First channel\",\n              \"Ch2\" : \"Second channel\"\n          },\n          \"example_node_two\" : {\n              \"Ch1\" : \"First channel\",\n          }\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/:nodename/status/metrics",
    "title": "Available metrics",
    "group": "Status",
    "name": "GetStatusMetrics",
    "description": "<p>Return the metrics (with descriptions) that can be                       returned by the nodes.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node. Omit to target all                          nodes.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request metrics from all nodes",
        "content": "                  curl -i http://midas_dispatcher:8080/status/metrics\n"
      },
      {
        "title": "Request metrics from the node named 'example_node_one'",
        "content": "                  curl -i http://midas_dispatcher:8080/example_node_one/status/metrics\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      HTTP/1.1 200 OK\n      {\n          \"example_node_one\" : {\n              \"metric_a\" : \"Returns the metric A calculated from the data. The function takes the start and stop frequencies as paramters: metric_a(band_start, band_stop).\",\n              \"metric_b\" : \"Returns the metric B calculated from the data.\",\n              \"metric_c\" : \"Returns the metric C calculated from the data.\"\n          }\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/:nodename/status/info",
    "title": "Node information",
    "group": "Status",
    "name": "GetStatusNode",
    "description": "<p>Return information for a particular node.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request information from the node named 'example_node_one'",
        "content": "                  curl -i http://midas_dispatcher:8080/example_node_one/status/info\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      {\n          \"buffer_full\" : 1,\n          \"buffer_size\" : 0.01,\n          \"channel_count\" : 2,\n          \"channel_descriptions\" : [\n              \"First channel\",\n              \"Second channel\"\n          ],\n          \"channel_names\" : [\n              \"Ch1\",\n              \"Ch2\"\n          ],\n          \"desc\" : \"An example node\",\n          \"name\" : \"example_node_one\",\n          \"primary_node\" : true,\n          \"sampling_rate\" : 500\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/status/nodes",
    "title": "Available nodes",
    "group": "Status",
    "name": "GetStatusNodes",
    "description": "<p>Returns the available nodes in the MIDAS system.</p>",
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "String",
            "field": "address",
            "optional": false,
            "description": "<p>The address of the node                            (for MIDAS internal use only).</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "field": "description",
            "optional": false,
            "description": "<p>A brief description of the node.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "field": "id",
            "optional": false,
            "description": "<p>The ID of the node.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "field": "service",
            "optional": false,
            "description": "<p>A short name indicating the service                            provided by the node.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "field": "status_online",
            "optional": false,
            "description": "<p>Node status is either online or                            offline.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "field": "status_description",
            "optional": false,
            "description": "<p>A description related to                            status_online</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      HTTP/1.1 200 OK\n      {\n          \"example_node_one\" : {\n              \"address\" : \"tcp://192.168.2.226:5011\",\n              \"id\" : \"01\",\n              \"service\" : \"example_node_one\",\n              \"status\" : \"online\"\n          },\n          \"example_node_two\" : {\n              \"address\" : \"tcp://192.168.2.226:5014\",\n              \"id\" : \"02\",\n              \"service\" : \"example_node_two\",\n              \"status\" : \"online\"\n          }\n      }\n"
        }
      ]
    },
    "examples": [
      {
        "title": "Request status of all nodes",
        "content": "                  curl -i http://midas_dispatcher:8080/status/nodes\n"
      }
    ],
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/status/publisher",
    "title": "Publisher URL",
    "group": "Status",
    "name": "GetStatusPublisher",
    "description": "<p>Return the ZeroMQ URL used by the Midas Dispatcher to                       relay messages published by the nodes.</p>",
    "examples": [
      {
        "title": "Get the dispatcher publisher URL",
        "content": "                  curl -i http://midas_dispatcher:8080/status/publisher\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      HTTP/1.1 200 OK\n      {\n          \"url\" : \"tcp://127.0.0.1:6000\"\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  },
  {
    "type": "get",
    "url": "/:nodename/status/topics",
    "title": "Available topics",
    "group": "Status",
    "name": "GetStatusTopics",
    "description": "<p>Return the topics (with descriptions) that are published                       by the nodes.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "field": "nodename",
            "optional": false,
            "description": "<p>The name of the node. Omit to target all                          nodes.</p>"
          }
        ]
      }
    },
    "examples": [
      {
        "title": "Request topics published from all nodes",
        "content": "                  curl -i http://midas_dispatcher:8080/status/topics\n"
      },
      {
        "title": "Request topics from the node named 'example_node_one'",
        "content": "                  curl -i http://midas_dispatcher:8080/example_node_one/status/topics\n"
      }
    ],
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "      HTTP/1.1 200 OK\n      {\n          \"example_node_one\" : {\n              \"topic_one\" : \"a test topic\",\n              \"topic_two\" : \"another topic\"\n          },\n          \"example_node_two\" : {}\n      }\n"
        }
      ]
    },
    "version": "0.0.0",
    "filename": "midas/midas/dispatcher.py"
  }
] });