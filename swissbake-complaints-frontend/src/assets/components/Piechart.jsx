import React, { useEffect } from "react";
import * as echarts from "echarts";
import { TaskStatus } from "../utils/enum";

const Piechart = () => {
  useEffect(() => {
    var chartDom = document.getElementById("pieChart");
    var myChart = echarts.init(chartDom);
    var option;

    option = {
      tooltip: {
        trigger: "item",
      },
      legend: {
        top: "5%",
        left: "center",
      },
      series: [
        {
          name: "Access From",
          type: "pie",
          radius: ["40%", "70%"],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: "#fff",
            borderWidth: 2,
          },
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 1048, name: TaskStatus.OPEN },
            { value: 580, name: TaskStatus.RESOLVED },
            { value: 735, name: TaskStatus.IN_PROGRESS},
            { value: 484, name: TaskStatus.CLOSE },
           
          ],
        },
      ],
    };

    option && myChart.setOption(option);
  }, []);

  return <div id="pieChart" className="h-96 w-96"></div>;
};

export default Piechart;
