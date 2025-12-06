// import { FC } from "react";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   AreaChart,
//   Area,
//   ScatterChart,
//   Scatter,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   Cell,
//   type TooltipProps,
// } from "recharts";
// import { Paper, Typography, Box } from "@mui/material";
// import BarChartIcon from "@mui/icons-material/BarChart";
// import type { ChartConfig } from "../types";

// interface ChartComponentProps {
//   data: ChartConfig;
// }

// const COLORS: string[] = [
//   "#0088FE",
//   "#00C49F",
//   "#FFBB28",
//   "#FF8042",
//   "#8884D8",
//   "#82CA9D",
//   "#FFC658",
//   "#FF6B9D",
//   "#A28EDB",
//   "#FF9F40",
// ];

// // Custom tooltip component
// const CustomTooltip: FC<TooltipProps<number, string>> = ({
//   active,
//   payload,
//   label,
// }) => {
//   if (active && payload && payload.length) {
//     return (
//       <Paper
//         sx={{ p: 1.5, bgcolor: "rgba(255, 255, 255, 0.95)" }}
//         elevation={3}
//       >
//         <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
//           {label}
//         </Typography>
//         {payload.map((entry, index) => (
//           <Typography
//             key={index}
//             variant="body2"
//             sx={{ color: entry.color, fontSize: "0.85rem" }}
//           >
//             {entry.name}:{" "}
//             {typeof entry.value === "number"
//               ? entry.value.toLocaleString()
//               : entry.value}
//           </Typography>
//         ))}
//       </Paper>
//     );
//   }
//   return null;
// };

// const ChartComponent: FC<ChartComponentProps> = ({ data }) => {
//   const { type, title, data: chartData, keys, xAxis, description } = data;

//   // Validate chart data
//   if (!chartData || chartData.length === 0) {
//     return (
//       <Paper elevation={2} sx={{ p: 2, bgcolor: "error.light" }}>
//         <Typography color="error">No data available for chart</Typography>
//       </Paper>
//     );
//   }

//   const renderChart = () => {
//     switch (type) {
//       case "line":
//         return (
//           <ResponsiveContainer width="100%" height={350}>
//             <LineChart
//               data={chartData}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
//               <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
//               <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend wrapperStyle={{ fontSize: "14px" }} iconType="line" />
//               {keys.map((key, index) => (
//                 <Line
//                   key={key}
//                   type="monotone"
//                   dataKey={key}
//                   stroke={COLORS[index % COLORS.length]}
//                   strokeWidth={3}
//                   dot={{ r: 5, strokeWidth: 2, fill: "#fff" }}
//                   activeDot={{ r: 7 }}
//                   name={key.charAt(0).toUpperCase() + key.slice(1)}
//                 />
//               ))}
//             </LineChart>
//           </ResponsiveContainer>
//         );

//       case "bar":
//         return (
//           <ResponsiveContainer width="100%" height={350}>
//             <BarChart
//               data={chartData}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
//               <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
//               <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend wrapperStyle={{ fontSize: "14px" }} />
//               {keys.map((key, index) => (
//                 <Bar
//                   key={key}
//                   dataKey={key}
//                   fill={COLORS[index % COLORS.length]}
//                   radius={[8, 8, 0, 0]}
//                   name={key.charAt(0).toUpperCase() + key.slice(1)}
//                 />
//               ))}
//             </BarChart>
//           </ResponsiveContainer>
//         );

//       case "area":
//         return (
//           <ResponsiveContainer width="100%" height={350}>
//             <AreaChart
//               data={chartData}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
//               <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
//               <YAxis tick={{ fontSize: 12 }} stroke="#666" />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend wrapperStyle={{ fontSize: "14px" }} />
//               {keys.map((key, index) => (
//                 <Area
//                   key={key}
//                   type="monotone"
//                   dataKey={key}
//                   stroke={COLORS[index % COLORS.length]}
//                   fill={COLORS[index % COLORS.length]}
//                   fillOpacity={0.6}
//                   strokeWidth={2}
//                   name={key.charAt(0).toUpperCase() + key.slice(1)}
//                 />
//               ))}
//             </AreaChart>
//           </ResponsiveContainer>
//         );

//       case "pie":
//         const pieData = chartData.map((item) => ({
//           name: (item[xAxis] || item.name) as string,
//           value: (item[keys[0]] || item.value) as number,
//         }));

