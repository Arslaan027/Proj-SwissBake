import React, { useEffect } from 'react'
import * as echarts from 'echarts';
import { TaskPriority } from '../utils/enum';

const HalfDoughnut = () => {

    useEffect(()=>{
        var chartDom = document.getElementById('halfDoughnut');
        var myChart = echarts.init(chartDom);
        var option;
        
        // This example requires ECharts v5.5.0 or later
        option = {
          tooltip: {
            trigger: 'item'
          },
          legend: {
            top: '5%',
            left: 'center'
          },
          series: [
            {
              name: 'Access From',
              type: 'pie',
              radius: ['40%', '70%'],
              center: ['50%', '70%'],
              // adjust the start and end angle
              startAngle: 180,
              endAngle: 360,
              data: [
                { value: 1048, name: TaskPriority.LOW },
                { value: 735, name: TaskPriority.MEDIUM },
                { value: 580, name: TaskPriority.HIGH },
                { value: 484, name: TaskPriority.CRITICAL },
               
              ]
            }
          ]
        };
        
        option && myChart.setOption(option);
    },[])

  return (
    <div id='halfDoughnut' className="flex w-full h-72 overflow-x-auto"></div>
  )
}

export default HalfDoughnut