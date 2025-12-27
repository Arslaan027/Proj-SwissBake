import React, { useEffect,useRef, useState } from "react";
import * as echarts from "echarts";
import colors from "../colors";
import useTheme from "../hooks/useTheme";



// const generateYearData = (year, data) => {
//   const start = new Date(`${year}-01-01`);
//   const end = new Date(`${year}-12-31`);
//   const dayTime = 3600 * 24 * 1000;
//   const completeData = {};

//   // Fill each date in the year with 0 as a default
//   for (let time = +start; time <= +end; time += dayTime) {
//     const dateStr = echarts.time.format(time, "{yyyy}-{MM}-{dd}", false);
//     completeData[dateStr] = 0;
//   }

//   // Override with actual data values
//   data.forEach(([date, value]) => {
//     completeData[date] = value;
//   });

//   // Convert to array format for ECharts
//   return Object.entries(completeData);
// };


const HeatMap = ({department}) => {
  
  const [data, setData]=useState([])
  const { theme } = useTheme();
  const chartRef = useRef(null);


  let chartInstance = null;
//   const completeData = generateYearData(selectedYear, dataAvailabilityData);


useEffect(()=>{
  const __data=getVirtualData("2025");
  setData(__data)
},[department])


  function getVirtualData(year) {
    const date = +echarts.time.parse(year + "-01-01");
    const end = +echarts.time.parse(+year + 1 + "-01-01");
    const dayTime = 3600 * 24 * 1000;
    const data = [];
    for (let time = date; time < end; time += dayTime) {
      data.push([echarts.time.format(time, "{yyyy}-{MM}-{dd}", false), Math.floor(Math.random() * 50)]);
    }
    return data;
  }

  useEffect(() => { 
    chartInstance = echarts.init(chartRef.current, theme);

    var option;
    option = {
      backgroundColor: theme==="dark"?"#151515":"#ffffff",
      tooltip: {
        position: "top",
        formatter: function (p) {
          const format = echarts.time.format(p.data[0], "{yyyy}-{MM}-{dd}", false);
          return `<div class="flex flex-col"><h1 class="text-sm font-extralight">${format}</h1> <p class="font-bold text-lg">${p.data[1]}</p></div>`;
        },
      },

      borderColor: '#333',
     
  
      visualMap: {
        min: 0,
        max: 100,
        calculable: true,
        orient: "horizontal",
        left: "center",
        top: "top",
        inRange: {
          color: [theme==="dark"?colors?.base100Dark:colors?.base100, colors?.secondary],
        },
        //  outOfRange: {
        //   color: "#000", // For cells that have no data, make them black as well
        // },
        // pieces: [
        //   { min: 1, color: colors.secondary }, // Set secondary color for values greater than zero
        //   { value: 0, color: "#000000" },       // Explicitly set zero to black
        // ],
        // borderColor: '#333',

      },
      calendar: [
        {
          top: 80,
          left: 30,
          range: 2025,
          cellSize: ["auto", 20],
          yearLabel: { show: false },
          dayLabel: {
            firstDay: 1,
            nameMap: "cn",
            fontSize: 8,
            color: theme==="dark"?colors?.neutralDark:colors?.neutral,
          },
          monthLabel: {
            nameMap: "cn",
            margin: 5,
            fontSize: 10,
            color: theme==="dark"?colors?.neutralDark:colors?.neutral,
          },
          splitLine:{
            lineStyle:{
              color:theme==="dark"?"#fff6":"#0009"
            }
          },
          itemStyle:{
            borderColor:theme==="dark"?"#0009":"#fff9"
          }
        },
        // {
        //   top: 300,
        //   range: "2024",
        //   cellSize: ["auto", 10],
        // },
      ],
      series: [
        {
          type: "heatmap",
          coordinateSystem: "calendar",
          calendarIndex: 0,
          data: data,
          
        },
        // {
        //   type: "heatmap",
        //   coordinateSystem: "calendar",
        //   calendarIndex: 1,
        //   data: getVirtualData("2024"),
        // },
      ],
    };

    option && chartInstance.setOption(option);
    const resizeObserver = new ResizeObserver(() => {
      chartInstance.resize();
    });
    resizeObserver.observe(chartRef.current);

    return () => {
      if (chartInstance) {
        chartInstance.dispose();
        chartInstance = null;
        resizeObserver.disconnect();
      }
    };
  }, [data]);  

  return <div id="HeatMap" className="flex w-full h-72 overflow-x-auto" ref={chartRef}></div>;
};

export default HeatMap;