//         return (
//           <ResponsiveContainer width="100%" height={350}>
//             <PieChart>
//               <Pie
//                 data={pieData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={true}
//                 label={({ name, percent }: { name: string; percent: number }) =>
//                   `${name}: ${(percent * 100).toFixed(1)}%`
//                 }
//                 outerRadius={100}
//                 fill="#8884d8"
//                 dataKey="value"
//               >
//                 {pieData.map((entry, index) => (
//                   <Cell
//                     key={`cell-${index}`}
//                     fill={COLORS[index % COLORS.length]}
//                   />
//                 ))}
//               </Pie>
//               <Tooltip content={<CustomTooltip />} />
//               <Legend
//                 wrapperStyle={{ fontSize: "14px" }}
//                 layout="horizontal"
//                 verticalAlign="bottom"
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         );

//       case "scatter":
//         return (
//           <ResponsiveContainer width="100%" height={350}>
//             <ScatterChart margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
//               <XAxis
//                 type="number"
//                 dataKey={keys[0]}
//                 name={keys[0]}
//                 tick={{ fontSize: 12 }}
//                 stroke="#666"
//               />
//               <YAxis
//                 type="number"
//                 dataKey={keys[1]}
//                 name={keys[1]}
//                 tick={{ fontSize: 12 }}
//                 stroke="#666"
//               />
//               <Tooltip
//                 content={<CustomTooltip />}
//                 cursor={{ strokeDasharray: "3 3" }}
//               />
//               <Legend wrapperStyle={{ fontSize: "14px" }} />
//               <Scatter
//                 name={`${keys[0]} vs ${keys[1]}`}
//                 data={chartData}
//                 fill={COLORS[0]}
//               />
//             </ScatterChart>
//           </ResponsiveContainer>
//         );

//       default:
//         return (
//           <Typography color="error" align="center">
//             Unsupported chart type: {type}
//           </Typography>
//         );
//     }
//   };

//   return (
//     <Paper
//       elevation={3}
//       sx={{
//         p: 2.5,
//         bgcolor: "white",
//         borderRadius: 2,
//         border: "1px solid",
//         borderColor: "divider",
//       }}
//     >
//       {title && (
//         <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
//           <BarChartIcon sx={{ color: "primary.main" }} />
//           <Typography
//             variant="h6"
//             sx={{
//               color: "text.primary",
//               fontWeight: 600,
//             }}
//           >
//             {title}
//           </Typography>
//         </Box>
//       )}

//       <Box sx={{ width: "100%", height: 350 }}>{renderChart()}</Box>

//       {description && (
//         <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: "divider" }}>
//           <Typography
//             variant="body2"
//             sx={{
//               color: "text.secondary",
//               fontStyle: "italic",
//             }}
//           >
//             {description}
//           </Typography>
//         </Box>
//       )}
//     </Paper>
//   );
// };

// export default ChartComponent;

import type { PieLabelRenderProps } from "recharts";
import type { FC } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  //PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { TooltipProps } from "recharts";
import { Paper, Typography, Box } from "@mui/material";
import BarChartIcon from "@mui/icons-material/BarChart";
import type { ChartConfig } from "../types";

interface ChartComponentProps {
  data: ChartConfig;
}

const COLORS: string[] = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884D8",
  "#82CA9D",
  "#FFC658",
  "#FF6B9D",
  "#A28EDB",
  "#FF9F40",
];
// Extend TooltipProps to include label
interface CustomTooltipProps extends TooltipProps<number, string> {
  label?: string | number;
  payload?: {
    name?: string;
    value?: number | string;
    color?: string;
  }[];
}

