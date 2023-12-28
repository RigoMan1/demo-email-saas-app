<script setup lang="ts">
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';
import { Bar } from 'vue-chartjs';

import type { ChartData, ChartOptions } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

function randomBetween(min: number, max: number) {
  return Math.round(Math.random() * (max - min) + min);
}

const dataPointsCount = 30;

const dateLabels = Array(dataPointsCount)
  .fill(0)
  .map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
    });
  })
  .reverse();

const data = {
  labels: dateLabels,

  datasets: [
    {
      label: 'deliverable',
      data: Array(dataPointsCount)
        .fill(0)
        .map(() => randomBetween(500, 3000)),
      backgroundColor: '#66CB8F',
      barThickness: 13,
    },
    {
      label: 'undeliverable',
      data: Array(dataPointsCount)
        .fill(0)
        .map(() => randomBetween(50, 500)),
      backgroundColor: '#E86969',
      barThickness: 13,
    },
    {
      label: 'risky',
      data: Array(dataPointsCount)
        .fill(0)
        .map(() => randomBetween(100, 1000)),
      backgroundColor: '#F6CA56',
      barThickness: 13,
    },
    {
      label: 'unknown',
      data: Array(dataPointsCount)
        .fill(0)
        .map(() => randomBetween(100, 500)),
      backgroundColor: '#B3B9C3',
      barThickness: 13,
    },
  ],
} as ChartData<'bar'>;

const tooltipElRef = ref(null) as Ref<HTMLElement | null>;
const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,

      external: (context) => {
        // const tooltipEl = document.getElementById('chartjs-tooltip');
        const tooltipEl = tooltipElRef.value as HTMLElement;

        if (context.tooltip.opacity === 0) {
          tooltipEl.style.opacity = '0';
          return;
        }

        // Get the tooltip data
        const tooltipModel = context.tooltip;
        if (!tooltipModel.dataPoints) {
          return;
        }

        // Tooltip title
        const title = tooltipModel.title || [];
        const tooltipTitleEl = document.getElementById('tooltip-title');
        if (tooltipTitleEl) {
          const date = new Date(title[0]);
          tooltipTitleEl.innerHTML = date.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          });
        }

        // Tooltip body
        let tooltipBodyHTML = '';
        const dataIndex = tooltipModel.dataPoints[0].dataIndex;

        // tooltip body rows
        let total = 0;
        data.datasets.forEach((dataset) => {
          const value = dataset.data[dataIndex];

          if (typeof value === 'number') {
            total += value;
          }

          tooltipBodyHTML += `
            <div class="tooltip-data-row">
              <span class="tooltip-label tooltip-label--${dataset.label}">${dataset.label}</span>
              <span class="tooltip-value">${value}</span>
            </div>`;
        });

        // tooltip total row
        tooltipBodyHTML += `
          <div class="tooltip-data-row">
            <span class="tooltip-label--total">Total</span>
            <span class="tooltip-value">${total}</span>
          </div>`;

        // Set the inner HTML of tooltip elements
        const tooltipBody = document.getElementById('tooltip-body');
        if (tooltipBody) {
          tooltipBody.innerHTML = tooltipBodyHTML;
        }

        // Positioning
        const { offsetLeft: positionX, offsetTop: positionY } =
          context.chart.canvas;

        // Display, position, and set styles for font
        tooltipEl.style.opacity = '1';
        tooltipEl.style.left = positionX + tooltipModel.caretX + 'px';
        // tooltipEl.style.top = positionY + tooltipModel.caretY + 'px';
        tooltipEl.style.top = positionY / 1.35 + tooltipModel.caretY + 'px';
      },
    },
  },
  scales: {
    x: {
      stacked: true,
      grid: {
        display: false,
      },
      ticks: {
        maxRotation: 0,
        color: '#8C95A7',
        font: {
          size: 12,
        },
        callback: function (val: number, index: number) {
          return index % 2 === 0 ? this.getLabelForValue(val) : '';
        },
      },
    },
    y: {
      stacked: true,
      grid: {
        display: false,
      },
      ticks: {
        color: '#8C95A7',
        font: {
          size: 14,
        },
        callback: (value: number) =>
          value === 0 ? '0' : value % 1000 === 0 ? `${value / 1000}k` : '',
      },
    },
  },
} as ChartOptions<'bar'>;
</script>

<template>
  <div>
    <Bar
      class="!h-[240px]"
      :data="data"
      :options="options"
    />

    <div
      id="chartjs-tooltip"
      ref="tooltipElRef"
      class="chartjs-tooltip w-44 rounded-lg bg-white shadow-md"
    >
      <div
        id="tooltip-title"
        class="rounded-t-lg bg-[#2D2B32] py-2 text-[13px] text-[#E7E4EE]"
      />
      <div
        id="tooltip-body"
        class="space-y-2 px-3 py-4"
      />
    </div>
  </div>
</template>

<style>
.chartjs-tooltip {
  @apply absolute font-medium transition-all duration-300 ease-in-out;
  pointer-events: none;
  opacity: 0;
}

.chartjs-tooltip::after {
  content: '';
  position: absolute;
  width: 0;
  height: 0;
  border: 10px solid transparent;
  border-right-color: #fff;
  left: -18px;
  top: 60%;
  transform: translateY(-50%);
}

.tooltip-label {
  @apply capitalize;
}

.tooltip-label--deliverable {
  color: #4aa06d;
}

.tooltip-label--undeliverable {
  color: #d76464;
}

.tooltip-label--risky {
  color: #af903c;
}

.tooltip-label--unknown {
  color: #7f848c;
}

.tooltip-label--total,
.tooltip-value {
  color: #242c27;
}

.tooltip-data-row {
  font-size: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