// Custom tooltip component
const CustomTooltip: FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Paper
        sx={{ p: 1.5, bgcolor: "rgba(255, 255, 255, 0.95)" }}
        elevation={3}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
          {label}
        </Typography>
        {payload.map((entry, index) => (
          <Typography
            key={index}
            variant="body2"
            sx={{ color: entry.color, fontSize: "0.85rem" }}
          >
            {entry.name}:{" "}
            {typeof entry.value === "number"
              ? entry.value.toLocaleString()
              : entry.value}
          </Typography>
        ))}
      </Paper>
    );
  }
  return null;
};
const ChartComponent: FC<ChartComponentProps> = ({ data }) => {
  const { type, title, data: chartData, keys, xAxis, description } = data;

  if (!chartData || chartData.length === 0) {
    return (
      <Paper elevation={2} sx={{ p: 2, bgcolor: "error.light" }}>
        <Typography color="error">No data available for chart</Typography>
      </Paper>
    );
  }

  const renderChart = () => {
    switch (type) {
      case "line":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
              <YAxis tick={{ fontSize: 12 }} stroke="#666" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "14px" }} iconType="line" />
              {keys.map((key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={3}
                  dot={{ r: 5, strokeWidth: 2, fill: "#fff" }}
                  activeDot={{ r: 7 }}
                  name={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );

      case "bar":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
              <YAxis tick={{ fontSize: 12 }} stroke="#666" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "14px" }} />
              {keys.map((key, index) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={COLORS[index % COLORS.length]}
                  radius={[8, 8, 0, 0]}
                  name={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case "area":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} stroke="#666" />
              <YAxis tick={{ fontSize: 12 }} stroke="#666" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "14px" }} />
              {keys.map((key, index) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={COLORS[index % COLORS.length]}
                  fill={COLORS[index % COLORS.length]}
                  fillOpacity={0.6}
                  strokeWidth={2}
                  name={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );

      case "pie":
        const pieData = chartData.map((item) => ({
          name: (item[xAxis] || item.name) as string,
          value: (item[keys[0]] || item.value) as number,
        }));

        return (
          //   <ResponsiveContainer width="100%" height={350}>
          //     <PieChart>
          //       <Pie
          //         data={pieData}
          //         cx="50%"
          //         cy="50%"
          //         labelLine={true}
          //         label={({ name, percent }: { name: string; percent: number }) =>
          //           `${name}: ${(percent * 100).toFixed(1)}%`
          //         }
          //         outerRadius={100}
          //         fill="#8884d8"
          //         dataKey="value"
          //       >
          //         {pieData.map((entry, index) => (
          //           <Cell
          //             key={`cell-${index}`}
          //             fill={COLORS[index % COLORS.length]}
          //           />
          //         ))}
          //       </Pie>
          //       <Tooltip content={<CustomTooltip />} />
          //       <Legend
          //         wrapperStyle={{ fontSize: "14px" }}
          //         layout="horizontal"
          //         verticalAlign="bottom"
          //       />
          //     </PieChart>
          //   </ResponsiveContainer>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={(props: PieLabelRenderProps) => {
              const { name, percent } = props;
              return `${name ?? ""}: ${(percent ?? 0 * 100).toFixed(1)}%`;
            }}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {/* {pieData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))} */}
            {pieData.map((entry, index) => (
              <Cell
                key={entry.name ?? `cell-${index}`} // ✅ use entry.name if available
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
        );

      case "scatter":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis
                type="number"
                dataKey={keys[0]}
                name={keys[0]}
                tick={{ fontSize: 12 }}
                stroke="#666"
              />
              <YAxis
                type="number"
                dataKey={keys[1]}
                name={keys[1]}
                tick={{ fontSize: 12 }}
                stroke="#666"
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ strokeDasharray: "3 3" }}
              />
              <Legend wrapperStyle={{ fontSize: "14px" }} />
              <Scatter
                name={`${keys[0]} vs ${keys[1]}`}
                data={chartData}
                fill={COLORS[0]}
              />
            </ScatterChart>
          </ResponsiveContainer>
        );

      //       default:
      //         return (
      //           <Typography color="error" align="center">
      //             Unsupported chart type: {type}
      //           </Typography>
      //         );
      //     }
      //   };

      // ✅ Add other chart types (area, pie, scatter) here as in your original code
      default:
        return (
          <Typography color="error" align="center">
            Unsupported chart type: {type}
          </Typography>
        );
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2.5,
        bgcolor: "white",
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {title && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <BarChartIcon sx={{ color: "primary.main" }} />
          <Typography
            variant="h6"
            sx={{ color: "text.primary", fontWeight: 600 }}
          >
            {title}
          </Typography>
        </Box>
      )}
      <Box sx={{ width: "100%", height: 350 }}>{renderChart()}</Box>
      {description && (
        <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: "divider" }}>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", fontStyle: "italic" }}
          >
            {description}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default ChartComponent;
